/**
 * UserModel
 * Pure JavaScript business logic for User entity (no React/Ant Design dependencies).
 */

import {
  calculateRegionalProximity,
  checkSameHometown,
  formatFullAddress,
} from '../data/vietnamAddressData.js';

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
   * - Required fields: displayName, birthDate, major, cohort, campus, connectionGoal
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

    if (!data.major || !data.major.trim()) {
      errors.major = 'Vui lòng chọn ngành học';
    }

    if (!data.cohort || !data.cohort.trim()) {
      errors.cohort = 'Vui lòng chọn khóa học';
    }

    if (!data.campus || !data.campus.trim()) {
      errors.campus = 'Vui lòng chọn cơ sở đào tạo';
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

    // Normalizing 3-level Current Living Address (Nơi ở hiện tại)
    let currentAddress = user.currentAddress;
    if (!currentAddress || !currentAddress.province) {
      const isHCM =
        user.campus === 'TP.HCM' ||
        (user.location?.area || '').includes('Thủ Đức') ||
        (user.location?.district || '').includes('Thủ Đức');

      if (isHCM) {
        currentAddress = {
          province: 'TP. Hồ Chí Minh',
          district: 'TP. Thủ Đức',
          ward: 'Phường Hiệp Phú',
          street: 'Ký túc xá / Trọ Man Thiện (gần PTIT CS2)',
          fullAddress: 'Phường Hiệp Phú, TP. Thủ Đức, TP. Hồ Chí Minh',
        };
      } else {
        const area = user.location?.area || '';
        const isTrieuKhuc = area.includes('Triều Khúc');
        const isVanQuan = area.includes('Văn Quán');
        const isThanhXuan = area.includes('Thanh Xuân');
        const isCauGiay = area.includes('Cầu Giấy');

        const district = isCauGiay
          ? 'Quận Cầu Giấy'
          : isThanhXuan
          ? 'Quận Thanh Xuân'
          : isTrieuKhuc
          ? 'Huyện Thanh Trì'
          : 'Quận Hà Đông';

        const ward = isCauGiay
          ? 'Phường Dịch Vọng Hậu'
          : isTrieuKhuc
          ? 'Xã Tân Triều'
          : isVanQuan
          ? 'Phường Văn Quán'
          : 'Phường Mộ Lao';

        currentAddress = {
          province: 'Hà Nội',
          district,
          ward,
          street: area || 'Gần Học viện PTIT',
          fullAddress: formatFullAddress({
            province: 'Hà Nội',
            district,
            ward,
            street: '',
          }),
        };
      }
    }

    // Hometown (Quê quán gốc - phân biệt với nơi ở hiện tại)
    const hometown = user.hometown || (user.campus === 'TP.HCM' ? 'Đồng Nai' : 'Hà Nội');

    // Calculate regional proximity and hometown overlap if currentUser is provided
    let regionalMatch = null;
    let isSameHometown = false;

    if (currentUser) {
      const currentCurrAddr = currentUser.currentAddress || {
        province: currentUser.campus === 'TP.HCM' ? 'TP. Hồ Chí Minh' : 'Hà Nội',
        district: currentUser.campus === 'TP.HCM' ? 'TP. Thủ Đức' : 'Quận Hà Đông',
        ward: currentUser.campus === 'TP.HCM' ? 'Phường Hiệp Phú' : 'Phường Mộ Lao',
      };

      regionalMatch = calculateRegionalProximity(currentCurrAddr, currentAddress);
      isSameHometown = checkSameHometown(currentUser.hometown, hometown);
    }

    return {
      ...user,
      age: this.calculateAge(user.birthDate),
      gender: user.gender || 'Chưa cập nhật',
      height: user.height || 165,
      hometown,
      currentAddress,
      regionalMatch,
      isSameHometown,
      zodiac: user.zodiac || 'Kim Ngưu',
      mbti: user.mbti || 'INFP',
      workout: user.workout || 'Thỉnh thoảng',
      drinking: user.drinking || 'Không uống',
      smoking: user.smoking || 'Không hút',
      pet: user.pet || 'Yêu mèo',
      datingPrompt: user.datingPrompt || '',
      studentId:
        user.studentId ||
        (user.cohort ? `${user.cohort}DCCN${user.id?.replace('user-', '')?.padStart(3, '0')}` : 'B22DCCN001'),
      email: user.email || `${user.displayName?.toLowerCase().replace(/\s+/g, '')}@ptit.edu.vn`,
      location: user.location || {
        area:
          currentAddress.ward && currentAddress.district
            ? `${currentAddress.ward}, ${currentAddress.district}`
            : user.campus === 'TP.HCM'
            ? 'Cơ sở Man Thiện - Lê Văn Việt'
            : 'Km10 Nguyễn Trãi (Quanh Học viện PTIT)',
        district: currentAddress.district || (user.campus === 'TP.HCM' ? 'TP. Thủ Đức' : 'Hà Đông'),
        distance: 1.2,
        hideExact: true,
      },
    };
  },

  /**
   * Filter users according to discovery rules and Regional Address Algorithm:
   * - Exclude self
   * - Exclude already swiped profiles
   * - Exclude blocked or blocking profiles
   * - Exclude users with active matches
   * - Apply filter conditions:
   *    + Age range, Campus, Connection Goal, Interests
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

      // 6. Campus filter
      if (filters.campus && filters.campus !== 'all') {
        if (user.campus !== filters.campus) return false;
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
        const myAddr = resolvedCurrentUser.currentAddress || {
          province: resolvedCurrentUser.campus === 'TP.HCM' ? 'TP. Hồ Chí Minh' : 'Hà Nội',
          district: resolvedCurrentUser.campus === 'TP.HCM' ? 'TP. Thủ Đức' : 'Quận Hà Đông',
          ward: resolvedCurrentUser.campus === 'TP.HCM' ? 'Phường Hiệp Phú' : 'Phường Mộ Lao',
        };

        const targetAddr = user.currentAddress || {
          province: user.campus === 'TP.HCM' ? 'TP. Hồ Chí Minh' : 'Hà Nội',
          district: user.campus === 'TP.HCM' ? 'TP. Thủ Đức' : 'Quận Hà Đông',
          ward: user.campus === 'TP.HCM' ? 'Phường Hiệp Phú' : 'Phường Mộ Lao',
        };

        const myProv = (myAddr.province || '').toLowerCase().trim();
        const targetProv = (targetAddr.province || '').toLowerCase().trim();
        const myDist = (myAddr.district || '').toLowerCase().trim();
        const targetDist = (targetAddr.district || '').toLowerCase().trim();
        const myWard = (myAddr.ward || '').toLowerCase().trim();
        const targetWard = (targetAddr.ward || '').toLowerCase().trim();

        if (filters.regionalScope === 'same_ward') {
          // Phải cùng cả Tỉnh/TP và Phường/Xã (Cơ cấu 2 cấp mới)
          if (myProv !== targetProv || myWard !== targetWard) {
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

    // Sort by proximity score if regional matching is preferred or enabled
    if (filters.sortByProximity && resolvedCurrentUser) {
      enriched.sort((a, b) => {
        const scoreA = a.regionalMatch?.score || 0;
        const scoreB = b.regionalMatch?.score || 0;
        return scoreB - scoreA;
      });
    }

    return enriched;
  },
};
