import { useCallback, useEffect, useMemo, useState } from "react";

/**
 * Simple localStorage-backed notes store.
 * Each note: { id: string, title: string, content: string, createdAt: number, updatedAt: number }
 */

const STORAGE_KEY = "notes_app_notes_v1";

function readStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeStorage(notes) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
  } catch {
    // ignore write errors
  }
}

// PUBLIC_INTERFACE
export function useNotesStore() {
  /** This is a public hook to manage notes with localStorage persistence. */
  const [notes, setNotes] = useState(() => readStorage());
  const [query, setQuery] = useState("");

  useEffect(() => {
    writeStorage(notes);
  }, [notes]);

  const addNote = useCallback((title, content) => {
    const now = Date.now();
    const id = crypto?.randomUUID ? crypto.randomUUID() : `${now}-${Math.random().toString(36).slice(2)}`;
    const note = { id, title, content, createdAt: now, updatedAt: now };
    setNotes(prev => [note, ...prev]);
    return note;
  }, []);

  const updateNote = useCallback((id, patch) => {
    const now = Date.now();
    setNotes(prev =>
      prev.map(n => (n.id === id ? { ...n, ...patch, updatedAt: now } : n))
    );
  }, []);

  const removeNote = useCallback((id) => {
    setNotes(prev => prev.filter(n => n.id !== id));
  }, []);

  const clearAll = useCallback(() => {
    setNotes([]);
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return notes;
    return notes.filter(n => n.title.toLowerCase().includes(q));
  }, [notes, query]);

  return {
    notes,
    filteredNotes: filtered,
    query,
    setQuery,
    addNote,
    updateNote,
    removeNote,
    clearAll,
  };
}
