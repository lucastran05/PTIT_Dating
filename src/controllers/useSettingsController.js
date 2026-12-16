import { useState, useEffect } from 'react';
import { message } from 'antd';
import { useAuth } from '../context/AuthContext';
import { api } from '../services/api';

export function useSettingsController() {
  const {currentUser, updateCurrentUserProfile} = useAuth();
  const [blockedUsers,setBlockedUsers] = useState([]);
  const [savingVisibility,setSavingVisibility] = useState(false);
  useEffect(() => {
    api('/blocks').then(setBlockedUsers).catch(err=>message.error(err.message));
  }, []);
  async function changeVisibility(key,mode) {
    setSavingVisibility(true);
    try {
      await updateCurrentUserProfile({visibility:{[key]:mode}});
      message.success('Đã lưu quyền hiển thị');
    } catch (err) { message.error(err.message); }
    finally { setSavingVisibility(false); }
  }
  async function handleUnblockUser(id) {
    try {
      await api('/blocks/'+id,'DELETE');
      setBlockedUsers(users=>users.filter(u=>u.id!==id));
      message.success('Đã bỏ chặn');
    } catch (err) { message.error(err.message); }
  }
  return {currentUser,blockedUsers,savingVisibility,changeVisibility,handleUnblockUser};
}
