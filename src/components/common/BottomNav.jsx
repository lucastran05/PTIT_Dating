import React from 'react';
import { Badge } from 'antd';
import {
  CompassOutlined,
  HeartOutlined,
  TeamOutlined,
  MessageOutlined,
  UserOutlined,
} from '@ant-design/icons';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export const BottomNav = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { currentUser, unreadCount } = useAuth();

  if (!currentUser) return null;

  const currentPath = location.pathname;

  // On mobile, hide bottom navigation when inside an active conversation so it doesn't overlap chat input
  const isInsideChatConv = currentPath === '/chat' && new URLSearchParams(location.search).has('conv');
  if (isInsideChatConv) {
    return null;
  }

  const tabs = [
    { key: '/discover', icon: <CompassOutlined />, label: 'Khám phá' },
    { key: '/likes', icon: <HeartOutlined />, label: 'Đã thích' },
    { key: '/matches', icon: <TeamOutlined />, label: 'Ghép đôi' },
    {
      key: '/chat',
      icon: (
        <Badge count={unreadCount} size="small" offset={[4, -2]}>
          <MessageOutlined />
        </Badge>
      ),
      label: 'Chat',
    },
    { key: '/profile', icon: <UserOutlined />, label: 'Cá nhân' },
  ];

  return (
    <div className="mobile-bottom-nav">
      {tabs.map((tab) => {
        const isActive = currentPath.startsWith(tab.key);
        return (
          <div
            key={tab.key}
            onClick={() => navigate(tab.key)}
            className={`mobile-nav-item ${isActive ? 'active' : ''}`}
          >
            <div className="mobile-nav-icon">{tab.icon}</div>
            <span className="mobile-nav-label">{tab.label}</span>
          </div>
        );
      })}
    </div>
  );
};

export default BottomNav;
