"use client";

import { useEffect, useState } from "react";
import { useCurrentAccount } from "@mysten/dapp-kit";
import { getHistory, deleteHistoryItem, clearHistory, HistoryItem } from "@/lib/history";

export default function HistoryPage() {
  const account = useCurrentAccount();
  const walletAddress = account?.address ?? "";
  const [history, setHistory] = useState<HistoryItem[]>([]);

  useEffect(() => {
    setHistory(getHistory(walletAddress));
  }, [walletAddress]);

  function handleDelete(id: string) {
    deleteHistoryItem(id, walletAddress);
    setHistory(getHistory(walletAddress));
  }

  function handleClearAll() {
    if (confirm("Are you sure you want to clear all history?")) {
      clearHistory(walletAddress);
      setHistory([]);
    }
  }

  function formatDate(timestamp: number) {
    return new Date(timestamp).toLocaleString("en-US", {
      month: "short", day: "numeric", year: "numeric",
      hour: "2-digit", minute: "2-digit",
    });
  }

  function shortenHex(hex: string, chars = 10) {
    if (!hex) return "";
    return hex.length > chars * 2 ? `${hex.slice(0, chars)}...${hex.slice(-chars)}` : hex;
  }

  if (!account) {
    return (
      <div className="page-wrapper">
        <div className="animate-fade-up" style={{ marginBottom: "2.5rem" }}>
          <span className="section-eyebrow">◈ On-chain log</span>
          <h1 className="page-title">Transaction <span>History</span></h1>
        </div>
        <div className="glass-card animate-fade-up-delay-1" style={{ padding: "4rem 2rem", textAlign: "center" }}>
          <div style={{ width: "56px", height: "56px", borderRadius: "12px", background: "rgba(0,229,255,0.05)", border: "1px solid var(--border-subtle)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.5rem", margin: "0 auto 1.5rem", color: "var(--text-muted)" }}>⬡</div>
          <p style={{ fontFamily: "var(--font-display)", fontSize: "1rem", fontWeight: 600, color: "var(--text-primary)", marginBottom: "0.5rem" }}>Wallet not connected</p>
          <p style={{ fontFamily: "var(--font-display)", fontSize: "0.85rem", color: "var(--text-muted)" }}>Connect your wallet to view your transaction history</p>
        </div>
      </div>
    );
  }

  return (
    <div className="page-wrapper">
      <div className="animate-fade-up" style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "2.5rem" }}>
        <div>
          <span className="section-eyebrow">◈ On-chain log</span>
          <h1 className="page-title">Transaction <span>History</span></h1>
          <div style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", marginTop: "0.75rem", padding: "0.3rem 0.75rem", background: "rgba(0,229,255,0.06)", border: "1px solid rgba(0,229,255,0.15)", borderRadius: "6px" }}>
            <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "var(--accent-green)", boxShadow: "0 0 6px var(--accent-green)", display: "inline-block" }} />
            <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.65rem", color: "var(--cyan-bright)", letterSpacing: "0.05em" }}>
              {walletAddress.slice(0, 8)}...{walletAddress.slice(-6)}
            </span>
          </div>
        </div>
        {history.length > 0 && <button onClick={handleClearAll} className="btn-danger">✕ Clear All</button>}
      </div>

      {history.length === 0 ? (
        <div className="glass-card animate-fade-up-delay-1" style={{ padding: "4rem 2rem", textAlign: "center" }}>
          <div style={{ width: "56px", height: "56px", borderRadius: "12px", background: "rgba(0,229,255,0.05)", border: "1px solid var(--border-subtle)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.5rem", margin: "0 auto 1.5rem", color: "var(--text-muted)" }}>◎</div>
          <p style={{ fontFamily: "var(--font-display)", fontSize: "1rem", fontWeight: 600, color: "var(--text-primary)", marginBottom: "0.5rem" }}>No transactions yet</p>
          <p style={{ fontFamily: "var(--font-display)", fontSize: "0.85rem", color: "var(--text-muted)" }}>Encrypt or decrypt messages to see them here</p>
        </div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
          {history.map((item, i) => (
            <div key={item.id} className="glass-card animate-fade-up" style={{ padding: "1.5rem", animationDelay: `${i * 0.05}s` }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.25rem" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                  <span className={item.type === "encrypt" ? "badge badge-encrypt" : "badge badge-decrypt"}>
                    <span style={{ width: "5px", height: "5px", borderRadius: "50%", background: item.type === "encrypt" ? "var(--accent-green)" : "var(--cyan-bright)", boxShadow: item.type === "encrypt" ? "0 0 6px var(--accent-green)" : "0 0 6px var(--cyan-bright)" }} />
                    {item.type.toUpperCase()}
                  </span>
                  <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.7rem", color: "var(--text-muted)", letterSpacing: "0.04em" }}>{formatDate(item.timestamp)}</span>
                </div>
                <button onClick={() => handleDelete(item.id)}
                  style={{ background: "transparent", border: "none", color: "var(--text-muted)", cursor: "pointer", fontSize: "0.85rem", padding: "0.25rem 0.5rem", borderRadius: "4px", transition: "all 0.15s ease", fontFamily: "var(--font-mono)" }}
                  onMouseEnter={(e) => { (e.target as HTMLButtonElement).style.color = "var(--accent-red)"; (e.target as HTMLButtonElement).style.background = "rgba(255,69,113,0.08)"; }}
                  onMouseLeave={(e) => { (e.target as HTMLButtonElement).style.color = "var(--text-muted)"; (e.target as HTMLButtonElement).style.background = "transparent"; }}>✕</button>
              </div>
              <div className="divider" style={{ margin: "0 0 1.25rem" }} />
              {item.type === "decrypt" && item.decryptedMessage && (
                <div style={{ marginBottom: "1rem" }}>
                  <span className="label-text">Decrypted Message</span>
                  <div style={{ background: "rgba(0,229,255,0.04)", border: "1px solid rgba(0,229,255,0.12)", borderRadius: "8px", padding: "0.875rem 1rem", fontFamily: "var(--font-display)", fontSize: "0.9rem", color: "var(--text-primary)", lineHeight: 1.5 }}>{item.decryptedMessage}</div>
                </div>
              )}
              <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                <div>
                  <span className="label-text">Encrypted Data</span>
                  <div className="mono-display">{shortenHex(item.encryptedHex, 20)}</div>
                </div>
                {item.backupKey && (
                  <div>
                    <span className="label-text">Backup Key</span>
                    <div className="mono-display">{shortenHex(item.backupKey, 20)}</div>
                  </div>
                )}
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
                  <div>
                    <span className="label-text">Package ID</span>
                    <div className="mono-display" style={{ fontSize: "0.7rem", color: "var(--text-secondary)" }}>{item.packageId}</div>
                  </div>
                  <div>
                    <span className="label-text">Object ID</span>
                    <div className="mono-display" style={{ fontSize: "0.7rem", color: "var(--text-secondary)" }}>{item.objectId}</div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}