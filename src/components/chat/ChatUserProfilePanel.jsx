import React from 'react';
import {
  Avatar,
  Typography,
  Space,
  Tag,
  Divider,
  Button,
  Popconfirm,
  Tooltip,
} from 'antd';
import {
  UserOutlined,
  EnvironmentOutlined,
  HeartOutlined,
  StopOutlined,
  UserDeleteOutlined,
  CloseOutlined,
  HomeOutlined,
} from '@ant-design/icons';
import { FALLBACK_IMAGE } from '../../data/profiles';

const { Title, Text, Paragraph } = Typography;

export const ChatUserProfilePanel = ({
  user,
  onUnmatch,
  onBlock,
  onClose,
}) => {
  if (!user) {
    return (
      <div
        style={{
          width: 320,
          height: '100%',
          borderLeft: '1px solid #f0f0f0',
          background: '#fafafa',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: 24,
          color: '#8c8c8c',
          textAlign: 'center',
        }}
      >
        <UserOutlined style={{ fontSize: 40, color: '#d9d9d9', marginBottom: 12 }} />
        <Text type="secondary" style={{ fontSize: 13 }}>
          Chọn một người bạn để xem thông tin chi tiết
        </Text>
      </div>
    );
  }

  return (
    <div
      style={{
        width: 320,
        height: '100%',
        borderLeft: '1px solid #f0f0f0',
        background: '#ffffff',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
        position: 'relative',
      }}
    >
      {/* Panel Top Bar */}
      <div
        style={{
          padding: '12px 16px',
          borderBottom: '1px solid #f0f0f0',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          background: '#ffffff',
          zIndex: 2,
        }}
      >
        <Text strong style={{ fontSize: 14 }}>
          Thông tin bạn chat
        </Text>
        {onClose && (
          <Tooltip title="Đóng bảng thông tin">
            <Button
              type="text"
              size="small"
              icon={<CloseOutlined />}
              onClick={onClose}
              style={{ color: '#8c8c8c' }}
            />
          </Tooltip>
        )}
      </div>

      {/* Scrollable Profile Content */}
      <div
        style={{
          flex: 1,
          overflowY: 'auto',
          padding: '16px',
        }}
      >
        {/* Profile Card Header */}
        <div style={{ textAlign: 'center', marginBottom: 16 }}>
          <div style={{ position: 'relative', display: 'inline-block', marginBottom: 12 }}>
            <Avatar
              src={user.avatar || FALLBACK_IMAGE}
              size={96}
              style={{
                border: '3px solid #fff',
                boxShadow: '0 4px 16px rgba(0,0,0,0.12)',
              }}
            />
            <div
              style={{
                position: 'absolute',
                bottom: 4,
                right: 4,
                width: 14,
                height: 14,
                borderRadius: '50%',
                background: '#52c41a',
                border: '2px solid #fff',
              }}
            />
          </div>

          <Title level={4} style={{ margin: 0, fontWeight: 700, color: '#1f1f1f' }}>
            {user.displayName}
            {user.age && (
              <span style={{ fontWeight: 400, fontSize: 16, color: '#8c8c8c', marginLeft: 6 }}>
                {user.age}
              </span>
            )}
          </Title>

          <Text type="secondary" style={{ fontSize: 13, display: 'block', marginTop: 2 }}>
            {user.major}
          </Text>

          {/* PTIT Tags */}
          <Space orientation="horizontal" size={[6, 6]} wrap style={{ justifyContent: 'center', marginTop: 8 }}>
            <Tag color="red" style={{ borderRadius: 10, margin: 0, fontSize: 11 }}>
              <UserOutlined /> Khóa {user.cohort || 'D21'}
            </Tag>
            <Tag color="blue" style={{ borderRadius: 10, margin: 0, fontSize: 11 }}>
              <EnvironmentOutlined /> {user.campus || 'Hà Nội'}
            </Tag>
            {user.gender && (
              <Tag color="purple" style={{ borderRadius: 10, margin: 0, fontSize: 11 }}>
                {user.gender === 'female' ? 'Nữ' : user.gender === 'male' ? 'Nam' : 'Khác'}
              </Tag>
            )}
          </Space>
        </div>

        <Divider style={{ margin: '14px 0' }} />

        {/* Location / Current Residence & Hometown */}
        <div style={{ marginBottom: 16 }}>
          <Text type="secondary" style={{ fontSize: 11, fontWeight: 600, textTransform: 'uppercase', display: 'block', marginBottom: 6 }}>
            Nơi ở hiện tại & Quê quán
          </Text>
          <div
            style={{
              background: '#fafafa',
              borderRadius: 12,
              padding: '10px 12px',
              border: '1px solid #f0f0f0',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: 6, marginBottom: 4 }}>
              <EnvironmentOutlined style={{ color: '#e60012', fontSize: 14, marginTop: 2 }} />
              <div>
                <Text style={{ fontSize: 11, color: '#888', display: 'block' }}>Nơi ở hiện tại</Text>
                <Text strong style={{ fontSize: 13, color: '#262626' }}>
                  {user.currentAddress?.ward
                    ? (user.currentAddress.district
                        ? `${user.currentAddress.ward}, ${user.currentAddress.district}, ${user.currentAddress.province}`
                        : `${user.currentAddress.ward}, ${user.currentAddress.province}`)
                    : user.location?.area || 'Quanh Học viện PTIT'}
                </Text>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 6, paddingTop: 6, borderTop: '1px dashed #eee' }}>
              <span style={{ fontSize: 12, color: '#555' }}>
                <HomeOutlined style={{ color: '#1677ff', marginRight: 4 }} />
                Quê quán: <strong>{user.hometown || 'Chưa cập nhật'}</strong>
              </span>
              {user.location?.distance && (
                <span style={{ fontSize: 11, color: '#888' }}>
                  ~{user.location.distance} km
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Connection Goal */}
        {user.connectionGoal && (
          <div style={{ marginBottom: 16 }}>
            <Text type="secondary" style={{ fontSize: 11, fontWeight: 600, textTransform: 'uppercase', display: 'block', marginBottom: 6 }}>
              Mục tiêu kết nối
            </Text>
            <Tag
              color="volcano"
              icon={<HeartOutlined />}
              style={{
                borderRadius: 12,
                padding: '3px 10px',
                fontSize: 12,
                fontWeight: 500,
              }}
            >
              {user.connectionGoal}
            </Tag>
          </div>
        )}

        {/* Bio / About */}
        {user.bio && (
          <div style={{ marginBottom: 16 }}>
            <Text type="secondary" style={{ fontSize: 11, fontWeight: 600, textTransform: 'uppercase', display: 'block', marginBottom: 6 }}>
              Giới thiệu bản thân
            </Text>
            <Paragraph
              style={{
                fontSize: 13,
                color: '#434343',
                background: '#fafafa',
                borderRadius: 12,
                padding: '10px 12px',
                lineHeight: 1.5,
                margin: 0,
                border: '1px solid #f0f0f0',
              }}
            >
              "{user.bio}"
            </Paragraph>
          </div>
        )}

        {/* Interests */}
        {user.interests && user.interests.length > 0 && (
          <div style={{ marginBottom: 16 }}>
            <Text type="secondary" style={{ fontSize: 11, fontWeight: 600, textTransform: 'uppercase', display: 'block', marginBottom: 6 }}>
              Sở thích ({user.interests.length})
            </Text>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
              {user.interests.map((interest, idx) => (
                <Tag
                  key={idx}
                  style={{
                    borderRadius: 12,
                    fontSize: 11,
                    padding: '2px 8px',
                    background: '#fff2f0',
                    color: '#cf1322',
                    border: '1px solid #ffccc7',
                  }}
                >
                  #{interest}
                </Tag>
              ))}
            </div>
          </div>
        )}

        {/* Lifestyle / Habits */}
        {user.habits && (
          <div style={{ marginBottom: 16 }}>
            <Text type="secondary" style={{ fontSize: 11, fontWeight: 600, textTransform: 'uppercase', display: 'block', marginBottom: 6 }}>
              Phong cách sống
            </Text>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: 8,
              }}
            >
              {user.habits.zodiac && (
                <div style={{ background: '#f5f5f5', padding: '6px 8px', borderRadius: 8 }}>
                  <Text type="secondary" style={{ fontSize: 10, display: 'block' }}>Cung hoàng đạo</Text>
                  <Text strong style={{ fontSize: 11 }}>{user.habits.zodiac}</Text>
                </div>
              )}
              {user.habits.mbti && (
                <div style={{ background: '#f5f5f5', padding: '6px 8px', borderRadius: 8 }}>
                  <Text type="secondary" style={{ fontSize: 10, display: 'block' }}>MBTI</Text>
                  <Text strong style={{ fontSize: 11 }}>{user.habits.mbti}</Text>
                </div>
              )}
              {user.habits.sleepHabit && (
                <div style={{ background: '#f5f5f5', padding: '6px 8px', borderRadius: 8 }}>
                  <Text type="secondary" style={{ fontSize: 10, display: 'block' }}>Thói quen</Text>
                  <Text strong style={{ fontSize: 11 }}>{user.habits.sleepHabit}</Text>
                </div>
              )}
              {user.habits.communicationStyle && (
                <div style={{ background: '#f5f5f5', padding: '6px 8px', borderRadius: 8 }}>
                  <Text type="secondary" style={{ fontSize: 10, display: 'block' }}>Giao tiếp</Text>
                  <Text strong style={{ fontSize: 11 }}>{user.habits.communicationStyle}</Text>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Photos Grid */}
        {user.photos && user.photos.length > 1 && (
          <div style={{ marginBottom: 16 }}>
            <Text type="secondary" style={{ fontSize: 11, fontWeight: 600, textTransform: 'uppercase', display: 'block', marginBottom: 6 }}>
              Hình ảnh ({user.photos.length})
            </Text>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 6 }}>
              {user.photos.slice(0, 6).map((photo, i) => (
                <div
                  key={i}
                  style={{
                    aspectRatio: '1/1',
                    borderRadius: 8,
                    overflow: 'hidden',
                    background: '#f0f0f0',
                  }}
                >
                  <img
                    src={photo}
                    alt=""
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = FALLBACK_IMAGE;
                    }}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Bottom Safety Actions */}
      <div
        style={{
          padding: '12px 16px',
          borderTop: '1px solid #f0f0f0',
          background: '#fafafa',
          display: 'flex',
          gap: 8,
        }}
      >
        <Popconfirm
          title="Hủy ghép đôi"
          description="Hai bạn sẽ không thể tiếp tục gửi tin nhắn cho nhau."
          okText="Hủy ghép đôi"
          cancelText="Đóng"
          okButtonProps={{ danger: true }}
          onConfirm={onUnmatch}
        >
          <Button
            size="small"
            danger
            icon={<UserDeleteOutlined />}
            style={{ flex: 1, borderRadius: 8, fontSize: 12 }}
          >
            Hủy ghép đôi
          </Button>
        </Popconfirm>

        <Popconfirm
          title="Chặn người dùng"
          description="Người này sẽ không xuất hiện và không thể nhắn tin cho bạn nữa."
          okText="Chặn"
          cancelText="Đóng"
          okButtonProps={{ danger: true }}
          onConfirm={onBlock}
        >
          <Button
            size="small"
            icon={<StopOutlined />}
            style={{ flex: 1, borderRadius: 8, fontSize: 12, color: '#8c8c8c' }}
          >
            Chặn
          </Button>
        </Popconfirm>
      </div>
    </div>
  );
};

export default ChatUserProfilePanel;
