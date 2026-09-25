/**
 * Mock Service
 * Loads initial seed JSONs, handles caching in localStorage, and simulates async latency.
 */

import { storageService, STORAGE_KEYS } from './storageService';
import initialUsers from '../mock/users.json';
import initialInterests from '../mock/interests.json';
import initialSwipes from '../mock/swipes.json';
import initialMatches from '../mock/matches.json';
import initialConversations from '../mock/conversations.json';
import initialMessages from '../mock/messages.json';
import initialSettings from '../mock/settings.json';
import autoRepliesData from '../mock/autoReplies.json';

const delay = (ms = 80) => new Promise((resolve) => setTimeout(resolve, ms));

export const mockService = {
  /**
   * Initializes storage with seed JSON if version mismatch or not present
   */
  initStorage() {
    if (!storageService.isCurrentVersion()) {
      this.resetToSeedData();
    }
  },

  /**
   * Reset all data to seeds from JSON
   */
  resetToSeedData() {
    storageService.clearAppStorage();
    storageService.setItem(STORAGE_KEYS.USERS, initialUsers);
    storageService.setItem(STORAGE_KEYS.SWIPES, initialSwipes);
    storageService.setItem(STORAGE_KEYS.MATCHES, initialMatches);
    storageService.setItem(STORAGE_KEYS.CONVERSATIONS, initialConversations);
    storageService.setItem(STORAGE_KEYS.MESSAGES, initialMessages);
    storageService.setItem(STORAGE_KEYS.SETTINGS, initialSettings);
    storageService.setVersion();
  },

  // --- Users ---
  async getUsers() {
    await delay();
    this.initStorage();
    return storageService.getItem(STORAGE_KEYS.USERS, initialUsers);
  },

  async getUserById(id) {
    const users = await this.getUsers();
    return users.find((u) => u.id === id) || null;
  },

  async updateUser(updatedUser) {
    await delay();
    const users = await this.getUsers();
    const index = users.findIndex((u) => u.id === updatedUser.id);
    if (index !== -1) {
      users[index] = { ...users[index], ...updatedUser };
      storageService.setItem(STORAGE_KEYS.USERS, users);
      return users[index];
    }
    return null;
  },

  // --- Interests ---
  async getInterests() {
    await delay(30);
    return initialInterests;
  },

  // --- Swipes ---
  async getSwipes() {
    await delay();
    this.initStorage();
    return storageService.getItem(STORAGE_KEYS.SWIPES, initialSwipes);
  },

  async saveSwipe(swipeData) {
    await delay();
    const swipes = await this.getSwipes();
    // Prevent duplicate swipe from same user to same target
    const existingIndex = swipes.findIndex(
      (s) => s.fromUserId === swipeData.fromUserId && s.toUserId === swipeData.toUserId
    );
    if (existingIndex !== -1) {
      swipes[existingIndex] = swipeData;
    } else {
      swipes.push(swipeData);
    }
    storageService.setItem(STORAGE_KEYS.SWIPES, swipes);
    return swipeData;
  },

  // --- Matches ---
  async getMatches() {
    await delay();
    this.initStorage();
    return storageService.getItem(STORAGE_KEYS.MATCHES, initialMatches);
  },

  async saveMatch(matchData) {
    await delay();
    const matches = await this.getMatches();
    const existingIndex = matches.findIndex((m) => m.pairKey === matchData.pairKey);
    if (existingIndex !== -1) {
      matches[existingIndex] = { ...matches[existingIndex], ...matchData };
    } else {
      matches.push(matchData);
    }
    storageService.setItem(STORAGE_KEYS.MATCHES, matches);
    return matchData;
  },

  // --- Conversations ---
  async getConversations() {
    await delay();
    this.initStorage();
    return storageService.getItem(STORAGE_KEYS.CONVERSATIONS, initialConversations);
  },

  async saveConversation(convData) {
    await delay();
    const convs = await this.getConversations();
    const existingIndex = convs.findIndex((c) => c.id === convData.id || c.matchId === convData.matchId);
    if (existingIndex !== -1) {
      convs[existingIndex] = { ...convs[existingIndex], ...convData };
    } else {
      convs.push(convData);
    }
    storageService.setItem(STORAGE_KEYS.CONVERSATIONS, convs);
    return convData;
  },

  // --- Messages ---
  async getMessages() {
    await delay();
    this.initStorage();
    return storageService.getItem(STORAGE_KEYS.MESSAGES, initialMessages);
  },

  async saveMessage(msgData) {
    await delay();
    const messages = await this.getMessages();
    messages.push(msgData);
    storageService.setItem(STORAGE_KEYS.MESSAGES, messages);
    return msgData;
  },

  // --- Settings ---
  async getSettings() {
    await delay();
    this.initStorage();
    return storageService.getItem(STORAGE_KEYS.SETTINGS, initialSettings);
  },

  async getUserSettings(userId) {
    const allSettings = await this.getSettings();
    const userSetting = allSettings.find((s) => s.userId === userId);
    if (userSetting) return userSetting;
    return { userId, autoReplyEnabled: true, blockedUserIds: [] };
  },

  async saveUserSettings(settingData) {
    await delay();
    const allSettings = await this.getSettings();
    const index = allSettings.findIndex((s) => s.userId === settingData.userId);
    if (index !== -1) {
      allSettings[index] = { ...allSettings[index], ...settingData };
    } else {
      allSettings.push(settingData);
    }
    storageService.setItem(STORAGE_KEYS.SETTINGS, allSettings);
    return settingData;
  },

  // --- Auto Replies ---
  getAutoReplies() {
    return autoRepliesData;
  },

  // --- Auth Session ---
  getCurrentUserId() {
    return storageService.getItem(STORAGE_KEYS.DEMO_USER_ID, null);
  },

  setCurrentUserId(userId) {
    if (userId) {
      storageService.setItem(STORAGE_KEYS.DEMO_USER_ID, userId);
    } else {
      storageService.removeItem(STORAGE_KEYS.DEMO_USER_ID);
    }
  },
};
