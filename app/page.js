import BookShelf from './components/BookShelf';
import { books } from './data';

export default function Home() {
  // 통계 계산
  const total = books.length;
  const readBooks = books.filter((book) => book.isRead);
  const progress = Math.round((readBooks.length / total) * 100);

  // 별점 5점인 책들
  const topBooks = books.filter((book) => book.rating === 5);

  return (
    <main>
      <h1>📚 내 책장</h1>

      <p>
        전체 {total}권 · 다 읽은 책 {readBooks.length}권 · 독서 진행률 {progress}%
      </p>

      <div className="banner">
        ⭐ 별점 5점 추천: {topBooks.map((book) => book.title).join(', ')}
      </div>

      {/* 여기가 핵심: 책 데이터를 Props로 넘겨줌 */}
      <BookShelf books={books} />
    </main>
  );
}