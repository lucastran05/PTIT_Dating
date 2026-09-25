import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { mockService } from '../services/mockService';
import { MatchModel } from '../models/MatchModel';
import { UserModel } from '../models/UserModel';
import { ChatModel } from '../models/ChatModel';

export const useMatchesController = () => {
  const { currentUser, refreshGlobalData } = useAuth();
  const navigate = useNavigate();

  const [matches, setMatches] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [detailUser, setDetailUser] = useState(null);

  const loadMatches = useCallback(async () => {
    if (!currentUser) return;
    try {
      setIsLoading(true);
      const [allMatches, allUsers, allConversations, allMessages] = await Promise.all([
        mockService.getMatches(),
        mockService.getUsers(),
        mockService.getConversations(),
        mockService.getMessages(),
      ]);

      const userMatches = allMatches
        .filter((m) => m.status === 'active' && m.userIds.includes(currentUser.id))
        .map((m) => {
          const otherUserId = m.userIds.find((id) => id !== currentUser.id);
          const otherUser = allUsers.find((u) => u.id === otherUserId);
          const conversation = allConversations.find((c) => c.matchId === m.id);
          const latestMessage = conversation
            ? ChatModel.getLatestMessage(allMessages, conversation.id)
            : null;

          return {
            match: m,
            otherUser: UserModel.withComputedFields(otherUser),
            conversation,
            latestMessage,
          };
        })
        .filter((item) => item.otherUser !== null);

      setMatches(userMatches);
    } catch (err) {
      console.error('[useMatchesController] Error loading matches:', err);
    } finally {
      setIsLoading(false);
    }
  }, [currentUser]);

  useEffect(() => {
    loadMatches();
  }, [loadMatches]);

  const handleUnmatch = async (matchId) => {
    try {
      const allMatches = await mockService.getMatches();
      const match = allMatches.find((m) => m.id === matchId);
      if (match) {
        const deactivated = MatchModel.deactivateMatch(match);
        await mockService.saveMatch(deactivated);
        await loadMatches();
        refreshGlobalData();
      }
    } catch (err) {
      console.error('[useMatchesController] Error unmatching:', err);
    }
  };

  const handleGoToChat = (conversationId) => {
    if (conversationId) {
      navigate(`/chat?conv=${conversationId}`);
    } else {
      navigate('/chat');
    }
  };

  return {
    matches,
    isLoading,
    detailUser,
    setDetailUser,
    handleUnmatch,
    handleGoToChat,
    reloadMatches: loadMatches,
  };
};
