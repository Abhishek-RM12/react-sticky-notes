import React from "react";

function Note({ note, onEdit, onDelete }) {
  return (
    <div style={{ border: "1px solid gray", padding: "10px", margin: "10px" }}>
      <textarea
        value={note.text}
        onChange={(e) => onEdit(note.id, e.target.value)}
        rows="4"
        cols="30"
      />
      <br />
      <button onClick={() => onDelete(note.id)}>Delete</button>
    </div>
  );
}

export default Note;
