import React from "react";

const styles = {
  wrapper: {
    marginTop: "2.5rem",
    animation: "fadeUp 0.4s ease forwards",
  },
  sectionTitle: {
    fontSize: "1.4rem",
    fontWeight: "700",
    color: "var(--text)",
    marginBottom: "8px",
  },
  sectionSub: {
    color: "#888",
    fontSize: "0.9rem",
    marginBottom: "24px",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
    gap: "16px",
  },
  card: {
    background: "var(--surface)",
    border: "1px solid var(--border)",
    borderRadius: "12px",
    padding: "24px",
    transition: "border-color 0.2s, transform 0.2s",
    cursor: "default",
  },
  areaName: {
    fontSize: "0.95rem",
    fontWeight: "600",
    marginBottom: "12px",
    color: "var(--text)",
  },
  row: {
    display: "flex",
    justifyContent: "space-between",
    fontSize: "0.82rem",
    color: "#888",
    marginBottom: "6px",
    lineHeight: 1.6,
  },
  val: {
    color: "var(--text)",
    fontFamily: "var(--font-mono)",
    fontSize: "0.82rem",
  },
  tag: {
    display: "inline-block",
    marginTop: "10px",
    padding: "3px 10px",
    borderRadius: "999px",
    fontSize: "0.7rem",
    fontWeight: "600",
    textTransform: "uppercase",
    letterSpacing: "0.05em",
  },
};

export default function PincodeResult({ data }) {
  const { pincode, district, state, areas } = data;

  return (
    <div style={styles.wrapper}>
      <div style={styles.sectionTitle}>
        <span style={{
          background: "linear-gradient(135deg, #0581c4, #7c3aed)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          backgroundClip: "text",
          fontFamily: "var(--font-mono)",
          fontSize: "1.6rem",
          fontWeight: "500",
          marginRight: "12px",
        }}>
          {pincode}
        </span>
        <span style={{ color: "var(--muted)", fontSize: "0.9rem", fontWeight: "400", textTransform: "uppercase", letterSpacing: "0.05em" }}>
          {district} · {state}
        </span>
      </div>
      <div style={styles.sectionSub}>
        {areas.length} post office{areas.length !== 1 ? "s" : ""} found
      </div>

      <div style={styles.grid}>
        {areas.map((area, i) => (
          <div key={i} className="area-card" style={styles.card}>
            <div style={styles.areaName}>{area.name}</div>
            <div style={styles.row}>
              <span>Division</span>
              <span style={styles.val}>{area.division || "—"}</span>
            </div>
            <div style={styles.row}>
              <span>Region</span>
              <span style={styles.val}>{area.region || "—"}</span>
            </div>
            <div style={styles.row}>
              <span>Block</span>
              <span style={styles.val}>{area.block || "—"}</span>
            </div>
            <div style={styles.row}>
              <span>Delivery</span>
              <span style={styles.val}>{area.deliveryStatus || "—"}</span>
            </div>
            <span
              style={{
                ...styles.tag,
                background:
                  area.branchType === "Head Post Office"
                    ? "rgba(5,129,196,0.15)"
                    : "rgba(124,58,237,0.12)",
                color:
                  area.branchType === "Head Post Office"
                    ? "#0581c4"
                    : "#7c3aed",
              }}
            >
              {area.branchType}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
