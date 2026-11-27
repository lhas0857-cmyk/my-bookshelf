'use client';

import { useState } from 'react';

export default function BookCard({ book }) {
  const [isRead, setIsRead] = useState(book.isRead);

  return (
    <div className="card">
      <h3>
        {book.title}
        {book.isBest && <span className="best">BEST</span>}
      </h3>
      <p className="author">{book.author}</p>
      <p className="stars">{'★'.repeat(book.rating)}</p>

      <button onClick={() => setIsRead(!isRead)}>
        {isRead ? '✅ 다 읽음' : '📖 읽는 중'}
      </button>
    </div>
  );
}