import { useState } from "react";
import { useNotes } from "../context/NoteContext";

export default function NoteForm() {
  const [text, setText] = useState("");
  const { dispatch } = useNotes();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    dispatch({ type: "ADD", payload: text });
    setText("");
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2 mb-4">
      <input
        type="text"
        className="border p-2 flex-1 rounded"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Tulis catatan..."
      />
      <button className="bg-blue-500 text-white px-4 py-2 rounded">
        Tambah
      </button>
    </form>
  );
}
