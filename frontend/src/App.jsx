import React, { useState, useEffect, useRef } from "react";
import axios from "axios";
import PincodeResult from "./components/PincodeResult";
import SearchHistory from "./components/SearchHistory";

const styles = {
  page: {
    minHeight: "100vh",
    background: "var(--bg)",
  },
  hero: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    textAlign: "center",
    padding: "80px 24px 40px",
    gap: "20px",
  },
  heroIcon: {
    width: "64px",
    height: "64px",
    background: "linear-gradient(135deg, #0581c4, #7c3aed)",
    borderRadius: "16px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: "8px",
    fontSize: "1.6rem",
  },
  heroTitle: {
    fontSize: "2.8rem",
    fontWeight: "800",
    color: "var(--text)",
    maxWidth: "600px",
    lineHeight: 1.2,
    letterSpacing: "-1px",
  },
  heroTitleAccent: {
    background: "linear-gradient(135deg, #0581c4, #7c3aed)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    backgroundClip: "text",
  },
  heroSub: {
    color: "#aaa",
    maxWidth: "460px",
    lineHeight: 1.6,
    fontSize: "0.95rem",
  },
  searchSection: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "12px",
    marginTop: "4px",
  },
  searchRow: {
    display: "flex",
    gap: "12px",
    alignItems: "stretch",
  },
  input: {
    background: "var(--surface)",
    border: "1px solid var(--border)",
    borderRadius: "8px",
    padding: "11px 20px",
    color: "var(--text)",
    fontSize: "1.4rem",
    letterSpacing: "0.15em",
    outline: "none",
    transition: "border-color 0.2s",
    maxWidth: "240px",
    width: "240px",
  },
  primaryBtn: {
    background: "linear-gradient(135deg, #0581c4, #7c3aed)",
    border: "none",
    color: "#fff",
    padding: "11px 28px",
    borderRadius: "8px",
    fontSize: "0.9rem",
    fontWeight: "600",
    cursor: "pointer",
    transition: "opacity 0.2s, transform 0.15s",
    letterSpacing: "0.03em",
  },
  heroNote: {
    color: "#555",
    fontSize: "0.78rem",
  },
  contentArea: {
    maxWidth: "900px",
    margin: "0 auto",
    padding: "0 24px 80px",
  },
  errorBox: {
    marginTop: "1.2rem",
    padding: "0.8rem 1.2rem",
    background: "rgba(239,68,68,0.08)",
    border: "1px solid rgba(239,68,68,0.25)",
    borderRadius: "8px",
    color: "var(--error)",
    fontSize: "0.88rem",
    fontFamily: "var(--font-mono)",
  },
  loader: {
    marginTop: "2rem",
    display: "flex",
    gap: "6px",
    alignItems: "center",
    justifyContent: "center",
  },
  dot: {
    width: "8px",
    height: "8px",
    borderRadius: "50%",
    background: "linear-gradient(135deg, #0581c4, #7c3aed)",
  },
  footer: {
    textAlign: "center",
    padding: "24px",
    borderTop: "1px solid var(--border)",
    color: "#555",
    fontSize: "0.8rem",
  },
};

export default function App() {
  const [pincode, setPincode] = useState("");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [history, setHistory] = useState([]);
  const inputRef = useRef();

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    try {
      const res = await axios.get("/api/pincode/history/all");
      setHistory(res.data);
    } catch (_) { }
  };

  const handleSearch = async (code = pincode) => {
    const trimmed = code.trim();
    if (!trimmed) return;

    setLoading(true);
    setError("");
    setResult(null);

    try {
      const res = await axios.get(`/api/pincode/${trimmed}`);
      setResult(res.data);
      fetchHistory();
    } catch (err) {
      setError(err.response?.data?.error || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`/api/pincode/history/${id}`);
      setHistory((prev) => prev.filter((h) => h._id !== id));
    } catch (_) { }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") handleSearch();
  };

  const handleHistorySelect = (code) => {
    setPincode(code);
    handleSearch(code);
    inputRef.current?.focus();
  };

  return (
    <div style={styles.page}>
      <div style={styles.hero}>
        <h1 style={styles.heroTitle}>
          Bangalore{" "}
          <span style={styles.heroTitleAccent}>Pincode Explorer</span>
        </h1>
        <p style={styles.heroSub}>
          Enter any Bangalore pincode to instantly get post office details, area
          names, and delivery information.
        </p>

        <div style={styles.searchSection}>
          <div style={styles.searchRow}>
            <input
              ref={inputRef}
              className="search-input"
              style={styles.input}
              type="text"
              placeholder="560001"
              value={pincode}
              maxLength={6}
              onChange={(e) => setPincode(e.target.value.replace(/\D/g, ""))}
              onKeyDown={handleKeyDown}
            />
            <button
              className="search-btn"
              style={styles.primaryBtn}
              onClick={() => handleSearch()}
              disabled={loading}
            >
              {loading ? "..." : "Search"}
            </button>
          </div>
          <div style={styles.heroNote}>
            Try 560001, 560034, or any 6-digit Bangalore pincode
          </div>
        </div>
      </div>
      <div style={styles.contentArea}>
        {loading && (
          <div style={styles.loader}>
            {[0, 1, 2].map((i) => (
              <div key={i} className="loader-dot" style={styles.dot} />
            ))}
          </div>
        )}

        {error && <div style={styles.errorBox}>{error}</div>}

        {result && <PincodeResult data={result} />}

        <SearchHistory
          history={history}
          onSelect={handleHistorySelect}
          onDelete={handleDelete}
        />
      </div>
      <div style={styles.footer}>
        © 2026 Bangalore Pincode Explorer.
      </div>
    </div>
  );
}
