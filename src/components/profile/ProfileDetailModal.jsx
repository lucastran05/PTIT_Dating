import { preferences } from '../../models/Pairing';
﻿import { Modal, Button, Popconfirm } from 'antd';
import { HeartOutlined, HeartFilled, CloseOutlined, StopOutlined } from '@ant-design/icons';
import { FALLBACK_IMAGE } from '../../data/profiles';
import './ProfileDetailModal.css';

const joinDetails = values => values.filter(Boolean).join(' · ');

export const ProfileDetailModal = ({ user, visible, onClose, onBlock, onSwipe }) => {
  if (!user) return null;

  const { currentAddress: address, location } = user;
  const area = address?.province;
  const facts = [
    ['Cá nhân', joinDetails([user.gender, user.height && `${user.height} cm`, user.zodiac, user.mbti])],
    ['Thể thao', user.workout],
    ['Thú cưng', user.pet],
    ['Nơi ở hiện tại', area],
    ['Khoảng cách', location?.distance != null && `Khoảng ${location.distance} km`],
    ...preferences.map(({ key, label }) => [label, joinDetails(user[key] || [])]),
    ['Quê quán', user.hometown],
  ].filter(([, value]) => value);
  const interests = (user.interests || []).map(item => typeof item === 'string' ? item : item?.name).filter(Boolean);

  return (
    <Modal open={visible} onCancel={onClose} width={900} centered footer={null}
      className="profile-sheet" title={`Hồ sơ của ${user.displayName}`}
      classNames={{ header: 'profile-sheet-label' }} closeIcon={<CloseOutlined aria-label="Đóng hồ sơ" />}>
      <article className="profile-spread">
        <div className="profile-image">
          <img src={user.avatar || FALLBACK_IMAGE} alt={user.displayName}
            onError={({ currentTarget }) => {
              if (currentTarget.src !== FALLBACK_IMAGE) currentTarget.src = FALLBACK_IMAGE;
            }} />
        </div>
        <div className="profile-copy" tabIndex={0}>
          <h2>{user.displayName}{user.age && <span>, {user.age} tuổi</span>}</h2>
          {user.occupation && <p className="profile-academics">{user.occupation}</p>}
          {user.connectionGoal && <p className="profile-goal"><HeartOutlined /> {user.connectionGoal}</p>}
          {user.datingPrompt && <blockquote>{user.datingPrompt}</blockquote>}
          {user.bio && <p className="profile-bio">{user.bio}</p>}
          {facts.length > 0 && (
            <dl>
              {facts.map(([label, value]) => (
                <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
              ))}
            </dl>
          )}
          {interests.length > 0 && (
            <section>
              <h3>Sở thích</h3>
              <ul>{interests.map(interest => <li key={interest}>{interest}</li>)}</ul>
            </section>
          )}
        </div>
      </article>
      {(onBlock || onSwipe) && (
        <div className="profile-decisions">
          {onBlock && (
            <Popconfirm title="Chặn người này?"
              description="Bạn sẽ không thể tìm thấy hoặc nhận tin nhắn từ người này nữa."
              okText="Chặn" cancelText="Hủy" okButtonProps={{ danger: true }}
              onConfirm={() => { onBlock(user.id); onClose(); }}>
              <Button type="text" icon={<StopOutlined />}>Chặn</Button>
            </Popconfirm>
          )}
          {onSwipe && <>
            <Button icon={<CloseOutlined />} onClick={() => onSwipe('pass')}>Bỏ qua</Button>
            <Button type="primary" icon={<HeartFilled />} onClick={() => onSwipe('like')}>Thích</Button>
          </>}
        </div>
      )}
    </Modal>
  );
};

export default ProfileDetailModal;
