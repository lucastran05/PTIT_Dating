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
  Tooltip,
  Switch,
} from 'antd';
import {
  UserOutlined,
  SaveOutlined,
  PictureOutlined,
  UploadOutlined,
  BookOutlined,
  SmileOutlined,
  FireOutlined,
  AimOutlined,
  SafetyCertificateOutlined,
  EnvironmentOutlined,
  InfoCircleOutlined,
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
    majors,
    cohorts,
    campuses,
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
  const [selectedAvatar, setSelectedAvatar] = useState(currentUser?.avatar || '');
  const [liveAge, setLiveAge] = useState(currentUser?.age || 20);

  // Crop modal state
  const [isCropModalVisible, setIsCropModalVisible] = useState(false);
  const [imageToCrop, setImageToCrop] = useState('');
  const [addressProvince, setAddressProvince] = useState('Hà Nội');
  const fileInputRef = useRef(null);
  const initializedUserIdRef = useRef(null);

  const watchedProvince = Form.useWatch('addressProvince', form) || addressProvince || 'Hà Nội';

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
    const wards = getVietmapWardsByProvince(newProv);
    const firstWard = wards[0] || 'Phường 1';
    form.setFieldsValue({
      addressProvince: newProv,
      addressWard: firstWard,
      area: `${firstWard}, ${newProv}`,
    });
  };

  useEffect(() => {
    if (currentUser && initializedUserIdRef.current !== currentUser.id) {
      initializedUserIdRef.current = currentUser.id;
      const userLoc = currentUser.location || {};
      const userAddr = currentUser.currentAddress || {
        province: currentUser.campus === 'TP.HCM' ? 'TP. Hồ Chí Minh' : 'Hà Nội',
        district: currentUser.campus === 'TP.HCM' ? 'TP. Thủ Đức' : 'Quận Hà Đông',
        ward: currentUser.campus === 'TP.HCM' ? 'Phường Hiệp Phú' : 'Phường Mộ Lao',
        street: 'Ký túc xá PTIT, Km10 Nguyễn Trãi',
      };

      setAddressProvince(userAddr.province || 'Hà Nội');

      form.setFieldsValue({
        displayName: currentUser.displayName,
        birthDate: currentUser.birthDate ? dayjs(currentUser.birthDate) : null,
        gender: currentUser.gender || 'Nam',
        height: currentUser.height || 165,
        hometown: currentUser.hometown || (currentUser.campus === 'TP.HCM' ? 'Đồng Nai' : 'Hà Nội'),
        major: currentUser.major,
        cohort: currentUser.cohort,
        campus: currentUser.campus,
        studentId: currentUser.studentId || '',
        addressProvince: userAddr.province || 'Hà Nội',
        addressWard: userAddr.ward || 'Phường Mộ Lao',
        addressStreet: userAddr.street || '',
        area: userLoc.area || `${userAddr.ward || 'Phường Mộ Lao'}, ${userAddr.province || 'Hà Nội'}`,
        distanceApprox: userLoc.distance || 1.2,
        hideExactDistance: userLoc.hideExact !== false,
        connectionGoal: currentUser.connectionGoal,
        datingPrompt: currentUser.datingPrompt || '',
        zodiac: currentUser.zodiac || 'Kim Ngưu (20/4 - 20/5)',
        mbti: currentUser.mbti || 'INFP - Người hòa giải',
        workout: currentUser.workout || 'Thỉnh thoảng',
        drinking: currentUser.drinking || 'Không uống',
        smoking: currentUser.smoking || 'Không hút',
        pet: currentUser.pet || 'Yêu mèo',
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
    const province = values.addressProvince || 'Hà Nội';
    const ward = values.addressWard || 'Phường Thanh Xuân';
    const street = values.addressStreet ? values.addressStreet.trim() : '';

    const currentAddress = {
      province,
      district: '',
      ward,
      street,
      fullAddress: formatFullAddress({ province, district: '', ward, street }),
    };

    const finalArea = values.area || `${ward}, ${province}`;

    const formattedData = {
      ...values,
      displayName: values.displayName.trim(),
      bio: values.bio ? values.bio.trim() : '',
      datingPrompt: values.datingPrompt ? values.datingPrompt.trim() : '',
      hometown: values.hometown ? values.hometown.trim() : '',
      birthDate: values.birthDate ? values.birthDate.format('YYYY-MM-DD') : '',
      avatar: selectedAvatar || currentUser.avatar,
      currentAddress,
      location: {
        area: finalArea,
        district: '',
        distance: values.distanceApprox || 1.2,
        hideExact: values.hideExactDistance !== false,
      },
    };

    await handleUpdateProfile(formattedData);
  };

  return (
    <div style={{ maxWidth: 840, margin: '0 auto', width: '100%', padding: '24px 16px 60px' }}>
      {/* Page Title */}
      <div style={{ marginBottom: 24 }}>
        <Title level={3} style={{ margin: 0 }}>
          Hồ sơ
        </Title>
      </div>

      <Form
        form={form}
        layout="vertical"
        onFinish={onFinish}
        requiredMark="optional"
        onValuesChange={(changedValues) => {
          if (changedValues.addressProvince) {
            handleProvinceChange(changedValues.addressProvince);
          }
        }}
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
            <Col xs={24} sm={8}>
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

            <Col xs={24} sm={8}>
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

            <Col xs={24} sm={8}>
              <Form.Item
                label={
                  <Space size={4}>
                    <span>Quê quán</span>
                    <Tooltip title="Nơi sinh ra hoặc quê hương gốc của bạn (ví dụ: Hải Phòng, Nam Định, Nghệ An...). Khác với nơi trọ/ở hiện tại quanh trường, giúp kết nối đồng hương PTIT.">
                      <InfoCircleOutlined style={{ color: '#e60012', fontSize: 13, cursor: 'pointer' }} />
                    </Tooltip>
                  </Space>
                }
                name="hometown"
                rules={[{ required: true, message: 'Vui lòng chọn hoặc nhập quê quán' }]}
              >
                <Select
                  showSearch
                  size="large"
                  placeholder="Chọn tỉnh/thành quê quán"
                  style={{ borderRadius: 10 }}
                  filterOption={(input, option) =>
                    (option?.value ?? '').toLowerCase().includes(input.toLowerCase())
                  }
                >
                  {ALL_VIETNAM_PROVINCES.map((p) => (
                    <Select.Option key={p} value={p}>
                      {p}
                    </Select.Option>
                  ))}
                </Select>
              </Form.Item>
            </Col>
          </Row>
        </Card>

        {/* Section 3: PTIT Campus & Academic Details */}
        <Card
          title={
            <Space size={8}>
              <BookOutlined style={{ color: '#e60012' }} />
              <span style={{ fontWeight: 600 }}>Thông tin Học viện PTIT</span>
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
                label="Ngành đào tạo tại PTIT"
                name="major"
                rules={[{ required: true, message: 'Vui lòng chọn ngành học' }]}
              >
                <Select size="large" style={{ borderRadius: 10 }}>
                  {majors.map((m) => (
                    <Select.Option key={m} value={m}>
                      {m}
                    </Select.Option>
                  ))}
                </Select>
              </Form.Item>
            </Col>

            <Col xs={24} sm={12}>
              <Form.Item
                label="Khóa sinh viên"
                name="cohort"
                rules={[{ required: true, message: 'Vui lòng chọn khóa học' }]}
              >
                <Select size="large" style={{ borderRadius: 10 }}>
                  {cohorts.map((c) => (
                    <Select.Option key={c} value={c}>
                      Khóa {c}
                    </Select.Option>
                  ))}
                </Select>
              </Form.Item>
            </Col>
          </Row>

          <Row gutter={16}>
            <Col xs={24} sm={12}>
              <Form.Item
                label="Cơ sở Học viện"
                name="campus"
                rules={[{ required: true, message: 'Vui lòng chọn cơ sở' }]}
              >
                <Select size="large" style={{ borderRadius: 10 }}>
                  {campuses.map((c) => (
                    <Select.Option key={c} value={c}>
                      Cơ sở {c}
                    </Select.Option>
                  ))}
                </Select>
              </Form.Item>
            </Col>

            <Col xs={24} sm={12}>
              <Form.Item label="Mã sinh viên" name="studentId">
                <Input size="large" placeholder="Ví dụ: B22DCCN001" style={{ borderRadius: 10 }} />
              </Form.Item>
            </Col>
          </Row>
        </Card>

        {/* Section 4: Nơi ở hiện tại (Cơ cấu hành chính mới Việt Nam) */}
        <Card
          title={
            <Space size={8} wrap>
              <EnvironmentOutlined style={{ color: '#e60012' }} />
              <span style={{ fontWeight: 600 }}>Nơi ở hiện tại</span>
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

          {/* New Administrative Address Selection (VietMap 34 Provinces & 3321 Wards) */}
          {/* New 2-Level Administrative Address Selection (VietMap: 34 Provinces & 3,321 Wards) */}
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
                    placeholder="Chọn Phường/Xã (3.321 đơn vị)"
                    style={{ borderRadius: 10 }}
                    onChange={(ward) => {
                      form.setFieldsValue({
                        area: `${ward}, ${form.getFieldValue('addressProvince') || ''}`,
                      });
                    }}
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
                tooltip="Ví dụ: Ký túc xá PTIT, Ngõ 10 Chiến Thắng, Đường Man Thiện... Hệ thống sẽ bảo mật và không công khai số nhà chi tiết cho người lạ."
              >
                <Input
                  size="large"
                  placeholder="Ví dụ: KTX PTIT hoặc Ngõ 10 Chiến Thắng"
                  style={{ borderRadius: 10 }}
                />
              </Form.Item>
            </Col>

            <Col xs={24} sm={10}>
              <Form.Item
                label={<Text strong>Khoảng cách tương đối</Text>}
                name="distanceApprox"
                tooltip="Bán kính / khoảng cách tìm kiếm dater xung quanh vị trí nơi ở của bạn"
              >
                <Select size="large" style={{ borderRadius: 10 }}>
                  <Select.Option value={0.8}>Dưới 1 km (Rất gần / Đi bộ)</Select.Option>
                  <Select.Option value={2.0}>~1 - 2 km (Gần / Đi bộ, xe đạp)</Select.Option>
                  <Select.Option value={4.0}>~3 - 5 km (Khu vực lân cận)</Select.Option>
                  <Select.Option value={8.0}>Trên 5 km (Toàn thành phố)</Select.Option>
                </Select>
              </Form.Item>
            </Col>
          </Row>

          {/* Privacy Switch Card */}
          <div
            style={{
              background: '#fcfcfc',
              borderRadius: 12,
              padding: '12px 16px',
              border: '1px solid #f0f0f0',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 16,
              marginTop: 4,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <div
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: 10,
                  background: '#f6ffed',
                  color: '#52c41a',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 18,
                  flexShrink: 0,
                }}
              >
                <SafetyCertificateOutlined />
              </div>
              <div>
                <Text strong style={{ fontSize: 13, display: 'block' }}>
                  Chế độ bảo mật riêng tư vị trí
                </Text>
                <Text type="secondary" style={{ fontSize: 12 }}>
                  Chỉ hiển thị Phường/Quận chung và khoảng cách tương đối
                </Text>
              </div>
            </div>

            <Form.Item name="hideExactDistance" valuePropName="checked" noStyle>
              <Switch defaultChecked checkedChildren="Bật" unCheckedChildren="Tắt" />
            </Form.Item>
          </div>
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
              placeholder="Ví dụ: Sinh viên IT đam mê code dạo, thích ngồi thư viện PTIT nghe nhạc lofi..."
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
            loading={isSubmitting}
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
