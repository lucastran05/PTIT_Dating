import { createContext, useCallback, useEffect, useState } from 'react';
import { Alert, Button, message } from 'antd';
import { api } from '../services/api';

export const AuthContext = createContext(null);
export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);
  useEffect(() => {
    const controller = new AbortController();
    const expire = () => setCurrentUser(null);
    window.addEventListener('date:expired', expire);
    api('/me','GET',undefined,controller.signal).then(setCurrentUser)
      .catch(() => { if (!controller.signal.aborted) setError(true); })
      .finally(() => { if (!controller.signal.aborted) setIsLoading(false); });
    return () => {
      controller.abort();
      window.removeEventListener('date:expired', expire);
    };
  }, []);
  const refreshGlobalData = useCallback(async () => {
    if (!currentUser) return;
    try { setUnreadCount((await api('/unread')).count); }
    catch (err) { console.error(err); }
  }, [currentUser]);
  useEffect(() => {
    if (!currentUser) { setUnreadCount(0); return; }
    refreshGlobalData();
    const timer = setInterval(refreshGlobalData, 10000);
    return () => clearInterval(timer);
  }, [currentUser, refreshGlobalData]);
  async function authenticate(mode, fields) {
    setCurrentUser(await api('/auth/' + mode, 'POST', fields));
  }
  async function logout() {
    try {
      await api('/auth/logout', 'POST');
      setCurrentUser(null);
    } catch (err) { message.error(err.message); }
  }
  async function updateCurrentUserProfile(fields) {
    const updated = await api('/me','PATCH',fields);
    setCurrentUser(updated);
    return updated;
  }
  if (error) return <Alert type="error" message="Không kết nối được Date API" action={<Button onClick={() => location.reload()}>Thử lại</Button>} />;
  return <AuthContext.Provider value={{currentUser,isLoading,unreadCount,authenticate,logout,updateCurrentUserProfile,refreshGlobalData}}>
    {children}
  </AuthContext.Provider>;
};
export { useAuth } from './useAuth';
export default AuthProvider;
