import React from "react";

const styles = {
  section: {
    marginTop: "3rem",
    paddingTop: "2rem",
    borderTop: "1px solid var(--border)",
  },
  heading: {
    fontSize: "0.95rem",
    fontWeight: "600",
    color: "var(--text)",
    marginBottom: "8px",
  },
  headingSub: {
    color: "#888",
    fontSize: "0.82rem",
    marginBottom: "16px",
  },
  list: {
    display: "flex",
    flexWrap: "wrap",
    gap: "10px",
  },
  chip: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    background: "var(--surface)",
    border: "1px solid var(--border)",
    borderRadius: "8px",
    padding: "8px 14px",
    fontSize: "0.85rem",
    transition: "border-color 0.2s, transform 0.15s",
    cursor: "default",
  },
  code: {
    fontFamily: "var(--font-mono)",
    background: "linear-gradient(135deg, #0581c4, #7c3aed)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    backgroundClip: "text",
    fontWeight: "500",
  },
  sub: {
    color: "#888",
    fontSize: "0.75rem",
  },
  del: {
    background: "none",
    border: "none",
    color: "#555",
    fontSize: "0.9rem",
    padding: "0 2px",
    lineHeight: 1,
    transition: "color 0.2s",
    cursor: "pointer",
  },
  searchBtn: {
    background: "none",
    border: "none",
    color: "inherit",
    cursor: "pointer",
    padding: 0,
    display: "flex",
    alignItems: "center",
    gap: "8px",
  },
};

export default function SearchHistory({ history, onSelect, onDelete }) {
  if (!history || history.length === 0) return null;

  return (
    <div style={styles.section}>
      <div style={styles.heading}>Recent Searches</div>
      <div style={styles.headingSub}>Click a pincode to search again</div>
      <div style={styles.list}>
        {history.map((item) => (
          <div key={item._id} className="history-chip" style={styles.chip}>
            <button style={styles.searchBtn} onClick={() => onSelect(item.pincode)}>
              <span style={styles.code}>{item.pincode}</span>
              <span style={styles.sub}>{item.district}</span>
            </button>
            <button
              style={styles.del}
              onClick={() => onDelete(item._id)}
              title="Remove"
            >
              ×
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
