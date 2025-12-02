 // PUBLIC_INTERFACE
export function formatTimestamp(ts) {
  /** Format a unix ms timestamp to a human-friendly string. */
  try {
    const d = new Date(ts);
    if (Number.isNaN(d.getTime())) return "";
    const now = Date.now();
    const diff = Math.floor((now - ts) / 1000);
    if (diff < 60) return "just now";
    if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
    if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
    return d.toLocaleString();
  } catch {
    return "";
  }
}
