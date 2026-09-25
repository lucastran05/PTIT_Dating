import { Modal, Typography, Space, Tag, Button, Row, Col, Popconfirm } from 'antd';
import {
  BookOutlined,
  EnvironmentOutlined,
  SmileOutlined,
  HeartOutlined,
  StopOutlined,
  SafetyCertificateOutlined,
  UserOutlined,
  HomeOutlined,
  TeamOutlined,
} from '@ant-design/icons';
import { FALLBACK_IMAGE } from '../../data/profiles';

const { Title, Text, Paragraph } = Typography;

export const ProfileDetailModal = ({ user, visible, onClose, onBlock }) => {
  if (!user) return null;

  return (
    <Modal
      open={visible}
      onCancel={onClose}
      footer={[
        onBlock && (
          <Popconfirm
            key="block"
            title="Chặn người này?"
            description="Bạn sẽ không thể tìm thấy hoặc nhận tin nhắn từ người này nữa."
            okText="Chặn"
            cancelText="Hủy"
            okButtonProps={{ danger: true }}
            onConfirm={() => {
              onBlock(user.id);
              onClose();
            }}
          >
            <Button danger icon={<StopOutlined />}>
              Chặn người này
            </Button>
          </Popconfirm>
        ),
        <Button key="close" type="primary" onClick={onClose} style={{ background: '#e60012' }}>
          Đóng
        </Button>,
      ].filter(Boolean)}
      width={720}
      centered
      destroyOnClose
      bodyStyle={{ padding: '20px 8px 12px' }}
    >
      <Row gutter={[20, 20]} align="stretch">
        {/* Left Column: Profile Photo */}
        <Col xs={24} md={10}>
          <div
            style={{
              height: '100%',
              minHeight: 360,
              maxHeight: 460,
              borderRadius: 16,
              overflow: 'hidden',
              boxShadow: '0 6px 18px rgba(0,0,0,0.08)',
              position: 'relative',
              background: '#f5f5f5',
            }}
          >
            <img
              src={user.avatar || FALLBACK_IMAGE}
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = FALLBACK_IMAGE;
              }}
              alt={user.displayName}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                display: 'block',
              }}
            />
          </div>
        </Col>

        {/* Right Column: Profile Information */}
        <Col xs={24} md={14}>
          <div style={{ display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'space-between' }}>
            <div>
              {/* Header: Name and Age */}
              <div style={{ marginBottom: 12 }}>
                <Title level={3} style={{ margin: 0, color: '#1f1f1f' }}>
                  {user.displayName},{' '}
                  <Text type="secondary" style={{ fontWeight: 400, fontSize: 20 }}>
                    {user.age} tuổi
                  </Text>
                </Title>

                <Space size={6} wrap style={{ marginTop: 6 }}>
                  <Tag color="red" icon={<UserOutlined />} style={{ borderRadius: 10 }}>
                    Khóa {user.cohort}
                  </Tag>
                  <Tag color="blue" icon={<EnvironmentOutlined />} style={{ borderRadius: 10 }}>
                    {user.campus}
                  </Tag>
                  {user.gender && (
                    <Tag color="geekblue" style={{ borderRadius: 10 }}>
                      {user.gender} {user.height ? `• ${user.height}cm` : ''}
                    </Tag>
                  )}
                  {user.hometown && (
                    <Tag color="cyan" style={{ borderRadius: 10 }}>
                      <HomeOutlined style={{ marginRight: 4 }} />
                      Quê: {user.hometown}
                    </Tag>
                  )}
                  {user.regionalMatch?.isClose && (
                    <Tag color={user.regionalMatch.color} style={{ borderRadius: 10, fontWeight: 600 }}>
                      <EnvironmentOutlined style={{ marginRight: 4 }} />
                      {user.regionalMatch.label}
                    </Tag>
                  )}
                  {user.isSameHometown && (
                    <Tag color="magenta" style={{ borderRadius: 10, fontWeight: 600 }}>
                      <TeamOutlined style={{ marginRight: 4 }} />
                      Đồng hương PTIT
                    </Tag>
                  )}
                  {user.zodiac && (
                    <Tag color="purple" style={{ borderRadius: 10 }}>
                      {user.zodiac.split(' ')[0]}
                    </Tag>
                  )}
                  {user.mbti && (
                    <Tag color="gold" style={{ borderRadius: 10 }}>
                      {user.mbti.split(' ')[0]}
                    </Tag>
                  )}
                  <Tag color="magenta" icon={<HeartOutlined />} style={{ borderRadius: 10 }}>
                    {user.connectionGoal}
                  </Tag>
                </Space>
              </div>

              {/* Dating Prompt if present */}
              {user.datingPrompt && (
                <div
                  style={{
                    background: '#fff2f0',
                    border: '1px solid #ffccc7',
                    borderRadius: 10,
                    padding: '8px 12px',
                    marginBottom: 12,
                  }}
                >
                  <Text strong style={{ fontSize: 12, color: '#cf1322', display: 'block' }}>
                    <HeartOutlined style={{ marginRight: 6 }} /> Lời mở đầu hẹn hò:
                  </Text>
                  <Text style={{ fontSize: 13, color: '#262626', fontStyle: 'italic' }}>
                    "{user.datingPrompt}"
                  </Text>
                </div>
              )}

              {/* Major details */}
              <div
                style={{
                  background: '#fafafa',
                  padding: '10px 14px',
                  borderRadius: 10,
                  marginBottom: 10,
                  border: '1px solid #f0f0f0',
                }}
              >
                <Space align="center">
                  <BookOutlined style={{ color: '#e60012', fontSize: 16 }} />
                  <div>
                    <Text type="secondary" style={{ fontSize: 11, display: 'block' }}>
                      Ngành đào tạo
                    </Text>
                    <Text strong style={{ fontSize: 13 }}>
                      {user.major}
                    </Text>
                  </div>
                </Space>
              </div>

              {/* 3-Level Current Residence Details with Privacy */}
              <div
                style={{
                  background: '#f6ffed',
                  border: '1px solid #d9f7be',
                  padding: '10px 14px',
                  borderRadius: 10,
                  marginBottom: 14,
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 4 }}>
                  <Space align="center">
                    <EnvironmentOutlined style={{ color: '#52c41a', fontSize: 16 }} />
                    <Text type="secondary" style={{ fontSize: 11 }}>
                      Nơi ở hiện tại (Địa chỉ 2 cấp theo chuẩn VietMap)
                    </Text>
                  </Space>
                  <Tag color="green" icon={<SafetyCertificateOutlined />} style={{ borderRadius: 8, fontSize: 11 }}>
                    Vị trí tương đối
                  </Tag>
                </div>
                <div style={{ paddingLeft: 22 }}>
                  <Text strong style={{ fontSize: 13, color: '#262626', display: 'block' }}>
                    {user.currentAddress?.ward
                      ? (user.currentAddress.district
                          ? `${user.currentAddress.ward}, ${user.currentAddress.district}, ${user.currentAddress.province}`
                          : `${user.currentAddress.ward}, ${user.currentAddress.province}`)
                      : user.location?.area || 'Quanh Học viện PTIT'}
                  </Text>
                  <div style={{ display: 'flex', gap: 12, marginTop: 2, fontSize: 12, color: '#666' }}>
                    <span>
                      <HomeOutlined style={{ color: '#1677ff', marginRight: 4 }} />
                      Quê gốc: <strong>{user.hometown || 'Chưa cập nhật'}</strong>
                    </span>
                    {user.location?.distance && (
                      <span>Cách vị trí: ~{user.location.distance} km</span>
                    )}
                  </div>
                </div>
              </div>

              {/* Bio */}
              <div style={{ marginBottom: 14 }}>
                <Text strong style={{ fontSize: 13, color: '#595959', display: 'block', marginBottom: 4 }}>
                  Giới thiệu bản thân:
                </Text>
                <Paragraph
                  style={{
                    fontStyle: 'italic',
                    color: '#444',
                    background: '#fff9f9',
                    padding: '10px 14px',
                    borderRadius: 10,
                    border: '1px solid #ffe8e8',
                    margin: 0,
                    fontSize: 13,
                    lineHeight: 1.6,
                  }}
                >
                  "{user.bio}"
                </Paragraph>
              </div>

              {/* Interests */}
              <div>
                <Space size={6} style={{ marginBottom: 8 }}>
                  <SmileOutlined style={{ color: '#e60012' }} />
                  <Text strong style={{ fontSize: 13, color: '#595959' }}>
                    Sở thích & Phong cách sống:
                  </Text>
                </Space>
                <Space wrap size={[6, 8]}>
                  {(user.interests || []).map((interest, idx) => (
                    <Tag
                      key={idx}
                      color="volcano"
                      style={{
                        padding: '3px 10px',
                        fontSize: 12,
                        borderRadius: 16,
                      }}
                    >
                      {typeof interest === 'string' ? interest : (interest?.name || '')}
                    </Tag>
                  ))}
                </Space>
              </div>
            </div>
          </div>
        </Col>
      </Row>
    </Modal>
  );
};

export default ProfileDetailModal;
