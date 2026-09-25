import { useState, useEffect, useRef, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { mockService } from '../services/mockService';
import { ChatModel } from '../models/ChatModel';
import { UserModel } from '../models/UserModel';
import { MatchModel } from '../models/MatchModel';

export const useChatController = () => {
  const { currentUser, refreshGlobalData } = useAuth();
  const [searchParams, setSearchParams] = useSearchParams();
  const urlConvId = searchParams.get('conv');

  const [conversations, setConversations] = useState([]);
  const [activeConversationId, setActiveConversationId] = useState(urlConvId || null);
  const [messages, setMessages] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [isTyping, setIsTyping] = useState(false);
  const [inputText, setInputText] = useState('');
  const [isNearBottom, setIsNearBottom] = useState(true);
  const [hasNewMessagesScrolledUp, setHasNewMessagesScrolledUp] = useState(false);

  // Active timers tracking for simulated replies: { [conversationId]: [timer1, timer2] }
  const replyTimersRef = useRef(new Map());
  const messagesEndRef = useRef(null);
  const chatScrollContainerRef = useRef(null);
  const isInitialLoadRef = useRef(true);

  // Load conversations and enrich with other user, match status, last message, unread count
  const loadChatData = useCallback(async () => {
    if (!currentUser) return;
    try {
      if (isInitialLoadRef.current) {
        setIsLoading(true);
      }
      const [allConvs, allMatches, allUsers, allMessages, allSettings] = await Promise.all([
        mockService.getConversations(),
        mockService.getMatches(),
        mockService.getUsers(),
        mockService.getMessages(),
        mockService.getSettings(),
      ]);

      // Ensure every active match for currentUser has a conversation record
      const activeMatches = allMatches.filter(
        (m) => m.status === 'active' && m.userIds.includes(currentUser.id)
      );

      for (const m of activeMatches) {
        const existingConv = allConvs.find((c) => c.matchId === m.id);
        if (!existingConv) {
          const newConv = ChatModel.createConversationRecord(m.id, m.userIds);
          await mockService.saveConversation(newConv);
          allConvs.push(newConv);
        }
      }

      const userConvs = allConvs
        .filter((c) => c.participantIds.includes(currentUser.id))
        .map((conv) => {
          const match = allMatches.find((m) => m.id === conv.matchId);
          const otherUserId = conv.participantIds.find((id) => id !== currentUser.id);
          const otherUser = allUsers.find((u) => u.id === otherUserId);

          // Check if blocked in either direction
          const userSetting = allSettings.find((s) => s.userId === currentUser.id);
          const otherSetting = allSettings.find((s) => s.userId === otherUserId);
          const isBlocked =
            (userSetting?.blockedUserIds || []).includes(otherUserId) ||
            (otherSetting?.blockedUserIds || []).includes(currentUser.id);

          const convMessages = allMessages.filter((m) => m.conversationId === conv.id);
          const latestMessage = ChatModel.getLatestMessage(allMessages, conv.id);
          const unreadCount = ChatModel.calculateUnreadCount(allMessages, conv, currentUser.id);

          return {
            ...conv,
            match,
            otherUser: UserModel.withComputedFields(otherUser),
            isBlocked,
            isMatchActive: match?.status === 'active' && !isBlocked,
            latestMessage,
            unreadCount,
          };
        })
        .filter((c) => c.otherUser !== null)
        // Sort conversations by latest message time (most recent first)
        .sort((a, b) => {
          const timeA = a.latestMessage ? new Date(a.latestMessage.createdAt).getTime() : new Date(a.createdAt).getTime();
          const timeB = b.latestMessage ? new Date(b.latestMessage.createdAt).getTime() : new Date(b.createdAt).getTime();
          return timeB - timeA;
        });

      setConversations(userConvs);
      setMessages(allMessages);

      // Auto select first conversation if none selected and on desktop
      setActiveConversationId((prevActive) => {
        if (!prevActive && userConvs.length > 0 && window.innerWidth >= 768) {
          return userConvs[0].id;
        }
        return prevActive;
      });
    } catch (err) {
      console.error('[useChatController] Error loading conversations:', err);
    } finally {
      if (isInitialLoadRef.current) {
        setIsLoading(false);
        isInitialLoadRef.current = false;
      }
    }
  }, [currentUser]);

  useEffect(() => {
    loadChatData();
  }, [loadChatData]);

  // Keep active conversation id in sync with query parameter
  useEffect(() => {
    if (urlConvId && urlConvId !== activeConversationId) {
      setActiveConversationId(urlConvId);
    }
  }, [urlConvId, activeConversationId]);

  // Clean up all pending auto-reply timers on unmount or user change
  useEffect(() => {
    const timers = replyTimersRef.current;
    return () => {
      timers.forEach((timerList) => {
        timerList.forEach((timer) => clearTimeout(timer));
      });
      timers.clear();
    };
  }, [currentUser?.id]);

  // Active conversation object
  const activeConversation = conversations.find((c) => c.id === activeConversationId) || null;

  // Active conversation's messages
  const activeMessages = messages.filter((m) => m.conversationId === activeConversationId);

  // Mark conversation as read when active
  const markAsRead = useCallback(
    async (convId) => {
      if (!currentUser || !convId) return;
      try {
        const convs = await mockService.getConversations();
        const targetConv = convs.find((c) => c.id === convId);
        if (targetConv) {
          const now = new Date().toISOString();
          targetConv.lastReadAtByUser = {
            ...(targetConv.lastReadAtByUser || {}),
            [currentUser.id]: now,
          };
          await mockService.saveConversation(targetConv);

          // Update local state unread count immediately
          setConversations((prev) =>
            prev.map((c) => (c.id === convId ? { ...c, unreadCount: 0 } : c))
          );
        }
      } catch (err) {
        console.error('[useChatController] Error marking as read:', err);
      }
    },
    [currentUser]
  );

  useEffect(() => {
    if (activeConversationId) {
      markAsRead(activeConversationId);
    }
  }, [activeConversationId, markAsRead]);

  // Scroll to bottom handler
  const scrollToBottom = useCallback((behavior = 'smooth') => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior, block: 'end' });
      setHasNewMessagesScrolledUp(false);
    }
  }, []);

  // Monitor scroll position
  const handleScroll = (e) => {
    const { scrollTop, scrollHeight, clientHeight } = e.currentTarget;
    const isAtBottom = scrollHeight - scrollTop - clientHeight < 60;
    setIsNearBottom(isAtBottom);
    if (isAtBottom) {
      setHasNewMessagesScrolledUp(false);
    }
  };

  // Switch conversation
  const handleSelectConversation = (convId) => {
    setActiveConversationId(convId);
    setSearchParams({ conv: convId });
    setHasNewMessagesScrolledUp(false);
    markAsRead(convId);
    setTimeout(() => {
      scrollToBottom('auto');
    }, 50);
  };

  const handleBackToList = () => {
    setActiveConversationId(null);
    setSearchParams({});
  };

  /**
   * Send message
   */
  const handleSendMessage = async () => {
    if (!currentUser || !activeConversation || !inputText.trim()) return;
    if (!activeConversation.isMatchActive) return;

    const text = inputText.trim();
    setInputText('');

    const targetConvId = activeConversation.id;
    const otherUserId = activeConversation.otherUser.id;

    try {
      // 1. Create and save user message
      const userMessage = ChatModel.createMessageRecord(targetConvId, currentUser.id, text);
      await mockService.saveMessage(userMessage);

      // Update local messages immediately
      setMessages((prev) => [...prev, userMessage]);
      await markAsRead(targetConvId);

      // Scroll down
      setTimeout(() => {
        scrollToBottom();
      }, 50);

      // 2. Trigger simulated auto-reply if enabled
      const settings = await mockService.getUserSettings(otherUserId);
      const isAutoReplyAllowed = settings.autoReplyEnabled !== false;

      if (isAutoReplyAllowed) {
        // Clear any prior timer for this conversation
        if (replyTimersRef.current.has(targetConvId)) {
          replyTimersRef.current.get(targetConvId).forEach((t) => clearTimeout(t));
          replyTimersRef.current.delete(targetConvId);
        }

        const timers = [];

        // Show typing indicator after 700ms
        const typingTimer = setTimeout(() => {
          if (activeConversationId === targetConvId) {
            setIsTyping(true);
          }
        }, 700);
        timers.push(typingTimer);

        // Send simulated reply after 1800ms
        const replyTimer = setTimeout(async () => {
          setIsTyping(false);

          // Double check match & block status before committing reply!
          const [freshMatches, freshSettings] = await Promise.all([
            mockService.getMatches(),
            mockService.getSettings(),
          ]);

          const match = freshMatches.find((m) => m.id === activeConversation.matchId);
          const userSetting = freshSettings.find((s) => s.userId === currentUser.id);
          const otherSetting = freshSettings.find((s) => s.userId === otherUserId);

          const isBlocked =
            (userSetting?.blockedUserIds || []).includes(otherUserId) ||
            (otherSetting?.blockedUserIds || []).includes(currentUser.id);

          if (match?.status !== 'active' || isBlocked) {
            // Cancel response if unmatched or blocked during wait
            return;
          }

          // Generate reply content
          const autoReplies = mockService.getAutoReplies();
          const replyContent = ChatModel.selectAutoReply(text, autoReplies);

          const replyMessage = ChatModel.createMessageRecord(
            targetConvId,
            otherUserId,
            replyContent
          );
          await mockService.saveMessage(replyMessage);

          setMessages((prev) => [...prev, replyMessage]);

          // If currently viewing, mark read and handle scroll
          if (activeConversationId === targetConvId) {
            await markAsRead(targetConvId);
            if (isNearBottom) {
              scrollToBottom();
            } else {
              setHasNewMessagesScrolledUp(true);
            }
          } else {
            // Update unread count for that conversation
            setConversations((prev) =>
              prev.map((c) =>
                c.id === targetConvId ? { ...c, unreadCount: (c.unreadCount || 0) + 1 } : c
              )
            );
            refreshGlobalData();
          }
        }, 1800);
        timers.push(replyTimer);

        replyTimersRef.current.set(targetConvId, timers);
      }
    } catch (err) {
      console.error('[useChatController] Error sending message:', err);
    }
  };

  /**
   * Handle unmatch from chat header
   */
  const handleUnmatchCurrent = async () => {
    if (!activeConversation?.match) return;
    try {
      const allMatches = await mockService.getMatches();
      const match = allMatches.find((m) => m.id === activeConversation.match.id);
      if (match) {
        const deactivated = MatchModel.deactivateMatch(match);
        await mockService.saveMatch(deactivated);
        await loadChatData();
        refreshGlobalData();
      }
    } catch (err) {
      console.error('[useChatController] Error unmatching:', err);
    }
  };

  /**
   * Handle block from chat header
   */
  const handleBlockCurrent = async () => {
    if (!currentUser || !activeConversation?.otherUser) return;
    try {
      const targetUserId = activeConversation.otherUser.id;
      const settings = await mockService.getUserSettings(currentUser.id);
      const blocked = new Set(settings.blockedUserIds || []);
      blocked.add(targetUserId);
      await mockService.saveUserSettings({
        ...settings,
        blockedUserIds: Array.from(blocked),
      });

      // Also deactivate match if exists
      if (activeConversation.match) {
        const allMatches = await mockService.getMatches();
        const match = allMatches.find((m) => m.id === activeConversation.match.id);
        if (match) {
          const deactivated = MatchModel.deactivateMatch(match);
          await mockService.saveMatch(deactivated);
        }
      }

      await loadChatData();
      refreshGlobalData();
    } catch (err) {
      console.error('[useChatController] Error blocking user:', err);
    }
  };

  // Filter conversations by search input - only allows searching active matched friends
  const filteredConversations = conversations.filter((c) => {
    if (searchQuery.trim()) {
      // Must be an active matched friend (match is active and not blocked)
      const isMatched = c.isMatchActive === true && c.match?.status === 'active' && !c.isBlocked;
      const matchesQuery = c.otherUser?.displayName?.toLowerCase().includes(searchQuery.trim().toLowerCase());
      return isMatched && matchesQuery;
    }
    return true;
  });

  return {
    currentUser,
    conversations: filteredConversations,
    activeConversation,
    activeMessages,
    isLoading,
    isTyping,
    inputText,
    setInputText,
    searchQuery,
    setSearchQuery,
    messagesEndRef,
    chatScrollContainerRef,
    hasNewMessagesScrolledUp,
    handleScroll,
    scrollToBottom,
    handleSelectConversation,
    handleBackToList,
    handleSendMessage,
    handleUnmatchCurrent,
    handleBlockCurrent,
  };
};
