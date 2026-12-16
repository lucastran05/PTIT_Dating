import { useState } from 'react';
import { Alert, Button, Form, Input, Select } from 'antd';
import { ArrowRightOutlined, LockOutlined, MailOutlined } from '@ant-design/icons';
import { useAuth } from '../../context/AuthContext';
import { GENDERS } from '../../controllers/useProfileController';
import Brand from '../../components/common/Brand';
import './Login.css';

export default function LoginView() {
  const { authenticate } = useAuth();
  const [register, setRegister] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const title = register ? 'Tạo tài khoản' : 'Đăng nhập';
  const required = [{required:true, message:'Vui lòng điền thông tin'}];
  async function submit(values) {
    setLoading(true);
    setError('');
    try { await authenticate(register ? 'register' : 'login', values); }
    catch (err) { setError(err.message); }
    finally { setLoading(false); }
  }
  return (
    <main className="login">
      <section className="welcome">
        <Brand />
        <div>
          <h1>Gặp người<br /><em>cùng tần số.</em></h1>
          <div className="welcome-pills"><span>Khám phá</span><span>Trò chuyện</span><span>Diễn đàn</span></div>
        </div>
      </section>
      <section className="access">
        <div className="signin">
          <h2>{title}</h2>
          <p>{register ? 'Date dành cho người từ 18 tuổi.' : 'Tiếp tục cuộc trò chuyện của bạn trên Date.'}</p>
          <Form key={title} layout="vertical" requiredMark={false} onFinish={submit}>
            {register && <>
              <Form.Item label="Tên hiển thị" name="displayName" rules={required}><Input maxLength={100} size="large" /></Form.Item>
              <Form.Item label="Ngày sinh" name="birthDate" rules={required}><Input type="date" size="large" /></Form.Item>
              <Form.Item label="Giới tính" name="gender" rules={required}><Select size="large" options={GENDERS.map(value=>({value,label:value}))} /></Form.Item>
            </>}
            <Form.Item label="Email" name="email" rules={[...required,{type:'email',message:'Email không hợp lệ'}]}>
              <Input prefix={<MailOutlined />} autoComplete="username" type="email" />
            </Form.Item>
            <Form.Item label="Mật khẩu" name="password" rules={[...required,{min:8,max:128,message:'Mật khẩu cần từ 8 đến 128 ký tự'}]}>
              <Input.Password prefix={<LockOutlined />} autoComplete={register ? 'new-password' : 'current-password'} />
            </Form.Item>
            {error && <Alert type="error" message={error} />}
            <Button type="primary" block htmlType="submit" loading={loading}>{title} <ArrowRightOutlined /></Button>
          </Form>
          <Button block type="link" disabled={loading} onClick={()=>{setRegister(!register);setError('');}}>
            {register ? 'Đã có tài khoản? Đăng nhập' : 'Chưa có tài khoản? Đăng ký'}
          </Button>
        </div>
      </section>
    </main>
  );
}
