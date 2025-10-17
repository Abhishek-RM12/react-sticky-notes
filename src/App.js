import React, { useState, useEffect } from "react";
import Note from "./Note";

function App() {
  const [notes, setNotes] = useState(() => {
    const saved = localStorage.getItem("notes");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes]);

  const addNote = () => {
    const newNote = { id: Date.now(), text: "" };
    setNotes([newNote, ...notes]);
  };

  const editNote = (id, newText) => {
    setNotes(notes.map((note) => (note.id === id ? { ...note, text: newText } : note)));
  };

  const deleteNote = (id) => {
    setNotes(notes.filter((note) => note.id !== id));
  };

  return (
    <div style={{ padding: "20px", textAlign: "center" }}>
      <h1>Simple Sticky Notes</h1>
      <button onClick={addNote}>Add Note</button>
      <div>
        {notes.map((note) => (
          <Note key={note.id} note={note} onEdit={editNote} onDelete={deleteNote} />
        ))}
      </div>
    </div>
  );
}

export default App;
