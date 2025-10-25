import { createContext, useReducer, useContext } from "react";

const NoteContext = createContext();

function noteReducer(state, action) {
  switch (action.type) {
    case "ADD":
      return [...state, { id: Date.now(), text: action.payload }];
    case "DELETE":
      return state.filter(note => note.id !== action.payload);
    case "EDIT":
      return state.map(note =>
        note.id === action.payload.id ? { ...note, text: action.payload.text } : note
      );
    default:
      return state;
  }
}

export function NoteProvider({ children }) {
  const [notes, dispatch] = useReducer(noteReducer, []);

  return (
    <NoteContext.Provider value={{ notes, dispatch }}>
      {children}
    </NoteContext.Provider>
  );
}

export function useNotes() {
  return useContext(NoteContext);
}
