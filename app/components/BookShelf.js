'use client';

import { useState } from 'react';
import BookCard from './BookCard';

const categories = [
  { key: 'all', label: '전체' },
  { key: '소설', label: '📖 소설' },
  { key: '에세이', label: '💡 에세이' },
  { key: '경제', label: '💰 경제' },
  { key: '시', label: '✒️ 시' },
];

export default function BookShelf({ books }) {
  const [keyword, setKeyword] = useState('');
  const [category, setCategory] = useState('all');

  // 파생 데이터 (state로 만들지 않음)
  const filtered = books
    .filter((book) => category === 'all' || book.category === category)
    .filter((book) => book.title.includes(keyword.trim()));

  return (
    <section>
      {/* 검색창 */}
      <input
        className="search"
        type="text"
        placeholder="책 제목을 검색하세요"
        value={keyword}
        onChange={(e) => setKeyword(e.target.value)}
      />

      {/* 카테고리 탭 */}
      <div className="tabs">
        {categories.map((cat) => (
          <button
            key={cat.key}
            className={category === cat.key ? 'tab active' : 'tab'}
            onClick={() => setCategory(cat.key)}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* 결과 개수 */}
      <p>검색 결과 <b>{filtered.length}</b>권</p>

      {filtered.length === 0 ? (
        <p className="empty">조건에 맞는 책이 없습니다.</p>
      ) : (
        <div className="grid">
          {filtered.map((book) => (
            <BookCard key={book.id} book={book} />
          ))}
        </div>
      )}
    </section>
  );
}