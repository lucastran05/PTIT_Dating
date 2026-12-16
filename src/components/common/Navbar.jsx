import Brand from './Brand';
import React from 'react';
import { Layout, Menu, Typography, Space, Avatar, Badge, Dropdown } from 'antd';
import {
  CompassOutlined,
  SwapOutlined,
  HeartOutlined,
  CommentOutlined,
  MessageOutlined,
  UserOutlined,
  SettingOutlined,
  LogoutOutlined,
} from '@ant-design/icons';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { FALLBACK_IMAGE } from '../../data/profiles';

const { Header } = Layout;
const { Text } = Typography;

export const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { currentUser, unreadCount, logout } = useAuth();

  if (!currentUser) return null;

  // Selected route key
  const getSelectedKey = () => {
    const path = location.pathname;
    if (path.startsWith('/discover')) return 'discover';
    if (path.startsWith('/random')) return 'random';
    if (path.startsWith('/likes')) return 'likes';
    if (path.startsWith('/forum')) return 'forum';
    if (path.startsWith('/chat')) return 'chat';
    return '';
  };

  const navItems = [
    {
      key: 'discover',
      icon: <CompassOutlined />,
      label: 'Khám phá',
      onClick: () => navigate('/discover'),
    },
    {
      key: 'random',
      icon: <SwapOutlined />,
      label: 'Ghép ngẫu nhiên',
      onClick: () => navigate('/random'),
    },
    {
      key: 'likes',
      icon: <HeartOutlined />,
      label: 'Đã thích',
      onClick: () => navigate('/likes'),
    },
    {
      key: 'forum',
      icon: <CommentOutlined />,
      label: 'Diễn đàn',
      onClick: () => navigate('/forum'),
    },
    {
      key: 'chat',
      icon: (
        <Badge count={unreadCount} size="small" offset={[6, -2]}>
          <MessageOutlined />
        </Badge>
      ),
      label: 'Trò chuyện',
      onClick: () => navigate('/chat'),
    },
  ];

  const userDropdownItems = [
    {
      key: 'profile',
      icon: <UserOutlined />,
      label: 'Hồ sơ cá nhân',
      onClick: () => navigate('/profile'),
    },
    {
      key: 'settings',
      icon: <SettingOutlined />,
      label: 'Cài đặt',
      onClick: () => navigate('/settings'),
    },
    {
      type: 'divider',
    },
    {
      key: 'logout',
      icon: <LogoutOutlined />,
      danger: true,
      label: 'Đăng xuất',
      onClick: logout,
    },
  ];

  return (
    <Header
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        background: 'rgba(255, 255, 255, 0.88)',
        backdropFilter: 'blur(12px)',
        padding: '0 24px',
        borderBottom: '1px solid #f3d5dc',
        boxShadow: '0 4px 20px rgba(225, 29, 72, 0.06)',
        position: 'sticky',
        top: 0,
        zIndex: 100,
        height: 64,
      }}
    >
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 3, background: 'var(--date-grad)' }} />
      <Link className="brand-link" to="/discover"><Brand /></Link>

      {/* Navigation Menu (Hidden on mobile via CSS) */}
      <div className="desktop-nav-menu" style={{ flex: 1, maxWidth: 760, minWidth: 0, margin: '0 24px' }}>
        <Menu
          mode="horizontal"
          selectedKeys={[getSelectedKey()]}
          items={navItems}
          style={{ borderBottom: 'none', justifyContent: 'center', background: 'transparent' }}
        />
      </div>

      {/* Right User Controls */}
      <Space size="middle">

        {/* Profile Dropdown */}
        <Dropdown menu={{ items: userDropdownItems }} trigger={['click']} placement="bottomRight">
          <button type="button" aria-label="Menu tài khoản"
            style={{ border: '1px solid #e9e1d9',
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              cursor: 'pointer',
              padding: '4px 10px 4px 5px',
              borderRadius: 22,
              background: '#fffcf7',
              transition: 'border-color 0.2s ease, background-color 0.2s ease',
            }}
          >
            <Avatar src={currentUser.avatar || FALLBACK_IMAGE} size={32} />
            <Text strong style={{ fontSize: 13 }} className="desktop-user-name">
              {currentUser.displayName}
            </Text>
          </button>
        </Dropdown>
      </Space>
    </Header>
  );
};

export default Navbar;
