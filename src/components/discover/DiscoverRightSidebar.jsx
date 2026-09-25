import React from 'react';
import { Card, Typography, Space, Avatar, Button, List } from 'antd';
import {
  TeamOutlined,
  MessageOutlined,
  CompassOutlined,
  BulbOutlined,
  ReadOutlined,
  CoffeeOutlined,
} from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { FALLBACK_IMAGE } from '../../data/profiles';

const { Text } = Typography;

export const DiscoverRightSidebar = ({ recentMatches = [] }) => {
  const navigate = useNavigate();

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      {/* Recent Matches Widget */}
      <Card
        title={
          <Space size={6}>
            <TeamOutlined style={{ color: '#e60012' }} />
            <span style={{ fontSize: 14 }}>Ghép đôi gần đây ({recentMatches.length})</span>
          </Space>
        }
        extra={
          recentMatches.length > 0 && (
            <Button
              type="link"
              size="small"
              onClick={() => navigate('/matches')}
              style={{ fontSize: 12, padding: 0, color: '#e60012' }}
            >
              Xem tất cả
            </Button>
          )
        }
        style={{
          borderRadius: 16,
          boxShadow: '0 4px 14px rgba(0,0,0,0.04)',
          border: '1px solid #f0f0f0',
        }}
        bodyStyle={{ padding: recentMatches.length > 0 ? '8px 16px' : '16px' }}
      >
        {recentMatches.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '12px 0' }}>
            <Text type="secondary" style={{ fontSize: 12, display: 'block', marginBottom: 8 }}>
              Chưa có ghép đôi mới. Hãy tiếp tục quẹt để tìm bạn cùng tần số nhé!
            </Text>
          </div>
        ) : (
          <List
            itemLayout="horizontal"
            dataSource={recentMatches.slice(0, 3)}
            renderItem={({ match, otherUser, conversation }) => (
              <List.Item
                style={{ padding: '8px 0', borderBottom: '1px solid #f5f5f5' }}
                actions={[
                  <Button
                    key="chat"
                    type="primary"
                    shape="circle"
                    size="small"
                    icon={<MessageOutlined style={{ fontSize: 12 }} />}
                    onClick={() => {
                      if (conversation?.id) {
                        navigate(`/chat?conv=${conversation.id}`);
                      } else {
                        navigate('/chat');
                      }
                    }}
                    style={{ background: '#e60012', border: 'none' }}
                    aria-label="Nhắn tin"
                  />,
                ]}
              >
                <List.Item.Meta
                  avatar={
                    <Avatar
                      src={otherUser?.avatar || FALLBACK_IMAGE}
                      size={38}
                      style={{ border: '1px solid #ffe8e8' }}
                    />
                  }
                  title={
                    <Text strong style={{ fontSize: 13 }} ellipsis>
                      {otherUser?.displayName}
                    </Text>
                  }
                  description={
                    <Text type="secondary" style={{ fontSize: 11 }} ellipsis>
                      {otherUser?.major}
                    </Text>
                  }
                />
              </List.Item>
            )}
          />
        )}
      </Card>

      {/* PTIT Campus Vibe & Dating Tips */}
      <Card
        title={
          <Space size={6}>
            <BulbOutlined style={{ color: '#faad14' }} />
            <span style={{ fontSize: 14 }}>Gợi ý điểm hẹn PTIT</span>
          </Space>
        }
        style={{
          borderRadius: 16,
          boxShadow: '0 4px 14px rgba(0,0,0,0.04)',
          border: '1px solid #f0f0f0',
        }}
        bodyStyle={{ padding: '14px 16px' }}
      >
        <Space direction="vertical" size="small" style={{ width: '100%' }}>
          <div style={{ background: '#fffbe6', padding: '8px 10px', borderRadius: 8 }}>
            <Text strong style={{ fontSize: 12, color: '#d46b08' }}>
              <CompassOutlined style={{ marginRight: 6 }} /> Hoàng hôn Giảng đường A2
            </Text>
            <Text type="secondary" style={{ fontSize: 11, display: 'block', marginTop: 2 }}>
              Sân thượng lộng gió, ngắm trọn vẹn đoàn tàu điện Cát Linh - Hà Đông.
            </Text>
          </div>

          <div style={{ background: '#f6ffed', padding: '8px 10px', borderRadius: 8 }}>
            <Text strong style={{ fontSize: 12, color: '#389e0d' }}>
              <ReadOutlined style={{ marginRight: 6 }} /> Tầng 3 Thư viện PTIT
            </Text>
            <Text type="secondary" style={{ fontSize: 11, display: 'block', marginTop: 2 }}>
              Không gian điều hòa yên tĩnh, lý tưởng để cùng học nhóm cày đồ án.
            </Text>
          </div>

          <div style={{ background: '#fff0f6', padding: '8px 10px', borderRadius: 8 }}>
            <Text strong style={{ fontSize: 12, color: '#c41d7f' }}>
              <CoffeeOutlined style={{ marginRight: 6 }} /> Ngõ ẩm thực Chiến Thắng
            </Text>
            <Text type="secondary" style={{ fontSize: 11, display: 'block', marginTop: 2 }}>
              Tour ăn vặt bún chả, ốc nóng và trà sữa sinh viên quanh khu Hà Đông.
            </Text>
          </div>
        </Space>
      </Card>
    </div>
  );
};

export default DiscoverRightSidebar;
