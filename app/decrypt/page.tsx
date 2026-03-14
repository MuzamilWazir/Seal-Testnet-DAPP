import DecryptForm from "@/components/DecryptForm";

export default function DecryptPage() {
  return (
    <div className="page-wrapper">
      <div className="animate-fade-up" style={{ marginBottom: "2.5rem" }}>
        <span className="section-eyebrow">◈ Seal Protocol</span>
        <h1 className="page-title">
          Decrypt <span>Message</span>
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
          Provide the encrypted data and object ID to retrieve and decrypt your sealed message.
        </p>
      </div>
      <div className="animate-fade-up-delay-1">
        <DecryptForm />
      </div>
    </div>
  );
}