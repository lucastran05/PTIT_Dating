import { useState } from 'react';
import { Link } from 'react-router-dom';
import { HeartFilled, ClockCircleOutlined, MessageOutlined } from '@ant-design/icons';
import { useLikesController } from '../../controllers/useLikesController';
import ProfileDetailModal from '../../components/profile/ProfileDetailModal';
import { Connections, Portrait, matchesSearch } from '../../components/common/Connections';

export const LikesView = () => {
  const { likedProfiles, isLoading, detailUser, setDetailUser } = useLikesController();
  const [filter, setFilter] = useState('all');
  const [query, setQuery] = useState('');
  const matched = likedProfiles.filter(user => user.isMatched).length;
  const profiles = likedProfiles.filter(user =>
    (filter === 'all' || user.isMatched === (filter === 'matched')) &&
    matchesSearch(query, user.displayName, user.occupation, user.connectionGoal)
  );

  return (
    <Connections title="Đã thích" searchLabel="Tìm tên, nghề nghiệp hoặc mục đích" query={query} setQuery={setQuery}
      filter={filter} setFilter={setFilter} filters={[
        ['all', 'Tất cả', likedProfiles.length],
        ['matched', 'Đã ghép đôi', matched],
        ['pending', 'Đang chờ', likedProfiles.length - matched],
      ]}
      isLoading={isLoading} hasResults={profiles.length > 0} emptyText="Bạn chưa thích hồ sơ nào.">
      <div className="liked-album">
        {profiles.map(user => (
          <article key={user.id}>
            <button className="album-profile" onClick={() => setDetailUser(user)}
              aria-label={`Xem hồ sơ ${user.displayName}`}>
              <Portrait user={user} />
              <strong>{user.displayName}<span>, {user.age}</span></strong>
              {user.occupation && <small>{user.occupation}</small>}
            </button>
            <div className="album-status">
              {user.isMatched ? <>
                <span><HeartFilled /> Đã ghép đôi</span>
                <Link to={user.conversationId ? `/chat?conv=${user.conversationId}` : '/chat'}
                  aria-label={`Nhắn tin cho ${user.displayName}`}><MessageOutlined /> <span>Nhắn tin</span></Link>
              </> : <span><ClockCircleOutlined /> Chờ phản hồi</span>}
            </div>
          </article>
        ))}
      </div>
      <ProfileDetailModal user={detailUser} visible={Boolean(detailUser)} onClose={() => setDetailUser(null)} />
    </Connections>
  );
};

export default LikesView;
