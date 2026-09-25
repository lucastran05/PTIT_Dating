import { useState, useEffect, useRef, useCallback } from 'react';
import { useAuth } from '../context/AuthContext';
import { mockService } from '../services/mockService';
import { UserModel } from '../models/UserModel';
import { SwipeModel } from '../models/SwipeModel';
import { MatchModel } from '../models/MatchModel';
import { ChatModel } from '../models/ChatModel';

const SWIPE_THRESHOLD = 90; // pixels to trigger swipe

export const useDiscoverController = () => {
  const { currentUser, refreshGlobalData } = useAuth();

  const [discoverProfiles, setDiscoverProfiles] = useState([]);
  const currentProfile = discoverProfiles.length > 0 ? discoverProfiles[0] : null;
  const [availableInterests, setAvailableInterests] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [detailUser, setDetailUser] = useState(null);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [newMatchData, setNewMatchData] = useState(null);

  // Filters state
  const defaultFilters = {
    ageRange: [18, 26],
    campus: 'all',
    area: 'all',
    maxDistance: 15,
    interests: [],
    connectionGoal: 'all',
  };
  const [filters, setFilters] = useState(defaultFilters);

  // Gesture & animation lock state
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [isSwipingLock, setIsSwipingLock] = useState(false);
  const dragStartRef = useRef({ x: 0, y: 0 });
  const hasDraggedRef = useRef(false);

  const [stats, setStats] = useState({ totalSwiped: 0, likedCount: 0, matchCount: 0 });
  const [recentMatches, setRecentMatches] = useState([]);

  // Load profiles adhering to filters and exclusions
  const loadProfiles = useCallback(async () => {
    if (!currentUser) return;
    try {
      setIsLoading(true);
      const [allUsers, allSwipes, allMatches, allSettings, allConvs, interestsList] = await Promise.all([
        mockService.getUsers(),
        mockService.getSwipes(),
        mockService.getMatches(),
        mockService.getSettings(),
        mockService.getConversations(),
        mockService.getInterests(),
      ]);

      setAvailableInterests(interestsList);

      const swipedTargetIds = SwipeModel.getSwipedTargetIds(allSwipes, currentUser.id);
      const likedTargetIds = SwipeModel.getLikedTargetIds(allSwipes, currentUser.id);
      const activeMatchedUserIds = MatchModel.getActiveMatchedUserIds(allMatches, currentUser.id);

      // Blocked users calculation (both directions)
      const blockedIds = new Set();
      allSettings.forEach((setting) => {
        if (setting.userId === currentUser.id) {
          (setting.blockedUserIds || []).forEach((id) => blockedIds.add(id));
        } else if ((setting.blockedUserIds || []).includes(currentUser.id)) {
          blockedIds.add(setting.userId);
        }
      });

      const filtered = UserModel.filterDiscoverUsers({
        users: allUsers,
        currentUserId: currentUser.id,
        currentUser,
        swipedTargetIds,
        blockedUserIds: blockedIds,
        activeMatchedUserIds,
        filters,
      });

      setDiscoverProfiles(filtered);

      // Compute stats
      setStats({
        totalSwiped: swipedTargetIds.size,
        likedCount: likedTargetIds.length,
        matchCount: activeMatchedUserIds.size,
      });

      // Compute recent matches for right sidebar
      const formattedRecent = allMatches
        .filter((m) => m.status === 'active' && m.userIds.includes(currentUser.id))
        .map((m) => {
          const otherUserId = m.userIds.find((id) => id !== currentUser.id);
          const otherUser = allUsers.find((u) => u.id === otherUserId);
          const conversation = allConvs.find((c) => c.matchId === m.id);
          return {
            match: m,
            otherUser: UserModel.withComputedFields(otherUser),
            conversation,
          };
        })
        .filter((item) => item.otherUser !== null);

      setRecentMatches(formattedRecent);
    } catch (err) {
      console.error('[useDiscoverController] Error loading discover profiles:', err);
    } finally {
      setIsLoading(false);
    }
  }, [currentUser, filters]);

  useEffect(() => {
    loadProfiles();
  }, [loadProfiles]);

  // Keyboard shortcut listener
  useEffect(() => {
    const handleKeyDown = (e) => {
      // Don't trigger if user is typing in an input or textarea
      if (['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName)) return;
      // Don't trigger if modal or drawer is open
      if (detailUser || isFilterOpen || newMatchData) return;

      if (e.key === 'ArrowLeft' || e.key.toLowerCase() === 'a') {
        handleSwipe('pass');
      } else if (e.key === 'ArrowRight' || e.key.toLowerCase() === 'd') {
        handleSwipe('like');
      } else if (e.key === ' ' || e.key.toLowerCase() === 'i') {
        if (currentProfile) {
          e.preventDefault();
          setDetailUser(currentProfile);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentProfile, detailUser, isFilterOpen, newMatchData]);

  /**
   * Unified swipe business handler
   */
  const handleSwipe = useCallback(
    async (action) => {
      if (!currentUser || !currentProfile || isSwipingLock) return;

      setIsSwipingLock(true);
      const targetUser = currentProfile;

      try {
        // 1. Create and save swipe record
        const swipeRecord = SwipeModel.createSwipeRecord(currentUser.id, targetUser.id, action);
        await mockService.saveSwipe(swipeRecord);

        // 2. If 'like', check for mutual like
        if (action === 'like') {
          const allSwipes = await mockService.getSwipes();
          const targetLikedMe = SwipeModel.hasTargetLikedUser(
            allSwipes,
            targetUser.id,
            currentUser.id
          );

          if (targetLikedMe) {
            // Check if match already exists
            const allMatches = await mockService.getMatches();
            let match = MatchModel.findMatchByPair(allMatches, currentUser.id, targetUser.id);

            if (!match) {
              match = MatchModel.createMatchRecord(currentUser.id, targetUser.id);
              await mockService.saveMatch(match);

              // Create initial conversation
              const conv = ChatModel.createConversationRecord(match.id, [
                currentUser.id,
                targetUser.id,
              ]);
              await mockService.saveConversation(conv);

              // Set match modal celebration
              setNewMatchData({
                match,
                conversationId: conv.id,
                user1: currentUser,
                user2: targetUser,
              });
            } else if (match.status !== 'active') {
              // Reactivate if inactive
              match.status = 'active';
              await mockService.saveMatch(match);
            }
          }
        }

        // Advance to next profile
        setDiscoverProfiles((prev) => prev.slice(1));
        refreshGlobalData();
      } catch (err) {
        console.error('[useDiscoverController] Error performing swipe:', err);
      } finally {
        setDragOffset({ x: 0, y: 0 });
        setIsDragging(false);
        setTimeout(() => {
          setIsSwipingLock(false);
        }, 250);
      }
    },
    [currentUser, currentProfile, isSwipingLock, refreshGlobalData]
  );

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
      const settings = await mockService.getUserSettings(currentUser.id);
      const blocked = new Set(settings.blockedUserIds || []);
      blocked.add(targetUserId);
      await mockService.saveUserSettings({
        ...settings,
        blockedUserIds: Array.from(blocked),
      });

      // Also deactivate match if exists
      const allMatches = await mockService.getMatches();
      const match = MatchModel.findMatchByPair(allMatches, currentUser.id, targetUserId);
      if (match && match.status === 'active') {
        const deactivated = MatchModel.deactivateMatch(match);
        await mockService.saveMatch(deactivated);
      }

      setDetailUser(null);
      await loadProfiles();
      refreshGlobalData();
    } catch (err) {
      console.error('[useDiscoverController] Error blocking user:', err);
    }
  };

  return {
    currentUser,
    currentProfile,
    remainingCount: discoverProfiles.length,
    isLoading,
    detailUser,
    setDetailUser,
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
    reloadProfiles: loadProfiles,
  };
};
