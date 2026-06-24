export default function BookList({
  books,
  deleteBook,
  startEdit,
  editId,
  editTitle,
  setEditTitle,
  saveEdit,
}) {
  return (
    <div>
      {books.map((book) => (
        <div key={book.id}>
          {editId === book.id ? (
            <>
              <input
                value={editTitle}
                onChange={(e) => setEditTitle(e.target.value)}
              />

              <button onClick={saveEdit}>저장</button>
            </>
          ) : (
            <>
              <h3>{book.title}</h3>
              <p>{book.author}</p>
              <p>{book.price}원</p>

              <button onClick={() => startEdit(book)}>수정</button>

              <button onClick={() => deleteBook(book.id)}>삭제</button>
            </>
          )}
        </div>
      ))}
    </div>
  );
}
