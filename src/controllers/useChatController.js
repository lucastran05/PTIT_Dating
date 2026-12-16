import { message } from 'antd';
import { useState, useEffect, useRef, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { api } from '../services/api';
import { ChatModel } from '../models/ChatModel';

export const useChatController = () => {
  const { currentUser, refreshGlobalData } = useAuth();
  const [searchParams, setSearchParams] = useSearchParams();
  const urlConvId = searchParams.get('conv');

  const [conversations, setConversations] = useState([]);
  const [activeConversationId, setActiveConversationId] = useState(urlConvId || null);
  const [messages, setMessages] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  const [inputText, setInputText] = useState('');
  const [isNearBottom, setIsNearBottom] = useState(true);
  const [hasNewMessagesScrolledUp, setHasNewMessagesScrolledUp] = useState(false);

  const loadVersion = useRef(0);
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
      const version = ++loadVersion.current;
      const {conversations:list,messages:allMessages} = await api('/chat');
      if (version !== loadVersion.current) return;
      const userConvs = list.map(conv => ({
        ...conv,
        latestMessage:ChatModel.getLatestMessage(allMessages,conv.id),
        unreadCount:ChatModel.calculateUnreadCount(allMessages,conv,currentUser.id),
      }))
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

  useEffect(() => {
    const timer = setInterval(() => { if (!document.hidden) loadChatData(); }, 4000);
    return () => clearInterval(timer);
  }, [loadChatData]);

  // Active conversation object
  const activeConversation = conversations.find((c) => c.id === activeConversationId) || null;

  // Active conversation's messages
  const activeMessages = messages.filter((m) => m.conversationId === activeConversationId);

  // Mark conversation as read when active
  const markAsRead = useCallback(
    async (convId) => {
      if (!currentUser || !convId) return;
      try {
        await api('/chat/'+convId+'/read','PUT');
        setConversations(prev=>prev.map(c=>c.id===convId?{...c,unreadCount:0}:c));
        refreshGlobalData();
      } catch (err) {
        console.error('[useChatController] Error marking as read:', err);
      }
    },
    [refreshGlobalData, currentUser]
  );

  useEffect(() => {
    if (activeConversation?.unreadCount) markAsRead(activeConversationId);
  }, [activeConversationId, activeConversation?.unreadCount, markAsRead]);

  // Scroll to bottom handler
  const scrollToBottom = useCallback((behavior = 'smooth') => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior, block: 'end' });
      setHasNewMessagesScrolledUp(false);
    }
  }, []);

  const lastId = activeMessages.at(-1)?.id;
  useEffect(() => {
    if (isNearBottom) scrollToBottom();
    else setHasNewMessagesScrolledUp(true);
  }, [lastId,scrollToBottom]);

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
    try {
      await api('/chat/'+targetConvId+'/messages','POST',{content:text});
      await loadChatData();
      setTimeout(()=>scrollToBottom(),50);
    } catch (err) {
      setInputText(prev=>prev || text);
      message.error(err.message);
    }
  };

  async function changeConnection(path,method) {
    try {
      await api(path,method);
      await loadChatData();
      refreshGlobalData();
    } catch (err) { message.error(err.message); }
  }
  const handleUnmatchCurrent = () => changeConnection('/matches/'+activeConversation.matchId,'DELETE');
  const handleBlockCurrent = () => changeConnection('/blocks/'+activeConversation.otherUser.id,'PUT');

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
    isTyping: false,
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
