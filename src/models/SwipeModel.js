/**
 * SwipeModel
 * Pure JavaScript business logic for Swipes.
 */

export const SwipeModel = {
  /**
   * Constructs a swipe record
   */
  createSwipeRecord(fromUserId, toUserId, action) {
    return {
      id: `swipe-${Date.now()}-${Math.random().toString(36).substr(2, 6)}`,
      fromUserId,
      toUserId,
      action, // 'like' | 'pass'
      createdAt: new Date().toISOString(),
    };
  },

  /**
   * Checks if target user has liked current user
   */
  hasTargetLikedUser(swipes = [], targetUserId, currentUserId) {
    return swipes.some(
      (s) => s.fromUserId === targetUserId && s.toUserId === currentUserId && s.action === 'like'
    );
  },

  /**
   * Returns Set of target user IDs already swiped by current user
   */
  getSwipedTargetIds(swipes = [], currentUserId) {
    const ids = new Set();
    swipes.forEach((s) => {
      if (s.fromUserId === currentUserId) {
        ids.add(s.toUserId);
      }
    });
    return ids;
  },

  /**
   * Returns list of user IDs liked by current user
   */
  getLikedTargetIds(swipes = [], currentUserId) {
    return swipes
      .filter((s) => s.fromUserId === currentUserId && s.action === 'like')
      .map((s) => s.toUserId);
  },
};
