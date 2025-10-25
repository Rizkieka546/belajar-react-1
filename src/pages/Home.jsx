import NoteForm from "../components/NoteForm";
import NoteList from "../components/NoteList";

export default function Home() {
  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">📝 Tulis Catatanmu</h1>
      <NoteForm />
      <NoteList />
    </div>
  );
}
