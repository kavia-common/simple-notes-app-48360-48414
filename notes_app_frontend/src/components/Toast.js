import React, { useEffect } from "react";

// PUBLIC_INTERFACE
export default function Toast({ message, onDismiss, duration = 2000 }) {
  /** Small transient toast at bottom center */
  useEffect(() => {
    if (!message) return;
    const t = setTimeout(() => onDismiss?.(), duration);
    return () => clearTimeout(t);
  }, [message, onDismiss, duration]);

  if (!message) return null;
  return (
    <div className="toast" role="status" aria-live="polite">
      {message}
    </div>
  );
}
