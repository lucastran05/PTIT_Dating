import { useState, useEffect, useCallback } from 'react';
import { useAuth } from '../context/AuthContext';
import { api } from '../services/api';

export const useLikesController = () => {
  const { currentUser } = useAuth();
  const [likedProfiles, setLikedProfiles] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [detailUser, setDetailUser] = useState(null);

  const loadLikedProfiles = useCallback(async () => {
    if (!currentUser) return;
    try {
      setIsLoading(true);
      setLikedProfiles(await api('/likes'));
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
