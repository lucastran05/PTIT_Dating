import React, { useState, useMemo } from 'react';
import {
  Card,
  Typography,
  Row,
  Col,
  Avatar,
  Button,
  Empty,
  Spin,
  Space,
  Popconfirm,
  Tag,
  Input,
  Segmented,
  Badge,
} from 'antd';
import {
  TeamOutlined,
  MessageOutlined,
  UserDeleteOutlined,
  CheckCircleFilled,
  HeartFilled,
  SearchOutlined,
  EnvironmentOutlined,
  CompassOutlined,
  InfoCircleOutlined,
} from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { useMatchesController } from '../../controllers/useMatchesController';
import ProfileDetailModal from '../../components/profile/ProfileDetailModal';
import { FALLBACK_IMAGE } from '../../data/profiles';
import { ChatModel } from '../../models/ChatModel';

const { Title, Text, Paragraph } = Typography;

export const MatchesView = () => {
  const {
    matches,
    isLoading,
    detailUser,
    setDetailUser,
    handleUnmatch,
    handleGoToChat,
  } = useMatchesController();
  const navigate = useNavigate();

  const [campusFilter, setCampusFilter] = useState('all'); // 'all' | 'Hà Nội' | 'TP.HCM'
  const [searchQuery, setSearchQuery] = useState('');

  // Active chats count
  const activeChatsCount = useMemo(
    () => matches.filter((m) => m.latestMessage !== null).length,
    [matches]
  );

  // Filtered matches
  const filteredMatches = useMemo(() => {
    return matches.filter(({ otherUser, latestMessage }) => {
      // Campus filter
      if (campusFilter !== 'all' && otherUser.campus !== campusFilter) {
        return false;
      }

      // Search filter
      if (searchQuery.trim()) {
        const q = searchQuery.trim().toLowerCase();
        const nameMatch = otherUser.displayName?.toLowerCase().includes(q);
        const majorMatch = otherUser.major?.toLowerCase().includes(q);
        const msgMatch = latestMessage?.content?.toLowerCase().includes(q);
        return nameMatch || majorMatch || msgMatch;
      }

      return true;
    });
  }, [matches, campusFilter, searchQuery]);

  return (
    <div style={{ maxWidth: 1040, margin: '0 auto', width: '100%', padding: '24px 16px 60px' }}>
      {/* Sleek Page Header */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: 16,
          marginBottom: 20,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div
            style={{
              width: 44,
              height: 44,
              borderRadius: 14,
              background: '#e6f4ff',
              color: '#1677ff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 22,
            }}
          >
            <TeamOutlined />
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <Title level={3} style={{ margin: 0, fontWeight: 700, color: '#1f1f1f' }}>
                Kết nối ghép đôi
              </Title>
              <Tag
                color="processing"
                style={{
                  borderRadius: 12,
                  fontWeight: 600,
                  padding: '1px 8px',
                  fontSize: 12,
                  margin: 0,
                }}
              >
                {matches.length}
              </Tag>
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
          <Input
            prefix={<SearchOutlined style={{ color: '#bfbfbf' }} />}
            placeholder="Tìm theo tên bạn bè, ngành học..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            allowClear
            style={{ width: 240, borderRadius: 20 }}
          />
          <Button
            type="primary"
            icon={<CompassOutlined />}
            onClick={() => navigate('/discover')}
            style={{
              background: '#e60012',
              borderRadius: 20,
              fontWeight: 600,
              boxShadow: '0 2px 8px rgba(230,0,18,0.2)',
            }}
          >
            Tìm thêm bạn mới
          </Button>
        </div>
      </div>

      {/* Filter Tabs */}
      <div style={{ marginBottom: 20 }}>
        <Segmented
          value={campusFilter}
          onChange={setCampusFilter}
          options={[
            { label: `Tất cả cơ sở (${matches.length})`, value: 'all' },
            { label: 'Cơ sở Hà Nội', value: 'Hà Nội' },
            { label: 'Cơ sở TP.HCM', value: 'TP.HCM' },
          ]}
          style={{ padding: 4, borderRadius: 12, background: '#f5f5f5' }}
        />
      </div>

      {/* Loading state */}
      {isLoading ? (
        <div style={{ textAlign: 'center', padding: '60px 0' }}>
          <Spin size="large" />
          <div style={{ marginTop: 12, color: '#8c8c8c', fontSize: 13 }}>Đang tải danh sách ghép đôi...</div>
        </div>
      ) : filteredMatches.length === 0 ? (
        /* Empty State */
        <div
          style={{
            background: '#ffffff',
            borderRadius: 20,
            padding: '48px 24px',
            textAlign: 'center',
            boxShadow: '0 4px 16px rgba(0,0,0,0.04)',
            border: '1px solid #f0f0f0',
          }}
        >
          <Empty
            image={Empty.PRESENTED_IMAGE_SIMPLE}
            description={
              searchQuery
                ? `Không tìm thấy bạn ghép đôi nào khớp với "${searchQuery}"`
                : 'Chưa có cặp đôi nào được ghép!'
            }
          >
            <Paragraph type="secondary" style={{ maxWidth: 440, margin: '8px auto 16px' }}>
              Hãy tiếp tục quẹt thẻ ở trang Khám phá. Khi hai người cùng bấm thích, bạn sẽ thấy người ấy xuất hiện ngay tại đây!
            </Paragraph>
            <Button
              type="primary"
              icon={<CompassOutlined />}
              onClick={() => navigate('/discover')}
              style={{ background: '#e60012', borderRadius: 20 }}
            >
              Bắt đầu quẹt thẻ ngay
            </Button>
          </Empty>
        </div>
      ) : (
        /* Matches Grid */
        <Row gutter={[20, 24]}>
          {filteredMatches.map(({ match, otherUser, conversation, latestMessage }) => {
            const timeAgo = latestMessage
              ? ChatModel.formatDateDivider(latestMessage.createdAt) === 'Hôm nay'
                ? ChatModel.formatMessageTime(latestMessage.createdAt)
                : ChatModel.formatDateDivider(latestMessage.createdAt)
              : null;

            return (
              <Col xs={24} sm={12} md={8} key={match.id}>
                <div
                  style={{
                    background: '#ffffff',
                    borderRadius: 20,
                    overflow: 'hidden',
                    boxShadow: '0 6px 20px rgba(0,0,0,0.06)',
                    border: '1px solid #ffe8e8',
                    display: 'flex',
                    flexDirection: 'column',
                    height: '100%',
                    transition: 'transform 0.2s ease, box-shadow 0.2s ease',
                    position: 'relative',
                  }}
                >
                  {/* Photo Header */}
                  <div style={{ height: 260, position: 'relative', overflow: 'hidden' }}>
                    <img
                      alt={otherUser.displayName}
                      src={otherUser.avatar || FALLBACK_IMAGE}
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = FALLBACK_IMAGE;
                      }}
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        display: 'block',
                      }}
                    />

                    {/* Gradient overlay */}
                    <div
                      style={{
                        position: 'absolute',
                        inset: 0,
                        background: 'linear-gradient(to top, rgba(0,0,0,0.75) 0%, rgba(0,0,0,0.1) 50%, transparent 100%)',
                      }}
                    />

                    {/* Top Floating Match Badge */}
                    <div style={{ position: 'absolute', top: 12, left: 12 }}>
                      <div
                        style={{
                          background: 'linear-gradient(135deg, #e60012 0%, #ff4d4f 100%)',
                          color: '#ffffff',
                          padding: '4px 10px',
                          borderRadius: 20,
                          fontSize: 12,
                          fontWeight: 700,
                          display: 'flex',
                          alignItems: 'center',
                          gap: 5,
                          boxShadow: '0 2px 8px rgba(230,0,18,0.3)',
                        }}
                      >
                        <HeartFilled />
                        <span>Tương thích</span>
                      </div>
                    </div>

                    {/* Top Right Campus Tag */}
                    <div style={{ position: 'absolute', top: 12, right: 12 }}>
                      <Tag
                        color="red"
                        icon={<EnvironmentOutlined />}
                        style={{
                          borderRadius: 12,
                          padding: '2px 8px',
                          fontSize: 11,
                          margin: 0,
                          backdropFilter: 'blur(4px)',
                        }}
                      >
                        {otherUser.campus}
                      </Tag>
                    </div>

                    {/* Photo Bottom Info Overlay */}
                    <div
                      style={{
                        position: 'absolute',
                        bottom: 12,
                        left: 14,
                        right: 14,
                        color: '#ffffff',
                      }}
                    >
                      <Title level={4} style={{ color: '#ffffff', margin: 0, textShadow: '0 2px 6px rgba(0,0,0,0.6)' }}>
                        {otherUser.displayName}, <span style={{ fontWeight: 400 }}>{otherUser.age}</span>
                      </Title>
                      <Text style={{ color: 'rgba(255,255,255,0.9)', fontSize: 12, display: 'block', marginTop: 2 }}>
                        {otherUser.major} • {otherUser.cohort}
                      </Text>
                    </div>
                  </div>

                  {/* Card Body */}
                  <div style={{ padding: '14px 16px', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                    <div>
                      {/* Attributes Badges */}
                      <Space size={4} wrap style={{ marginBottom: 10 }}>
                        <Tag color="magenta" style={{ borderRadius: 8, fontSize: 11, margin: 0 }}>
                          {otherUser.connectionGoal}
                        </Tag>
                        {otherUser.zodiac && (
                          <Tag color="purple" style={{ borderRadius: 8, fontSize: 11, margin: 0 }}>
                            {otherUser.zodiac.split(' ')[0]}
                          </Tag>
                        )}
                        {otherUser.mbti && (
                          <Tag color="gold" style={{ borderRadius: 8, fontSize: 11, margin: 0 }}>
                            {otherUser.mbti.split(' ')[0]}
                          </Tag>
                        )}
                      </Space>

                      {/* Recent Message Snippet Card */}
                      <div
                        style={{
                          background: latestMessage ? '#f8f9fa' : '#fff5f5',
                          border: latestMessage ? '1px solid #f0f0f0' : '1px dashed #ffccc7',
                          padding: '8px 12px',
                          borderRadius: 12,
                          marginBottom: 14,
                          minHeight: 52,
                          display: 'flex',
                          flexDirection: 'column',
                          justifyContent: 'center',
                        }}
                      >
                        {latestMessage ? (
                          <>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 2 }}>
                              <Text type="secondary" style={{ fontSize: 11 }}>
                                Tin nhắn gần nhất:
                              </Text>
                              <Text type="secondary" style={{ fontSize: 10 }}>
                                {timeAgo}
                              </Text>
                            </div>
                            <Text ellipsis style={{ fontSize: 12, color: '#262626', fontWeight: 500 }}>
                              {latestMessage.content}
                            </Text>
                          </>
                        ) : (
                          <Text style={{ fontSize: 12, color: '#e60012', fontStyle: 'italic', textAlign: 'center' }}>
                            Chưa có tin nhắn nào. Hãy gửi lời chào ngay!
                          </Text>
                        )}
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div style={{ paddingTop: 10, borderTop: '1px solid #f5f5f5', display: 'flex', gap: 8 }}>
                      <Button
                        type="primary"
                        icon={<MessageOutlined />}
                        onClick={() => handleGoToChat(conversation?.id)}
                        style={{
                          background: '#e60012',
                          borderRadius: 12,
                          flex: 1.4,
                          fontWeight: 600,
                          boxShadow: '0 2px 8px rgba(230,0,18,0.25)',
                        }}
                      >
                        Nhắn tin
                      </Button>

                      <Button
                        icon={<InfoCircleOutlined />}
                        onClick={() => setDetailUser(otherUser)}
                        style={{ borderRadius: 12, flex: 0.9 }}
                      >
                        Hồ sơ
                      </Button>

                      <Popconfirm
                        title="Hủy ghép đôi"
                        description={`Bạn có chắc chắn muốn hủy ghép đôi với ${otherUser.displayName}?`}
                        okText="Hủy ghép đôi"
                        cancelText="Giữ lại"
                        okButtonProps={{ danger: true }}
                        onConfirm={() => handleUnmatch(match.id)}
                      >
                        <Button
                          danger
                          icon={<UserDeleteOutlined />}
                          style={{ borderRadius: 12, width: 40 }}
                          aria-label="Hủy ghép đôi"
                        />
                      </Popconfirm>
                    </div>
                  </div>
                </div>
              </Col>
            );
          })}
        </Row>
      )}

      {/* Profile Detail Inspection Modal */}
      <ProfileDetailModal
        user={detailUser}
        visible={Boolean(detailUser)}
        onClose={() => setDetailUser(null)}
      />
    </div>
  );
};

export default MatchesView;
