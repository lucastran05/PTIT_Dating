import RandomView from '../views/random/RandomView';
import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { Spin } from 'antd';
import { useAuth } from '../context/AuthContext';
import MainLayout from '../layouts/MainLayout';
import LoginView from '../views/auth/LoginView';
import DiscoverView from '../views/discover/DiscoverView';
import LikesView from '../views/likes/LikesView';
import ForumView from '../views/forum/ForumView';
import ChatView from '../views/chat/ChatView';
import ProfileView from '../views/profile/ProfileView';
import SettingsView from '../views/settings/SettingsView';

// Protected route guard
const ProtectedRoute = ({ children }) => {
  const { currentUser, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          height: '100vh',
        }}
      >
        <Spin size="large" />
        <div style={{ marginTop: 12, color: '#8c8c8c', fontSize: 13 }}>Đang tải phiên làm việc...</div>
      </div>
    );
  }

  if (!currentUser) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

// Public only route (e.g. login redirect if already authenticated)
const PublicRoute = ({ children }) => {
  const { currentUser, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          height: '100vh',
        }}
      >
        <Spin size="large" />
        <div style={{ marginTop: 12, color: '#8c8c8c', fontSize: 13 }}>Đang tải phiên làm việc...</div>
      </div>
    );
  }

  if (currentUser) {
    return <Navigate to="/discover" replace />;
  }

  return children;
};

export const AppRoutes = () => {
  return (
    <Routes>
      <Route
        path="/login"
        element={
          <PublicRoute>
            <LoginView />
          </PublicRoute>
        }
      />

      <Route
        element={
          <ProtectedRoute>
            <MainLayout />
          </ProtectedRoute>
        }
      >
        <Route path="/discover" element={<DiscoverView />} />
        <Route path="/random" element={<RandomView />} />
        <Route path="/likes" element={<LikesView />} />
        <Route path="/forum" element={<ForumView />} />
        <Route path="/matches" element={<Navigate to="/forum" replace />} />
        <Route path="/chat" element={<ChatView />} />
        <Route path="/profile" element={<ProfileView />} />
        <Route path="/settings" element={<SettingsView />} />
      </Route>

      <Route path="*" element={<Navigate to="/discover" replace />} />
    </Routes>
  );
};

export default AppRoutes;
