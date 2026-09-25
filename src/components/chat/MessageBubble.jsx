import { Divider } from 'antd';
import { ChatModel } from '../../models/ChatModel';

export const MessageBubble = ({ message, isMe, showDateDivider }) => {
  const timeStr = ChatModel.formatMessageTime(message.createdAt);
  const dateStr = ChatModel.formatDateDivider(message.createdAt);

  return (
    <div style={{ width: '100%', marginBottom: 12 }}>
      {showDateDivider && (
        <Divider style={{ margin: '16px 0 12px', fontSize: 12, color: '#888' }}>
          <span style={{ background: '#f0f0f0', padding: '2px 10px', borderRadius: 10 }}>
            {dateStr}
          </span>
        </Divider>
      )}

      <div
        style={{
          display: 'flex',
          justifyContent: isMe ? 'flex-end' : 'flex-start',
          alignItems: 'flex-end',
        }}
      >
        <div
          style={{
            maxWidth: '75%',
            padding: '10px 16px',
            borderRadius: isMe ? '18px 18px 4px 18px' : '18px 18px 18px 4px',
            background: isMe
              ? 'linear-gradient(135deg, #e60012 0%, #ff4d4f 100%)'
              : '#ffffff',
            color: isMe ? '#ffffff' : '#262626',
            boxShadow: isMe
              ? '0 2px 8px rgba(230,0,18,0.25)'
              : '0 2px 8px rgba(0,0,0,0.06)',
            wordBreak: 'break-word',
            fontSize: 14,
            lineHeight: 1.5,
          }}
        >
          <div>{message.content}</div>
          <div
            style={{
              fontSize: 10,
              color: isMe ? 'rgba(255,255,255,0.75)' : '#8c8c8c',
              textAlign: isMe ? 'right' : 'left',
              marginTop: 4,
            }}
          >
            {timeStr}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MessageBubble;
