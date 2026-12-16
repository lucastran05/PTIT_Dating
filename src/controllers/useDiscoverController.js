import { message } from 'antd';
import { useState, useEffect, useRef, useCallback } from 'react';
import { useAuth } from '../context/AuthContext';
import { api } from '../services/api';

const SWIPE_THRESHOLD = 90; // pixels to trigger swipe

export const useDiscoverController = () => {
  const { currentUser, refreshGlobalData } = useAuth();

  const [discoverProfiles, setDiscoverProfiles] = useState([]);
  const currentProfile = discoverProfiles.length > 0 ? discoverProfiles[0] : null;
  const nextProfile = discoverProfiles.length > 1 ? discoverProfiles[1] : null;
  const [availableInterests, setAvailableInterests] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [detailUser, setDetailUser] = useState(null);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [newMatchData, setNewMatchData] = useState(null);

  // Filters state
  const defaultFilters = {
    ageRange: [18, 120],
    addressProvince: 'all',
    area: 'all',
    maxDistance: 20,
    interests: [],
    connectionGoal: 'all',
  };
  const [filters, setFilters] = useState(defaultFilters);

  // Gesture & animation lock state
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [isSwipingLock, setIsSwipingLock] = useState(false);
  const [exitDirection, setExitDirection] = useState(null); // 'like' | 'pass' | null
  const [lastSwiped, setLastSwiped] = useState(null); // { profile, action, matched }
  const dragStartRef = useRef({ x: 0, y: 0 });
  const hasDraggedRef = useRef(false);

  const [stats, setStats] = useState({ totalSwiped: 0, likedCount: 0, matchCount: 0 });


  // Load profiles adhering to filters and exclusions
  const requestVersion = useRef(0);
  const loadProfiles = useCallback(async () => {
    const version = ++requestVersion.current;
    if (!currentUser) return;
    try {
      setIsLoading(true);
      const [result,interests] = await Promise.all([api('/discover','POST',filters),api('/interests')]);
      if (version !== requestVersion.current) return;
      setDiscoverProfiles(result.profiles);
      setAvailableInterests(interests);
      setStats(result.stats);
    } catch (err) {
      message.error(err.message);
      console.error('[useDiscoverController] Error loading discover profiles:', err);
    } finally {
      if (version === requestVersion.current) setIsLoading(false);
    }
  }, [currentUser, filters]);

  useEffect(() => {
    loadProfiles();
  }, [loadProfiles]);

  /**
   * Unified swipe business handler with fly-out animation
   */
  const handleSwipe = useCallback(
    async (action) => {
      if (!currentUser || !currentProfile || isSwipingLock) return;

      setIsSwipingLock(true);
      setIsDragging(false);
      const targetUser = currentProfile;
      const prefersReducedMotion =
        typeof window !== 'undefined' &&
        window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

      setExitDirection(action);
      if (!prefersReducedMotion) {
        await new Promise((resolve) => setTimeout(resolve, 210));
      }

      let didMatch = false;

      try {
        const pair = await api('/swipes','POST',{ target:targetUser.id, action });
        didMatch = Boolean(pair);
        if (pair) setNewMatchData({...pair,user1:currentUser});

        // Advance to next profile & store undoable state
        setDiscoverProfiles((prev) => prev.slice(1));
        setLastSwiped({ profile: targetUser, action, matched: didMatch });
        setStats((prev) => ({
          ...prev,
          totalSwiped: prev.totalSwiped + 1,
          likedCount: action === 'like' ? prev.likedCount + 1 : prev.likedCount,
          matchCount: didMatch ? prev.matchCount + 1 : prev.matchCount,
        }));
        refreshGlobalData();
      } catch (err) {
        message.error(err.message);
        console.error('[useDiscoverController] Error performing swipe:', err);
      } finally {
        setExitDirection(null);
        setDragOffset({ x: 0, y: 0 });
        setIsDragging(false);
        setTimeout(() => {
          setIsSwipingLock(false);
        }, prefersReducedMotion ? 40 : 120);
      }
    },
    [currentUser, currentProfile, isSwipingLock, refreshGlobalData]
  );

  const handleUndoSwipe = useCallback(async () => {
    if (!currentUser || !lastSwiped || lastSwiped.matched || isSwipingLock) return;
    setIsSwipingLock(true);
    try {
      await api('/swipes/'+lastSwiped.profile.id,'DELETE');
      setDiscoverProfiles((prev) => [lastSwiped.profile, ...prev]);
      setStats((prev) => ({
        ...prev,
        totalSwiped: Math.max(0, prev.totalSwiped - 1),
        likedCount:
          lastSwiped.action === 'like' ? Math.max(0, prev.likedCount - 1) : prev.likedCount,
      }));
      setLastSwiped(null);
      refreshGlobalData();
    } catch (err) {
      message.error(err.message);
      console.error('[useDiscoverController] Error undoing swipe:', err);
    } finally {
      setIsSwipingLock(false);
    }
  }, [currentUser, lastSwiped, isSwipingLock, refreshGlobalData]);

  // Keyboard shortcut listener
  useEffect(() => {
    const handleKeyDown = (e) => {
      // Don't trigger if user is typing in an input or textarea
      if (e.repeat || e.ctrlKey || e.altKey || e.metaKey || isSwipingLock || isLoading) return;
      if (e.target.closest?.('input, textarea, select, [contenteditable], [role="menu"]')) return;
      if (e.key === ' ' && e.target.closest?.('button, a')) return;
      // Don't trigger if modal or drawer is open
      if (detailUser || isFilterOpen || newMatchData) return;

      const key = e.key.toLowerCase();
      if (e.key === 'ArrowLeft' || key === 'a') {
        handleSwipe('pass');
      } else if (e.key === 'ArrowRight' || key === 'd') {
        handleSwipe('like');
      } else if (key === 'z') {
        handleUndoSwipe();
      } else if (key === 'f') {
        e.preventDefault();
        setIsFilterOpen(true);
      } else if (e.key === ' ' || key === 'i') {
        if (currentProfile) {
          e.preventDefault();
          setDetailUser(currentProfile);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [
    currentProfile,
    detailUser,
    isFilterOpen,
    newMatchData,
    isSwipingLock,
    isLoading,
    handleSwipe,
    handleUndoSwipe,
  ]);

  // --- Pointer gesture handlers ---
  const handlePointerDown = (e) => {
    if (isSwipingLock || !currentProfile) return;
    // Don't capture swipe gesture if user clicked on an interactive button
    if (e.target.closest('button') || e.target.closest('.ant-btn')) {
      return;
    }
    // Capture pointer
    e.currentTarget.setPointerCapture?.(e.pointerId);
    dragStartRef.current = { x: e.clientX, y: e.clientY };
    hasDraggedRef.current = false;
    setIsDragging(true);
  };

  const handlePointerMove = (e) => {
    if (!isDragging || isSwipingLock) return;
    const deltaX = e.clientX - dragStartRef.current.x;
    const deltaY = (e.clientY - dragStartRef.current.y) * 0.25; // damp vertical translation

    if (Math.abs(deltaX) > 8 || Math.abs(deltaY) > 8) {
      hasDraggedRef.current = true;
    }

    setDragOffset({ x: deltaX, y: deltaY });
  };

  const handlePointerUp = (e) => {
    if (!isDragging) return;
    setIsDragging(false);

    if (dragOffset.x > SWIPE_THRESHOLD) {
      handleSwipe('like');
    } else if (dragOffset.x < -SWIPE_THRESHOLD) {
      handleSwipe('pass');
    } else {
      // Return back smoothly
      setDragOffset({ x: 0, y: 0 });
    }
    setTimeout(() => {
      hasDraggedRef.current = false;
    }, 100);
  };

  const handlePointerCancel = () => {
    setIsDragging(false);
    setDragOffset({ x: 0, y: 0 });
    hasDraggedRef.current = false;
  };

  // Safe view detail
  const handleOpenDetail = (profile) => {
    if (hasDraggedRef.current) return;
    setDetailUser(profile);
  };

  const handleCloseDetail = () => {
    setDetailUser(null);
  };

  const handleApplyFilters = (newFilters) => {
    setFilters(newFilters);
    setIsFilterOpen(false);
  };

  const handleResetFilters = () => {
    setFilters(defaultFilters);
    setIsFilterOpen(false);
  };

  const handleCloseMatchModal = () => {
    setNewMatchData(null);
  };

  const handleBlockUser = async (targetUserId) => {
    if (!currentUser || !targetUserId) return;
    try {
      await api('/blocks/'+targetUserId,'PUT');
      setDetailUser(null);
      await loadProfiles();
      refreshGlobalData();
    } catch (err) {
      message.error(err.message);
      console.error('[useDiscoverController] Error blocking user:', err);
    }
  };

  return {
    currentUser,
    currentProfile,
    nextProfile,
    remainingCount: discoverProfiles.length,
    isLoading,
    detailUser,
    setDetailUser,
    isFilterOpen,
    filters,
    setFilters,
    stats,

    availableInterests,
    newMatchData,
    dragOffset,
    isDragging,
    isSwipingLock,
    exitDirection,
    canUndo: Boolean(lastSwiped && !lastSwiped.matched),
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
    reloadProfiles: loadProfiles,
  };
};
