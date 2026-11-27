import BookCard from './BookCard';

export default function Shelf({ title, books }) {
  return (
    <section>
      <h2>
        {title} ({books.length})
      </h2>

      {books.length === 0 ? (
        <p className="empty">아직 등록된 책이 없습니다</p>
      ) : (
        <div className="grid">
          {books.map((book) => (
            <BookCard key={book.id} book={book} />
          ))}
        </div>
      )}
    </section>
  );
}