import { useState } from 'react'

function BookForm({ onAddBook }) {
  const [title, setTitle] = useState('')
  const [author, setAuthor] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (title.trim() && author.trim()) {
      onAddBook({ title: title.trim(), author: author.trim() })
      setTitle('')
      setAuthor('')
    }
  }

  return (
    <form onSubmit={handleSubmit} className="book-form">
      <div className="form-group">
        <input
          type="text"
          placeholder="Book title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
      </div>
      <div className="form-group">
        <input
          type="text"
          placeholder="Author name"
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
          required
        />
      </div>
      <button type="submit">➕ Add Book</button>
    </form>
  )
}

export default BookForm