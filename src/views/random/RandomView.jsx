import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { HeartFilled, SwapOutlined, MessageOutlined } from '@ant-design/icons';
import { useAuth } from '../../context/AuthContext';
import { GENDERS } from '../../controllers/useProfileController';
import { api } from '../../services/api';
import { FALLBACK_IMAGE } from '../../data/profiles';
import ProfileDetailModal from '../../components/profile/ProfileDetailModal';
import './Random.css';

function Print({ person, caption }) {
  return (
    <figure>
      {person ? <img src={person.avatar || FALLBACK_IMAGE} alt="" onError={e => {
        if (e.currentTarget.src !== FALLBACK_IMAGE) e.currentTarget.src = FALLBACK_IMAGE;
      }} /> : <div className="unknown">?</div>}
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

export default function RandomView() {
  const { currentUser, refreshGlobalData } = useAuth();
  const [gender, setGender] = useState('all');
  const [searching, setSearching] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const [details, setDetails] = useState(false);

  useEffect(() => {
    if (!searching) return;
    const controller = new AbortController();
    const { signal } = controller;
    // Only commit the pairing at the end of the cancellable shuffle.
    const timer = setTimeout(async () => {
      try {
        const pair = await api('/random','POST',{gender},signal);
        if (signal.aborted) return;
        if (pair) {
          setResult(pair);
          refreshGlobalData();
        } else {
          setError('Chưa có người phù hợp. Thử đổi giới tính hoặc quay lại sau.');
        }
      } catch {
        if (!signal.aborted) setError('Không thể ghép đôi. Hãy thử lại.');
      } finally {
        if (!signal.aborted) setSearching(false);
      }
    }, 3000);
    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [searching, gender, currentUser, refreshGlobalData]);

  const phase = result ? 'paired' : searching ? 'searching' : 'ready';
  const other = result?.user2;
  return (
    <section className={`random-page ${phase}`}>
      <h1 aria-live="polite">{result ? 'Đã ghép đôi!' : searching ? 'Đang tìm người ghép đôi…' : 'Ghép đôi ngẫu nhiên'}</h1>
      <p className="random-intro">{result ? `Bạn và ${other.displayName} đã có thể trò chuyện.` :
        searching ? 'Đang chọn trong những hồ sơ đã bật ghép ngẫu nhiên.' :
        'Chọn người bạn muốn gặp. Khi ghép thành công, cả hai có thể nhắn tin ngay.'}</p>
      <div className="print-stage" aria-hidden="true">
        <Print person={currentUser} caption="Bạn" />
        <Print person={other} caption={other?.displayName || (searching ? 'Đang tìm…' : 'Ai nhỉ?')} />
        <div className="seal"><HeartFilled /></div>
        <svg className="flight" viewBox="0 0 600 300" fill="none" stroke="currentColor" strokeLinecap="round">
          <path d="M90 84 Q52 43 35 74 C-12 166 115 251 300 247 S617 150 563 72 Q542 46 511 80" strokeDasharray="5 8" strokeWidth="2" />
          <path d="M74 42 51 20M96 34 90 5M57 53 28 46M527 244l24 23m-7-42 30 9m-66 23 9 29" strokeWidth="4" />
        </svg>
      </div>
      {result ? (
        <div className="random-result">
          <p>{other.datingPrompt || other.bio}</p>
          <Link className="random-primary" to={`/chat?conv=${result.conversationId}`}><MessageOutlined /> Nhắn tin</Link>
          <div><button onClick={() => setDetails(true)}>Xem hồ sơ</button>
            <button onClick={() => setResult(null)}>Tìm người khác</button></div>
          {details && <ProfileDetailModal user={other} visible onClose={() => setDetails(false)} />}
        </div>
      ) : searching ? (
        <div className="random-wait">
          <div className="search-line" aria-hidden="true" />
          <button onClick={() => setSearching(false)}>Hủy tìm kiếm</button>
        </div>
      ) : (
        <form onSubmit={event => { event.preventDefault(); setError(''); setSearching(true); }}>
          <fieldset>
            <legend>Bạn muốn gặp ai?</legend>
            {['all', ...GENDERS].map(value => (
              <label key={value}>
                <input type="radio" name="gender" value={value} checked={gender === value}
                  onChange={() => { setGender(value); setError(''); }} />
                <span>{value === 'all' ? 'Tất cả' : value}</span>
              </label>
            ))}
          </fieldset>
          {error && <p role="alert">{error}</p>}
          <button className="random-primary"><SwapOutlined /> Ghép ngay</button>
        </form>
      )}
    </section>
  );
}
