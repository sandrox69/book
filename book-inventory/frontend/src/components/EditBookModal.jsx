import React, { useState } from "react";

export default function EditBookModal({ book, onClose, onSave }) {
  const [form, setForm] = useState({ ...book });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(book._id, {
      ...form,
      price: Number(form.price),
      stock: Number(form.stock),
      publishedYear: Number(form.publishedYear),
    });
  };

  return (
    <div style={{
      position: "fixed", top: "50%", left: "50%",
      transform: "translate(-50%, -50%)",
      background: "white", padding: 20,
      border: "1px solid #ccc", borderRadius: 5, zIndex: 10,
    }}>
      <h3>Edit Book</h3>
      <form onSubmit={handleSubmit}>
        <input name="title" value={form.title} onChange={handleChange} />
        <input name="author" value={form.author} onChange={handleChange} />
        <input name="genre" value={form.genre} onChange={handleChange} />
        <input name="price" value={form.price} onChange={handleChange} type="number" />
        <input name="stock" value={form.stock} onChange={handleChange} type="number" />
        <input name="publishedYear" value={form.publishedYear || ""} onChange={handleChange} type="number" />
        <div style={{ marginTop: 10 }}>
          <button type="submit">Save</button>
          <button type="button" onClick={onClose}>Cancel</button>
        </div>
      </form>
    </div>
  );
}
