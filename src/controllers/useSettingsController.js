import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { message } from 'antd';
import { useAuth } from '../context/AuthContext';
import { mockService } from '../services/mockService';
import { UserModel } from '../models/UserModel';

export const useSettingsController = () => {
  const { currentUser, logout, refreshGlobalData } = useAuth();
  const navigate = useNavigate();

  const [settings, setSettings] = useState({ autoReplyEnabled: true, blockedUserIds: [] });
  const [blockedUsers, setBlockedUsers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const loadSettingsData = useCallback(async () => {
    if (!currentUser) return;
    try {
      setIsLoading(true);
      const [userSettings, allUsers] = await Promise.all([
        mockService.getUserSettings(currentUser.id),
        mockService.getUsers(),
      ]);

      setSettings(userSettings);

      const blockedList = (userSettings.blockedUserIds || [])
        .map((blockedId) => {
          const user = allUsers.find((u) => u.id === blockedId);
          return user ? UserModel.withComputedFields(user) : null;
        })
        .filter(Boolean);

      setBlockedUsers(blockedList);
    } catch (err) {
      console.error('[useSettingsController] Error loading settings:', err);
    } finally {
      setIsLoading(false);
    }
  }, [currentUser]);

  useEffect(() => {
    loadSettingsData();
  }, [loadSettingsData]);

  const handleToggleAutoReply = async (checked) => {
    if (!currentUser) return;
    try {
      const updated = { ...settings, autoReplyEnabled: checked };
      setSettings(updated);
      await mockService.saveUserSettings(updated);
      message.success(
        checked ? 'Đã bật mô phỏng phản hồi tự động' : 'Đã tắt mô phỏng phản hồi tự động'
      );
    } catch (err) {
      console.error('[useSettingsController] Error toggling auto-reply:', err);
      message.error('Không thể lưu cài đặt');
    }
  };

  const handleUnblockUser = async (targetUserId) => {
    if (!currentUser) return;
    try {
      const updatedBlocked = (settings.blockedUserIds || []).filter((id) => id !== targetUserId);
      const updated = { ...settings, blockedUserIds: updatedBlocked };
      setSettings(updated);
      await mockService.saveUserSettings(updated);
      await loadSettingsData();
      refreshGlobalData();
      message.success('Đã bỏ chặn người dùng');
    } catch (err) {
      console.error('[useSettingsController] Error unblocking:', err);
      message.error('Không thể bỏ chặn người dùng');
    }
  };

  const handleResetDemoData = () => {
    try {
      mockService.resetToSeedData();
      logout();
      message.success('Đã khôi phục toàn bộ dữ liệu mẫu!');
      navigate('/login');
    } catch (err) {
      console.error('[useSettingsController] Error resetting seed data:', err);
      message.error('Đã xảy ra lỗi khi khôi phục dữ liệu');
    }
  };

  return {
    settings,
    blockedUsers,
    isLoading,
    handleToggleAutoReply,
    handleUnblockUser,
    handleResetDemoData,
  };
};
