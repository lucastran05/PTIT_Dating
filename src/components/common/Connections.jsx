import { Input, Spin } from 'antd';
import { SearchOutlined, ArrowRightOutlined } from '@ant-design/icons';
import { Link } from 'react-router-dom';
import { FALLBACK_IMAGE } from '../../data/profiles';
import './Connections.css';

const normalize = text => String(text ?? '').toLowerCase().normalize('NFD')
  .replace(/\p{M}/gu, '').replaceAll('đ', 'd').trim();

export function matchesSearch(query, ...fields) {
  const term = normalize(query);
  return !term || fields.some(field => normalize(field).includes(term));
}

export function Portrait({ user }) {
  return <img src={user.avatar || FALLBACK_IMAGE} alt="" loading="lazy"
    onError={({ currentTarget }) => {
      if (currentTarget.src !== FALLBACK_IMAGE) currentTarget.src = FALLBACK_IMAGE;
    }} />;
}

export function Connections({
  title, searchLabel, query, setQuery, filters, filter, setFilter,
  isLoading, hasResults, emptyText, children,
}) {
  const filtered = query.trim() || filter !== 'all';
  return (
    <section className="connections">
      <header>
        <h1>{title}</h1>
        <Link to="/discover">Khám phá thêm <ArrowRightOutlined /></Link>
      </header>
      <div className="collection-tools">
        <div role="group" aria-label="Lọc hồ sơ">
          {filters.map(([value, label, count]) => (
            <button key={value} aria-pressed={filter === value} onClick={() => setFilter(value)}>
              {label} <span>{count}</span>
            </button>
          ))}
        </div>
        <Input aria-label={searchLabel} placeholder={searchLabel} allowClear
          prefix={<SearchOutlined />} value={query} onChange={e => setQuery(e.target.value)} />
      </div>
      {isLoading ? <div className="collection-empty"><Spin /></div> : hasResults ? children : (
        <div className="collection-empty" role="status">
          <p>{filtered ? 'Không có hồ sơ phù hợp.' : emptyText}</p>
          {filtered ? <button onClick={() => { setFilter('all'); setQuery(''); }}>Xóa tìm kiếm và bộ lọc</button>
            : <Link to="/discover">Khám phá hồ sơ</Link>}
        </div>
      )}
    </section>
  );
}
