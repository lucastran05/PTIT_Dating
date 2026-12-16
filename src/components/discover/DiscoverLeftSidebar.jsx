import React from 'react';
import { Card, Avatar, Typography, Space, Tag, Slider, Button, Divider } from 'antd';
import {
  EditOutlined,
  FilterOutlined,
  ReloadOutlined,
  EnvironmentOutlined,
} from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { FALLBACK_IMAGE } from '../../data/profiles';

const { Title, Text } = Typography;

export const DiscoverLeftSidebar = ({
  currentUser,
  filters,
  onFilterChange,
  onResetFilters,
  totalSwiped = 0,
  likedCount = 0,
  matchCount = 0,
}) => {
  const navigate = useNavigate();

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      {/* User Mini Profile & Stats */}
      <Card
        style={{
          borderRadius: 16,
          boxShadow: '0 4px 14px rgba(0,0,0,0.04)',
          border: '1px solid #f0f0f0',
        }}
        bodyStyle={{ padding: '18px 16px' }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
          <Avatar
            src={currentUser?.avatar || FALLBACK_IMAGE}
            size={52}
            style={{ border: '2px solid #e60012' }}
          />
          <div style={{ flex: 1, minWidth: 0 }}>
            <Title level={5} style={{ margin: 0 }} ellipsis>
              {currentUser?.displayName}
            </Title>
            <Text type="secondary" style={{ fontSize: 12 }} ellipsis>
              {currentUser?.occupation}
            </Text>
            <div>
              <Tag color="red" style={{ fontSize: 10, padding: '0 6px', borderRadius: 8, marginTop: 2 }}>
                <EnvironmentOutlined /> {currentUser?.currentAddress?.province}
              </Tag>
            </div>
          </div>
        </div>

        <div
          style={{
            background: '#fafafa',
            borderRadius: 10,
            padding: '10px 8px',
            marginBottom: 12,
            display: 'flex',
            justifyContent: 'space-around',
            textAlign: 'center',
          }}
        >
          <div>
            <Text type="secondary" style={{ fontSize: 11, display: 'block' }}>Đã quẹt</Text>
            <Text strong style={{ fontSize: 15, color: '#262626' }}>{totalSwiped}</Text>
          </div>
          <Divider type="vertical" style={{ height: 32 }} />
          <div>
            <Text type="secondary" style={{ fontSize: 11, display: 'block' }}>Đã thích</Text>
            <Text strong style={{ fontSize: 15, color: '#e60012' }}>{likedCount}</Text>
          </div>
          <Divider type="vertical" style={{ height: 32 }} />
          <div>
            <Text type="secondary" style={{ fontSize: 11, display: 'block' }}>Ghép đôi</Text>
            <Text strong style={{ fontSize: 15, color: '#52c41a' }}>{matchCount}</Text>
          </div>
        </div>

        <Button
          type="dashed"
          icon={<EditOutlined />}
          block
          onClick={() => navigate('/profile')}
          style={{ borderRadius: 8, fontSize: 12 }}
        >
          Chỉnh sửa hồ sơ
        </Button>
      </Card>

      {/* Quick Filters Card */}
      <Card
        title={
          <Space size={6}>
            <FilterOutlined style={{ color: '#e60012' }} />
            <span style={{ fontSize: 14 }}>Bộ lọc nhanh</span>
          </Space>
        }
        extra={
          <Button
            type="text"
            size="small"
            icon={<ReloadOutlined />}
            onClick={onResetFilters}
            style={{ fontSize: 12, color: '#8c8c8c' }}
          >
            Đặt lại
          </Button>
        }
        style={{
          borderRadius: 16,
          boxShadow: '0 4px 14px rgba(0,0,0,0.04)',
          border: '1px solid #f0f0f0',
        }}
        bodyStyle={{ padding: '14px 16px' }}
      >

        {/* Age Range Slider */}
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 2 }}>
            <Text strong style={{ fontSize: 12 }}>
              Khoảng tuổi
            </Text>
            <Text type="secondary" style={{ fontSize: 12 }}>
              {filters.ageRange?.[0] || 18} - {filters.ageRange?.[1] || 26} tuổi
            </Text>
          </div>
          <Slider
            range
            min={18}
            max={30}
            value={filters.ageRange || [18, 26]}
            onChange={(val) => onFilterChange({ ...filters, ageRange: val })}
            style={{ margin: '8px 4px 4px' }}
          />
        </div>
      </Card>
    </div>
  );
};

export default DiscoverLeftSidebar;
