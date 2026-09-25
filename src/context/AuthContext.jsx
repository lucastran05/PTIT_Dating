import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { mockService } from '../services/mockService';
import { storageService, STORAGE_KEYS } from '../services/storageService';
import { ChatModel } from '../models/ChatModel';

export const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [demoUsers, setDemoUsers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [unreadCount, setUnreadCount] = useState(0);
  const [dataVersion, setDataVersion] = useState(0);

  const refreshGlobalData = useCallback(() => {
    setDataVersion((v) => v + 1);
  }, []);

  // Load demo users and active session on mount or version change
  useEffect(() => {
    let cancelled = false;

    const loadSession = async () => {
      try {
        mockService.initStorage();
        const allUsers = await mockService.getUsers();

        if (cancelled) return;

        // Demo accounts are flagged with isDemoAccount: true
        const selectableDemoUsers = allUsers.filter((u) => u.isDemoAccount);
        setDemoUsers(selectableDemoUsers);

        const savedUserId = mockService.getCurrentUserId();
        if (savedUserId) {
          const foundUser = allUsers.find((u) => u.id === savedUserId);
          if (foundUser) {
            setCurrentUser(foundUser);
          } else {
            // Fallback to first demo user if saved id not found
            const fallback = selectableDemoUsers[0] || allUsers[0];
            mockService.setCurrentUserId(fallback.id);
            setCurrentUser(fallback);
          }
        } else {
          setCurrentUser(null);
        }
      } catch (err) {
        console.error('[AuthContext] Failed to load session:', err);
      } finally {
        if (!cancelled) {
          setIsLoading(false);
        }
      }
    };

    loadSession();

    return () => {
      cancelled = true;
    };
  }, [dataVersion]);

  // Update total unread messages badge for current user
  useEffect(() => {
    if (!currentUser) {
      setUnreadCount(0);
      return;
    }

    const computeUnread = async () => {
      try {
        const [conversations, messages] = await Promise.all([
          mockService.getConversations(),
          mockService.getMessages(),
        ]);
        const total = ChatModel.calculateTotalUnreadCount(conversations, messages, currentUser.id);
        setUnreadCount(total);
      } catch (err) {
        console.error('[AuthContext] Error computing unread messages:', err);
      }
    };

    computeUnread();
  }, [currentUser, dataVersion]);

  const loginAsUser = useCallback((userId) => {
    mockService.setCurrentUserId(userId);
    refreshGlobalData();
  }, [refreshGlobalData]);

  const logout = useCallback(() => {
    mockService.setCurrentUserId(null);
    setCurrentUser(null);
    setUnreadCount(0);
  }, []);

  const updateCurrentUserProfile = useCallback(async (updatedFields) => {
    if (!currentUser) return null;
    const updated = await mockService.updateUser({
      ...currentUser,
      ...updatedFields,
    });
    if (updated) {
      setCurrentUser(updated);
      refreshGlobalData();
    }
    return updated;
  }, [currentUser, refreshGlobalData]);

  return (
    <AuthContext.Provider
      value={{
        currentUser,
        demoUsers,
        isLoading,
        unreadCount,
        loginAsUser,
        logout,
        updateCurrentUserProfile,
        refreshGlobalData,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export { useAuth } from './useAuth';
export default AuthProvider;
