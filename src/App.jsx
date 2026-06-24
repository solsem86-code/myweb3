import { useState } from 'react';
import BookForm from './components/BookForm';
import BookList from './components/BookList';

export default function App() {
  const [books, setBooks] = useState([]);
  const [editId, setEditId] = useState(null);
  const [editTitle, setEditTitle] = useState('');

  const addBook = (book) => {
    setBooks([...books, book]);
  };

  const deleteBook = (id) => {
    setBooks(books.filter((book) => book.id !== id));
  };

  const startEdit = (book) => {
    setEditId(book.id);
    setEditTitle(book.title);
  };

  const saveEdit = () => {
    setBooks(
      books.map((book) =>
        book.id === editId ? { ...book, title: editTitle } : book
      )
    );

    setEditId(null);
    setEditTitle('');
  };

  return (
    <div>
      {' '}
      <h1>도서 관리</h1>
      <BookForm addBook={addBook} />
      <BookList
        books={books}
        deleteBook={deleteBook}
        startEdit={startEdit}
        editId={editId}
        editTitle={editTitle}
        setEditTitle={setEditTitle}
        saveEdit={saveEdit}
      />
    </div>
  );
}
