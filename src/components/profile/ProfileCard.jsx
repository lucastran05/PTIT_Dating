import React from 'react';
import { Card, Typography, Tag, Space, Button } from 'antd';
import {
  EnvironmentOutlined,
  InfoCircleOutlined,
  HeartFilled,
  CloseOutlined,
  AimOutlined,
  TeamOutlined,
  HomeOutlined,
} from '@ant-design/icons';
import { FALLBACK_IMAGE } from '../../data/profiles';

const { Title, Text, Paragraph } = Typography;

export const ProfileCard = ({
  profile,
  dragOffset = { x: 0, y: 0 },
  isDragging = false,
  onPointerDown,
  onPointerMove,
  onPointerUp,
  onPointerCancel,
  onOpenDetail,
}) => {
  if (!profile) return null;

  const { displayName, age, major, cohort, campus, bio, interests, connectionGoal, avatar } =
    profile;

  // Calculate card transform and opacity of swipe action stamps
  const rotateDeg = dragOffset.x * 0.07;
  const isMoving = Math.abs(dragOffset.x) > 15;
  const likeOpacity = dragOffset.x > 20 ? Math.min(1, (dragOffset.x - 20) / 70) : 0;
  const passOpacity = dragOffset.x < -20 ? Math.min(1, (-dragOffset.x - 20) / 70) : 0;

  const cardStyle = {
    width: '100%',
    maxWidth: 390,
    borderRadius: 20,
    overflow: 'hidden',
    boxShadow: isDragging
      ? '0 20px 35px rgba(230, 0, 18, 0.2)'
      : '0 10px 30px rgba(0, 0, 0, 0.08)',
    transform: `translate3d(${dragOffset.x}px, ${dragOffset.y}px, 0) rotate(${rotateDeg}deg)`,
    transition: isDragging ? 'none' : 'transform 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
    touchAction: 'pan-y',
    cursor: isDragging ? 'grabbing' : 'grab',
    userSelect: 'none',
    position: 'relative',
    background: '#ffffff',
  };

  return (
    <div
      style={{ width: '100%', maxWidth: 390, position: 'relative' }}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerCancel}
    >
      <Card
        hoverable={false}
        bodyStyle={{ padding: '16px 20px' }}
        style={cardStyle}
        cover={
          <div style={{ position: 'relative', height: 380, width: '100%', overflow: 'hidden' }}>
            <img
              alt={displayName}
              src={avatar}
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = FALLBACK_IMAGE;
              }}
              draggable={false}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                pointerEvents: 'none',
              }}
            />
            {/* Gradient overlay on image bottom */}
            <div
              style={{
                position: 'absolute',
                left: 0,
                right: 0,
                bottom: 0,
                height: 120,
                background: 'linear-gradient(to top, rgba(0,0,0,0.7) 0%, transparent 100%)',
                pointerEvents: 'none',
              }}
            />

            {/* In-image text badges */}
            <div
              style={{
                position: 'absolute',
                bottom: 12,
                left: 16,
                right: 16,
                pointerEvents: 'none',
              }}
            >
              <Title level={3} style={{ color: '#fff', margin: 0, textShadow: '0 2px 4px rgba(0,0,0,0.5)' }}>
                {displayName}, <span style={{ fontWeight: 400 }}>{age}</span>
              </Title>
              <Space split={<span style={{ color: '#ddd' }}>•</span>} style={{ color: '#fff', fontSize: 13 }}>
                <span>{major}</span>
                <span>{cohort}</span>
                <span>{campus}</span>
              </Space>
            </div>

            {/* Like Stamp Badge */}
            <div
              style={{
                position: 'absolute',
                top: 24,
                left: 20,
                border: '4px solid #52c41a',
                color: '#52c41a',
                padding: '4px 14px',
                borderRadius: 8,
                fontSize: 22,
                fontWeight: 800,
                transform: 'rotate(-15deg)',
                opacity: likeOpacity,
                pointerEvents: 'none',
                background: 'rgba(255, 255, 255, 0.85)',
                display: 'flex',
                alignItems: 'center',
                gap: 6,
              }}
            >
              <span>THÍCH</span>
              <HeartFilled />
            </div>

            {/* Pass Stamp Badge */}
            <div
              style={{
                position: 'absolute',
                top: 24,
                right: 20,
                border: '4px solid #ff4d4f',
                color: '#ff4d4f',
                padding: '4px 14px',
                borderRadius: 8,
                fontSize: 22,
                fontWeight: 800,
                transform: 'rotate(15deg)',
                opacity: passOpacity,
                pointerEvents: 'none',
                background: 'rgba(255, 255, 255, 0.85)',
                display: 'flex',
                alignItems: 'center',
                gap: 6,
              }}
            >
              <span>BỎ QUA</span>
              <CloseOutlined />
            </div>
          </div>
        }
      >
        {/* Goal & Quick Attributes */}
        <div style={{ marginBottom: 10, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Space size={4} wrap>
            <Tag color="magenta" icon={<AimOutlined />} style={{ borderRadius: 12, padding: '2px 8px', fontSize: 11 }}>
              {connectionGoal}
            </Tag>
            {profile.zodiac && (
              <Tag color="purple" style={{ borderRadius: 12, padding: '2px 8px', fontSize: 11 }}>
                {profile.zodiac.split(' ')[0]}
              </Tag>
            )}
            {profile.mbti && (
              <Tag color="gold" style={{ borderRadius: 12, padding: '2px 8px', fontSize: 11 }}>
                {profile.mbti.split(' ')[0]}
              </Tag>
            )}
          </Space>
          <Button
            type="text"
            icon={<InfoCircleOutlined />}
            size="small"
            style={{ color: '#e60012', fontWeight: 600, padding: '0 4px' }}
            onClick={(e) => {
              e.stopPropagation();
              onOpenDetail(profile);
            }}
          >
            Chi tiết
          </Button>
        </div>

        {/* Regional & Hometown proximity badges */}
        {(profile.regionalMatch?.isClose || profile.isSameHometown) && (
          <div style={{ marginBottom: 8, display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            {profile.regionalMatch?.isClose && (
              <Tag
                color={profile.regionalMatch.color}
                style={{ borderRadius: 10, fontSize: 11, fontWeight: 600, margin: 0 }}
              >
                <EnvironmentOutlined style={{ marginRight: 4 }} />
                {profile.regionalMatch.label}
              </Tag>
            )}
            {profile.isSameHometown && (
              <Tag
                color="cyan"
                style={{ borderRadius: 10, fontSize: 11, fontWeight: 600, margin: 0 }}
              >
                <TeamOutlined style={{ marginRight: 4 }} />
                Đồng hương {profile.hometown}
              </Tag>
            )}
          </div>
        )}

        {/* Current Living Location & Hometown with privacy */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 4,
            marginBottom: 10,
            background: '#fafafa',
            padding: '6px 10px',
            borderRadius: 10,
            border: '1px solid #f0f0f0',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12 }}>
            <EnvironmentOutlined style={{ color: '#e60012', fontSize: 13 }} />
            <Text ellipsis style={{ fontSize: 12, color: '#333', flex: 1 }}>
              <span style={{ color: '#888' }}>Nơi ở hiện tại: </span>
              <strong>
                {profile.currentAddress?.ward
                  ? (profile.currentAddress.district
                    ? `${profile.currentAddress.ward}, ${profile.currentAddress.district}`
                    : `${profile.currentAddress.ward}, ${profile.currentAddress.province || ''}`)
                  : profile.location?.area || 'Gần cơ sở PTIT'}
              </strong>
            </Text>
            {!profile.location?.hideExact && profile.location?.distance && (
              <span style={{ color: '#888', fontSize: 11, whiteSpace: 'nowrap' }}>
                ~{profile.location.distance} km
              </span>
            )}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: 11, color: '#666' }}>
            <span>
              <HomeOutlined style={{ color: '#1677ff', marginRight: 4 }} />
              Quê quán: <strong style={{ color: '#444' }}>{profile.hometown || 'Chưa cập nhật'}</strong>
            </span>
            {profile.currentAddress?.province && (
              <span style={{ color: '#888', fontSize: 11 }}>{profile.currentAddress.province}</span>
            )}
          </div>
        </div>

        {/* Bio */}
        <Paragraph
          ellipsis={{ rows: 2 }}
          style={{
            color: '#555',
            fontStyle: 'italic',
            marginBottom: 12,
            minHeight: 44,
          }}
        >
          "{bio}"
        </Paragraph>

        {/* Interests */}
        <Space wrap size={[4, 6]}>
          {(interests || []).slice(0, 4).map((h, i) => (
            <Tag key={i} color="red" style={{ borderRadius: 12, fontSize: 12 }}>
              {h}
            </Tag>
          ))}
          {(interests || []).length > 4 && (
            <Tag style={{ borderRadius: 12, fontSize: 12 }}>+{(interests || []).length - 4}</Tag>
          )}
        </Space>
      </Card>
    </div>
  );
};

export default ProfileCard;
