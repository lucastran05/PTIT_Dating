import { Button, Empty, Spin, Badge, Tooltip } from 'antd';
import { SlidersOutlined, UndoOutlined } from '@ant-design/icons';
import './Discover.css';
import { useDiscoverController } from '../../controllers/useDiscoverController';
import ProfileCard from '../../components/profile/ProfileCard';
import ProfileDetailModal from '../../components/profile/ProfileDetailModal';
import FilterDrawer from '../../components/profile/FilterDrawer';
import MatchModal from '../../components/profile/MatchModal';
export const DiscoverView = () => {
  const {
    currentProfile,
    nextProfile,
    isLoading,
    detailUser,
    isFilterOpen,
    filters,
    availableInterests,
    newMatchData,
    dragOffset,
    isDragging,
    isSwipingLock,
    exitDirection,
    canUndo,
    handleSwipe,
    handleUndoSwipe,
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
  } = useDiscoverController();

  const hasActiveFilters =
    ['area', 'connectionGoal', 'regionalScope', 'addressProvince', 'addressWard']
      .some(key => filters[key] && filters[key] !== 'all') ||
    filters.sortByProximity === false ||
    (filters.maxDistance != null && filters.maxDistance !== 20) ||
    (filters.interests && filters.interests.length > 0) ||
    filters.ageRange[0] !== 18 ||
    filters.ageRange[1] !== 120;

  const dragProgress = exitDirection
    ? 1
    : Math.min(1, Math.abs(dragOffset.x) / 140);

  return (
    <section className="discover">
      <div className="discover-hero">
        <div className="discover-actions">
          <Tooltip title={canUndo ? 'Hoàn tác lượt vừa chọn (Z)' : 'Chưa có lượt để hoàn tác'}>
            <Button
              shape="round"
              icon={<UndoOutlined />}
              onClick={handleUndoSwipe}
              disabled={!canUndo || isSwipingLock}
              aria-label="Hoàn tác lượt vừa chọn"
            >
              Hoàn tác
            </Button>
          </Tooltip>
          <Badge dot={!!hasActiveFilters}>
            <Button
              shape="round"
              icon={<SlidersOutlined />}
              onClick={() => setIsFilterOpen(true)}
              aria-label="Mở bộ lọc hồ sơ"
            >
              Bộ lọc
            </Button>
          </Badge>
        </div>
        <div className="quick-filters" role="group" aria-label="Lọc theo nơi ở">
          {[
            { label: 'Tất cả', addressProvince: 'all' },
            { label: 'Hà Nội', addressProvince: 'Hà Nội' },
            { label: 'TP.HCM', addressProvince: 'Hồ Chí Minh' },
          ].map((item) => {
            const isActive = filters.addressProvince === item.addressProvince;
            return (
              <button
                key={item.addressProvince}
                type="button"
                className={`quick-filter-pill ${isActive ? 'active' : ''}`}
                aria-pressed={isActive}
                onClick={() => handleApplyFilters({ ...filters, addressWard: 'all', addressProvince: item.addressProvince })}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>
      {isLoading ? (
        <div className="deck-state"><Spin size="large" /></div>
      ) : currentProfile ? (
        <div className="deck-stage">
          {nextProfile && (
            <ProfileCard
              key={nextProfile.id}
              profile={nextProfile}
              isBackground
              dragProgress={dragProgress}
            />
          )}
          <ProfileCard
            key={currentProfile.id}
            profile={currentProfile}
            dragOffset={dragOffset}
            isDragging={isDragging}
            exitDirection={exitDirection}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerCancel}
            onOpenDetail={handleOpenDetail}
            onSwipe={handleSwipe}
            locked={isSwipingLock}
          />
        </div>
      ) : (
        <div className="deck-state">
          <Empty description={hasActiveFilters ? 'Chưa có hồ sơ phù hợp với bộ lọc.' : 'Chưa có hồ sơ mới. Hãy quay lại sau.'}>
            {hasActiveFilters && <Button type="primary" onClick={handleResetFilters}>Xóa bộ lọc</Button>}
            <Button onClick={() => setIsFilterOpen(true)}>Chỉnh bộ lọc</Button>
          </Empty>
        </div>
      )}
      <div className="kbd-hints" aria-hidden="true">
        <span><kbd>←</kbd> Bỏ qua</span>
        <span><kbd>→</kbd> Thích</span>
        <span><kbd>I</kbd> Xem hồ sơ</span>
        <span><kbd>Z</kbd> Hoàn tác</span>
        <span><kbd>F</kbd> Bộ lọc</span>
      </div>


      {/* Detail Modal */}
      <ProfileDetailModal
        user={detailUser}
        visible={Boolean(detailUser)}
        onClose={handleCloseDetail}
        onBlock={handleBlockUser}
        onSwipe={(action) => {
          handleCloseDetail();
          handleSwipe(action);
        }}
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
    </section>
  );
};

export default DiscoverView;
