import React, { useState, useMemo } from 'react';
import {
  Card,
  Typography,
  Row,
  Col,
  Avatar,
  Tag,
  Button,
  Empty,
  Spin,
  Space,
  Segmented,
  Input,
  Badge,
} from 'antd';
import {
  HeartFilled,
  HeartOutlined,
  CheckCircleFilled,
  ClockCircleOutlined,
  MessageOutlined,
  SearchOutlined,
  EnvironmentOutlined,
  CompassOutlined,
  AimOutlined,
  InfoCircleOutlined,
} from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { useLikesController } from '../../controllers/useLikesController';
import ProfileDetailModal from '../../components/profile/ProfileDetailModal';
import { FALLBACK_IMAGE } from '../../data/profiles';

const { Title, Text, Paragraph } = Typography;

export const LikesView = () => {
  const { likedProfiles, isLoading, detailUser, setDetailUser } = useLikesController();
  const navigate = useNavigate();

  const [filterType, setFilterType] = useState('all'); // 'all' | 'matched' | 'pending'
  const [searchQuery, setSearchQuery] = useState('');

  // Stats calculation
  const matchedCount = useMemo(
    () => likedProfiles.filter((p) => p.isMatched).length,
    [likedProfiles]
  );
  const pendingCount = likedProfiles.length - matchedCount;

  // Filtered profiles list
  const filteredProfiles = useMemo(() => {
    return likedProfiles.filter((p) => {
      // Tab filter
      if (filterType === 'matched' && !p.isMatched) return false;
      if (filterType === 'pending' && p.isMatched) return false;

      // Search filter
      if (searchQuery.trim()) {
        const query = searchQuery.trim().toLowerCase();
        const nameMatch = p.displayName?.toLowerCase().includes(query);
        const majorMatch = p.major?.toLowerCase().includes(query);
        const goalMatch = p.connectionGoal?.toLowerCase().includes(query);
        return nameMatch || majorMatch || goalMatch;
      }
      return true;
    });
  }, [likedProfiles, filterType, searchQuery]);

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
              background: '#fff1f0',
              color: '#e60012',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 22,
            }}
          >
            <HeartFilled />
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <Title level={3} style={{ margin: 0, fontWeight: 700, color: '#1f1f1f' }}>
                Hồ sơ đã thích
              </Title>
              <Tag
                color="error"
                style={{
                  borderRadius: 12,
                  fontWeight: 600,
                  padding: '1px 8px',
                  fontSize: 12,
                  margin: 0,
                }}
              >
                {likedProfiles.length}
              </Tag>
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
          <Input
            prefix={<SearchOutlined style={{ color: '#bfbfbf' }} />}
            placeholder="Tìm theo tên, ngành, mục tiêu..."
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
            Quẹt tiếp hồ sơ mới
          </Button>
        </div>
      </div>

      {/* Filter Tabs */}
      <div style={{ marginBottom: 20 }}>
        <Segmented
          value={filterType}
          onChange={setFilterType}
          options={[
            { label: `Tất cả (${likedProfiles.length})`, value: 'all' },
            { label: `Đã ghép đôi (${matchedCount})`, value: 'matched' },
            { label: `Chờ phản hồi (${pendingCount})`, value: 'pending' },
          ]}
          style={{ padding: 4, borderRadius: 12, background: '#f5f5f5' }}
        />
      </div>

      {/* Loading state */}
      {isLoading ? (
        <div style={{ textAlign: 'center', padding: '60px 0' }}>
          <Spin size="large" />
          <div style={{ marginTop: 12, color: '#8c8c8c', fontSize: 13 }}>Đang tải danh sách hồ sơ...</div>
        </div>
      ) : filteredProfiles.length === 0 ? (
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
                ? `Không tìm thấy hồ sơ nào khớp với "${searchQuery}"`
                : filterType === 'matched'
                  ? 'Bạn chưa có cặp đôi nào trong danh sách đã thích'
                  : 'Bạn chưa thích hồ sơ nào cả!'
            }
          >
            <Button
              type="primary"
              icon={<CompassOutlined />}
              onClick={() => navigate('/discover')}
              style={{ background: '#e60012', borderRadius: 20, marginTop: 12 }}
            >
              Khám phá sinh viên PTIT ngay
            </Button>
          </Empty>
        </div>
      ) : (
        /* Cards Grid */
        <Row gutter={[20, 24]}>
          {filteredProfiles.map((user) => (
            <Col xs={24} sm={12} md={8} key={user.id}>
              <div
                style={{
                  background: '#ffffff',
                  borderRadius: 20,
                  overflow: 'hidden',
                  boxShadow: '0 6px 20px rgba(0,0,0,0.06)',
                  border: '1px solid #f0f0f0',
                  display: 'flex',
                  flexDirection: 'column',
                  height: '100%',
                  transition: 'transform 0.2s ease, box-shadow 0.2s ease',
                  position: 'relative',
                }}
              >
                {/* Photo Header with floating tags */}
                <div style={{ height: 260, position: 'relative', overflow: 'hidden' }}>
                  <img
                    alt={user.displayName}
                    src={user.avatar || FALLBACK_IMAGE}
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

                  {/* Gradient mask at bottom of photo */}
                  <div
                    style={{
                      position: 'absolute',
                      inset: 0,
                      background: 'linear-gradient(to top, rgba(0,0,0,0.75) 0%, rgba(0,0,0,0.1) 50%, transparent 100%)',
                    }}
                  />

                  {/* Top Match Status Floating Badge */}
                  <div style={{ position: 'absolute', top: 12, left: 12 }}>
                    {user.isMatched ? (
                      <div
                        style={{
                          background: 'rgba(39, 174, 96, 0.92)',
                          backdropFilter: 'blur(4px)',
                          color: '#ffffff',
                          padding: '4px 10px',
                          borderRadius: 20,
                          fontSize: 12,
                          fontWeight: 700,
                          display: 'flex',
                          alignItems: 'center',
                          gap: 5,
                          boxShadow: '0 2px 8px rgba(0,0,0,0.2)',
                        }}
                      >
                        <CheckCircleFilled />
                      </div>
                    ) : (
                      <div
                        style={{
                          background: 'rgba(250, 140, 22, 0.92)',
                          backdropFilter: 'blur(4px)',
                          color: '#ffffff',
                          padding: '4px 10px',
                          borderRadius: 20,
                          fontSize: 12,
                          fontWeight: 600,
                          display: 'flex',
                          alignItems: 'center',
                          gap: 5,
                          boxShadow: '0 2px 8px rgba(0,0,0,0.2)',
                        }}
                      >
                        <ClockCircleOutlined />
                      </div>
                    )}
                  </div>

                  {/* Top Right Quick Goal Tag */}
                  <div style={{ position: 'absolute', top: 12, right: 12 }}>
                    <Tag
                      color="magenta"
                      icon={<AimOutlined />}
                      style={{
                        borderRadius: 12,
                        padding: '2px 8px',
                        fontSize: 11,
                        backdropFilter: 'blur(4px)',
                        margin: 0,
                      }}
                    >
                      {user.connectionGoal}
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
                      {user.displayName}, <span style={{ fontWeight: 400 }}>{user.age}</span>
                    </Title>
                    <Text style={{ color: 'rgba(255,255,255,0.9)', fontSize: 12, display: 'block', marginTop: 2 }}>
                      {user.major} • {user.cohort}
                    </Text>
                  </div>
                </div>

                {/* Card Content Body */}
                <div style={{ padding: '14px 16px', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                  <div>
                    {/* Quick Attribute Badges */}
                    <Space size={4} wrap style={{ marginBottom: 10 }}>
                      <Tag color="red" icon={<EnvironmentOutlined />} style={{ borderRadius: 8, fontSize: 11, margin: 0 }}>
                        {user.campus}
                      </Tag>
                      {user.zodiac && (
                        <Tag color="purple" style={{ borderRadius: 8, fontSize: 11, margin: 0 }}>
                          {user.zodiac.split(' ')[0]}
                        </Tag>
                      )}
                      {user.mbti && (
                        <Tag color="gold" style={{ borderRadius: 8, fontSize: 11, margin: 0 }}>
                          {user.mbti.split(' ')[0]}
                        </Tag>
                      )}
                    </Space>

                    {/* Bio excerpt */}
                    <Paragraph
                      ellipsis={{ rows: 2 }}
                      style={{
                        fontSize: 13,
                        color: '#555555',
                        fontStyle: 'italic',
                        marginBottom: 12,
                        minHeight: 38,
                      }}
                    >
                      "{user.bio}"
                    </Paragraph>
                  </div>

                  {/* Action Buttons */}
                  <div style={{ paddingTop: 10, borderTop: '1px solid #f5f5f5', display: 'flex', gap: 8 }}>
                    <Button
                      icon={<InfoCircleOutlined />}
                      onClick={() => setDetailUser(user)}
                      style={{ borderRadius: 12, flex: 1, fontSize: 13 }}
                    >
                    </Button>

                    {user.isMatched ? (
                      <Button
                        type="primary"
                        icon={<MessageOutlined />}
                        onClick={() => {
                          if (user.conversationId) {
                            navigate(`/chat?conv=${user.conversationId}`);
                          } else {
                            navigate('/chat');
                          }
                        }}
                        style={{
                          background: '#e60012',
                          borderRadius: 12,
                          flex: 1.2,
                          fontWeight: 600,
                          boxShadow: '0 2px 8px rgba(230,0,18,0.2)',
                        }}
                      >
                        Nhắn tin
                      </Button>
                    ) : (
                      <Button
                        disabled
                        style={{
                          borderRadius: 12,
                          flex: 1.2,
                          fontSize: 12,
                          color: '#bfbfbf',
                        }}
                      >
                        Chờ thích lại
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            </Col>
          ))}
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

export default LikesView;
