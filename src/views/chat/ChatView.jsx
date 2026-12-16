import React, { useState, useEffect } from 'react';
import { Spin, Drawer } from 'antd';
import { useChatController } from '../../controllers/useChatController';
import ConversationList from '../../components/chat/ConversationList';
import ChatWindow from '../../components/chat/ChatWindow';
import ChatUserProfilePanel from '../../components/chat/ChatUserProfilePanel';

export const ChatView = () => {
  const {
    currentUser,
    conversations,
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
  } = useChatController();

  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  const [isWideScreen, setIsWideScreen] = useState(window.innerWidth >= 1024);
  const [showProfilePanel, setShowProfilePanel] = useState(true);

  useEffect(() => {
    const handleResize = () => {
      const width = window.innerWidth;
      setIsMobile(width < 768);
      setIsWideScreen(width >= 1024);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleToggleProfilePanel = () => {
    setShowProfilePanel((prev) => !prev);
  };

  if (isLoading) {
    return (
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          height: 'calc(100vh - 64px)',
        }}
      >
        <Spin size="large" />
        <div style={{ marginTop: 12, color: '#8c8c8c', fontSize: 13 }}>Đang tải tin nhắn...</div>
      </div>
    );
  }

  // Mobile rendering: either list or conversation
  if (isMobile) {
    return (
      <div
        style={{
          height: activeConversation ? 'calc(100dvh - 64px)' : 'calc(100vh - 64px - 60px)',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
          background: '#ffffff',
        }}
      >
        {activeConversation ? (
          <>
            <ChatWindow
              conversation={activeConversation}
              messages={activeMessages}
              currentUserId={currentUser?.id}
              inputText={inputText}
              isTyping={isTyping}
              hasNewMessagesScrolledUp={hasNewMessagesScrolledUp}
              onInputChange={setInputText}
              onSendMessage={handleSendMessage}
              onBack={handleBackToList}
              onScroll={handleScroll}
              onScrollToBottom={() => scrollToBottom()}
              onUnmatch={handleUnmatchCurrent}
              onBlock={handleBlockCurrent}
              onToggleProfilePanel={handleToggleProfilePanel}
              showProfilePanel={showProfilePanel}
              messagesEndRef={messagesEndRef}
              chatScrollContainerRef={chatScrollContainerRef}
            />

            {/* Mobile Profile Drawer */}
            <Drawer
              title="Thông tin bạn chat"
              placement="right"
              width="85%"
              open={showProfilePanel && !!activeConversation}
              onClose={() => setShowProfilePanel(false)}
              styles={{ body: { padding: 0 } }}
            >
              <ChatUserProfilePanel
                user={activeConversation?.otherUser}
                onUnmatch={() => {
                  setShowProfilePanel(false);
                  handleUnmatchCurrent();
                }}
                onBlock={() => {
                  setShowProfilePanel(false);
                  handleBlockCurrent();
                }}
                onClose={() => setShowProfilePanel(false)}
              />
            </Drawer>
          </>
        ) : (
          <div style={{ flex: 1, overflowY: 'auto' }}>
            <ConversationList
              conversations={conversations}
              activeId={activeConversation?.id}
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              onSelect={handleSelectConversation}
            />
          </div>
        )}
      </div>
    );
  }

  // Desktop rendering: 3 columns layout (List + Chat + Right Profile Panel)
  return (
    <div
      style={{
        display: 'flex',
        height: 'calc(100vh - 64px)',
        background: '#ffffff',
        overflow: 'hidden',
      }}
    >
      {/* Left Column: Conversation List */}
      <div style={{ width: 320, minWidth: 280, height: '100%', flexShrink: 0 }}>
        <ConversationList
          conversations={conversations}
          activeId={activeConversation?.id}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onSelect={handleSelectConversation}
        />
      </div>

      {/* Center Column: Chat Window */}
      <div style={{ flex: 1, height: '100%', minWidth: 360, overflow: 'hidden' }}>
        <ChatWindow
          conversation={activeConversation}
          messages={activeMessages}
          currentUserId={currentUser?.id}
          inputText={inputText}
          isTyping={isTyping}
          hasNewMessagesScrolledUp={hasNewMessagesScrolledUp}
          onInputChange={setInputText}
          onSendMessage={handleSendMessage}
          onBack={null}
          onScroll={handleScroll}
          onScrollToBottom={() => scrollToBottom()}
          onUnmatch={handleUnmatchCurrent}
          onBlock={handleBlockCurrent}
          onToggleProfilePanel={handleToggleProfilePanel}
          showProfilePanel={showProfilePanel && isWideScreen}
          messagesEndRef={messagesEndRef}
          chatScrollContainerRef={chatScrollContainerRef}
        />
      </div>

      {/* Right Column: Chat Partner Profile Panel (Docked on wide screens) */}
      {isWideScreen && showProfilePanel && activeConversation && (
        <div style={{ flexShrink: 0, height: '100%', zIndex: 5 }}>
          <ChatUserProfilePanel
            user={activeConversation.otherUser}
            onUnmatch={handleUnmatchCurrent}
            onBlock={handleBlockCurrent}
            onClose={() => setShowProfilePanel(false)}
          />
        </div>
      )}

      {/* Drawer fallback for medium screens (< 1024px) when user toggles profile */}
      {!isWideScreen && (
        <Drawer
          title="Thông tin bạn chat"
          placement="right"
          width={340}
          open={showProfilePanel && !!activeConversation}
          onClose={() => setShowProfilePanel(false)}
          bodyStyle={{ padding: 0 }}
        >
          <ChatUserProfilePanel
            user={activeConversation?.otherUser}
            onUnmatch={() => {
              setShowProfilePanel(false);
              handleUnmatchCurrent();
            }}
            onBlock={() => {
              setShowProfilePanel(false);
              handleBlockCurrent();
            }}
            onClose={() => setShowProfilePanel(false)}
          />
        </Drawer>
      )}
    </div>
  );
};

export default ChatView;
