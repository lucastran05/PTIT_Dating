import React, { useState, useEffect } from 'react';
import {
  Drawer,
  Form,
  Slider,
  Select,
  Button,
  Space,
  Typography,
  Divider,
  Row,
  Col,
} from 'antd';
import {
  FilterOutlined,
  ReloadOutlined,
  CheckOutlined,
  EnvironmentOutlined,
} from '@ant-design/icons';
import { CONNECTION_GOALS } from '../../controllers/useProfileController';
import CampusMapFilter from '../discover/CampusMapFilter';
import {
  VIETMAP_PROVINCES_LIST,
  getVietmapWardsByProvince,
} from '../../data/vietnamAddressData';

const { Text } = Typography;

export const FilterDrawer = ({
  visible,
  onClose,
  initialFilters = {},
  availableInterests = [],
  onApply,
  onReset,
}) => {
  const [form] = Form.useForm();
  const [maxDistance, setMaxDistance] = useState(initialFilters.maxDistance || 20);
  const [filterProvince, setFilterProvince] = useState(initialFilters.addressProvince || 'all');

  useEffect(() => {
    if (visible) {
      form.setFieldsValue({
        ageRange: initialFilters.ageRange || [18, 120],
        area: initialFilters.area || 'all',
        maxDistance: initialFilters.maxDistance || 20,
        connectionGoal: initialFilters.connectionGoal || 'all',
        interests: initialFilters.interests || [],
        regionalScope: initialFilters.regionalScope || 'all',
        addressProvince: initialFilters.addressProvince || 'all',
        addressWard: initialFilters.addressWard || 'all',
        sortByProximity: initialFilters.sortByProximity !== false,
      });
      setMaxDistance(initialFilters.maxDistance || 20);
      setFilterProvince(initialFilters.addressProvince || 'all');
    }
  }, [visible, initialFilters, form]);

  const handleSubmit = (values) => {
    onApply({
      ...values,
      maxDistance,
    });
  };

  const handleResetClick = () => {
    form.resetFields();
    setMaxDistance(20);
    setFilterProvince('all');
    onReset();
  };

  return (
    <Drawer
      title={
        <Space>
          <FilterOutlined style={{ color: '#e60012' }} />
          <span>Bộ lọc</span>
        </Space>
      }
      placement="right"
      onClose={onClose}
      open={visible}
      width={480}
      extra={
        <Button size="small" icon={<ReloadOutlined />} onClick={handleResetClick}>
          Xóa bộ lọc
        </Button>
      }
    >
      <Form form={form} layout="vertical" onFinish={handleSubmit}>


        {/* Tìm kiếm theo địa chỉ 2 cấp tùy chọn */}
        <div style={{ marginBottom: 20 }}>
          <Text strong style={{ display: 'block', marginBottom: 8 }}>
            <EnvironmentOutlined style={{ color: '#e60012', marginRight: 6 }} />
            Lọc theo địa chỉ
          </Text>
          <Form.Item name="regionalScope" label="So với hồ sơ của bạn" style={{ marginBottom: 12 }}>
            <Select options={[
              { value: 'all', label: 'Tất cả' },
              { value: 'same_hometown', label: 'Cùng quê quán (tỉnh/thành)' },
              { value: 'same_province', label: 'Cùng tỉnh/thành đang ở' },
              { value: 'same_ward', label: 'Cùng phường/xã đang ở' },
            ]} />
          </Form.Item>
          <Text strong>Nơi ở hiện tại của người muốn tìm</Text>

          <Row gutter={8}>
            <Col span={12}>
              <Form.Item name="addressProvince" label="Tỉnh / Thành phố" style={{ marginBottom: 8 }}>
                <Select
                  size="middle"
                  showSearch
                  placeholder="Chọn Tỉnh/Thành"
                  style={{ borderRadius: 8 }}
                  onChange={(val) => {
                    setFilterProvince(val);
                    form.setFieldsValue({
                      addressWard: 'all',
                    });
                  }}
                >
                  <Select.Option value="all">Tất cả</Select.Option>
                  {VIETMAP_PROVINCES_LIST.map((p) => (
                    <Select.Option key={p} value={p}>
                      {p}
                    </Select.Option>
                  ))}
                </Select>
              </Form.Item>
            </Col>

            <Col span={12}>
              <Form.Item name="addressWard" label="Phường / Xã / Thị trấn" style={{ marginBottom: 8 }}>
                <Select
                  size="middle"
                  showSearch
                  placeholder="Chọn Phường/Xã"
                  style={{ borderRadius: 8 }}
                  disabled={filterProvince === 'all'}
                >
                  <Select.Option value="all">Tất cả</Select.Option>
                  {filterProvince !== 'all' &&
                    getVietmapWardsByProvince(filterProvince).map((w) => (
                      <Select.Option key={w} value={w}>
                        {w}
                      </Select.Option>
                    ))}
                </Select>
              </Form.Item>
            </Col>
          </Row>
        </div>


        {/* Interactive Radius Map Section */}
        <div style={{ marginBottom: 20 }}>
          <Form.Item>
            <CampusMapFilter
              maxDistance={maxDistance}
              onDistanceChange={(dist) => {
                setMaxDistance(dist);
                form.setFieldValue('maxDistance', dist);
              }}
              compact
            />
          </Form.Item>
        </div>

        {/* Age Range Slider */}
        <Form.Item label={<Text strong>Khoảng tuổi</Text>} name="ageRange">
          <Slider
            range
            min={18}
            max={120}
            marks={{
              18: '18',
              40: '40',
              70: '70',
              120: '120',
            }}
          />
        </Form.Item>

        {/* Connection Goal */}
        <Form.Item label={<Text strong>Mục đích kết nối</Text>} name="connectionGoal">
          <Select size="large" style={{ borderRadius: 10 }}>
            <Select.Option value="all">Tất cả mục đích</Select.Option>
            {CONNECTION_GOALS.map((goal) => (
              <Select.Option key={goal} value={goal}>
                {goal}
              </Select.Option>
            ))}
          </Select>
        </Form.Item>

        {/* Interests */}
        <Form.Item
          label={<Text strong>Sở thích</Text>}
          name="interests"
        >
          <Select
            mode="multiple"
            size="large"
            placeholder="Chọn sở thích quan tâm..."
            allowClear
            style={{ width: '100%', borderRadius: 10 }}
          >
            {availableInterests.map((item) => (
              <Select.Option key={item.id} value={item.name}>
                {item.name} ({item.category})
              </Select.Option>
            ))}
          </Select>
        </Form.Item>

        <Divider style={{ margin: '24px 0 16px' }} />

        <Form.Item>
          <Button
            type="primary"
            htmlType="submit"
            icon={<CheckOutlined />}
            size="large"
            block
            style={{ background: '#e60012', borderRadius: 12, height: 44, fontWeight: 600 }}
          >
            Áp dụng bộ lọc
          </Button>
        </Form.Item>
      </Form>
    </Drawer>
  );
};

export default FilterDrawer;
