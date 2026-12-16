import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import { ConfigProvider } from 'antd';
import { AuthProvider } from './context/AuthContext';
import AppRoutes from './routes/AppRoutes';
import './App.css';

function App() {
  return (
    <ConfigProvider
      theme={{
        token: {
          colorPrimary: '#e11d48',
          colorLink: '#e11d48',
          colorSuccess: '#16a34a',
          colorWarning: '#f97316',
          colorError: '#dc2626',
          borderRadius: 12,
          fontFamily: 'var(--sans)',
          colorText: '#261f20',
        },
      }}
    >
      <AuthProvider>
        <BrowserRouter>
          <AppRoutes />
        </BrowserRouter>
      </AuthProvider>
    </ConfigProvider>
  );
}

export default App;
