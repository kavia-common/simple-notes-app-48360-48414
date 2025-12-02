import React from "react";

// PUBLIC_INTERFACE
export default function Header({ onCreate, query, onQueryChange }) {
  /** Header with brand, search, and create button */
  return (
    <div className="header" role="banner">
      <div className="container header-inner">
        <div className="brand" aria-label="Simple Notes Application">
          <div className="logo" aria-hidden>✦</div>
          <div className="title">Ocean Notes</div>
        </div>
        <div className="header-actions">
          <div className="searchbar" role="search">
            <span aria-hidden>🔎</span>
            <input
              aria-label="Search notes by title"
              type="text"
              placeholder="Search notes..."
              value={query}
              onChange={(e) => onQueryChange(e.target.value)}
            />
          </div>
          <button className="btn btn-primary" onClick={onCreate}>
            + New Note
          </button>
        </div>
      </div>
    </div>
  );
}
