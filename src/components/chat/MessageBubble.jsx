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
              ? 'linear-gradient(135deg, #e11d48 0%, #f97316 100%)'
              : '#ffffff',
            color: isMe ? '#ffffff' : '#261f20',
            border: isMe ? 'none' : '1px solid #f3d5dc',
            boxShadow: isMe
              ? '0 4px 14px rgba(225,29,72,0.24)'
              : '0 2px 8px rgba(38,31,32,0.05)',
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
