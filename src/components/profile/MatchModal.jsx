import React from 'react';
import { Modal, Typography, Avatar, Button, Space } from 'antd';
import { HeartFilled, MessageOutlined, CompassOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { FALLBACK_IMAGE } from '../../data/profiles';

const { Title, Text, Paragraph } = Typography;

export const MatchModal = ({ data, onClose }) => {
  const navigate = useNavigate();
  if (!data) return null;

  const { user1, user2, conversationId } = data;

  const handleMessageNow = () => {
    onClose();
    if (conversationId) {
      navigate(`/chat?conv=${conversationId}`);
    } else {
      navigate('/chat');
    }
  };

  return (
    <Modal
      open={Boolean(data)}
      onCancel={onClose}
      footer={null}
      centered
      width={420}
      closable={false}
      styles={{
        body: {
          textAlign: 'center',
          padding: '36px 24px 28px',
          background: 'linear-gradient(135deg, #fffcf7 0%, #fff1f2 100%)',
          borderRadius: 20,
        },
      }}
    >
      <div className="match-pop" style={{ marginBottom: 12 }}>
        <HeartFilled style={{ fontSize: 52, color: 'var(--date-red)', filter: 'drop-shadow(0 4px 10px rgba(207,32,56,0.28))' }} />
      </div>

      <Title level={2} style={{ color: 'var(--date-red)', fontFamily: 'var(--display)', marginBottom: 4 }}>
        Ghép đôi thành công!
      </Title>

      <Text type="secondary" style={{ fontSize: 15 }}>
        Bạn và <Text strong>{user2.displayName}</Text>{data.match?.source === 'random'
          ? ' đã được ghép ngẫu nhiên.' : ' đã thích nhau!'}
      </Text>

      {/* Dual Avatars with Heart Badge */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          margin: '28px 0',
          position: 'relative',
        }}
      >
        <Avatar
          src={user1.avatar || FALLBACK_IMAGE}
          size={90}
          style={{
            border: '4px solid #fff',
            boxShadow: '0 8px 16px rgba(0,0,0,0.12)',
            zIndex: 1,
            marginRight: -16,
          }}
        />

        <div
          style={{
            width: 36,
            height: 36,
            borderRadius: '50%',
            background: 'var(--date-red)',
            color: '#fff',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 3,
            boxShadow: '0 2px 8px rgba(0,0,0,0.2)',
          }}
        >
          <HeartFilled style={{ fontSize: 18 }} />
        </div>

        <Avatar
          src={user2.avatar || FALLBACK_IMAGE}
          size={90}
          style={{
            border: '4px solid #fff',
            boxShadow: '0 8px 16px rgba(0,0,0,0.12)',
            zIndex: 2,
            marginLeft: -16,
          }}
        />
      </div>

      <Paragraph style={{ color: '#666', marginBottom: 28, fontSize: 13 }}>
        Hãy gửi ngay một lời chào nào!
      </Paragraph>

      <Space direction="vertical" size="middle" style={{ width: '100%' }}>
        <Button
          type="primary"
          size="large"
          icon={<MessageOutlined />}
          block
          onClick={handleMessageNow}
          style={{
            background: 'linear-gradient(90deg, #cf2038 0%, #e14d60 100%)',
            border: 'none',
            borderRadius: 12,
            height: 48,
            fontSize: 16,
            fontWeight: 600,
            boxShadow: '0 6px 16px rgba(207,32,56,0.28)',
          }}
        >
          Nhắn tin ngay
        </Button>

        <Button
          size="large"
          icon={<CompassOutlined />}
          block
          onClick={onClose}
          style={{ borderRadius: 12, height: 44, color: '#666' }}
        >
          Tiếp tục khám phá
        </Button>
      </Space>
    </Modal>
  );
};

export default MatchModal;
