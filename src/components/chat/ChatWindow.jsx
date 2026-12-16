import React from 'react';
import {
  Avatar,
  Typography,
  Space,
  Input,
  Button,
  Popconfirm,
  Alert,
  Tooltip,
} from 'antd';
import {
  ArrowLeftOutlined,
  SendOutlined,
  StopOutlined,
  UserDeleteOutlined,
  DownOutlined,
  MessageOutlined,
  InfoCircleOutlined,
} from '@ant-design/icons';
import MessageBubble from './MessageBubble';
import { FALLBACK_IMAGE } from '../../data/profiles';
import { ChatModel } from '../../models/ChatModel';

const { Title, Text } = Typography;
const { TextArea } = Input;

const ICEBREAKERS = [
  'Chào bạn, rất vui được ghép đôi!',
  'Cuối tuần bạn thường làm gì?',
  'Hôm nào mình đi cà phê nhé?',
];

export const ChatWindow = ({
  conversation,
  messages = [],
  currentUserId,
  inputText,
  isTyping,
  hasNewMessagesScrolledUp,
  onInputChange,
  onSendMessage,
  onBack,
  onScroll,
  onScrollToBottom,
  onUnmatch,
  onBlock,
  onToggleProfilePanel,
  showProfilePanel,
  messagesEndRef,
  chatScrollContainerRef,
}) => {
  if (!conversation) {
    return (
      <div className="chat-paper"
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          height: '100%',
          color: '#8c8c8c',
          backgroundColor: '#fcf8f1',
          padding: 24,
          textAlign: 'center',
        }}
      >
        <MessageOutlined style={{ fontSize: 48, color: '#bfbfbf', marginBottom: 12 }} />
        <Title level={4} style={{ color: '#595959', marginBottom: 4 }}>
          Chọn một cuộc trò chuyện
        </Title>
        <Text type="secondary">
          Bắt đầu kết nối và trò chuyện với người bạn đã ghép đôi!
        </Text>
      </div>
    );
  }

  const { otherUser, isMatchActive, isBlocked } = conversation;

  const handleKeyDown = (e) => {
    // Prevent sending while IME composition is underway (Vietnamese typing telex/vni)
    if (e.nativeEvent.isComposing) return;

    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      onSendMessage();
    }
  };

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        backgroundColor: '#fcf8f1',
        position: 'relative',
      }}
    >
      {/* Chat Header */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '12px 16px',
          background: '#ffffff',
          borderBottom: '1px solid #f0f0f0',
          boxShadow: '0 2px 6px rgba(0,0,0,0.03)',
          zIndex: 10,
        }}
      >
        <div
          onClick={onToggleProfilePanel}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            cursor: onToggleProfilePanel ? 'pointer' : 'default',
            userSelect: 'none',
          }}
        >
          {onBack && (
            <Button
              type="text"
              icon={<ArrowLeftOutlined />}
              onClick={(e) => {
                e.stopPropagation();
                onBack();
              }}
              aria-label="Quay lại danh sách"
            />
          )}

          <Avatar src={otherUser?.avatar || FALLBACK_IMAGE} size={42} />

          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <Text strong style={{ fontSize: 15 }}>
                {otherUser?.displayName}
              </Text>
            </div>
            <Text type="secondary" style={{ fontSize: 12 }}>
              {otherUser?.occupation}
            </Text>
          </div>
        </div>

        {/* Action icons: Info Panel, Unmatch & Block */}
        <Space size="small">
          {onToggleProfilePanel && (
            <Tooltip title={showProfilePanel ? 'Ẩn thông tin cá nhân' : 'Xem thông tin cá nhân'}>
              <Button
                type={showProfilePanel ? 'default' : 'text'}
                icon={<InfoCircleOutlined />}
                onClick={onToggleProfilePanel}
                style={{
                  color: showProfilePanel ? 'var(--date-red)' : '#595959',
                  borderColor: showProfilePanel ? '#fecdd3' : undefined,
                  borderRadius: 8,
                }}
                aria-label="Thông tin người chat"
              />
            </Tooltip>
          )}

          <Popconfirm
            title="Hủy ghép đôi"
            description="Bạn có chắc muốn hủy ghép đôi? Hai bạn sẽ không thể gửi tin nhắn mới cho nhau nữa."
            okText="Hủy ghép đôi"
            cancelText="Đóng"
            okButtonProps={{ danger: true }}
            onConfirm={onUnmatch}
          >
            <Tooltip title="Hủy ghép đôi">
              <Button
                type="text"
                danger
                icon={<UserDeleteOutlined />}
                aria-label="Hủy ghép đôi"
              />
            </Tooltip>
          </Popconfirm>

          <Popconfirm
            title="Chặn người dùng này"
            description="Người này sẽ không thể tìm thấy bạn hoặc gửi tin nhắn cho bạn. Thao tác này sẽ hủy ghép đôi nếu có."
            okText="Chặn"
            cancelText="Đóng"
            okButtonProps={{ danger: true }}
            onConfirm={onBlock}
          >
            <Tooltip title="Chặn người dùng">
              <Button
                type="text"
                danger
                icon={<StopOutlined />}
                aria-label="Chặn người dùng"
              />
            </Tooltip>
          </Popconfirm>
        </Space>
      </div>

      {/* Warning banner if inactive or blocked */}
      {(!isMatchActive || isBlocked) && (
        <Alert
          message={
            isBlocked
              ? 'Người dùng này đang bị chặn. Bạn không thể gửi tin nhắn mới.'
              : 'Ghép đôi đã kết thúc. Bạn chỉ có thể xem lại lịch sử trò chuyện cũ.'
          }
          type="warning"
          showIcon
          style={{ margin: '8px 12px 0' }}
        />
      )}

      {/* Messages Scroll Area */}
      <div
        className="chat-paper"
        ref={chatScrollContainerRef}
        onScroll={onScroll}
        style={{
          flex: 1,
          overflowY: 'auto',
          padding: '16px 20px',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        {messages.length === 0 && isMatchActive && !isBlocked && (
          <div
            style={{
              margin: 'auto 0',
              textAlign: 'center',
              padding: '24px 12px',
            }}
          >
            <Text type="secondary" style={{ display: 'block', marginBottom: 12, fontSize: 13 }}>
              Chưa có tin nhắn nào. Chọn một câu mở lời nhanh với {otherUser?.displayName}:
            </Text>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, justifyContent: 'center' }}>
              {ICEBREAKERS.map((text) => (
                <Button
                  key={text}
                  size="small"
                  shape="round"
                  onClick={() => onInputChange(text)}
                  style={{
                    background: '#fffcf7',
                    borderColor: '#e9e1d9',
                    color: '#261f20',
                    fontSize: 13,
                    height: 32,
                  }}
                >
                  {text}
                </Button>
              ))}
            </div>
          </div>
        )}

        {messages.map((msg, index) => {
          const isMe = msg.senderId === currentUserId;
          const prevMsg = index > 0 ? messages[index - 1] : null;
          const showDateDivider =
            !prevMsg ||
            ChatModel.formatDateDivider(prevMsg.createdAt) !==
            ChatModel.formatDateDivider(msg.createdAt);

          return (
            <MessageBubble
              key={msg.id}
              message={msg}
              isMe={isMe}
              showDateDivider={showDateDivider}
            />
          );
        })}

        {/* Typing indicator */}
        {isTyping && (
          <div
            aria-live="polite"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 10,
              padding: '8px 14px',
              borderRadius: '18px 18px 18px 4px',
              background: '#fffcf7',
              border: '1px solid #e9e1d9',
              width: 'fit-content',
              marginBottom: 10,
              fontSize: 12,
              color: '#695e59',
            }}
          >
            <span className="typing-dots" aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
            <span>{otherUser?.displayName} đang nhập</span>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Floating 'New Messages' Badge */}
      {hasNewMessagesScrolledUp && (
        <div
          style={{
            position: 'absolute',
            bottom: 84,
            left: '50%',
            transform: 'translateX(-50%)',
            zIndex: 20,
          }}
        >
          <Button
            type="primary"
            size="small"
            icon={<DownOutlined />}
            onClick={onScrollToBottom}
            style={{
              borderRadius: 20,
              background: 'var(--date-red)',
              boxShadow: '0 4px 12px rgba(207,32,56,0.28)',
            }}
          >
            Tin nhắn mới ↓
          </Button>
        </div>
      )}

      {/* Chat Input Bar */}
      <div
        style={{
          padding: '12px 16px',
          background: '#ffffff',
          borderTop: '1px solid #f0f0f0',
          paddingBottom: 'max(14px, env(safe-area-inset-bottom))',
        }}
      >
        <div style={{ display: 'flex', gap: 10, alignItems: 'flex-end' }}>
          <TextArea
            value={inputText}
            onChange={(e) => onInputChange(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={
              !isMatchActive || isBlocked
                ? 'Không thể gửi tin nhắn trong cuộc trò chuyện này'
                : 'Nhập tin nhắn'
            }
            disabled={!isMatchActive || isBlocked}
            autoSize={{ minRows: 1, maxRows: 4 }}
            style={{ borderRadius: 16, padding: '8px 12px' }}
          />

          <Button
            type="primary"
            icon={<SendOutlined />}
            onClick={onSendMessage}
            disabled={!isMatchActive || isBlocked || !inputText.trim()}
            style={{
              borderRadius: '50%',
              width: 40,
              height: 40,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: !inputText.trim() ? undefined : 'var(--date-red)',
            }}
            aria-label="Gửi tin nhắn"
          />
        </div>
      </div>
    </div>
  );
};

export default ChatWindow;
