import React from "react";
import { formatTimestamp } from "../utils/formatDate";

function truncate(text, max = 160) {
  if (!text) return "";
  return text.length > max ? text.slice(0, max) + "…" : text;
}

// PUBLIC_INTERFACE
export default function NoteCard({ note, onEdit, onDelete }) {
  /** Individual note card with title, snippet, timestamp, actions */
  const when = note.updatedAt !== note.createdAt ? note.updatedAt : note.createdAt;
  const label = note.updatedAt !== note.createdAt ? "Updated" : "Created";

  return (
    <article className="card" role="listitem" aria-label={`Note ${note.title || "Untitled"}`}>
      <div className="card-title">{note.title || "Untitled"}</div>
      <div className="card-content">{truncate(note.content || "")}</div>
      <div className="card-meta">
        <span>{label} {formatTimestamp(when)}</span>
        <div className="card-actions" role="group" aria-label="Note actions">
          <button className="btn" onClick={onEdit} aria-label="Edit note">
            ✏️ Edit
          </button>
          <button className="btn btn-danger" onClick={onDelete} aria-label="Delete note">
            🗑 Delete
          </button>
        </div>
      </div>
    </article>
  );
}
