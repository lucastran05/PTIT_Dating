import React from 'react';
import { Typography, Button, Space, Empty, Spin, Badge, Tooltip, Row, Col } from 'antd';
import {
  HeartFilled,
  CloseOutlined,
  FilterOutlined,
  InfoCircleOutlined,
  ReloadOutlined,
  FireOutlined,
} from '@ant-design/icons';
import { useDiscoverController } from '../../controllers/useDiscoverController';
import ProfileCard from '../../components/profile/ProfileCard';
import ProfileDetailModal from '../../components/profile/ProfileDetailModal';
import FilterDrawer from '../../components/profile/FilterDrawer';
import MatchModal from '../../components/profile/MatchModal';
import DiscoverLeftSidebar from '../../components/discover/DiscoverLeftSidebar';
import DiscoverRightSidebar from '../../components/discover/DiscoverRightSidebar';

const { Title, Text } = Typography;

export const DiscoverView = () => {
  const {
    currentUser,
    currentProfile,
    remainingCount,
    isLoading,
    detailUser,
    isFilterOpen,
    filters,
    setFilters,
    stats,
    recentMatches,
    availableInterests,
    newMatchData,
    dragOffset,
    isDragging,
    isSwipingLock,
    handleSwipe,
    handlePointerDown,
    handlePointerMove,
    handlePointerUp,
    handlePointerCancel,
    handleOpenDetail,
    handleCloseDetail,
    handleBlockUser,
    setIsFilterOpen,
    handleApplyFilters,
    handleResetFilters,
    handleCloseMatchModal,
    reloadProfiles,
  } = useDiscoverController();

  const hasActiveFilters =
    filters.campus !== 'all' ||
    (filters.area && filters.area !== 'all') ||
    (filters.maxDistance && filters.maxDistance < 15) ||
    filters.connectionGoal !== 'all' ||
    (filters.interests && filters.interests.length > 0) ||
    filters.ageRange[0] !== 18 ||
    filters.ageRange[1] !== 26;

  return (
    <div style={{ maxWidth: 1280, margin: '0 auto', width: '100%', padding: '24px 16px' }}>
      <Row gutter={[24, 24]} justify="center" align="top">
        {/* Left Column (Desktop): Mini Profile & Quick Filters */}
        <Col xs={0} lg={7} xl={6}>
          <DiscoverLeftSidebar
            currentUser={currentUser}
            filters={filters}
            onFilterChange={setFilters}
            onResetFilters={handleResetFilters}
            totalSwiped={stats.totalSwiped}
            likedCount={stats.likedCount}
            matchCount={stats.matchCount}
          />
        </Col>

        {/* Center Column: Interactive Profile Swipe Card */}
        <Col xs={24} lg={10} xl={12}>
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              width: '100%',
              maxWidth: 420,
              margin: '0 auto',
            }}
          >
            {/* Header bar */}
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                width: '100%',
                marginBottom: 16,
              }}
            >
              <Space align="center">
                <FireOutlined style={{ color: '#e60012', fontSize: 20 }} />
                <Title level={4} style={{ margin: 0 }}>
                  Khám phá bạn mới
                </Title>
              </Space>

              <Space size={8}>

                <Badge dot={hasActiveFilters} offset={[-4, 4]}>
                  <Button
                    icon={<FilterOutlined />}
                    onClick={() => setIsFilterOpen(true)}
                    style={{ borderRadius: 20 }}
                  >
                    Bộ lọc
                  </Button>
                </Badge>
              </Space>
            </div>

            {/* Main card or loading/empty state */}
            <div
              style={{
                width: '100%',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                minHeight: 520,
                justifyContent: 'center',
              }}
            >
              {isLoading ? (
                <div style={{ textAlign: 'center' }}>
                  <Spin size="large" />
                  <div style={{ marginTop: 12, color: '#8c8c8c', fontSize: 13 }}>Đang tìm kiếm hồ sơ phù hợp...</div>
                </div>
              ) : currentProfile ? (
                <>
                  <ProfileCard
                    profile={currentProfile}
                    dragOffset={dragOffset}
                    isDragging={isDragging}
                    onPointerDown={handlePointerDown}
                    onPointerMove={handlePointerMove}
                    onPointerUp={handlePointerUp}
                    onPointerCancel={handlePointerCancel}
                    onOpenDetail={handleOpenDetail}
                  />

                  {/* Action Buttons */}
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'center',
                      alignItems: 'center',
                      gap: 20,
                      marginTop: 20,
                      width: '100%',
                    }}
                  >
                    <Tooltip title="Bỏ qua (Kéo trái hoặc phím ← / A)">
                      <Button
                        shape="circle"
                        size="large"
                        icon={<CloseOutlined style={{ fontSize: 22, color: '#8c8c8c' }} />}
                        onClick={() => handleSwipe('pass')}
                        disabled={isSwipingLock}
                        style={{
                          width: 56,
                          height: 56,
                          boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                        aria-label="Bỏ qua hồ sơ"
                      />
                    </Tooltip>

                    <Tooltip title="Xem chi tiết (Phím Space hoặc I)">
                      <Button
                        shape="circle"
                        size="middle"
                        icon={<InfoCircleOutlined style={{ fontSize: 18, color: '#1890ff' }} />}
                        onClick={() => handleOpenDetail(currentProfile)}
                        style={{
                          width: 44,
                          height: 44,
                          boxShadow: '0 4px 10px rgba(0,0,0,0.06)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                        aria-label="Xem chi tiết"
                      />
                    </Tooltip>

                    <Tooltip title="Thích (Kéo phải hoặc phím → / D)">
                      <Button
                        shape="circle"
                        type="primary"
                        danger
                        size="large"
                        icon={<HeartFilled style={{ fontSize: 24, color: '#ffffff' }} />}
                        onClick={() => handleSwipe('like')}
                        disabled={isSwipingLock}
                        style={{
                          width: 56,
                          height: 56,
                          background: 'linear-gradient(135deg, #e60012 0%, #ff4d4f 100%)',
                          boxShadow: '0 6px 16px rgba(230, 0, 18, 0.35)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          border: 'none',
                        }}
                        aria-label="Thích hồ sơ"
                      />
                    </Tooltip>
                  </div>
                </>
              ) : (
                <div
                  style={{
                    textAlign: 'center',
                    padding: '40px 24px',
                    background: '#ffffff',
                    borderRadius: 20,
                    boxShadow: '0 4px 20px rgba(0,0,0,0.04)',
                    width: '100%',
                    maxWidth: 380,
                  }}
                >
                  <Empty
                    image={Empty.PRESENTED_IMAGE_SIMPLE}
                    description={
                      <div>
                        <Title level={4} style={{ color: '#595959', marginBottom: 6 }}>
                          Đã xem hết hồ sơ!
                        </Title>
                        <Text type="secondary" style={{ fontSize: 13 }}>
                          {hasActiveFilters
                            ? 'Không có sinh viên nào khớp với bộ lọc hiện tại.'
                            : 'Bạn đã duyệt qua toàn bộ hồ sơ.'}
                        </Text>
                      </div>
                    }
                  >
                    <Space direction="vertical" style={{ width: '100%', marginTop: 12 }}>
                      {hasActiveFilters && (
                        <Button
                          type="primary"
                          icon={<ReloadOutlined />}
                          onClick={handleResetFilters}
                          style={{ background: '#e60012', borderRadius: 10 }}
                        >
                          Xóa bộ lọc để xem thêm
                        </Button>
                      )}
                      <Button onClick={() => setIsFilterOpen(true)} style={{ borderRadius: 10 }}>
                        Chỉnh sửa bộ lọc
                      </Button>
                    </Space>
                  </Empty>
                </div>
              )}
            </div>
          </div>
        </Col>

        {/* Right Column (Desktop): Recent Matches & PTIT Dating Tips */}
        <Col xs={0} lg={7} xl={6}>
          <DiscoverRightSidebar recentMatches={recentMatches} />
        </Col>
      </Row>

      {/* Detail Modal */}
      <ProfileDetailModal
        user={detailUser}
        visible={Boolean(detailUser)}
        onClose={handleCloseDetail}
        onBlock={handleBlockUser}
      />

      {/* Filter Drawer */}
      <FilterDrawer
        visible={isFilterOpen}
        onClose={() => setIsFilterOpen(false)}
        initialFilters={filters}
        availableInterests={availableInterests}
        onApply={handleApplyFilters}
        onReset={handleResetFilters}
      />

      {/* Mutual Match Celebration Modal */}
      <MatchModal data={newMatchData} onClose={handleCloseMatchModal} />
    </div>
  );
};

export default DiscoverView;
