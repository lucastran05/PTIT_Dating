import { useEffect, useState } from 'react';
import { Avatar, Button, Input, Popconfirm, message } from 'antd';
import { HeartOutlined, HeartFilled, CommentOutlined, PictureOutlined, DeleteOutlined } from '@ant-design/icons';
import { useAuth } from '../../context/AuthContext';
import { api } from '../../services/api';
import './Forum.css';

async function resizePhoto(file) {
  if (file.size > 10 * 1024 * 1024) throw new Error('Ảnh vượt quá 10 MB.');
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, 1280 / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement('canvas');
  canvas.width = Math.max(1, Math.round(bitmap.width * scale));
  canvas.height = Math.max(1, Math.round(bitmap.height * scale));
  canvas.getContext('2d').drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();
  return canvas.toDataURL('image/webp', 0.8);
}

function Post({ post, people, me, update, remove }) {
  const [open, setOpen] = useState(false);
  const [reply, setReply] = useState('');
  const author = people[post.author];
  async function comment(event) {
    event.preventDefault();
    if (reply.trim() && await update('/comments','POST',{text:reply.trim()})) setReply('');
  }
  return (
    <article>
      <header>
        <Avatar size={40} src={author?.avatar}>{author?.displayName?.[0]}</Avatar>
        <div><strong>{author?.displayName}</strong>
          <small>{new Date(post.created).toLocaleString('vi-VN')}</small>
        </div>
        {post.author === me && <Popconfirm title="Xóa bài viết này?" okText="Xóa" cancelText="Hủy" onConfirm={remove}>
          <Button type="text" aria-label="Xóa bài viết" icon={<DeleteOutlined />} />
        </Popconfirm>}
      </header>
      {post.text && <p>{post.text}</p>}
      {post.image && <img className="forum-photo" src={post.image} alt="Ảnh đính kèm bài viết" />}
      <div className="forum-actions">
        <Button type="text" aria-pressed={post.liked} icon={post.liked ? <HeartFilled /> : <HeartOutlined />}
          onClick={() => update('/like',post.liked ? 'DELETE' : 'PUT')}>
          Thích ({post.likeCount})
        </Button>
        <Button type="text" aria-expanded={open} icon={<CommentOutlined />} onClick={() => setOpen(!open)}>
          Bình luận ({post.comments.length})
        </Button>
      </div>
      {open && <>
        {post.comments.map((item, index) => <p className="forum-comment" key={index}>
          <strong>{people[item.author]?.displayName}</strong> {item.text}
        </p>)}
        <form onSubmit={comment}>
          <Input placeholder="Viết bình luận…" maxLength={500} value={reply} onChange={e => setReply(e.target.value)} />
          <Button htmlType="submit" disabled={!reply.trim()}>Gửi</Button>
        </form>
      </>}
    </article>
  );
}

export default function ForumView() {
  const { currentUser } = useAuth();
  const [people, setPeople] = useState({});
  const [posts, setPosts] = useState([]);
  const [text, setText] = useState('');
  const [image, setImage] = useState('');
  const [busy, setBusy] = useState(false);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);
  async function refresh() {
    try {
      const feed = await api('/posts');
      setPeople(feed.people);
      setPosts(feed.posts);
      setFailed(false);
    } catch (err) { setFailed(true); message.error(err.message); }
    finally { setLoading(false); }
  }
  useEffect(() => {
    refresh();
    window.addEventListener('focus',refresh);
    return () => window.removeEventListener('focus',refresh);
  }, []);

  async function save(path,method,body) {
    try {
      await api('/posts'+path,method,body);
      await refresh();
      return true;
    } catch (err) { message.error(err.message); return false; }
  }

  async function attach(event) {
    const file = event.target.files[0];
    event.target.value = '';
    if (!file) return;
    setBusy(true);
    try {
      setImage(await resizePhoto(file));
    } catch {
      message.error('Hãy chọn ảnh JPG, PNG hoặc WebP tối đa 10 MB.');
    } finally {
      setBusy(false);
    }
  }

  async function publish() {
    if (busy || (!text.trim() && !image)) return;
    setBusy(true);
    if (await save('', 'POST', {text:text.trim(),image})) {
      setText('');
      setImage('');
    }
    setBusy(false);
  }

  return (
    <section className="forum">
      <div className="forum-left">
        <h1>Diễn đàn</h1>
      <div className="forum-compose">
        <header>
          <Avatar src={currentUser.avatar} size={40}>{currentUser.displayName[0]}</Avatar>
          <div><strong>{currentUser.displayName}</strong><small>Công khai trên Date</small></div>
        </header>
        <Input.TextArea disabled={busy} variant="borderless" autoSize={{ minRows: 2, maxRows: 8 }} maxLength={2000}
          placeholder="Bạn muốn chia sẻ điều gì?" value={text} onChange={e => setText(e.target.value)} />
        {image && <img className="forum-photo" src={image} alt="Xem trước ảnh" />}
        <div className="forum-actions">
          <label className="forum-upload"><PictureOutlined /> {image ? 'Đổi ảnh' : 'Thêm ảnh'}
            <input type="file" accept="image/jpeg,image/png,image/webp" disabled={busy} onChange={attach} />
          </label>
          {image && <Button type="text" disabled={busy} onClick={() => setImage('')}>Gỡ ảnh</Button>}
          <Button type="primary" loading={busy} onClick={publish} disabled={!text.trim() && !image}>Đăng bài</Button>
        </div>
      </div>
      </div>
      <div className="forum-feed">
        <div className="forum-heading">
          <h2>Bài đăng mới nhất</h2>
          <Button type="text" onClick={refresh}>Làm mới</Button>
        </div>
        {loading ? <p>Đang tải bài viết…</p> : failed ? <p>Không thể tải bài viết. Hãy thử làm mới.</p> :
          !posts.length && <article>Chưa có bài đăng. Hãy bắt đầu cuộc trò chuyện đầu tiên.</article>}
        {posts.map(post => <Post key={post.id} post={post} me={currentUser.id} people={people}
          update={(suffix,method,body) => save('/'+post.id+suffix,method,body)}
          remove={() => save('/'+post.id,'DELETE')} />)}
      </div>
    </section>
  );
}
