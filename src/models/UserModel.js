import { commonGround, preferences } from './Pairing.js';
/**
 * UserModel
 * Pure JavaScript business logic for User entity (no React/Ant Design dependencies).
 */

import {
  calculateRegionalProximity,
  checkSameHometown,
} from '../data/vietnamAddressData.js';

export const visibilityGroups = [
  { key: 'intro', label: 'Giới thiệu và mong muốn hẹn hò', fields: ['bio', 'datingPrompt', 'connectionGoal'] },
  { key: 'study', label: 'Nghề nghiệp hoặc lĩnh vực', fields: ['occupation'] },
  { key: 'personal', label: 'Giới tính, chiều cao, cung hoàng đạo và MBTI', fields: ['gender', 'height', 'zodiac', 'mbti'] },
  { key: 'interests', label: 'Sở thích', fields: ['interests'] },
  { key: 'preferences', label: 'Lịch rảnh, hoạt động và cách kết nối', fields: preferences.map(({ key }) => key) },
  { key: 'lifestyle', label: 'Thể thao và thú cưng', sensitive: true, fields: ['workout', 'pet'] },
  { key: 'hometown', label: 'Quê quán (tỉnh/thành)', sensitive: true, fields: ['hometown'] },
  { key: 'residence', label: 'Nơi ở hiện tại (tỉnh/thành)', sensitive: true, fields: [] },
  { key: 'distance', label: 'Khoảng cách ước tính', sensitive: true, fields: [] },
];

export function visibilityOf(user, group) {
  const value = user.visibility?.[group.key];
  return value ?? (group.sensitive ? 'hidden' : 'public');
}

// Only copy fields intended for the viewer. Keep raw addresses for filtering.
function visibleProfile(profile, viewer, matched) {
  const { id, displayName, avatar, age } = profile;
  const result = { id, displayName, avatar, age };
  for (const group of visibilityGroups) {
    const mode = visibilityOf(profile, group);
    const visible = mode === 'public' ? !group.sensitive : mode === 'matched' && matched;
    if (!visible) continue;
    for (const field of group.fields) result[field] = profile[field];
    if (group.key === 'residence' && profile.currentAddress?.province) {
      result.currentAddress = { province: profile.currentAddress.province };
    }
    if (group.key === 'distance' && profile.location?.distance != null) {
      result.location = { distance: profile.location.distance };
    }
  }
  result.shared = commonGround(viewer, result);
  return result;
}

export const UserModel = {
  /**
   * Calculates age in years from birthDate string (YYYY-MM-DD)
   */
  calculateAge(birthDateString) {
    if (!birthDateString) return 0;
    const birthDate = new Date(birthDateString);
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    return age;
  },

  /**
   * Validates profile updates:
   * - Required fields: displayName, birthDate, connectionGoal
   * - No whitespace-only strings
   * - Age >= 18
   * - Not in future
   */
  validateProfile(data) {
    const errors = {};

    if (!data.displayName || !data.displayName.trim()) {
      errors.displayName = 'Tên hiển thị không được để trống';
    }

    if (!data.birthDate) {
      errors.birthDate = 'Vui lòng chọn ngày sinh';
    } else {
      const birthDate = new Date(data.birthDate);
      const today = new Date();
      if (birthDate > today) {
        errors.birthDate = 'Ngày sinh không thể ở tương lai';
      } else {
        const age = this.calculateAge(data.birthDate);
        if (age < 18) {
          errors.birthDate = 'Bạn phải từ đủ 18 tuổi trở lên để sử dụng dịch vụ';
        }
      }
    }

    if (!data.connectionGoal || !data.connectionGoal.trim()) {
      errors.connectionGoal = 'Vui lòng chọn mục đích kết nối';
    }

    if (data.bio && !data.bio.trim() && data.bio.length > 0) {
      errors.bio = 'Tiểu sử không được chỉ chứa khoảng trắng';
    }

    // Validation for current living address (supports both VietMap Province-Ward and legacy Province-District-Ward)
    if (data.currentAddress) {
      if (data.currentAddress.province && !data.currentAddress.ward && !data.currentAddress.district) {
        errors.currentAddress = 'Vui lòng chọn đầy đủ Xã/Phường cho nơi ở hiện tại';
      }
    }

    return {
      isValid: Object.keys(errors).length === 0,
      errors,
    };
  },

  /**
   * Enrich user with computed age, 3-level current address, and regional proximity
   */
  withComputedFields(user, currentUser = null) {
    if (!user) return null;

    return {
      ...user,
      age: this.calculateAge(user.birthDate),
      shared: commonGround(currentUser,user),
      regionalMatch: currentUser?.currentAddress && user.currentAddress
        ? calculateRegionalProximity(currentUser.currentAddress,user.currentAddress) : null,
      isSameHometown: checkSameHometown(currentUser?.hometown,user.hometown),
    };
  },

  forViewer(user, viewer, matched = false) {
    if (!user) return null;
    return visibleProfile({ ...user, age: this.calculateAge(user.birthDate) }, viewer, matched);
  },

  /**
   * Filter users according to discovery rules and Regional Address Algorithm:
   * - Exclude self
   * - Exclude already swiped profiles
   * - Exclude blocked or blocking profiles
   * - Exclude users with active matches
   * - Apply filter conditions:
   *    + Age range, Connection Goal, Interests
   *    + Regional scope (same ward / same district / same province / same hometown)
   *    + 3-level manual address search (province, district, ward)
   */
  filterDiscoverUsers({
    users = [],
    currentUserId,
    currentUser = null,
    swipedTargetIds = new Set(),
    blockedUserIds = new Set(),
    activeMatchedUserIds = new Set(),
    filters = {},
  }) {
    // Resolve currentUser if not passed directly
    const resolvedCurrentUser =
      currentUser || users.find((u) => u.id === currentUserId) || null;

    const filtered = users.filter((user) => {
      // 1. Exclude self
      if (user.id === currentUserId) return false;

      // 2. Exclude already swiped
      if (swipedTargetIds.has(user.id)) return false;

      // 3. Exclude blocked / blocking
      if (blockedUserIds.has(user.id)) return false;

      // 4. Exclude active match
      if (activeMatchedUserIds.has(user.id)) return false;

      const age = this.calculateAge(user.birthDate);

      // 5. Age range filter
      if (filters.ageRange && Array.isArray(filters.ageRange)) {
        const [minAge, maxAge] = filters.ageRange;
        if (age < minAge || age > maxAge) return false;
      }

      // 7. Connection goal filter
      if (filters.connectionGoal && filters.connectionGoal !== 'all') {
        if (user.connectionGoal !== filters.connectionGoal) return false;
      }

      // 8. Interests filter (at least one overlapping interest if filter array is not empty)
      if (filters.interests && Array.isArray(filters.interests) && filters.interests.length > 0) {
        const userInterests = user.interests || [];
        const hasOverlap = filters.interests.some((interest) =>
          userInterests.includes(interest)
        );
        if (!hasOverlap) return false;
      }

      // 9. Area / Zone filter (backward compatibility with CampusMapFilter)
      if (filters.area && filters.area !== 'all') {
        const userArea = user.location?.area || '';
        const userDistrict = user.location?.district || '';
        const userWard = user.currentAddress?.ward || '';
        if (
          userArea !== filters.area &&
          userDistrict !== filters.area &&
          !userArea.includes(filters.area) &&
          !userWard.includes(filters.area)
        ) {
          return false;
        }
      }

      // 10. Max distance filter (in km)
      if (filters.maxDistance && typeof filters.maxDistance === 'number' && filters.maxDistance < 20) {
        const userDist = user.location?.distance || 1;
        if (userDist > filters.maxDistance) return false;
      }

      // 11. Regional Scope Filter (Thuật toán tìm kiếm theo vùng nơi ở hiện tại):
      // Options: 'same_ward' | 'same_district' | 'same_province' | 'same_hometown'
      if (filters.regionalScope && filters.regionalScope !== 'all' && resolvedCurrentUser) {
        const myAddr = resolvedCurrentUser.currentAddress || {};
        const targetAddr = user.currentAddress || {};
        if (filters.regionalScope !== 'same_hometown' && (!myAddr.province || !targetAddr.province)) return false;

        const myProv = (myAddr.province || '').toLowerCase().trim();
        const targetProv = (targetAddr.province || '').toLowerCase().trim();
        const myDist = (myAddr.district || '').toLowerCase().trim();
        const targetDist = (targetAddr.district || '').toLowerCase().trim();
        const myWard = (myAddr.ward || '').toLowerCase().trim();
        const targetWard = (targetAddr.ward || '').toLowerCase().trim();

        if (filters.regionalScope === 'same_ward') {
          // Phải cùng cả Tỉnh/TP và Phường/Xã (Cơ cấu 2 cấp mới)
          if (!myWard || myProv !== targetProv || myWard !== targetWard) {
            return false;
          }
        } else if (filters.regionalScope === 'same_district') {
          // Hỗ trợ backward compatibility nếu còn tham số same_district
          if (myProv !== targetProv || (myDist && targetDist && myDist !== targetDist)) {
            return false;
          }
        } else if (filters.regionalScope === 'same_province') {
          // Cùng Tỉnh/Thành phố
          if (myProv !== targetProv) {
            return false;
          }
        } else if (filters.regionalScope === 'same_hometown') {
          // Cùng quê quán gốc
          const isSameHome = checkSameHometown(resolvedCurrentUser.hometown, user.hometown);
          if (!isSameHome) {
            return false;
          }
        }
      }

      // 12. Manual 2-Level Address Search Filter (Tìm kiếm thủ công theo Tỉnh/TP và Phường/Xã VietMap)
      if (filters.addressProvince && filters.addressProvince !== 'all') {
        const targetProv = (user.currentAddress?.province || '').toLowerCase().trim();
        if (targetProv !== filters.addressProvince.toLowerCase().trim()) {
          return false;
        }
      }

      if (filters.addressDistrict && filters.addressDistrict !== 'all') {
        const targetDist = (user.currentAddress?.district || '').toLowerCase().trim();
        if (targetDist !== filters.addressDistrict.toLowerCase().trim()) {
          return false;
        }
      }

      if (filters.addressWard && filters.addressWard !== 'all') {
        const targetWard = (user.currentAddress?.ward || '').toLowerCase().trim();
        if (targetWard !== filters.addressWard.toLowerCase().trim()) {
          return false;
        }
      }

      return true;
    });

    const enriched = filtered.map((user) => this.withComputedFields(user, resolvedCurrentUser));

    enriched.sort((a, b) => b.shared.length - a.shared.length);

    // Sort by proximity score if regional matching is preferred or enabled
    if (filters.sortByProximity && resolvedCurrentUser) {
      enriched.sort((a, b) => {
        const scoreA = a.regionalMatch?.score || 0;
        const scoreB = b.regionalMatch?.score || 0;
        return scoreB - scoreA;
      });
    }

    return enriched.map(profile => this.forViewer(profile, resolvedCurrentUser));
  },
};
