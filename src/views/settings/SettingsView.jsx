import {
  Card,
  Typography,
  List,
  Avatar,
  Button,
  Popconfirm,
  Space,
  Empty,
} from 'antd';
import {
  SettingOutlined,
  StopOutlined,
  UnlockOutlined,
} from '@ant-design/icons';
import { useSettingsController } from '../../controllers/useSettingsController';
import { FALLBACK_IMAGE } from '../../data/profiles';

const { Title, Text } = Typography;

export const SettingsView = () => {
  const {
    blockedUsers,
    handleUnblockUser,
  } = useSettingsController();

  return (
    <div style={{ maxWidth: 800, margin: '0 auto', width: '100%', padding: '24px 16px' }}>
      <div style={{ marginBottom: 24, display: 'flex', alignItems: 'center', gap: 12 }}>
        <SettingOutlined style={{ fontSize: 26, color: '#e60012' }} />
        <div>
          <Title level={3} style={{ margin: 0 }}>
            Cài đặt & Quyền riêng tư
          </Title>
        </div>
      </div>

      <Space direction="vertical" size="large" style={{ width: '100%' }}>

        {/* Blocked Users Card */}
        <Card
          title={
            <Space>
              <StopOutlined style={{ color: '#ff4d4f' }} />
              <span>Danh sách người dùng đã chặn ({blockedUsers.length})</span>
            </Space>
          }
          style={{ borderRadius: 16 }}
        >
          {blockedUsers.length === 0 ? (
            <Empty
              image={Empty.PRESENTED_IMAGE_SIMPLE}
              description="Bạn chưa chặn người dùng nào"
            />
          ) : (
            <List
              itemLayout="horizontal"
              dataSource={blockedUsers}
              renderItem={(user) => (
                <List.Item
                  actions={[
                    <Popconfirm
                      title="Bỏ chặn người dùng này?"
                      description="Người dùng này sẽ có thể hiển thị lại trong danh sách khám phá. Lưu ý: Lượt ghép đôi trước đó sẽ không tự động phục hồi."
                      onConfirm={() => handleUnblockUser(user.id)}
                      okText="Bỏ chặn"
                      cancelText="Hủy"
                    >
                      <Button icon={<UnlockOutlined />} size="small">
                        Bỏ chặn
                      </Button>
                    </Popconfirm>,
                  ]}
                >
                  <List.Item.Meta
                    avatar={<Avatar src={user.avatar || FALLBACK_IMAGE} size={42} />}
                    title={<Text strong>{user.displayName}</Text>}
                    description={`${user.major} • Cơ sở ${user.campus}`}
                  />
                </List.Item>
              )}
            />
          )}
        </Card>
      </Space>
    </div>
  );
};

export default SettingsView;
