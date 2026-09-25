/**
 * ChatModel
 * Pure JavaScript business logic for Conversations, Messages, Unread calculations, and Auto-reply selection.
 */

export const ChatModel = {
  /**
   * Constructs a conversation record
   */
  createConversationRecord(matchId, participantIds) {
    const now = new Date().toISOString();
    const lastReadAtByUser = {};
    participantIds.forEach((id) => {
      lastReadAtByUser[id] = now;
    });

    return {
      id: `conv-${Date.now()}-${Math.random().toString(36).substr(2, 6)}`,
      matchId,
      participantIds,
      lastReadAtByUser,
      createdAt: now,
    };
  },

  /**
   * Constructs a message record
   */
  createMessageRecord(conversationId, senderId, content) {
    return {
      id: `msg-${Date.now()}-${Math.random().toString(36).substr(2, 6)}`,
      conversationId,
      senderId,
      content: content.trim(),
      createdAt: new Date().toISOString(),
    };
  },

  /**
   * Computes unread messages for a given user in a conversation
   */
  calculateUnreadCount(messages = [], conversation, currentUserId) {
    if (!conversation) return 0;
    const lastReadIso = conversation.lastReadAtByUser?.[currentUserId] || '1970-01-01T00:00:00.000Z';
    const lastReadTime = new Date(lastReadIso).getTime();

    return messages.filter(
      (m) =>
        m.conversationId === conversation.id &&
        m.senderId !== currentUserId &&
        new Date(m.createdAt).getTime() > lastReadTime
    ).length;
  },

  /**
   * Computes total unread messages across all conversations for current user
   */
  calculateTotalUnreadCount(conversations = [], messages = [], currentUserId) {
    return conversations.reduce((total, conv) => {
      return total + this.calculateUnreadCount(messages, conv, currentUserId);
    }, 0);
  },

  /**
   * Gets latest message for a conversation
   */
  getLatestMessage(messages = [], conversationId) {
    const convMessages = messages.filter((m) => m.conversationId === conversationId);
    if (convMessages.length === 0) return null;
    return convMessages[convMessages.length - 1];
  },

  /**
   * Formats date label for message grouping
   */
  formatDateDivider(isoString) {
    const date = new Date(isoString);
    const today = new Date();
    const yesterday = new Date();
    yesterday.setDate(today.getDate() - 1);

    if (date.toDateString() === today.toDateString()) {
      return 'Hôm nay';
    }
    if (date.toDateString() === yesterday.toDateString()) {
      return 'Hôm qua';
    }
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    return `${day}/${month}/${year}`;
  },

  /**
   * Formats message time string (HH:mm)
   */
  formatMessageTime(isoString) {
    const date = new Date(isoString);
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');
    return `${hours}:${minutes}`;
  },

  /**
   * Intelligently selects an auto-reply based on message context
   */
  selectAutoReply(userMessageContent = '', repliesDataset = {}) {
    const lower = userMessageContent.toLowerCase();
    let category = 'general';

    if (
      lower.includes('học') ||
      lower.includes('môn') ||
      lower.includes('thi') ||
      lower.includes('đồ án') ||
      lower.includes('thư viện') ||
      lower.includes('code')
    ) {
      category = 'study';
    } else if (
      lower.includes('ăn') ||
      lower.includes('quán') ||
      lower.includes('bún') ||
      lower.includes('uống') ||
      lower.includes('trà') ||
      lower.includes('cà phê') ||
      lower.includes('cafe')
    ) {
      category = 'food';
    } else if (
      lower.includes('hẹn') ||
      lower.includes('đi chơi') ||
      lower.includes('dạo') ||
      lower.includes('thích') ||
      lower.includes('tối') ||
      lower.includes('cuối tuần')
    ) {
      category = 'dating';
    }

    const pool = repliesDataset[category] || repliesDataset.general || ['Chào bạn nhé!'];
    const randomIndex = Math.floor(Math.random() * pool.length);
    return pool[randomIndex];
  },
};
