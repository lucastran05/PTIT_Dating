import { useState, useEffect, useCallback } from 'react';
import { useAuth } from '../context/AuthContext';
import { mockService } from '../services/mockService';
import { SwipeModel } from '../models/SwipeModel';
import { MatchModel } from '../models/MatchModel';
import { UserModel } from '../models/UserModel';

export const useLikesController = () => {
  const { currentUser } = useAuth();
  const [likedProfiles, setLikedProfiles] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [detailUser, setDetailUser] = useState(null);

  const loadLikedProfiles = useCallback(async () => {
    if (!currentUser) return;
    try {
      setIsLoading(true);
      const [allUsers, allSwipes, allMatches, allConvs] = await Promise.all([
        mockService.getUsers(),
        mockService.getSwipes(),
        mockService.getMatches(),
        mockService.getConversations(),
      ]);

      const likedTargetIds = SwipeModel.getLikedTargetIds(allSwipes, currentUser.id);
      const activeMatchedUserIds = MatchModel.getActiveMatchedUserIds(allMatches, currentUser.id);

      const list = likedTargetIds
        .map((targetId) => {
          const user = allUsers.find((u) => u.id === targetId);
          if (!user) return null;
          const formatted = UserModel.withComputedFields(user);
          const isMatched = activeMatchedUserIds.has(targetId);
          const conversation = allConvs.find(
            (c) => c.participantIds.includes(currentUser.id) && c.participantIds.includes(targetId)
          );
          return {
            ...formatted,
            isMatched,
            conversationId: conversation?.id || null,
          };
        })
        .filter(Boolean);

      setLikedProfiles(list);
    } catch (err) {
      console.error('[useLikesController] Error loading likes:', err);
    } finally {
      setIsLoading(false);
    }
  }, [currentUser]);

  useEffect(() => {
    loadLikedProfiles();
  }, [loadLikedProfiles]);

  return {
    likedProfiles,
    isLoading,
    detailUser,
    setDetailUser,
    reloadLikes: loadLikedProfiles,
  };
};
