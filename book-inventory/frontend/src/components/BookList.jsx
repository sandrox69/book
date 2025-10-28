import React, { useState } from "react";
import api from "../api/axiosConfig";
import EditBookModal from "./EditBookModal";
import ConfirmDelete from "./ConfirmDelete";
import { toast } from "react-toastify";

export default function BookList({ books, onUpdate, onDelete }) {
  const [editing, setEditing] = useState(null);
  const [deleting, setDeleting] = useState(null);

  const handleSave = async (id, data) => {
    try {
      const res = await api.put(`/books/${id}`, data);
      onUpdate(res.data);
      toast.success("Book updated!");
      setEditing(null);
    } catch {
      toast.error("Update failed");
    }
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`/books/${id}`);
      onDelete(id);
      toast.success("Book deleted!");
      setDeleting(null);
    } catch {
      toast.error("Delete failed");
    }
  };

  return (
    <div>
      <table border="1" cellPadding="6" cellSpacing="0" style={{ width: "100%", marginTop: 10 }}>
        <thead>
          <tr>
            <th>Title</th><th>Author</th><th>Genre</th><th>Price</th><th>Stock</th><th>Year</th><th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {books.length > 0 ? (
            books.map((b) => (
              <tr key={b._id}>
                <td>{b.title}</td>
                <td>{b.author}</td>
                <td>{b.genre}</td>
                <td>{b.price}</td>
                <td>{b.stock}</td>
                <td>{b.publishedYear}</td>
                <td>
                  <button onClick={() => setEditing(b)}>Edit</button>
                  <button onClick={() => setDeleting(b)}>Delete</button>
                </td>
              </tr>
            ))
          ) : (
            <tr><td colSpan="7" align="center">No books found</td></tr>
          )}
        </tbody>
      </table>

      {editing && <EditBookModal book={editing} onClose={() => setEditing(null)} onSave={handleSave} />}
      {deleting && <ConfirmDelete book={deleting} onClose={() => setDeleting(null)} onConfirm={() => handleDelete(deleting._id)} />}
    </div>
  );
}
