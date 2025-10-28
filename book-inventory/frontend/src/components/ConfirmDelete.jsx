import React from "react";

export default function ConfirmDelete({ book, onClose, onConfirm }) {
  return (
    <div style={{
      position: "fixed", top: "50%", left: "50%",
      transform: "translate(-50%, -50%)",
      background: "#fff", padding: 20,
      border: "1px solid gray", borderRadius: 5, zIndex: 10,
    }}>
      <p>Are you sure you want to delete <b>{book.title}</b>?</p>
      <button onClick={onConfirm}>Yes</button>
      <button onClick={onClose}>No</button>
    </div>
  );
}
