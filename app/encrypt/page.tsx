import EncryptForm from "@/components/EncryptForm";

export default function EncryptPage() {
  return (
    <div className="page-wrapper">
      <div className="animate-fade-up" style={{ marginBottom: "2.5rem" }}>
        <span className="section-eyebrow">◈ Seal Protocol</span>
        <h1 className="page-title">
          Encrypt <span>Message</span>
        </h1>
        <p
          style={{
            fontFamily: "var(--font-display)",
            color: "var(--text-secondary)",
            fontSize: "0.95rem",
            marginTop: "0.75rem",
            maxWidth: "480px",
            lineHeight: 1.6,
          }}
        >
          Your message will be encrypted and stored on the Sui testnet using the Seal protocol.
        </p>
      </div>
      <div className="animate-fade-up-delay-1">
        <EncryptForm />
      </div>
    </div>
  );
}