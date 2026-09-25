import React, { useState } from 'react';
import {
  Card,
  Typography,
  Button,
  Form,
  Input,
  Checkbox,
  Space,
  Avatar,
  Divider,
  Tag,
} from 'antd';
import {
  HeartFilled,
  LoginOutlined,
  IdcardOutlined,
  LockOutlined,
  ArrowRightOutlined,
  ThunderboltFilled,
} from '@ant-design/icons';
import { useAuthController } from '../../controllers/useAuthController';
import { FALLBACK_IMAGE } from '../../data/profiles';

const { Title, Text } = Typography;

export const LoginView = () => {
  const { demoUsers, handleSelectDemoAccount, handleStudentLogin, isLoading } =
    useAuthController();
  const [form] = Form.useForm();
  const [isQuickFilling, setIsQuickFilling] = useState(false);

  const onFinishLogin = async (values) => {
    await handleStudentLogin({
      username: values.username,
      password: values.password,
    });
  };

  const handleQuickFill = (studentId, defaultPassword = 'ptit123456') => {
    setIsQuickFilling(true);
    form.setFieldsValue({
      username: studentId,
      password: defaultPassword,
      remember: true,
    });
    setTimeout(() => setIsQuickFilling(false), 400);
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        background: 'radial-gradient(circle at 50% 15%, #ffe6e6 0%, #fffbfb 50%, #f7f9fa 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '24px 16px',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Decorative background glow circles */}
      <div
        style={{
          position: 'absolute',
          width: 320,
          height: 320,
          borderRadius: '50%',
          background: 'rgba(230, 0, 18, 0.05)',
          filter: 'blur(60px)',
          top: -80,
          left: -80,
          pointerEvents: 'none',
        }}
      />
      <div
        style={{
          position: 'absolute',
          width: 360,
          height: 360,
          borderRadius: '50%',
          background: 'rgba(255, 107, 107, 0.06)',
          filter: 'blur(70px)',
          bottom: -100,
          right: -100,
          pointerEvents: 'none',
        }}
      />

      <div style={{ maxWidth: 440, width: '100%', position: 'relative', zIndex: 1 }}>
        {/* Brand Header */}
        <div style={{ textAlign: 'center', marginBottom: 22 }}>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: 58,
              height: 58,
              borderRadius: 18,
              background: 'linear-gradient(135deg, #e60012 0%, #ff4d4f 100%)',
              color: '#ffffff',
              boxShadow: '0 8px 20px rgba(230, 0, 18, 0.28)',
              marginBottom: 12,
            }}
          >
            <HeartFilled style={{ fontSize: 30 }} />
          </div>

          <Title
            level={3}
            style={{
              color: '#e60012',
              margin: 0,
              fontWeight: 800,
              letterSpacing: '-0.5px',
            }}
          >
            PTIT Dating
          </Title>
        </div>

        {/* Login Card */}
        <Card
          style={{
            borderRadius: 20,
            boxShadow: '0 12px 36px rgba(0, 0, 0, 0.05), 0 2px 8px rgba(230, 0, 18, 0.04)',
            border: '1px solid #ffe8e8',
            backdropFilter: 'blur(10px)',
            background: 'rgba(255, 255, 255, 0.95)',
          }}
          bodyStyle={{ padding: '24px 24px 20px' }}
        >
          {/* Main Form */}
          <Form
            form={form}
            layout="vertical"
            onFinish={onFinishLogin}
            initialValues={{
              username: 'B22DCCN001',
              password: 'ptit123456',
              remember: true,
            }}
            requiredMark={false}
          >
            <Form.Item
              label={<Text strong style={{ fontSize: 13 }}>Mã sinh viên hoặc Email PTIT</Text>}
              name="username"
              rules={[{ required: true, message: 'Vui lòng nhập Mã SV hoặc Email' }]}
              style={{ marginBottom: 14 }}
            >
              <Input
                size="large"
                prefix={<IdcardOutlined style={{ color: '#e60012', fontSize: 16 }} />}
                placeholder="VD: B22DCCN001 hoặc email @ptit.edu.vn"
                style={{ borderRadius: 10, height: 44, fontSize: 14 }}
              />
            </Form.Item>

            <Form.Item
              label={
                <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%', alignItems: 'center' }}>
                  <Text strong style={{ fontSize: 13 }}>Mật khẩu</Text>
                </div>
              }
              name="password"
              rules={[{ required: true, message: 'Vui lòng nhập mật khẩu' }]}
              style={{ marginBottom: 14 }}
            >
              <Input.Password
                size="large"
                prefix={<LockOutlined style={{ color: '#e60012', fontSize: 16 }} />}
                placeholder="Nhập mật khẩu..."
                style={{ borderRadius: 10, height: 44, fontSize: 14 }}
              />
            </Form.Item>

            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: 18,
              }}
            >
              <Form.Item name="remember" valuePropName="checked" noStyle>
                <Checkbox style={{ fontSize: 12 }}>Ghi nhớ đăng nhập</Checkbox>
              </Form.Item>
            </div>

            <Button
              type="primary"
              htmlType="submit"
              icon={<LoginOutlined />}
              size="large"
              block
              loading={isLoading}
              style={{
                height: 44,
                borderRadius: 12,
                fontSize: 15,
                fontWeight: 600,
                background: 'linear-gradient(135deg, #e60012 0%, #ff3b30 100%)',
                border: 'none',
                boxShadow: '0 4px 14px rgba(230, 0, 18, 0.28)',
              }}
            >
              Đăng nhập
            </Button>
          </Form>

          {/* Quick Demo Login 1-Click Section */}
          <Divider style={{ margin: '18px 0 14px' }}>
            <Text type="secondary" style={{ fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.5px' }}>
              <ThunderboltFilled style={{ color: '#fa8c16', marginRight: 4 }} /> Đăng nhập nhanh 1 chạm
            </Text>
          </Divider>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {demoUsers.slice(0, 2).map((user) => (
              <div
                key={user.id}
                onClick={() => handleSelectDemoAccount(user.id)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '8px 12px',
                  borderRadius: 12,
                  background: '#fafafa',
                  border: '1px solid #f0f0f0',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = '#fff1f0';
                  e.currentTarget.style.borderColor = '#ffccc7';
                  e.currentTarget.style.transform = 'translateY(-1px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = '#fafafa';
                  e.currentTarget.style.borderColor = '#f0f0f0';
                  e.currentTarget.style.transform = 'translateY(0)';
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <Avatar
                    src={user.avatar || FALLBACK_IMAGE}
                    size={36}
                    style={{ border: '2px solid #e60012', flexShrink: 0 }}
                  />
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                      <Text strong style={{ fontSize: 13, color: '#262626' }}>
                        {user.displayName}
                      </Text>
                      <Tag color="red" style={{ fontSize: 10, padding: '0 5px', borderRadius: 6, margin: 0 }}>
                        {user.studentId}
                      </Tag>
                    </div>
                    <Text type="secondary" style={{ fontSize: 11, display: 'block' }}>
                      {user.major} • {user.campus}
                    </Text>
                  </div>
                </div>

                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 4,
                    fontSize: 12,
                    color: '#e60012',
                    fontWeight: 600,
                  }}
                >
                  <span>Vào</span>
                  <ArrowRightOutlined style={{ fontSize: 11 }} />
                </div>
              </div>
            ))}
          </div>

          {/* Quick Fill Sample Account Helper */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              gap: 8,
              marginTop: 12,
              paddingTop: 10,
              borderTop: '1px dashed #f0f0f0',
            }}
          >
            <Text type="secondary" style={{ fontSize: 11 }}>
              Tự điền form:
            </Text>
            <Button
              type="link"
              size="small"
              onClick={() => handleQuickFill('B22DCCN001')}
              style={{ fontSize: 11, padding: 0, height: 'auto', color: '#e60012' }}
            >
              Minh Anh (Nữ)
            </Button>
            <Text type="secondary" style={{ fontSize: 10 }}>•</Text>
            <Button
              type="link"
              size="small"
              onClick={() => handleQuickFill('B21DCAT002')}
              style={{ fontSize: 11, padding: 0, height: 'auto', color: '#1677ff' }}
            >
              Hoàng Nam (Nam)
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default LoginView;
