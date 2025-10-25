import { useNotes } from "../context/NoteContext";
import NoteItem from "./NoteItem";

export default function NoteList() {
  const { notes } = useNotes();

  if (notes.length === 0) return <p className="text-gray-500">Belum ada catatan.</p>;

  return (
    <div className="grid gap-3">
      {notes.map(note => (
        <NoteItem key={note.id} note={note} />
      ))}
    </div>
  );
}
