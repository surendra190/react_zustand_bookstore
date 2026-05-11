import BookItem from './BookItem'

function BookList({ books, onDeleteBook }) {
  if (books.length === 0) {
    return <div className="empty-state">✨ No books yet. Add your first one!</div>
  }

  return (
    <ul className="book-list">
      {books.map((book) => (
        <BookItem key={book.id} book={book} onDelete={onDeleteBook} />
      ))}
    </ul>
  )
}

export default BookList