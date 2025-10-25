import { useNotes } from "../context/NoteContext";
import { useState } from "react";

export default function NoteItem({ note }) {
    const { dispatch } = useNotes();
    const [editing, setEditing] = useState(false);
    const [text, setText] = useState(note.text);

    return (
        <div className="border rounded p-3 flex justify-between items-center">
            {editing ? (
                <input
                    className="flex-1 mr-2 border p-1 rounded"
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                />
            ) : (
                <p>{note.text}</p>
            )}

            <div className="flex gap-2">
                {editing ? (
                    <button
                        onClick={() => {
                            dispatch({ type: "EDIT", payload: { id: note.id, text } });
                            setEditing(false);
                        }}
                        className="text-green-600"
                    >
                        Simpan
                    </button>
                ) : (
                    <button onClick={() => setEditing(true)} className="text-yellow-600">
                        Edit
                    </button>
                )}
                <button
                    onClick={() => dispatch({ type: "DELETE", payload: note.id })}
                    className="text-red-500"
                >
                    Hapus
                </button>
            </div>
        </div>
    );
}
