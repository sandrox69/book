import React, { useState } from "react";
import api from "../api/axiosConfig";
import { toast } from "react-toastify";

export default function AddBookForm({ onAdd }) {
  const [form, setForm] = useState({
    title: "",
    author: "",
    genre: "",
    price: "",
    stock: "",
    publishedYear: "",
  });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        ...form,
        price: Number(form.price),
        stock: Number(form.stock),
        publishedYear: Number(form.publishedYear),
      };
      const res = await api.post("/books", payload);
      onAdd(res.data);
      toast.success("Book added!");
      setForm({
        title: "",
        author: "",
        genre: "",
        price: "",
        stock: "",
        publishedYear: "",
      });
    } catch {
      toast.error("Failed to add book");
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        marginBottom: 20,
        display: "flex",
        flexWrap: "wrap",
        gap: "8px",
      }}
    >
      <input name="title" value={form.title} onChange={handleChange} placeholder="Title" required />
      <input name="author" value={form.author} onChange={handleChange} placeholder="Author" required />
      <input name="genre" value={form.genre} onChange={handleChange} placeholder="Genre" required />
      <input name="price" value={form.price} onChange={handleChange} placeholder="Price" type="number" required />
      <input name="stock" value={form.stock} onChange={handleChange} placeholder="Stock" type="number" required />
      <input name="publishedYear" value={form.publishedYear} onChange={handleChange} placeholder="Year" type="number" />
      <button type="submit">Add Book</button>
    </form>
  );
}
