"use client";

import { useState } from "react";
import { encryptMessage } from "@/lib/encrypt";
import { addToHistory } from "@/lib/history";
import { useCurrentAccount } from "@mysten/dapp-kit";

const PACKAGE_ID = process.env.NEXT_PUBLIC_SEAL_PACKAGE_ID || "0x7d826d422fa292d80f22dc5b61ee2bc34212fc564130047770530aa5cb480b40";
const OBJECT_ID = process.env.NEXT_PUBLIC_SEAL_POLICY_OBJECT_ID || "0x475c3682d5c63007c58b57d33d55879348e84244e821bb7220f193c66344f1a4";

export default function EncryptForm() {
  const [message,   setMessage]   = useState("");
  const [encrypted, setEncrypted] = useState("");
  const [backupKey, setBackupKey] = useState("");
  const [loading,   setLoading]   = useState(false);
  const [copied,    setCopied]    = useState<"enc" | "key" | null>(null);

  const account = useCurrentAccount();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!message) return;

    try {
      setLoading(true);
      const result = await encryptMessage(message);

      const toHexString = (bytes: Uint8Array) =>
        Array.from(bytes).map((b) => b.toString(16).padStart(2, "0")).join("");

      const encryptedHex = toHexString(result.encryptedObject);
      const keyHex       = toHexString(result.key);

      setEncrypted(encryptedHex);
      setBackupKey(keyHex);

      if (account?.address) {
        addToHistory(
          { type: "encrypt", encryptedHex, backupKey: keyHex, objectId: OBJECT_ID, packageId: PACKAGE_ID, walletAddress: account.address }
        );
      }
    } catch (error) {
      console.error("Encryption error:", error);
      alert(`Encryption failed: ${error instanceof Error ? error.message : "Unknown error"}`);
    }

    setLoading(false);
  }

  function copyToClipboard(text: string, which: "enc" | "key") {
    navigator.clipboard.writeText(text);
    setCopied(which);
    setTimeout(() => setCopied(null), 2000);
  }

  return (
    <div style={{ maxWidth: "680px" }}>
      <div className="glass-card" style={{ padding: "2rem", marginBottom: "1.5rem" }}>
        <form onSubmit={handleSubmit}>
          <label htmlFor="message" className="label-text">Message to Encrypt</label>
          <textarea
            id="message"
            className="input-field"
            rows={6}
            placeholder="Enter your secret message..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            required
            style={{ marginBottom: "0.5rem" }}
          />
          <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.65rem", color: "var(--text-muted)", marginBottom: "1.5rem", textAlign: "right" }}>
            {message.length} chars
          </div>
          <button type="submit" className="btn-primary" disabled={loading || !message}
            style={{ width: "100%", opacity: !message ? 0.5 : 1, cursor: !message ? "not-allowed" : "pointer" }}>
            {loading ? (
              <><span style={{ animation: "spin 1s linear infinite", display: "inline-block" }}>◌</span> Encrypting...</>
            ) : <>⬡ Encrypt Message</>}
          </button>
        </form>
      </div>

      {encrypted && (
        <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }} className="animate-fade-up">
          <div className="glass-card" style={{ padding: "1.5rem" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.75rem" }}>
              <span className="label-text" style={{ margin: 0 }}>Encrypted Output</span>
              <button onClick={() => copyToClipboard(encrypted, "enc")}
                style={{ fontFamily: "var(--font-mono)", fontSize: "0.65rem", letterSpacing: "0.1em", textTransform: "uppercase", color: copied === "enc" ? "var(--accent-green)" : "var(--cyan-bright)", background: copied === "enc" ? "rgba(0,255,157,0.08)" : "rgba(0,229,255,0.08)", border: `1px solid ${copied === "enc" ? "rgba(0,255,157,0.2)" : "rgba(0,229,255,0.2)"}`, borderRadius: "4px", padding: "0.25rem 0.75rem", cursor: "pointer", transition: "all 0.2s ease" }}>
                {copied === "enc" ? "✓ Copied" : "Copy"}
              </button>
            </div>
            <div className="mono-display" style={{ maxHeight: "120px", overflowY: "auto" }}>{encrypted}</div>
          </div>

          <div className="glass-card" style={{ padding: "1.5rem" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.75rem" }}>
              <span className="label-text" style={{ margin: 0 }}>Backup Key</span>
              <button onClick={() => copyToClipboard(backupKey, "key")}
                style={{ fontFamily: "var(--font-mono)", fontSize: "0.65rem", letterSpacing: "0.1em", textTransform: "uppercase", color: copied === "key" ? "var(--accent-green)" : "var(--cyan-bright)", background: copied === "key" ? "rgba(0,255,157,0.08)" : "rgba(0,229,255,0.08)", border: `1px solid ${copied === "key" ? "rgba(0,255,157,0.2)" : "rgba(0,229,255,0.2)"}`, borderRadius: "4px", padding: "0.25rem 0.75rem", cursor: "pointer", transition: "all 0.2s ease" }}>
                {copied === "key" ? "✓ Copied" : "Copy"}
              </button>
            </div>
            <div className="mono-display" style={{ maxHeight: "80px", overflowY: "auto" }}>{backupKey}</div>
            <div style={{ marginTop: "0.75rem", padding: "0.6rem 0.875rem", background: "rgba(240,192,64,0.06)", border: "1px solid rgba(240,192,64,0.2)", borderRadius: "6px", fontFamily: "var(--font-mono)", fontSize: "0.65rem", color: "var(--accent-gold)", letterSpacing: "0.04em" }}>
              ⚠ Save your backup key — it cannot be recovered once lost
            </div>
          </div>
        </div>
      )}
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}