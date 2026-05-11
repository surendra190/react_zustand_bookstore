import BookList from './components/BookList'
import BookForm from './components/BookForm'
import useBookStore from './store'

function App() {
  const { books, addBook, deleteBook } = useBookStore()

  return (
    <div className="app">
      <h1>📚 Zustand Bookstore</h1>
      <BookForm onAddBook={addBook} />
      <BookList books={books} onDeleteBook={deleteBook} />
    </div>
  )
}

export default App