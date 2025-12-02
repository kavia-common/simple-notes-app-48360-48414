import React, { useEffect, useRef, useState } from "react";

// PUBLIC_INTERFACE
export default function NoteEditorModal({ open, initialNote, onCancel, onSave }) {
  /**
   * Modal for creating/editing a note. Handles basic validation and accessibility.
   */
  const [title, setTitle] = useState(initialNote?.title ?? "");
  const [content, setContent] = useState(initialNote?.content ?? "");
  const [error, setError] = useState("");

  const dialogRef = useRef(null);
  const titleRef = useRef(null);

  useEffect(() => {
    if (open) {
      setTitle(initialNote?.title ?? "");
      setContent(initialNote?.content ?? "");
      setError("");
      setTimeout(() => {
        titleRef.current?.focus();
      }, 0);
    }
  }, [open, initialNote]);

  useEffect(() => {
    function onKeyDown(e) {
      if (!open) return;
      if (e.key === "Escape") {
        e.preventDefault();
        onCancel();
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onCancel]);

  if (!open) return null;

  const handleSave = () => {
    if (!title.trim()) {
      setError("Title is required.");
      return;
    }
    onSave({ title: title.trim(), content });
  };

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="note-modal-title">
      <div className="modal" ref={dialogRef}>
        <div className="modal-header">
          <div id="note-modal-title" style={{ fontWeight: 700 }}>
            {initialNote ? "Edit Note" : "New Note"}
          </div>
          <button className="btn" onClick={onCancel} aria-label="Close">✖</button>
        </div>
        <div className="modal-body">
          <div className="field">
            <label htmlFor="note-title">Title</label>
            <input
              id="note-title"
              ref={titleRef}
              className="input"
              type="text"
              placeholder="Enter a title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>
          <div className="field">
            <label htmlFor="note-content">Content</label>
            <textarea
              id="note-content"
              className="textarea"
              placeholder="Start typing your note..."
              value={content}
              onChange={(e) => setContent(e.target.value)}
            />
          </div>
          {error && <div className="error" role="alert">{error}</div>}
        </div>
        <div className="modal-footer">
          <button className="btn" onClick={onCancel}>Cancel</button>
          <button className="btn btn-primary" onClick={handleSave}>Save</button>
        </div>
      </div>
    </div>
  );
}
