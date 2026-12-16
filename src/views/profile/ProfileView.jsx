import { Link, useLocation } from 'react-router-dom';
import { preferences } from '../../models/Pairing';
import React, { useState, useEffect, useRef, useMemo } from 'react';
import {
  Card,
  Form,
  Input,
  Button,
  DatePicker,
  Select,
  Typography,
  Space,
  Row,
  Col,
  Tag,
  Divider,
  message,
  Switch,
} from 'antd';
import {
  UserOutlined,
  SaveOutlined,
  PictureOutlined,
  UploadOutlined,
  SmileOutlined,
  FireOutlined,
  AimOutlined,
  EnvironmentOutlined,
} from '@ant-design/icons';
import dayjs from 'dayjs';
import { useProfileController } from '../../controllers/useProfileController';
import { FALLBACK_IMAGE } from '../../data/profiles';
import { UserModel } from '../../models/UserModel';
import ImageCropModal from '../../components/profile/ImageCropModal';
import {
  ALL_VIETNAM_PROVINCES,
  VIETMAP_PROVINCES_LIST,
  getVietmapWardsByProvince,
  formatFullAddress,
} from '../../data/vietnamAddressData';

const { Title, Text } = Typography;
const { TextArea } = Input;

export const ProfileView = () => {
  const {
    currentUser,
    isSubmitting,
    availableInterests,
    connectionGoals,
    genders,
    zodiacSigns,
    mbtiTypes,
    workoutHabits,
    drinkingHabits,
    smokingHabits,
    petHabits,
    handleUpdateProfile,
  } = useProfileController();

  const [form] = Form.useForm();
  const [position, setPosition] = useState(currentUser?.location || null);
  const [locating, setLocating] = useState(false);
  const locate = () => {
    if (!navigator.geolocation) return message.error('Trình duyệt không hỗ trợ định vị.');
    setLocating(true);
    navigator.geolocation.getCurrentPosition(({coords}) => {
      setPosition({lat:Math.round(coords.latitude*100)/100, lng:Math.round(coords.longitude*100)/100});
      setLocating(false);
    }, () => {
      message.error('Không lấy được vị trí. Bạn vẫn có thể lọc theo địa chỉ.');
      setLocating(false);
    }, {timeout:10000});
  };
  const { hash } = useLocation();
  useEffect(() => {
    if (hash === '#dia-chi') document.getElementById('dia-chi')?.scrollIntoView();
  }, [hash]);
  const [selectedAvatar, setSelectedAvatar] = useState(currentUser?.avatar || '');
  const [liveAge, setLiveAge] = useState(currentUser?.age || 20);

  // Crop modal state
  const [isCropModalVisible, setIsCropModalVisible] = useState(false);
  const [imageToCrop, setImageToCrop] = useState('');
  const [addressProvince, setAddressProvince] = useState();
  const fileInputRef = useRef(null);
  const initializedUserIdRef = useRef(null);

  const watchedProvince = Form.useWatch('addressProvince', form) || addressProvince;

  const provinceOptions = useMemo(() => {
    return VIETMAP_PROVINCES_LIST.map((p) => ({ label: p, value: p }));
  }, []);

  const vietmapWards = useMemo(() => {
    return getVietmapWardsByProvince(watchedProvince);
  }, [watchedProvince]);

  const wardOptions = useMemo(() => {
    return vietmapWards.map((w) => ({ label: w, value: w }));
  }, [vietmapWards]);

  const handleProvinceChange = (newProv) => {
    if (!newProv) return;
    setAddressProvince(newProv);
    form.setFieldsValue({ addressWard: undefined });
  };

  useEffect(() => {
    if (currentUser && initializedUserIdRef.current !== currentUser.id) {
      initializedUserIdRef.current = currentUser.id;

      const userAddr = currentUser.currentAddress || {};
      setAddressProvince(userAddr.province);

      form.setFieldsValue({
        displayName: currentUser.displayName,
        birthDate: currentUser.birthDate ? dayjs(currentUser.birthDate) : null,
        gender: currentUser.gender,
        height: currentUser.height,
        hometown: currentUser.hometown,
        occupation: currentUser.occupation,
        addressProvince: userAddr.province,
        addressWard: userAddr.ward,
        addressStreet: userAddr.street || '',

        ...Object.fromEntries(preferences.map(({ key }) => [key, currentUser[key] || []])),
        randomEnabled: currentUser.randomEnabled === true,
        connectionGoal: currentUser.connectionGoal,
        datingPrompt: currentUser.datingPrompt || '',
        zodiac: currentUser.zodiac,
        mbti: currentUser.mbti,
        workout: currentUser.workout,
        pet: currentUser.pet,
        bio: currentUser.bio,
        interests: currentUser.interests || [],
      });
      setSelectedAvatar(currentUser.avatar);
      setLiveAge(currentUser.age);
    }
  }, [currentUser, form]);

  const handleDateChange = (date) => {
    if (date) {
      const age = UserModel.calculateAge(date.format('YYYY-MM-DD'));
      setLiveAge(age);
    }
  };

  // Handle local file select for cropping
  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Check size limit (max 10MB)
    if (file.size > 10 * 1024 * 1024) {
      message.error('Dung lượng ảnh vượt quá 10MB. Vui lòng chọn ảnh nhỏ hơn!');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      setImageToCrop(reader.result);
      setIsCropModalVisible(true);
    };
    reader.onerror = () => {
      message.error('Không thể đọc file ảnh');
    };
    reader.readAsDataURL(file);

    // Reset input value so same file can be re-selected if desired
    e.target.value = '';
  };


  // Applied cropped avatar
  const handleCropComplete = (croppedDataUrl) => {
    setSelectedAvatar(croppedDataUrl);
    message.success('Đã áp dụng ảnh đại diện đã cắt!');
  };

  const onFinish = async (values) => {
    const province = values.addressProvince;
    const ward = values.addressWard;
    const street = values.addressStreet ? values.addressStreet.trim() : '';

    const currentAddress = {
      province,
      district: '',
      ward,
      street,
      fullAddress: formatFullAddress({ province, district: '', ward, street }),
    };


    const formattedData = {
      ...values,
      displayName: values.displayName.trim(),
      bio: values.bio ? values.bio.trim() : '',
      datingPrompt: values.datingPrompt ? values.datingPrompt.trim() : '',
      hometown: values.hometown ? values.hometown.trim() : '',
      birthDate: values.birthDate ? values.birthDate.format('YYYY-MM-DD') : '',
      avatar: selectedAvatar || currentUser.avatar,
      currentAddress,
      location: position,
    };

    await handleUpdateProfile(formattedData);
  };

  return (
    <div style={{ maxWidth: 840, margin: '0 auto', width: '100%', padding: '24px 16px 60px' }}>
      <Title level={3} style={{ margin: '0 0 20px', fontFamily: 'var(--display)' }}>
        Hồ sơ cá nhân
      </Title>
      <Form
        form={form}
        layout="vertical"
        onFinish={onFinish}
        requiredMark={false}
      >
        {/* Section 1: Avatar Upload & Crop */}
        <Card
          title={
            <Space size={8}>
              <PictureOutlined style={{ color: '#e60012' }} />
              <span style={{ fontWeight: 600 }}>Ảnh đại diện & Cắt ảnh</span>
            </Space>
          }
          style={{
            borderRadius: 16,
            boxShadow: '0 4px 16px rgba(0,0,0,0.04)',
            border: '1px solid #f0f0f0',
            marginBottom: 24,
          }}
          bodyStyle={{ padding: 24 }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
            {/* Main Avatar Preview */}
            <div
              style={{
                position: 'relative',
                width: 140,
                height: 140,
                borderRadius: '50%',
                boxShadow: '0 8px 24px rgba(230,0,18,0.2)',
                border: '4px solid #fff',
                overflow: 'hidden',
                marginBottom: 16,
                background: '#f5f5f5',
              }}
            >
              <img
                src={selectedAvatar || FALLBACK_IMAGE}
                alt="Avatar"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = FALLBACK_IMAGE;
                }}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </div>

            {/* Upload & Crop Buttons */}
            <Space size="middle" wrap style={{ justifyContent: 'center', marginBottom: 20 }}>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                style={{ display: 'none' }}
              />
              <Button
                type="primary"
                icon={<UploadOutlined />}
                onClick={() => fileInputRef.current?.click()}
                style={{ background: '#e60012', borderRadius: 20 }}
              >
                Tải ảnh mới từ thiết bị
              </Button>
            </Space>
          </div>
        </Card>

        {/* Section 2: Basic Dating Info */}
        <Card
          title={
            <Space size={8}>
              <UserOutlined style={{ color: '#e60012' }} />
              <span style={{ fontWeight: 600 }}>Thông tin cơ bản & Ngoại hình</span>
            </Space>
          }
          style={{
            borderRadius: 16,
            boxShadow: '0 4px 16px rgba(0,0,0,0.04)',
            border: '1px solid #f0f0f0',
            marginBottom: 24,
          }}
          bodyStyle={{ padding: 24 }}
        >
          <Row gutter={16}>
            <Col xs={24} sm={12}>
              <Form.Item
                label="Họ và tên hiển thị"
                name="displayName"
                rules={[{ required: true, message: 'Vui lòng nhập tên hiển thị' }]}
              >
                <Input size="large" placeholder="Ví dụ: Nguyễn Minh Anh" style={{ borderRadius: 10 }} />
              </Form.Item>
            </Col>

            <Col xs={24} sm={12}>
              <Form.Item
                label={
                  <Space>
                    <span>Ngày sinh</span>
                    <Tag color="red" style={{ borderRadius: 10, fontSize: 11 }}>
                      {liveAge} tuổi
                    </Tag>
                  </Space>
                }
                name="birthDate"
                rules={[{ required: true, message: 'Vui lòng chọn ngày sinh' }]}
              >
                <DatePicker
                  size="large"
                  format="DD/MM/YYYY"
                  placeholder="Chọn ngày sinh"
                  onChange={handleDateChange}
                  disabledDate={(current) => current && current > dayjs().endOf('day')}
                  style={{ width: '100%', borderRadius: 10 }}
                />
              </Form.Item>
            </Col>
          </Row>

          <Row gutter={16}>
            <Col xs={24} sm={12}>
              <Form.Item label="Giới tính" name="gender" rules={[{ required: true, message: 'Vui lòng chọn giới tính' }]}>
                <Select size="large" style={{ borderRadius: 10 }}>
                  {genders.map((g) => (
                    <Select.Option key={g} value={g}>
                      {g}
                    </Select.Option>
                  ))}
                </Select>
              </Form.Item>
            </Col>

            <Col xs={24} sm={12}>
              <Form.Item label="Chiều cao (cm)" name="height">
                <Select size="large" style={{ borderRadius: 10 }}>
                  {Array.from({ length: 46 }, (_, i) => 150 + i).map((h) => (
                    <Select.Option key={h} value={h}>
                      {h} cm
                    </Select.Option>
                  ))}
                </Select>
              </Form.Item>
            </Col>

          </Row>
        </Card>

        <Card title="Công việc" style={{marginBottom:24}}>
          <Form.Item name="occupation" label="Nghề nghiệp hoặc lĩnh vực">
            <Input size="large" maxLength={100} placeholder="Ví dụ: Thiết kế đồ họa" />
          </Form.Item>
        </Card>

        <Card id="dia-chi"
          title={
            <Space size={8} wrap>
              <EnvironmentOutlined style={{ color: '#e60012' }} />
              <span style={{ fontWeight: 600 }}>Địa chỉ ghép đôi</span>
            </Space>
          }
          style={{
            borderRadius: 16,
            boxShadow: '0 4px 16px rgba(0,0,0,0.04)',
            border: '1px solid #f0f0f0',
            marginBottom: 24,
          }}
          bodyStyle={{ padding: 24 }}
        >

          <Form.Item label={<Text strong>Quê quán · Tỉnh/thành</Text>} name="hometown"
            extra="Dùng để tìm người đồng hương, kể cả khi bạn đang sống ở nơi khác."
            rules={[{ required: true, message: 'Vui lòng chọn quê quán' }]}>
            <Select showSearch size="large" placeholder="Chọn tỉnh/thành quê quán"
              options={ALL_VIETNAM_PROVINCES.map(value => ({ value, label: value }))} />
          </Form.Item>
          <Text strong>Nơi ở hiện tại</Text>
          <p style={{ marginTop: 4 }}>Chọn nơi bạn đang sống để lọc theo tỉnh/thành hoặc phường/xã.</p>
          <div style={{ background: '#fafafa', padding: '16px 16px 4px', borderRadius: 12, marginBottom: 18, border: '1px solid #f0f0f0' }}>
            <Row gutter={[16, 16]}>
              {/* Cấp 1: Tỉnh / Thành phố */}
              <Col xs={24} sm={12}>
                <Form.Item
                  label={<Text strong>1. Tỉnh / Thành phố</Text>}
                  name="addressProvince"
                  rules={[{ required: true, message: 'Vui lòng chọn Tỉnh/Thành' }]}
                >
                  <Select
                    showSearch
                    size="large"
                    placeholder="Chọn Tỉnh/Thành (34 tỉnh thành mới)"
                    style={{ borderRadius: 10 }}
                    onChange={handleProvinceChange}
                    options={provinceOptions}
                    filterOption={(input, option) =>
                      (option?.label ?? '').toLowerCase().includes(input.toLowerCase())
                    }
                  />
                </Form.Item>
              </Col>

              {/* Cấp 2: Phường / Xã / Thị trấn */}
              <Col xs={24} sm={12}>
                <Form.Item
                  label={<Text strong>2. Phường / Xã</Text>}
                  name="addressWard"
                  rules={[{ required: true, message: 'Vui lòng chọn Phường/Xã' }]}
                >
                  <Select
                    showSearch
                    size="large"
                    disabled={!watchedProvince} placeholder="Chọn phường/xã"
                    style={{ borderRadius: 10 }}
                    options={wardOptions}
                    filterOption={(input, option) =>
                      (option?.label ?? '').toLowerCase().includes(input.toLowerCase())
                    }
                  />
                </Form.Item>
              </Col>
            </Row>
          </div>

          <Row gutter={[16, 16]}>
            <Col xs={24} sm={14}>
              <Form.Item
                label={<Text strong>Tên đường / Số nhà</Text>}
                name="addressStreet"
                tooltip="Ví dụ: Ngõ 10 Chiến Thắng, Đường Man Thiện... Chỉ bạn xem được thông tin này trên hồ sơ."
              >
                <Input
                  size="large"
                  placeholder="Ví dụ: Ngõ 10 Chiến Thắng"
                  style={{ borderRadius: 10 }}
                />
              </Form.Item>
            </Col>

            <Col xs={24} sm={10}>
              <Text strong>Vị trí gần đúng</Text>
              <Space wrap style={{display:'flex',marginTop:8}}>
                <Button loading={locating} onClick={locate}>{position ? 'Cập nhật vị trí' : 'Dùng vị trí thiết bị'}</Button>
                {position && <Button disabled={locating} onClick={()=>setPosition(null)}>Gỡ vị trí</Button>}
              </Space>
            </Col>
          </Row>

          <Text type="secondary">
            Vị trí thiết bị là tùy chọn. Khi lưu hồ sơ, tọa độ được làm tròn đến 0,01 độ để lọc theo khoảng cách. Người khác không thấy tọa độ, tên đường hay số nhà. Chọn ai được xem tỉnh/thành và khoảng cách trong <Link to="/settings">Cài đặt quyền riêng tư</Link>.
          </Text>
        </Card>

        <Card title="Điểm chung để kết nối" style={{ marginBottom: 24 }}>
          <p style={{ marginTop: 0 }}>Chọn tối đa 3 mục mỗi nhóm. Các lựa chọn giúp ưu tiên người có điểm chung khi khám phá. Bạn có thể đổi quyền hiển thị trong Cài đặt.</p>
          <Row gutter={20}>
            {preferences.map(({ key, label, options }) => (
              <Col xs={24} sm={12} key={key}>
                <Form.Item label={label} name={key}>
                  <Select mode="multiple" maxCount={3} allowClear size="large" placeholder="Chọn nếu muốn"
                    options={options.map(value => ({ value, label: value }))} />
                </Form.Item>
              </Col>
            ))}
          </Row>
          <Form.Item name="randomEnabled" label="Cho phép người khác ghép ngẫu nhiên với mình"
            valuePropName="checked" extra="Khi bật, bạn có thể được ghép và mở cuộc trò chuyện ngay, không cần thích nhau trước.">
            <Switch />
          </Form.Item>
        </Card>

        {/* Section 5: Dating Goals & Prompts */}
        <Card
          title={
            <Space size={8}>
              <AimOutlined style={{ color: '#e60012' }} />
              <span style={{ fontWeight: 600 }}>Mục tiêu kết nối & Lời mở đầu hẹn hò</span>
            </Space>
          }
          style={{
            borderRadius: 16,
            boxShadow: '0 4px 16px rgba(0,0,0,0.04)',
            border: '1px solid #f0f0f0',
            marginBottom: 24,
          }}
          bodyStyle={{ padding: 24 }}
        >
          <Form.Item
            label="Mục đích kết nối mong muốn"
            name="connectionGoal"
            rules={[{ required: true, message: 'Vui lòng chọn mục đích kết nối' }]}
          >
            <Select size="large" style={{ borderRadius: 10 }}>
              {connectionGoals.map((g) => (
                <Select.Option key={g} value={g}>
                  {g}
                </Select.Option>
              ))}
            </Select>
          </Form.Item>

          <Form.Item
            label="Lời mở đầu hẹn hò"
            name="datingPrompt"
          >
            <Input
              size="large"
              placeholder="Ví dụ: Buổi hẹn lý tưởng là cùng đi dạo hồ Triều Khúc và ngồi cà phê nghe lofi..."
              style={{ borderRadius: 10 }}
            />
          </Form.Item>
        </Card>

        {/* Section 5: Personality & Lifestyle */}
        <Card
          title={
            <Space size={8}>
              <SmileOutlined style={{ color: '#e60012' }} />
              <span style={{ fontWeight: 600 }}>Tính cách & Phong cách sống</span>
            </Space>
          }
          style={{
            borderRadius: 16,
            boxShadow: '0 4px 16px rgba(0,0,0,0.04)',
            border: '1px solid #f0f0f0',
            marginBottom: 24,
          }}
          bodyStyle={{ padding: 24 }}
        >
          <Row gutter={16}>
            <Col xs={24} sm={12}>
              <Form.Item label="Cung hoàng đạo" name="zodiac">
                <Select size="large" style={{ borderRadius: 10 }}>
                  {zodiacSigns.map((z) => (
                    <Select.Option key={z} value={z}>
                      {z}
                    </Select.Option>
                  ))}
                </Select>
              </Form.Item>
            </Col>

            <Col xs={24} sm={12}>
              <Form.Item label="Nhóm tính cách MBTI" name="mbti">
                <Select size="large" style={{ borderRadius: 10 }}>
                  {mbtiTypes.map((m) => (
                    <Select.Option key={m} value={m}>
                      {m}
                    </Select.Option>
                  ))}
                </Select>
              </Form.Item>
            </Col>
          </Row>

          <Row gutter={16}>
            <Col xs={24} sm={6}>
              <Form.Item label="Thể thao" name="workout">
                <Select size="large" style={{ borderRadius: 10 }}>
                  {workoutHabits.map((w) => (
                    <Select.Option key={w} value={w}>
                      {w}
                    </Select.Option>
                  ))}
                </Select>
              </Form.Item>
            </Col>
            <Col xs={24} sm={6}>
              <Form.Item label="Thú cưng" name="pet">
                <Select size="large" style={{ borderRadius: 10 }}>
                  {petHabits.map((p) => (
                    <Select.Option key={p} value={p}>
                      {p}
                    </Select.Option>
                  ))}
                </Select>
              </Form.Item>
            </Col>
          </Row>
        </Card>

        {/* Section 6: Bio & Interests */}
        <Card
          title={
            <Space size={8}>
              <FireOutlined style={{ color: '#e60012' }} />
              <span style={{ fontWeight: 600 }}>Tiểu sử cá nhân & Sở thích</span>
            </Space>
          }
          style={{
            borderRadius: 16,
            boxShadow: '0 4px 16px rgba(0,0,0,0.04)',
            border: '1px solid #f0f0f0',
            marginBottom: 24,
          }}
          bodyStyle={{ padding: 24 }}
        >
          <Form.Item
            label="Tiểu sử / Giới thiệu bản thân"
            name="bio"
          >
            <TextArea
              rows={4}
              placeholder="Ví dụ: Mình thích đọc sách, đi dạo và nghe nhạc lofi..."
              maxLength={300}
              showCount
              style={{ borderRadius: 10 }}
            />
          </Form.Item>

          <Form.Item
            label="Sở thích & Phong cách sống"
            name="interests"
            tooltip="Chọn các sở thích có sẵn hoặc gõ nội dung bất kỳ rồi nhấn Enter để thêm sở thích mới"
          >
            <Select
              mode="tags"
              size="large"
              placeholder="Chọn từ danh sách hoặc tự gõ rồi nhấn Enter để thêm..."
              style={{ width: '100%', borderRadius: 10 }}
              tokenSeparators={[',']}
              filterOption={(input, option) =>
                (option?.label ?? '').toLowerCase().includes(input.toLowerCase()) ||
                (option?.value ?? '').toLowerCase().includes(input.toLowerCase())
              }
              options={(availableInterests || []).map((interest) => {
                const name = typeof interest === 'string' ? interest : (interest.name || interest.id || '');
                const category = typeof interest === 'object' && interest.category ? ` (${interest.category})` : '';
                return {
                  label: `${name}${category}`,
                  value: name,
                };
              })}
            />
          </Form.Item>
        </Card>

        {/* Submit Button */}
        <div style={{ textAlign: 'center', marginTop: 32 }}>
          <Button
            type="primary"
            htmlType="submit"
            icon={<SaveOutlined />}
            size="large"
            loading={isSubmitting} disabled={locating}
            style={{
              minWidth: 240,
              height: 48,
              fontSize: 16,
              fontWeight: 600,
              background: '#e60012',
              borderRadius: 24,
              boxShadow: '0 6px 20px rgba(230,0,18,0.3)',
            }}
          >
            Lưu thay đổi hồ sơ
          </Button>
        </div>
      </Form>

      {/* Image Crop Modal */}
      <ImageCropModal
        visible={isCropModalVisible}
        imageSrc={imageToCrop}
        onClose={() => setIsCropModalVisible(false)}
        onCropComplete={handleCropComplete}
      />
    </div>
  );
};

export default ProfileView;
