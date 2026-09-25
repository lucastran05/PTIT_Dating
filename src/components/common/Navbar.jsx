import React from 'react';
import { Layout, Menu, Typography, Space, Avatar, Badge, Dropdown } from 'antd';
import {
  HeartFilled,
  CompassOutlined,
  HeartOutlined,
  TeamOutlined,
  MessageOutlined,
  UserOutlined,
  SettingOutlined,
  LogoutOutlined,
} from '@ant-design/icons';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { FALLBACK_IMAGE } from '../../data/profiles';

const { Header } = Layout;
const { Title, Text } = Typography;

export const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { currentUser, unreadCount, logout } = useAuth();

  if (!currentUser) return null;

  // Selected route key
  const getSelectedKey = () => {
    const path = location.pathname;
    if (path.startsWith('/discover')) return 'discover';
    if (path.startsWith('/likes')) return 'likes';
    if (path.startsWith('/matches')) return 'matches';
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
      key: 'likes',
      icon: <HeartOutlined />,
      label: 'Đã thích',
      onClick: () => navigate('/likes'),
    },
    {
      key: 'matches',
      icon: <TeamOutlined />,
      label: 'Ghép đôi',
      onClick: () => navigate('/matches'),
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
      onClick: () => {
        logout();
        navigate('/login');
      },
    },
  ];

  return (
    <Header
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        background: '#ffffff',
        padding: '0 24px',
        boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
        position: 'sticky',
        top: 0,
        zIndex: 100,
        height: 64,
      }}
    >
      {/* Brand Logo */}
      <div
        style={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }}
        onClick={() => navigate('/discover')}
      >
        <HeartFilled style={{ fontSize: 28, color: '#e60012', marginRight: 10 }} />
        <div>
          <Title level={4} style={{ margin: 0, color: '#e60012', lineHeight: 1.2 }}>
            PTIT Dating
          </Title>
        </div>
      </div>

      {/* Navigation Menu (Hidden on mobile via CSS) */}
      <div className="desktop-nav-menu" style={{ flex: 1, maxWidth: 500, margin: '0 24px' }}>
        <Menu
          mode="horizontal"
          selectedKeys={[getSelectedKey()]}
          items={navItems}
          style={{ borderBottom: 'none', justifyContent: 'center' }}
        />
      </div>

      {/* Right User Controls */}
      <Space size="middle">

        {/* Profile Dropdown */}
        <Dropdown menu={{ items: userDropdownItems }} trigger={['click']} placement="bottomRight">
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              cursor: 'pointer',
              padding: '4px 8px',
              borderRadius: 20,
              background: '#f5f5f5',
            }}
          >
            <Avatar src={currentUser.avatar || FALLBACK_IMAGE} size={32} />
            <Text strong style={{ fontSize: 13 }} className="desktop-user-name">
              {currentUser.displayName}
            </Text>
          </div>
        </Dropdown>
      </Space>
    </Header>
  );
};

export default Navbar;
