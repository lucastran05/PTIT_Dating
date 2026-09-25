import React from 'react';
import { Input, List, Avatar, Badge, Typography, Empty } from 'antd';
import { SearchOutlined } from '@ant-design/icons';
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
      <div style={{ padding: '16px 16px 12px' }}>
        <Input
          prefix={<SearchOutlined style={{ color: '#bfbfbf' }} />}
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
                  onClick={() => onSelect(conv.id)}
                  style={{
                    padding: '12px 16px',
                    margin: '2px 8px',
                    borderRadius: 12,
                    cursor: 'pointer',
                    background: isSelected ? '#fff1f0' : 'transparent',
                    transition: 'all 0.2s',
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
                            color: conv.unreadCount > 0 ? '#e60012' : '#8c8c8c',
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
