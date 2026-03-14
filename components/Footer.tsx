export default function Footer() {
  return (
    <footer
      style={{
        borderTop: "1px solid rgba(0, 229, 255, 0.06)",
        padding: "1.25rem 2rem",
        textAlign: "center",
        fontFamily: "var(--font-mono)",
        fontSize: "0.7rem",
        letterSpacing: "0.08em",
        color: "var(--text-muted)",
        background: "rgba(5, 5, 8, 0.6)",
        backdropFilter: "blur(10px)",
      }}
    >
      Made with{" "}
      <span
        style={{
          color: "#ff4571",
          textShadow: "0 0 10px rgba(255, 69, 113, 0.6)",
          fontSize: "0.85rem",
          verticalAlign: "middle",
        }}
      >
        ♥
      </span>{" "}
      by{" "}
      <span
        style={{
          color: "var(--cyan-bright)",
          fontWeight: 600,
        }}
      >
        MuzamilWazir
      </span>
    </footer>
  );
}