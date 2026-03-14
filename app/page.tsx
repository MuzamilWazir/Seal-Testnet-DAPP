"use client";

import Link from "next/link";
import { useCurrentAccount } from "@mysten/dapp-kit";

const HOW_IT_WORKS = [
  {
    step: "01",
    title: "Connect Wallet",
    desc: "Link your Sui wallet. Your address becomes your identity — no accounts, no passwords.",
    icon: "⬡",
  },
  {
    step: "02",
    title: "Write Your Message",
    desc: "Type any message. It's encrypted client-side before it ever touches the network.",
    icon: "✎",
  },
  {
    step: "03",
    title: "Seal On-chain",
    desc: "The encrypted payload is stored on Sui Testnet under your wallet's onchain policy.",
    icon: "◈",
  },
  {
    step: "04",
    title: "Decrypt Anytime",
    desc: "Only wallets authorised by your policy can retrieve and decrypt the message.",
    icon: "◎",
  },
];

const FEATURES = [
  {
    icon: "⬡",
    title: "Threshold Cryptography",
    desc: "Trust is split across multiple independent key server operators. No single party ever holds a complete key — access requires a quorum.",
    tag: "MPC",
    color: "var(--cyan-bright)",
    glow: "rgba(0,229,255,0.12)",
    border: "rgba(0,229,255,0.2)",
  },
  {
    icon: "↺",
    title: "Rotation Without Re-encryption",
    desc: "Operator membership can rotate over time through DKG ceremonies while preserving the same public key. Existing encrypted data stays valid.",
    tag: "DKG",
    color: "var(--accent-green)",
    glow: "rgba(0,255,157,0.12)",
    border: "rgba(0,255,157,0.2)",
  },
  {
    icon: "◎",
    title: "Onchain Access Policies",
    desc: "Define exactly who can decrypt using Move smart contracts. Policies live on Sui — transparent, auditable, and tamper-proof.",
    tag: "Move",
    color: "var(--accent-gold)",
    glow: "rgba(240,192,64,0.12)",
    border: "rgba(240,192,64,0.2)",
  },
  {
    icon: "⚡",
    title: "Same SDK, Stronger Infrastructure",
    desc: "Independent, decentralized, or hybrid key server configurations — all via the same Seal SDK. Zero changes to your encryption flow.",
    tag: "SDK v1.1+",
    color: "#c084fc",
    glow: "rgba(192,132,252,0.12)",
    border: "rgba(192,132,252,0.2)",
  },
];

const TRUST_MODELS = [
  {
    title: "Independent",
    desc: "Direct operator relationships with explicit threshold composition at the client layer. Full control over which operators you trust.",
    pros: ["Granular operator selection", "Lightweight deployment", "Client-level threshold"],
    color: "var(--cyan-bright)",
    border: "rgba(0,229,255,0.2)",
    bg: "rgba(0,229,255,0.04)",
  },
  {
    title: "Decentralized",
    desc: "Threshold cryptography embedded at the infrastructure layer. One logical endpoint, distributed trust, seamless rotation.",
    pros: ["No single point of failure", "Stable public key on rotation", "Reduced coordination overhead"],
    color: "var(--accent-green)",
    border: "rgba(0,255,157,0.2)",
    bg: "rgba(0,255,157,0.04)",
    badge: "NEW",
  },
  {
    title: "Hybrid",
    desc: "Combine independent and decentralized servers in a single threshold configuration. Tune trust assumptions to your exact needs.",
    pros: ["Maximum flexibility", "Mix server types freely", "Same SDK throughout"],
    color: "var(--accent-gold)",
    border: "rgba(240,192,64,0.2)",
    bg: "rgba(240,192,64,0.04)",
  },
];

export default function Home() {
  const account = useCurrentAccount();

  return (
    <div style={{ position: "relative" }}>

      {/* ── HERO ── */}
      <section
        style={{
          minHeight: "calc(100vh - 64px)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "4rem 1.5rem",
          position: "relative",
          textAlign: "center",
        }}
      >
        {/* Rings */}
        {[600, 420, 260].map((size) => (
          <div key={size} style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", width: size, height: size, borderRadius: "50%", border: "1px solid rgba(0,229,255,0.05)", pointerEvents: "none" }} />
        ))}

        <div className="animate-fade-up" style={{ position: "relative", maxWidth: "680px" }}>
          <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.65rem", letterSpacing: "0.25em", textTransform: "uppercase", color: "var(--cyan-bright)", display: "block", marginBottom: "1.25rem" }}>
            ◈ Sui Seal Protocol · Testnet
          </span>

          <h1 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(2.5rem, 7vw, 4.5rem)", fontWeight: 800, letterSpacing: "-0.03em", lineHeight: 1.05, color: "var(--text-primary)", marginBottom: "1.5rem" }}>
            Encrypt with<br />
            <span style={{ color: "var(--cyan-bright)", textShadow: "0 0 40px rgba(0,229,255,0.35)" }}>cryptographic</span><br />
            precision.
          </h1>

          <p style={{ fontFamily: "var(--font-display)", fontSize: "1rem", color: "var(--text-secondary)", lineHeight: 1.7, maxWidth: "480px", margin: "0 auto 3rem" }}>
            End-to-end encrypted messaging built on the Sui blockchain using the Seal protocol.
            Your keys, your data, your onchain policy.
          </p>

          {/* CTAs — only if wallet connected */}
          {account ? (
            <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
              <Link href="/encrypt" className="btn-primary" style={{ minWidth: "160px" }}>⬡ Encrypt</Link>
              <Link href="/decrypt" className="btn-ghost" style={{ minWidth: "160px" }}>◎ Decrypt</Link>
              <Link href="/history" className="btn-ghost" style={{ minWidth: "160px" }}>◌ History</Link>
            </div>
          ) : (
            <div>
              <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.72rem", color: "var(--text-muted)", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "1rem" }}>
                ↑ Connect your wallet above to get started
              </div>
              <div style={{ display: "flex", gap: "0.75rem", justifyContent: "center", flexWrap: "wrap" }}>
                {["⬡ Encrypt", "◎ Decrypt", "◌ History"].map((label) => (
                  <div key={label} style={{ minWidth: "150px", padding: "0.75rem 1.75rem", borderRadius: "8px", border: "1px solid rgba(0,229,255,0.1)", color: "var(--text-muted)", fontFamily: "var(--font-display)", fontSize: "0.875rem", fontWeight: 700, letterSpacing: "0.05em", textTransform: "uppercase", display: "flex", alignItems: "center", justifyContent: "center", gap: "0.5rem", cursor: "not-allowed", opacity: 0.45, position: "relative" }}>
                    {label}
                    <span style={{ position: "absolute", top: "-8px", right: "-8px", background: "rgba(255,69,113,0.15)", border: "1px solid rgba(255,69,113,0.3)", borderRadius: "4px", fontFamily: "var(--font-mono)", fontSize: "0.5rem", color: "var(--accent-red)", padding: "1px 5px", letterSpacing: "0.1em" }}>LOCKED</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Bottom stats */}
        <div className="animate-fade-up-delay-3" style={{ position: "absolute", bottom: "2.5rem", left: "50%", transform: "translateX(-50%)", display: "flex", gap: "2.5rem", alignItems: "center" }}>
          {[["On-chain","Stored on Sui"],["Non-custodial","Your keys only"],["Testnet","Safe to explore"]].map(([t, s]) => (
            <div key={t} style={{ textAlign: "center" }}>
              <div style={{ fontFamily: "var(--font-display)", fontSize: "0.8rem", fontWeight: 600, color: "var(--text-primary)", marginBottom: "2px" }}>{t}</div>
              <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.6rem", color: "var(--text-muted)", letterSpacing: "0.05em" }}>{s}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section style={{ padding: "6rem 1.5rem", maxWidth: "960px", margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: "4rem" }}>
          <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.65rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "var(--cyan-bright)", display: "block", marginBottom: "0.75rem" }}>◈ Workflow</span>
          <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(1.75rem, 4vw, 2.5rem)", fontWeight: 800, letterSpacing: "-0.02em", color: "var(--text-primary)" }}>
            How it <span style={{ color: "var(--cyan-bright)" }}>works</span>
          </h2>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "1px", background: "rgba(0,229,255,0.07)", borderRadius: "16px", overflow: "hidden", border: "1px solid rgba(0,229,255,0.07)" }}>
          {HOW_IT_WORKS.map((item, i) => (
            <div key={i} style={{ background: "var(--bg-card)", padding: "2rem 1.5rem", position: "relative", transition: "background 0.2s" }}
              onMouseEnter={e => (e.currentTarget.style.background = "#101828")}
              onMouseLeave={e => (e.currentTarget.style.background = "var(--bg-card)")}>
              <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.6rem", color: "var(--text-muted)", letterSpacing: "0.15em", marginBottom: "1.25rem" }}>{item.step}</div>
              <div style={{ fontSize: "1.5rem", marginBottom: "1rem" }}>{item.icon}</div>
              <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1rem", fontWeight: 700, color: "var(--text-primary)", marginBottom: "0.5rem" }}>{item.title}</h3>
              <p style={{ fontFamily: "var(--font-display)", fontSize: "0.82rem", color: "var(--text-secondary)", lineHeight: 1.65 }}>{item.desc}</p>
              {/* Connector arrow (not on last) */}
              {i < HOW_IT_WORKS.length - 1 && (
                <div style={{ position: "absolute", right: "-12px", top: "50%", transform: "translateY(-50%)", fontFamily: "var(--font-mono)", fontSize: "0.7rem", color: "var(--cyan-dim)", zIndex: 2 }}>→</div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* ── FEATURES ── */}
      <section style={{ padding: "4rem 1.5rem 6rem", maxWidth: "960px", margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: "4rem" }}>
          <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.65rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "var(--cyan-bright)", display: "block", marginBottom: "0.75rem" }}>◈ Protocol Features</span>
          <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(1.75rem, 4vw, 2.5rem)", fontWeight: 800, letterSpacing: "-0.02em", color: "var(--text-primary)" }}>
            Built on <span style={{ color: "var(--cyan-bright)" }}>Seal</span>
          </h2>
          <p style={{ fontFamily: "var(--font-display)", fontSize: "0.95rem", color: "var(--text-secondary)", maxWidth: "520px", margin: "1rem auto 0", lineHeight: 1.7 }}>
            Seal is Sui's programmable encryption layer — letting developers define onchain policies for who can access encrypted data.
          </p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "1rem" }}>
          {FEATURES.map((f, i) => (
            <div key={i} className="glass-card" style={{ padding: "1.75rem", position: "relative", overflow: "hidden", transition: "all 0.25s ease" }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = f.border || "rgba(0,229,255,0.25)"; e.currentTarget.style.boxShadow = `0 8px 32px rgba(0,0,0,0.4), 0 0 30px ${f.glow}`; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(0,229,255,0.08)"; e.currentTarget.style.boxShadow = ""; }}>
              {/* Glow corner */}
              <div style={{ position: "absolute", top: 0, right: 0, width: "80px", height: "80px", background: `radial-gradient(circle at top right, ${f.glow}, transparent 70%)`, pointerEvents: "none" }} />
              {/* Tag */}
              <div style={{ display: "inline-flex", alignItems: "center", background: `${f.glow}`, border: `1px solid ${f.border || "rgba(0,229,255,0.15)"}`, borderRadius: "4px", padding: "2px 8px", marginBottom: "1.25rem" }}>
                <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.6rem", color: f.color, letterSpacing: "0.1em" }}>{f.tag}</span>
              </div>
              <div style={{ fontSize: "1.4rem", marginBottom: "0.75rem", color: f.color }}>{f.icon}</div>
              <h3 style={{ fontFamily: "var(--font-display)", fontSize: "0.95rem", fontWeight: 700, color: "var(--text-primary)", marginBottom: "0.6rem" }}>{f.title}</h3>
              <p style={{ fontFamily: "var(--font-display)", fontSize: "0.82rem", color: "var(--text-secondary)", lineHeight: 1.65 }}>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── TRUST MODELS ── */}
      <section style={{ padding: "4rem 1.5rem 6rem", maxWidth: "960px", margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: "4rem" }}>
          <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.65rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "var(--cyan-bright)", display: "block", marginBottom: "0.75rem" }}>◈ Configuration</span>
          <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(1.75rem, 4vw, 2.5rem)", fontWeight: 800, letterSpacing: "-0.02em", color: "var(--text-primary)" }}>
            Choose your <span style={{ color: "var(--cyan-bright)" }}>trust model</span>
          </h2>
          <p style={{ fontFamily: "var(--font-display)", fontSize: "0.95rem", color: "var(--text-secondary)", maxWidth: "520px", margin: "1rem auto 0", lineHeight: 1.7 }}>
            Seal doesn't lock you in. Mix independent and decentralized key servers in a single threshold configuration.
          </p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "1rem" }}>
          {TRUST_MODELS.map((m, i) => (
            <div key={i} style={{ background: m.bg, border: `1px solid ${m.border}`, borderRadius: "16px", padding: "2rem 1.5rem", position: "relative", transition: "all 0.2s ease" }}
              onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-3px)"; e.currentTarget.style.boxShadow = `0 16px 40px rgba(0,0,0,0.4), 0 0 24px ${m.bg}`; }}
              onMouseLeave={e => { e.currentTarget.style.transform = ""; e.currentTarget.style.boxShadow = ""; }}>
              {m.badge && (
                <div style={{ position: "absolute", top: "1rem", right: "1rem", background: "rgba(0,255,157,0.12)", border: "1px solid rgba(0,255,157,0.3)", borderRadius: "4px", fontFamily: "var(--font-mono)", fontSize: "0.55rem", color: "var(--accent-green)", padding: "2px 7px", letterSpacing: "0.1em" }}>{m.badge}</div>
              )}
              <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1.1rem", fontWeight: 800, color: m.color, marginBottom: "0.75rem", letterSpacing: "-0.01em" }}>{m.title}</h3>
              <p style={{ fontFamily: "var(--font-display)", fontSize: "0.83rem", color: "var(--text-secondary)", lineHeight: 1.65, marginBottom: "1.25rem" }}>{m.desc}</p>
              <div style={{ display: "flex", flexDirection: "column", gap: "0.4rem" }}>
                {m.pros.map((pro, j) => (
                  <div key={j} style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                    <span style={{ color: m.color, fontSize: "0.7rem" }}>✓</span>
                    <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.7rem", color: "var(--text-secondary)", letterSpacing: "0.02em" }}>{pro}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── CTA BANNER ── */}
      <section style={{ padding: "4rem 1.5rem 8rem", maxWidth: "960px", margin: "0 auto" }}>
        <div style={{ background: "linear-gradient(135deg, rgba(0,229,255,0.06), rgba(0,180,216,0.03))", border: "1px solid rgba(0,229,255,0.18)", borderRadius: "20px", padding: "3.5rem 2rem", textAlign: "center", position: "relative", overflow: "hidden" }}>
          {/* Glow */}
          <div style={{ position: "absolute", top: "-50px", left: "50%", transform: "translateX(-50%)", width: "400px", height: "200px", background: "radial-gradient(ellipse, rgba(0,229,255,0.08), transparent 70%)", pointerEvents: "none" }} />

          <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.65rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "var(--cyan-bright)", display: "block", marginBottom: "1rem" }}>◈ Now Live on Testnet</span>
          <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(1.5rem, 4vw, 2.25rem)", fontWeight: 800, letterSpacing: "-0.02em", color: "var(--text-primary)", marginBottom: "1rem" }}>
            Ready to seal your first message?
          </h2>
          <p style={{ fontFamily: "var(--font-display)", fontSize: "0.95rem", color: "var(--text-secondary)", maxWidth: "460px", margin: "0 auto 2.5rem", lineHeight: 1.7 }}>
            Running on a 3-of-5 threshold with geo-distributed operators. No API credentials needed for testnet.
          </p>

          {account ? (
            <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
              <Link href="/encrypt" className="btn-primary" style={{ minWidth: "160px" }}>⬡ Encrypt Now</Link>
              <Link href="/dashboard" className="btn-ghost" style={{ minWidth: "160px" }}>◈ Dashboard</Link>
            </div>
          ) : (
            <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.75rem", color: "var(--text-muted)", letterSpacing: "0.1em", textTransform: "uppercase", padding: "0.875rem 2rem", border: "1px solid rgba(0,229,255,0.12)", borderRadius: "8px", display: "inline-block" }}>
              ↑ Connect wallet to begin
            </div>
          )}
        </div>
      </section>

    </div>
  );
}