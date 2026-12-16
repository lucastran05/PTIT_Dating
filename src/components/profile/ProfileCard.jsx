import { Button } from 'antd';
import { CloseOutlined, HeartFilled, EnvironmentOutlined, ArrowRightOutlined } from '@ant-design/icons';
import { FALLBACK_IMAGE } from '../../data/profiles';

export const ProfileCard = ({
  profile, dragOffset = { x: 0, y: 0 }, isDragging = false, exitDirection = null,
  isBackground = false, dragProgress = 0,
  onPointerDown, onPointerMove, onPointerUp, onPointerCancel, onOpenDetail, onSwipe, locked,
}) => {
  const { displayName, age, occupation, bio, interests, connectionGoal, avatar } = profile;
  const { x, y } = dragOffset;
  const distance = profile.location?.hideExact ? null : profile.location?.distance;

  let transformStyle;
  let opacityStyle = 1;

  if (isBackground) {
    const scale = 0.96 + 0.04 * dragProgress;
    const translateY = 14 * (1 - dragProgress);
    transformStyle = `scale(${scale}) translate3d(0, ${translateY}px, 0)`;
    opacityStyle = 0.78 + 0.22 * dragProgress;
  } else if (exitDirection === 'like') {
    transformStyle = 'translate3d(420px, 24px, 0) rotate(14deg)';
    opacityStyle = 0;
  } else if (exitDirection === 'pass') {
    transformStyle = 'translate3d(-420px, 24px, 0) rotate(-14deg)';
    opacityStyle = 0;
  } else {
    transformStyle = `translate3d(${x}px,${y}px,0) rotate(${x * .04}deg)`;
  }

  const showStamp = !isBackground && (exitDirection || Math.abs(x) > 20);
  const stampType = exitDirection || (x > 0 ? 'like' : 'pass');
  const stampOpacity = exitDirection ? 1 : Math.min(1, (Math.abs(x) - 20) / 70);

  return (
    <article
      className={isBackground ? 'person person--back' : 'person'}
      aria-hidden={isBackground || undefined}
      onPointerDown={isBackground ? undefined : onPointerDown}
      onPointerMove={isBackground ? undefined : onPointerMove}
      onPointerUp={isBackground ? undefined : onPointerUp}
      onPointerCancel={isBackground ? undefined : onPointerCancel}
      style={{
        transform: transformStyle,
        opacity: opacityStyle,
        transition: isDragging
          ? 'none'
          : 'transform .22s cubic-bezier(0.22, 1, 0.36, 1), opacity .2s ease',
      }}>
      <div className="portrait">
        <img key={profile.id} src={avatar || FALLBACK_IMAGE} alt={displayName} draggable={false}
          onError={({ currentTarget }) => {
            if (currentTarget.src !== FALLBACK_IMAGE) currentTarget.src = FALLBACK_IMAGE;
          }} />
        <div className="identity" aria-live={isBackground ? 'off' : 'polite'}>
          <h2>{displayName}, {age}</h2>
          {occupation && <span>{occupation}</span>}
        </div>
        {showStamp && (
          <strong
            className={`swipe-label ${stampType === 'like' ? 'swipe-label--like' : 'swipe-label--pass'}`}
            style={{ opacity: stampOpacity }}
          >
            {stampType === 'like' ? <HeartFilled /> : <CloseOutlined />}
            {stampType === 'like' ? 'Thích' : 'Bỏ qua'}
          </strong>
        )}
      </div>
      <div className="story">
        <div className="where">
          {distance != null && <><EnvironmentOutlined /> Cách bạn {distance} km</>}
        </div>
        <blockquote>{profile.datingPrompt || bio}</blockquote>
        {profile.datingPrompt && <p>{bio}</p>}
        <div className="interests">{interests?.map(item => <span key={item}>{item}</span>)}</div>
        {profile.shared?.length > 0 && (
          <div className="shared-traits">Điểm chung · {profile.shared.slice(0, 2).join(' · ')}</div>
        )}
        {connectionGoal && <div className="intent">{connectionGoal}</div>}
        <button
          type="button"
          className="details"
          tabIndex={isBackground ? -1 : 0}
          onClick={() => onOpenDetail?.(profile)}
        >
          Xem hồ sơ <ArrowRightOutlined />
        </button>
        <div className="decide">
          <Button icon={<CloseOutlined />} onClick={() => onSwipe?.('pass')} disabled={locked || isBackground}
            tabIndex={isBackground ? -1 : 0}
            aria-label="Bỏ qua hồ sơ" title="Bỏ qua (←)">Bỏ qua</Button>
          <Button icon={<HeartFilled />} type="primary" onClick={() => onSwipe?.('like')} disabled={locked || isBackground}
            tabIndex={isBackground ? -1 : 0}
            aria-label="Thích hồ sơ" title="Thích (→)">Thích</Button>
        </div>
      </div>
    </article>
  );
};

export default ProfileCard;
