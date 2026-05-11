function BookItem({ book, onDelete }) {
  return (
    <li className="book-item">
      <div className="book-info">
        <h3>{book.title}</h3>
        <p>by {book.author}</p>
      </div>
      <button onClick={() => onDelete(book.id)} className="delete-btn">
        🗑️ Delete
      </button>
    </li>
  )
}

export default BookItem