import React from 'react';
import { Input, List, Avatar, Badge, Typography, Empty, Tag } from 'antd';
import { SearchOutlined, MessageOutlined } from '@ant-design/icons';
import { FALLBACK_IMAGE } from '../../data/profiles';
import { ChatModel } from '../../models/ChatModel';

const { Text } = Typography;

export const ConversationList = ({
  conversations,
  activeId,
  searchQuery,
  onSearchChange,
  onSelect,
}) => {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        borderRight: '1px solid #f0f0f0',
        background: '#ffffff',
      }}
    >
      {/* Search Header */}
      <div
        style={{
          padding: '16px 16px 12px',
          background: 'linear-gradient(135deg, #fff1f2 0%, #ffedd5 100%)',
          borderBottom: '1px solid #fecdd3',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span
              style={{
                width: 30,
                height: 30,
                borderRadius: 10,
                background: 'var(--date-grad)',
                color: '#ffffff',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 15,
              }}
            >
              <MessageOutlined />
            </span>
            <Text strong style={{ fontSize: 16, fontFamily: 'var(--display)', color: '#881337' }}>
              Trò chuyện
            </Text>
          </div>
          <Tag
            style={{
              borderRadius: 12,
              fontWeight: 700,
              margin: 0,
              border: 'none',
              background: '#e11d48',
              color: '#ffffff',
            }}
          >
            {conversations.length}
          </Tag>
        </div>
        <Input
          prefix={<SearchOutlined style={{ color: '#be123c' }} />}
          placeholder="Tìm kiếm bạn bè đã ghép đôi..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          allowClear
          size="middle"
          style={{ borderRadius: 20 }}
        />
      </div>

      {/* List */}
      <div style={{ flex: 1, overflowY: 'auto' }}>
        {conversations.length === 0 ? (
          <div style={{ padding: '40px 16px', textAlign: 'center' }}>
            <Empty
              image={Empty.PRESENTED_IMAGE_SIMPLE}
              description={searchQuery ? 'Không tìm thấy bạn ghép đôi phù hợp' : 'Chưa có cuộc trò chuyện nào'}
            />
          </div>
        ) : (
          <List
            itemLayout="horizontal"
            dataSource={conversations}
            renderItem={(conv) => {
              const isSelected = conv.id === activeId;
              const otherUser = conv.otherUser;
              const lastMsg = conv.latestMessage;
              const timeDisplay = lastMsg
                ? ChatModel.formatDateDivider(lastMsg.createdAt) === 'Hôm nay'
                  ? ChatModel.formatMessageTime(lastMsg.createdAt)
                  : ChatModel.formatDateDivider(lastMsg.createdAt)
                : '';

              return (
                <div
                  key={conv.id}
                  role="button"
                  tabIndex={0}
                  onClick={() => onSelect(conv.id)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onSelect(conv.id);
                    }
                  }}
                  style={{
                    padding: '12px 16px',
                    margin: '2px 8px',
                    borderRadius: 12,
                    cursor: 'pointer',
                    background: isSelected ? '#fff1f2' : 'transparent',
                    transition: 'background-color 0.2s ease',
                  }}
                  className="conversation-item"
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <Badge count={conv.unreadCount} overflowCount={99} offset={[-4, 4]}>
                      <Avatar
                        src={otherUser?.avatar || FALLBACK_IMAGE}
                        size={48}
                        style={{ border: '2px solid #fff' }}
                      />
                    </Badge>

                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'baseline',
                          marginBottom: 4,
                        }}
                      >
                        <Text strong style={{ fontSize: 14, color: '#262626' }} ellipsis>
                          {otherUser?.displayName}
                        </Text>
                        <Text type="secondary" style={{ fontSize: 11, marginLeft: 8 }}>
                          {timeDisplay}
                        </Text>
                      </div>

                      <div style={{ display: 'flex', alignItems: 'center' }}>
                        <Text
                          type={conv.unreadCount > 0 ? undefined : 'secondary'}
                          strong={conv.unreadCount > 0}
                          ellipsis
                          style={{
                            fontSize: 12,
                            color: conv.unreadCount > 0 ? 'var(--date-red)' : '#8c8c8c',
                            maxWidth: '100%',
                          }}
                        >
                          {lastMsg ? lastMsg.content : <i>Bắt đầu trò chuyện...</i>}
                        </Text>
                      </div>
                    </div>
                  </div>
                </div>
              );
            }}
          />
        )}
      </div>
    </div>
  );
};

export default ConversationList;
