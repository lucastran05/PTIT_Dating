import React from 'react';
import { Badge } from 'antd';
import {
  CompassOutlined,
  SwapOutlined,
  HeartOutlined,
  CommentOutlined,
  MessageOutlined,
  UserOutlined,
} from '@ant-design/icons';
import { NavLink, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export const BottomNav = () => {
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
    { key: '/random', icon: <SwapOutlined />, label: 'Ngẫu nhiên' },
    { key: '/likes', icon: <HeartOutlined />, label: 'Đã thích' },
    { key: '/forum', icon: <CommentOutlined />, label: 'Diễn đàn' },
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
    <nav className="mobile-bottom-nav" aria-label="Điều hướng chính">
      {tabs.map((tab) => {
        const isActive = currentPath.startsWith(tab.key);
        return (
          <NavLink
            key={tab.key}
            to={tab.key}
            aria-current={isActive ? 'page' : undefined}
            className={`mobile-nav-item ${isActive ? 'active' : ''}`}
          >
            <div className="mobile-nav-icon">{tab.icon}</div>
            <span className="mobile-nav-label">{tab.label}</span>
          </NavLink>
        );
      })}
    </nav>
  );
};

export default BottomNav;
