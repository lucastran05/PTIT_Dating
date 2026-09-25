import React from 'react';
import { Layout, Space } from 'antd';
import { HeartFilled } from '@ant-design/icons';

const { Footer: AntFooter } = Layout;

export const Footer = () => {
  return (
    <AntFooter
      style={{
        textAlign: 'center',
        background: '#ffffff',
        borderTop: '1px solid #f0f0f0',
        padding: '16px 24px',
        color: '#8c8c8c',
        fontSize: 13,
      }}
    >
      <Space direction="vertical" size={2}>
        <Space>
          <span>PTIT Dating — Nền tảng kết nối & hẹn hò</span>
          <HeartFilled style={{ color: '#e60012' }} />
        </Space>

      </Space>
    </AntFooter>
  );
};

export default Footer;
