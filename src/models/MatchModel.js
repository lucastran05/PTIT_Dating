import { UserModel } from './UserModel.js';
/**
 * MatchModel
 * Pure JavaScript business logic for Matches.
 */

export const MatchModel = {
  randomCandidates({ me, users, settings, matches, gender }) {
    if (!(UserModel.calculateAge(me.birthDate) >= 18)) return [];
    const excluded = new Set([me.id]);
    for (const { userId, blockedUserIds = [] } of settings) {
      if (userId === me.id) blockedUserIds.forEach(id => excluded.add(id));
      if (blockedUserIds.includes(me.id)) excluded.add(userId);
    }
    // Respect previous unmatches as well as active pairs.
    for (const { userIds } of matches) {
      if (userIds.includes(me.id)) userIds.forEach(id => excluded.add(id));
    }
    return users.filter(user => user.randomEnabled === true && !excluded.has(user.id)
      && UserModel.calculateAge(user.birthDate) >= 18
      && (gender === 'all' || user.gender === gender));
  },

  /**
   * Generates deterministic, sorted pair key to prevent duplicate match records
   */
  generatePairKey(userId1, userId2) {
    return [userId1, userId2].sort().join('_');
  },

  /**
   * Creates a new match record
   */
  createMatchRecord(userId1, userId2) {
    const pairKey = this.generatePairKey(userId1, userId2);
    const now = new Date().toISOString();
    return {
      id: `match-${Date.now()}-${Math.random().toString(36).substr(2, 6)}`,
      pairKey,
      userIds: [userId1, userId2],
      status: 'active', // 'active' | 'inactive'
      createdAt: now,
      updatedAt: now,
    };
  },

  /**
   * Checks if an active match exists between two users
   */
  findActiveMatch(matches = [], userId1, userId2) {
    const pairKey = this.generatePairKey(userId1, userId2);
    return matches.find((m) => m.pairKey === pairKey && m.status === 'active') || null;
  },

  /**
   * Finds match by pairKey regardless of status
   */
  findMatchByPair(matches = [], userId1, userId2) {
    const pairKey = this.generatePairKey(userId1, userId2);
    return matches.find((m) => m.pairKey === pairKey) || null;
  },

  /**
   * Returns Set of user IDs with whom current user has an ACTIVE match
   */
  getActiveMatchedUserIds(matches = [], currentUserId) {
    const ids = new Set();
    matches.forEach((m) => {
      if (m.status === 'active' && m.userIds.includes(currentUserId)) {
        const otherId = m.userIds.find((id) => id !== currentUserId);
        if (otherId) ids.add(otherId);
      }
    });
    return ids;
  },

  /**
   * Deactivates match (unmatch)
   */
  deactivateMatch(match) {
    return {
      ...match,
      status: 'inactive',
      updatedAt: new Date().toISOString(),
    };
  },
};
