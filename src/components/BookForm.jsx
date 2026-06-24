import { useState } from 'react';

export default function BookForm({ addBook }) {
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [price, setPrice] = useState('');

  const handleSubmit = () => {
    addBook({
      id: Date.now(),
      title,
      author,
      price,
    });

    setTitle('');
    setAuthor('');
    setPrice('');
  };

  return (
    <div>
      <input
        placeholder="제목"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <input
        placeholder="저자"
        value={author}
        onChange={(e) => setAuthor(e.target.value)}
      />

      <input
        placeholder="가격"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
      />

      <button onClick={handleSubmit}>등록</button>
    </div>
  );
}
