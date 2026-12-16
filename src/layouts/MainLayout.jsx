import React from 'react';
import { Layout } from 'antd';
import { Outlet, useLocation } from 'react-router-dom';
import Navbar from '../components/common/Navbar';
import BottomNav from '../components/common/BottomNav';
import Footer from '../components/common/Footer';

const { Content } = Layout;

export const MainLayout = () => {
  const location = useLocation();
  const isChatPage = location.pathname.startsWith('/chat');

  return (
    <Layout style={{ minHeight: '100vh', background: 'var(--date-bg)' }}>
      <Navbar />

      <Content
        data-page={location.pathname.slice(1)}
        style={{
          display: 'flex',
          flexDirection: 'column',
          minHeight: isChatPage ? 'calc(100vh - 64px)' : 'auto',
          paddingBottom: isChatPage ? 0 : 70, // Padding for mobile bottom nav
        }}
        className={isChatPage ? 'chat-content-layout' : 'main-content-layout'}
      >
        <Outlet />
      </Content>

      {!isChatPage && !['/discover', '/random'].includes(location.pathname) && <Footer />}
      <BottomNav />
    </Layout>
  );
};

export default MainLayout;
