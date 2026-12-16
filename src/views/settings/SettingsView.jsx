import { Link } from 'react-router-dom';
import { visibilityGroups, visibilityOf } from '../../models/UserModel';
import {
  Card,
  Select,
  Typography,
  List,
  Avatar,
  Button,
  Popconfirm,
  Space,
  Empty,
} from 'antd';
import {
  StopOutlined,
  UnlockOutlined,
} from '@ant-design/icons';
import { useSettingsController } from '../../controllers/useSettingsController';
import { FALLBACK_IMAGE } from '../../data/profiles';

const { Title, Text } = Typography;

export const SettingsView = () => {
  const {
    currentUser, savingVisibility, changeVisibility,
    blockedUsers,
    handleUnblockUser,
  } = useSettingsController();

  return (
    <div style={{ maxWidth: 800, margin: '0 auto', width: '100%', padding: '24px 16px' }}>
      <Title level={3} style={{ margin: '0 0 20px', fontFamily: 'var(--display)' }}>
        Cài đặt &amp; Quyền riêng tư
      </Title>
      <Space direction="vertical" size="large" style={{ width: '100%' }}>
        {[false, true].map(sensitive => (
          <Card key={String(sensitive)} style={{ borderRadius: 16 }}
            title={sensitive ? 'Thông tin nhạy cảm' : 'Thông tin công khai'}>
            <Text type="secondary">
              {sensitive
                ? 'Các mục này mặc định ẩn. Bạn có thể chia sẻ riêng với người đang ghép đôi.'
                : 'Tên hiển thị, ảnh đại diện và tuổi luôn công khai. Bạn có thể chọn ai được xem từng nhóm bên dưới.'}
            </Text>
            {visibilityGroups.filter(group => Boolean(group.sensitive) === sensitive).map(group => (
              <div key={group.key} style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center',
                justifyContent: 'space-between', gap: 8, padding: '14px 0', borderBottom: '1px solid #eee' }}>
                <Text strong>{group.label}</Text>
                <Select aria-label={group.label} style={{ width: 196 }}
                  value={visibilityOf(currentUser, group)} disabled={savingVisibility}
                  onChange={mode => changeVisibility(group.key, mode)}
                  options={[
                    ...(sensitive ? [] : [{ value: 'public', label: 'Công khai' }]),
                    { value: 'matched', label: 'Chỉ khi đã ghép đôi' },
                    { value: 'hidden', label: 'Chỉ mình tôi' },
                  ]} />
              </div>
            ))}
            {sensitive && (
              <div style={{ marginTop: 16 }}>
                <Text strong>Địa chỉ dùng để lọc ghép đôi</Text>
                <p>Quê quán · {currentUser.hometown || 'Chưa cập nhật'}<br />
                  <Text type="secondary">Dùng tỉnh/thành quê quán để tìm người đồng hương.</Text>
                </p>
                <p>Nơi ở hiện tại · {[currentUser.currentAddress?.ward, currentUser.currentAddress?.province].filter(Boolean).join(', ') || 'Chưa cập nhật'}<br />
                  <Text type="secondary">Dùng tỉnh/thành và phường/xã để lọc người ở cùng khu vực.</Text>
                </p>
                <p>Bộ lọc vẫn dùng hai địa chỉ khi bạn ẩn chúng. Người khác có thể suy ra khu vực qua kết quả lọc.</p>
                <p>Hồ sơ của bạn luôn ẩn ngày sinh đầy đủ, email, phường/xã, tên đường và số nhà với người khác.</p>
                <Link to="/profile#dia-chi">Chỉnh sửa địa chỉ trong hồ sơ</Link>
              </div>
            )}
          </Card>
        ))}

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
