import React, { useEffect, useState } from "react";
import AddBookForm from "./components/AddBookForm";
import BookList from "./components/BookList";
import api from "./api/axiosConfig";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function App() {
  const [books, setBooks] = useState([]);

  const fetchBooks = async () => {
    try {
      const res = await api.get("/books");
      setBooks(res.data);
    } catch {
      toast.error("Failed to load books");
    }
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  const handleAdd = (newBook) => setBooks((prev) => [newBook, ...prev]);
  const handleUpdate = (updated) =>
    setBooks((prev) => prev.map((b) => (b._id === updated._id ? updated : b)));
  const handleDelete = (id) =>
    setBooks((prev) => prev.filter((b) => b._id !== id));

  return (
    <div style={{ padding: 20, fontFamily: "Arial" }}>
      <h2>📚 Book Inventory System</h2>
      <AddBookForm onAdd={handleAdd} />
      <BookList books={books} onUpdate={handleUpdate} onDelete={handleDelete} />
      <ToastContainer position="top-right" autoClose={2500} />
    </div>
  );
}

export default App;
