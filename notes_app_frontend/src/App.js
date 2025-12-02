import React, { useMemo, useState } from "react";
import "./theme.css";
import "./App.css";
import Header from "./components/Header";
import NotesGrid from "./components/NotesGrid";
import NoteEditorModal from "./components/NoteEditorModal";
import Toast from "./components/Toast";
import { useNotesStore } from "./hooks/useNotesStore";

/**
 * PUBLIC_INTERFACE
 * App root for the Simple Notes Application.
 * - Renders header, search, notes grid
 * - Provides create/edit/delete via modal
 * - Persists to localStorage
 * - Reads environment variables safely without blocking runtime
 */
function App() {
  // envs read safely
  const env = useMemo(() => ({
    apiBase: process.env.REACT_APP_API_BASE || "",
    backend: process.env.REACT_APP_BACKEND_URL || "",
    frontend: process.env.REACT_APP_FRONTEND_URL || "",
    ws: process.env.REACT_APP_WS_URL || "",
    nodeEnv: process.env.REACT_APP_NODE_ENV || "",
    port: process.env.REACT_APP_PORT || "",
    flags: process.env.REACT_APP_FEATURE_FLAGS || "",
    experiments: process.env.REACT_APP_EXPERIMENTS_ENABLED || "",
  }), []);

  const {
    notes,
    filteredNotes,
    query,
    setQuery,
    addNote,
    updateNote,
    removeNote,
  } = useNotesStore();

  const [editorOpen, setEditorOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [toast, setToast] = useState("");

  const handleCreate = () => {
    setEditing(null);
    setEditorOpen(true);
  };

  const handleEdit = (note) => {
    setEditing(note);
    setEditorOpen(true);
  };

  const handleDelete = (note) => {
    if (window.confirm("Delete this note? This cannot be undone.")) {
      removeNote(note.id);
      setToast("Note deleted");
    }
  };

  const handleSave = ({ title, content }) => {
    if (editing) {
      updateNote(editing.id, { title, content });
      setToast("Note updated");
    } else {
      addNote(title, content);
      setToast("Note created");
    }
    setEditorOpen(false);
    setEditing(null);
  };

  return (
    <div className="App" data-theme="light">
      <Header onCreate={handleCreate} query={query} onQueryChange={setQuery} />
      <NotesGrid notes={filteredNotes} onEdit={handleEdit} onDelete={handleDelete} />
      <NoteEditorModal
        open={editorOpen}
        initialNote={editing}
        onCancel={() => { setEditorOpen(false); setEditing(null); }}
        onSave={handleSave}
      />
      <Toast message={toast} onDismiss={() => setToast("")} />
      {/* Hidden env info for debugging without UI noise */}
      <div style={{ display: "none" }} aria-hidden>
        {JSON.stringify(env)}
      </div>
    </div>
  );
}

export default App;
