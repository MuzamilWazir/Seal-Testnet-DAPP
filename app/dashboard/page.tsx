"use client";

import { useCurrentAccount, useSuiClientQuery } from "@mysten/dapp-kit";
import Link from "next/link";

export default function DashboardPage() {
  const account = useCurrentAccount();

  const { data, isLoading } = useSuiClientQuery(
    "getBalance",
    {
      owner: account?.address || "",
      coinType: "0x2::sui::SUI",
    },
    { enabled: !!account }
  );

  if (!account) {
    return (
      <div
        style={{
          minHeight: "calc(100vh - 64px)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "2rem",
        }}
      >
        <div
          className="glass-card animate-fade-up"
          style={{
            padding: "3rem 2.5rem",
            textAlign: "center",
            maxWidth: "420px",
            width: "100%",
          }}
        >
          <div
            style={{
              width: "56px",
              height: "56px",
              borderRadius: "12px",
              background: "rgba(0,229,255,0.08)",
              border: "1px solid rgba(0,229,255,0.2)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "1.5rem",
              margin: "0 auto 1.5rem",
            }}
          >
            ⬡
          </div>
          <h2
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "1.4rem",
              fontWeight: 700,
              color: "var(--text-primary)",
              marginBottom: "0.75rem",
            }}
          >
            Connect Your Wallet
          </h2>
          <p
            style={{
              fontFamily: "var(--font-display)",
              color: "var(--text-secondary)",
              fontSize: "0.9rem",
              lineHeight: 1.6,
            }}
          >
            Connect your Sui wallet to access your dashboard and start encrypting messages.
          </p>
        </div>
      </div>
    );
  }

  const balance = data?.totalBalance
    ? Number(data.totalBalance) / 1_000_000_000
    : 0;

  const shortAddr = `${account.address.slice(0, 8)}...${account.address.slice(-6)}`;

  return (
    <div className="page-wrapper">
      {/* Header */}
      <div className="animate-fade-up" style={{ marginBottom: "2.5rem" }}>
        <span className="section-eyebrow">◈ Dashboard</span>
        <h1 className="page-title">
          Your <span>Vault</span>
        </h1>
      </div>

      {/* Wallet card */}
      <div
        className="glass-card animate-fade-up-delay-1"
        style={{
          padding: "2rem",
          marginBottom: "1.5rem",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Decorative corner accent */}
        <div
          style={{
            position: "absolute",
            top: 0,
            right: 0,
            width: "120px",
            height: "120px",
            background: "radial-gradient(circle at top right, rgba(0,229,255,0.07), transparent 70%)",
            pointerEvents: "none",
          }}
        />

        <div
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "0.65rem",
            letterSpacing: "0.15em",
            textTransform: "uppercase",
            color: "var(--cyan-bright)",
            marginBottom: "1.25rem",
            display: "flex",
            alignItems: "center",
            gap: "0.5rem",
          }}
        >
          <span
            style={{
              width: "6px",
              height: "6px",
              borderRadius: "50%",
              background: "var(--accent-green)",
              boxShadow: "0 0 8px var(--accent-green)",
              display: "inline-block",
            }}
          />
          Wallet Connected
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "2rem" }}>
          <div>
            <span className="label-text">Address</span>
            <div
              className="mono-display"
              style={{
                fontSize: "0.8rem",
                wordBreak: "break-all",
                letterSpacing: "0.02em",
              }}
            >
              {account.address}
            </div>
          </div>
          <div>
            <span className="label-text">Network</span>
            <div
              className="mono-display"
              style={{
                display: "flex",
                alignItems: "center",
                gap: "0.5rem",
              }}
            >
              <span
                style={{
                  width: "8px",
                  height: "8px",
                  borderRadius: "50%",
                  background: "var(--accent-gold)",
                  boxShadow: "0 0 8px var(--accent-gold)",
                  flexShrink: 0,
                }}
              />
              Sui Testnet
            </div>
            <span className="label-text" style={{ marginTop: "1rem" }}>Balance</span>
            <div className="mono-display">
              {isLoading ? (
                <span style={{ color: "var(--text-muted)" }}>loading...</span>
              ) : (
                <span>
                  <span
                    style={{
                      fontSize: "1.2rem",
                      fontWeight: 600,
                      color: "var(--cyan-bright)",
                    }}
                  >
                    {balance.toFixed(4)}
                  </span>
                  <span
                    style={{
                      color: "var(--text-secondary)",
                      marginLeft: "0.4rem",
                    }}
                  >
                    SUI
                  </span>
                </span>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Quick actions */}
      <div className="animate-fade-up-delay-2">
        <span className="label-text" style={{ marginBottom: "1rem" }}>Quick Actions</span>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
          <Link
            href="/encrypt"
            className="glass-card"
            style={{
              padding: "1.75rem",
              textDecoration: "none",
              display: "flex",
              flexDirection: "column",
              gap: "0.75rem",
              transition: "all 0.2s ease",
              cursor: "pointer",
            }}
          >
            <div
              style={{
                width: "40px",
                height: "40px",
                borderRadius: "8px",
                background: "rgba(0,255,157,0.1)",
                border: "1px solid rgba(0,255,157,0.2)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "1rem",
              }}
            >
              ⬡
            </div>
            <div>
              <div
                style={{
                  fontFamily: "var(--font-display)",
                  fontWeight: 700,
                  fontSize: "1rem",
                  color: "var(--text-primary)",
                  marginBottom: "0.25rem",
                }}
              >
                Encrypt Message
              </div>
              <div
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "0.8rem",
                  color: "var(--text-secondary)",
                }}
              >
                Seal a message on-chain
              </div>
            </div>
            <div
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "0.7rem",
                color: "var(--accent-green)",
                marginTop: "auto",
              }}
            >
              → Encrypt →
            </div>
          </Link>

          <Link
            href="/decrypt"
            className="glass-card"
            style={{
              padding: "1.75rem",
              textDecoration: "none",
              display: "flex",
              flexDirection: "column",
              gap: "0.75rem",
              transition: "all 0.2s ease",
              cursor: "pointer",
            }}
          >
            <div
              style={{
                width: "40px",
                height: "40px",
                borderRadius: "8px",
                background: "rgba(0,229,255,0.1)",
                border: "1px solid rgba(0,229,255,0.2)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "1rem",
              }}
            >
              ◎
            </div>
            <div>
              <div
                style={{
                  fontFamily: "var(--font-display)",
                  fontWeight: 700,
                  fontSize: "1rem",
                  color: "var(--text-primary)",
                  marginBottom: "0.25rem",
                }}
              >
                Decrypt Message
              </div>
              <div
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "0.8rem",
                  color: "var(--text-secondary)",
                }}
              >
                Unseal encrypted data
              </div>
            </div>
            <div
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "0.7rem",
                color: "var(--cyan-bright)",
                marginTop: "auto",
              }}
            >
              → Decrypt →
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
}