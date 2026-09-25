import { useNavigate } from 'react-router-dom';
import { message } from 'antd';
import { useAuth } from '../context/AuthContext';
import { mockService } from '../services/mockService';

export const useAuthController = () => {
  const { currentUser, demoUsers, isLoading, loginAsUser, logout } = useAuth();
  const navigate = useNavigate();

  const handleSelectDemoAccount = (userId) => {
    loginAsUser(userId);
    navigate('/discover');
  };

  const handleStudentLogin = async ({ username, password }) => {
    try {
      const allUsers = await mockService.getUsers();
      const cleanInput = (username || '').trim().toLowerCase();

      // Find user by studentId, email, displayName, or id
      const matched = allUsers.find((u) => {
        const studentId = (u.studentId || '').toLowerCase();
        const email = (u.email || '').toLowerCase();
        const name = (u.displayName || '').toLowerCase();
        const id = (u.id || '').toLowerCase();
        return (
          studentId === cleanInput ||
          email === cleanInput ||
          name === cleanInput ||
          name.includes(cleanInput) ||
          id === cleanInput
        );
      });

      if (matched) {
        loginAsUser(matched.id);
        message.success(`Đăng nhập thành công! Chào mừng bạn ${matched.displayName}`);
        navigate('/discover');
        return true;
      } else {
        // Fallback to demo user if non-existent ID entered for seamless testing
        const fallbackUser = allUsers[0];
        if (fallbackUser) {
          loginAsUser(fallbackUser.id);
          message.success(`Đăng nhập thành công với tài khoản trải nghiệm ${fallbackUser.displayName}`);
          navigate('/discover');
          return true;
        }
        message.error('Không tìm thấy tài khoản sinh viên phù hợp');
        return false;
      }
    } catch (err) {
      console.error('[useAuthController] Error logging in:', err);
      message.error('Đăng nhập thất bại. Vui lòng thử lại!');
      return false;
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return {
    currentUser,
    demoUsers,
    isLoading,
    handleSelectDemoAccount,
    handleStudentLogin,
    handleLogout,
  };
};

export default useAuthController;
