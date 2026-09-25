import { useState, useEffect, useMemo } from 'react';
import { message } from 'antd';
import { useAuth } from '../context/AuthContext';
import { UserModel } from '../models/UserModel';
import { mockService } from '../services/mockService';

export const PTIT_MAJORS = [
  'Công nghệ Thông tin',
  'An toàn Thông tin',
  'Khoa học Máy tính',
  'Kỹ thuật Điện tử Viễn thông',
  'Mạng máy tính và Truyền thông dữ liệu',
  'Truyền thông Đa phương tiện',
  'Công nghệ Đa phương tiện',
  'Thương mại Điện tử',
  'Marketing',
  'Quản trị Kinh doanh',
  'Kỹ thuật Điều khiển và Tự động hóa',
  'Công nghệ Tài chính (Fintech)',
];

export const PTIT_COHORTS = ['D19', 'D20', 'D21', 'D22', 'D23', 'D24'];

export const PTIT_CAMPUSES = ['Hà Nội', 'TP.HCM'];

export const CONNECTION_GOALS = [
  'Hẹn hò lãng mạn',
  'Tìm người yêu lâu dài',
  'Tìm bạn học',
  'Giao lưu kết bạn',
  'Tìm bạn tâm sự',
  'Tìm hiểu từ từ',
];

export const GENDERS = ['Nam', 'Nữ', 'Khác'];

export const ZODIAC_SIGNS = [
  'Bạch Dương (21/3 - 19/4)',
  'Kim Ngưu (20/4 - 20/5)',
  'Song Tử (21/5 - 21/6)',
  'Cự Giải (22/6 - 22/7)',
  'Sư Tử (23/7 - 22/8)',
  'Xử Nữ (23/8 - 22/9)',
  'Thiên Bình (23/9 - 23/10)',
  'Bọ Cạp (24/10 - 22/11)',
  'Nhân Mã (23/11 - 21/12)',
  'Ma Kết (22/12 - 19/1)',
  'Bảo Bình (20/1 - 18/2)',
  'Song Ngư (19/2 - 20/3)',
];

export const MBTI_TYPES = [
  'INTJ - Kiến trúc sư',
  'INTP - Nhà tư duy',
  'ENTJ - Nhà điều hành',
  'ENTP - Người tranh biện',
  'INFJ - Người ủng hộ',
  'INFP - Người hòa giải',
  'ENFJ - Người chỉ dẫn',
  'ENFP - Người truyền cảm hứng',
  'ISTJ - Người trách nhiệm',
  'ISFJ - Người bảo vệ',
  'ESTJ - Người giám sát',
  'ESFJ - Người quan tâm',
  'ISTP - Thợ thủ công',
  'ISFP - Nghệ sĩ',
  'ESTP - Người thực thi',
  'ESFP - Người trình diễn',
];

export const WORKOUT_HABITS = ['Hàng ngày', '3-4 buổi/tuần', 'Thỉnh thoảng', 'Lười vận động'];
export const DRINKING_HABITS = ['Không uống', 'Thỉnh thoảng', 'Xã giao'];
export const SMOKING_HABITS = ['Không hút', 'Thỉnh thoảng', 'Không thích mùi khói'];
export const PET_HABITS = ['Yêu mèo', 'Yêu chó', 'Cả chó và mèo', 'Không nuôi'];


export const PRESET_AVATARS = [
  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=600&q=80',
  'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=600&q=80',
];

export const useProfileController = () => {
  const { currentUser, updateCurrentUserProfile } = useAuth();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [availableInterests, setAvailableInterests] = useState([]);

  useEffect(() => {
    mockService.getInterests().then(setAvailableInterests);
  }, []);

  const handleUpdateProfile = async (values) => {
    setIsSubmitting(true);
    try {
      const validation = UserModel.validateProfile(values);
      if (!validation.isValid) {
        const firstErrorKey = Object.keys(validation.errors)[0];
        message.error(validation.errors[firstErrorKey]);
        setIsSubmitting(false);
        return false;
      }

      const updated = await updateCurrentUserProfile(values);
      if (updated) {
        message.success('Cập nhật hồ sơ thành công!');
        return true;
      } else {
        message.error('Không thể cập nhật hồ sơ. Vui lòng thử lại!');
        return false;
      }
    } catch (err) {
      console.error('[useProfileController] Error saving profile:', err);
      message.error('Đã xảy ra lỗi khi lưu thông tin');
      return false;
    } finally {
      setIsSubmitting(false);
    }
  };

  const computedCurrentUser = useMemo(() => {
    return UserModel.withComputedFields(currentUser);
  }, [currentUser]);

  return {
    currentUser: computedCurrentUser,
    isSubmitting,
    availableInterests,
    majors: PTIT_MAJORS,
    cohorts: PTIT_COHORTS,
    campuses: PTIT_CAMPUSES,
    connectionGoals: CONNECTION_GOALS,
    presetAvatars: PRESET_AVATARS,
    genders: GENDERS,
    zodiacSigns: ZODIAC_SIGNS,
    mbtiTypes: MBTI_TYPES,
    workoutHabits: WORKOUT_HABITS,
    drinkingHabits: DRINKING_HABITS,
    smokingHabits: SMOKING_HABITS,
    petHabits: PET_HABITS,
    handleUpdateProfile,
  };
};
