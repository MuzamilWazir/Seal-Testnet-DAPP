"use client";

import { useState } from "react";
import { decryptMessage } from "@/lib/decrypt";
import { addToHistory } from "@/lib/history";
import { useCurrentAccount, useSignPersonalMessage, useSignAndExecuteTransaction } from "@mysten/dapp-kit";

const PACKAGE_ID = process.env.NEXT_PUBLIC_SEAL_PACKAGE_ID || "0x7d826d422fa292d80f22dc5b61ee2bc34212fc564130047770530aa5cb480b40";
const OBJECT_ID = process.env.NEXT_PUBLIC_SEAL_POLICY_OBJECT_ID || "0x475c3682d5c63007c58b57d33d55879348e84244e821bb7220f193c66344f1a4";

export default function DecryptForm() {
  const [encryptedText, setEncryptedText] = useState("");
  const [decryptedText, setDecryptedText] = useState("");
  const [txDigest, setTxDigest] = useState("");
  const [loading,       setLoading]       = useState(false);
  const [copied,        setCopied]        = useState(false);

  const account                                    = useCurrentAccount();
  const { mutateAsync: signPersonalMessage }       = useSignPersonalMessage();
  const { mutateAsync: signAndExecuteTransaction } = useSignAndExecuteTransaction();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!account) { alert("Please connect your wallet"); return; }

    try {
      setLoading(true);
      setDecryptedText("");
      setTxDigest("");

      const result = await decryptMessage(
        encryptedText, 
        signPersonalMessage, 
        signAndExecuteTransaction,
        account.address
      );
      
      setDecryptedText(result.message);
      setTxDigest(result.txDigest);

      addToHistory(
        { type: "decrypt", encryptedHex: encryptedText, decryptedMessage: result.message, objectId: OBJECT_ID, packageId: PACKAGE_ID, walletAddress: account.address }
      );
    } catch (error) {
      console.error(error);
      alert("Decryption failed: " + (error instanceof Error ? error.message : "Unknown error"));
    }

    setLoading(false);
  }

  function copyResult() {
    navigator.clipboard.writeText(decryptedText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  const canSubmit = encryptedText.trim().length > 0 && !loading;

  return (
    <div style={{ maxWidth: "680px" }}>
      <div className="glass-card" style={{ padding: "2rem", marginBottom: "1.5rem" }}>
        <form onSubmit={handleSubmit}>
          <label htmlFor="encrypted" className="label-text">Encrypted Hex Data</label>
          <textarea
            id="encrypted"
            className="input-field"
            rows={7}
            placeholder="Paste encrypted hex here..."
            value={encryptedText}
            onChange={(e) => setEncryptedText(e.target.value)}
            required
            style={{ marginBottom: "0.75rem", fontFamily: "var(--font-mono)" }}
          />
          <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.65rem", color: encryptedText.length > 0 ? "var(--text-secondary)" : "var(--text-muted)", marginBottom: "1.5rem", textAlign: "right", letterSpacing: "0.04em" }}>
            {encryptedText.length > 0 ? `${encryptedText.length} chars · ${Math.floor(encryptedText.length / 2)} bytes` : "awaiting input"}
          </div>
          {!account && (
            <div style={{ marginBottom: "1rem", padding: "0.6rem 0.875rem", background: "rgba(255,69,113,0.06)", border: "1px solid rgba(255,69,113,0.2)", borderRadius: "6px", fontFamily: "var(--font-mono)", fontSize: "0.65rem", color: "var(--accent-red)", letterSpacing: "0.04em" }}>
              ✕ Connect your wallet before decrypting
            </div>
          )}
          <div style={{ marginBottom: "1rem", padding: "0.6rem 0.875rem", background: "rgba(240,192,64,0.06)", border: "1px solid rgba(240,192,64,0.2)", borderRadius: "6px", fontFamily: "var(--font-mono)", fontSize: "0.65rem", color: "var(--accent-gold)", letterSpacing: "0.04em" }}>
            ⚠ This will execute an on-chain transaction (gas fees apply)
          </div>
          <button type="submit" className="btn-primary" disabled={!canSubmit || !account}
            style={{ width: "100%", background: !canSubmit || !account ? "rgba(0,180,216,0.3)" : "linear-gradient(135deg, var(--cyan-mid), var(--cyan-bright))", cursor: !canSubmit || !account ? "not-allowed" : "pointer", opacity: !canSubmit || !account ? 0.6 : 1 }}>
            {loading ? (
              <><span style={{ animation: "spin 1s linear infinite", display: "inline-block" }}>◌</span> Decrypting...</>
            ) : <>◎ Decrypt Message</>}
          </button>
        </form>
      </div>

      {decryptedText && (
        <div className="glass-card animate-fade-up" style={{ padding: "1.5rem" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
              <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "var(--accent-green)", boxShadow: "0 0 8px var(--accent-green)", display: "inline-block" }} />
              <span className="label-text" style={{ margin: 0 }}>Decrypted Message</span>
            </div>
            <button onClick={copyResult}
              style={{ fontFamily: "var(--font-mono)", fontSize: "0.65rem", letterSpacing: "0.1em", textTransform: "uppercase", color: copied ? "var(--accent-green)" : "var(--cyan-bright)", background: copied ? "rgba(0,255,157,0.08)" : "rgba(0,229,255,0.08)", border: `1px solid ${copied ? "rgba(0,255,157,0.2)" : "rgba(0,229,255,0.2)"}`, borderRadius: "4px", padding: "0.25rem 0.75rem", cursor: "pointer", transition: "all 0.2s ease" }}>
              {copied ? "✓ Copied" : "Copy"}
            </button>
          </div>
          <div className="divider" style={{ margin: "0 0 1rem" }} />
          <div style={{ background: "rgba(0,229,255,0.03)", border: "1px solid rgba(0,229,255,0.1)", borderRadius: "8px", padding: "1.25rem 1.125rem", fontFamily: "var(--font-display)", fontSize: "0.95rem", color: "var(--text-primary)", lineHeight: 1.7, whiteSpace: "pre-wrap", wordBreak: "break-word" }}>
            {decryptedText}
          </div>
          {txDigest && (
            <div style={{ marginTop: "1rem", padding: "0.75rem", background: "rgba(0,255,157,0.05)", border: "1px solid rgba(0,255,157,0.15)", borderRadius: "6px" }}>
              <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.65rem", color: "var(--accent-green)", marginBottom: "0.25rem" }}>✓ Transaction Confirmed</div>
              <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.6rem", color: "var(--text-muted)", wordBreak: "break-all" }}>Digest: {txDigest}</div>
            </div>
          )}
          <div style={{ marginTop: "0.875rem", fontFamily: "var(--font-mono)", fontSize: "0.65rem", color: "var(--text-muted)", letterSpacing: "0.06em", display: "flex", gap: "1.5rem" }}>
            <span>PKG · {PACKAGE_ID.slice(0, 10)}…</span>
            <span>OBJ · {OBJECT_ID.slice(0, 10)}…</span>
          </div>
        </div>
      )}
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}
