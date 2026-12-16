import { useState, useEffect, useMemo } from 'react';
import { message } from 'antd';
import { useAuth } from '../context/AuthContext';
import { UserModel } from '../models/UserModel';
import { api } from '../services/api';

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


export const useProfileController = () => {
  const { currentUser, updateCurrentUserProfile } = useAuth();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [availableInterests, setAvailableInterests] = useState([]);

  useEffect(() => {
    api('/interests').then(setAvailableInterests).catch(err=>message.error(err.message));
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
    return currentUser && {...currentUser,age:UserModel.calculateAge(currentUser.birthDate)};
  }, [currentUser]);

  return {
    currentUser: computedCurrentUser,
    isSubmitting,
    availableInterests,
    connectionGoals: CONNECTION_GOALS,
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
