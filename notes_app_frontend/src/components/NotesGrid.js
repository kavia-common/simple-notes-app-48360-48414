import React from "react";
import NoteCard from "./NoteCard";

// PUBLIC_INTERFACE
export default function NotesGrid({ notes, onEdit, onDelete }) {
  /** Grid of notes; shows empty state if none */
  if (!notes.length) {
    return (
      <div className="container" style={{ marginTop: 18 }}>
        <div className="empty">
          <div style={{ fontWeight: 700, marginBottom: 6 }}>No notes yet</div>
          <div>Create your first note with the “New Note” button.</div>
        </div>
      </div>
    );
  }
  return (
    <div className="container main">
      <div className="grid" role="list">
        {notes.map((n) => (
          <NoteCard key={n.id} note={n} onEdit={() => onEdit(n)} onDelete={() => onDelete(n)} />
        ))}
      </div>
    </div>
  );
}
