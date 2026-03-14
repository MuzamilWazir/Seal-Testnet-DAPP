"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ConnectButton } from "@mysten/dapp-kit";
import { useCurrentAccount } from "@mysten/dapp-kit";

const NAV_LINKS = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/encrypt",   label: "Encrypt"   },
  { href: "/decrypt",   label: "Decrypt"   },
  { href: "/history",   label: "History"   },
];

export default function Navbar() {
  const pathname = usePathname();
  const account  = useCurrentAccount();

  return (
    <nav
      style={{
        position: "sticky",
        top: 0,
        zIndex: 100,
        height: "64px",
        display: "flex",
        alignItems: "center",
        padding: "0 2rem",
        background: "rgba(5, 5, 8, 0.85)",
        backdropFilter: "blur(20px)",
        borderBottom: "1px solid rgba(0, 229, 255, 0.08)",
      }}
    >
      {/* Logo */}
      <Link
        href="/"
        style={{
          fontFamily: "var(--font-display)",
          fontWeight: 800,
          fontSize: "1.25rem",
          letterSpacing: "-0.02em",
          color: "var(--text-primary)",
          textDecoration: "none",
          display: "flex",
          alignItems: "center",
          gap: "0.5rem",
          flexShrink: 0,
        }}
      >
        <span
          style={{
            width: "28px",
            height: "28px",
            background: "linear-gradient(135deg, var(--cyan-mid), var(--cyan-bright))",
            borderRadius: "6px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "0.75rem",
            color: "#050508",
            fontWeight: 900,
          }}
        >
          S
        </span>
        SEAL
        <span
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "0.55rem",
            letterSpacing: "0.15em",
            color: "var(--cyan-bright)",
            background: "rgba(0,229,255,0.1)",
            border: "1px solid rgba(0,229,255,0.2)",
            padding: "2px 6px",
            borderRadius: "4px",
            marginLeft: "2px",
            verticalAlign: "middle",
          }}
        >
          TESTNET
        </span>
      </Link>

      {/* Nav Links — only visible when wallet is connected */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "0.25rem",
          marginLeft: "3rem",
          flex: 1,
          // Fade in/out smoothly
          opacity: account ? 1 : 0,
          pointerEvents: account ? "auto" : "none",
          transition: "opacity 0.3s ease",
        }}
      >
        {NAV_LINKS.map(({ href, label }) => {
          const active = pathname === href || pathname.startsWith(href + "/");
          return (
            <Link
              key={href}
              href={href}
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "0.85rem",
                fontWeight: active ? 600 : 400,
                color: active ? "var(--cyan-bright)" : "var(--text-secondary)",
                textDecoration: "none",
                padding: "0.4rem 0.9rem",
                borderRadius: "6px",
                background: active ? "rgba(0,229,255,0.08)" : "transparent",
                border: active ? "1px solid rgba(0,229,255,0.15)" : "1px solid transparent",
                transition: "all 0.2s ease",
                letterSpacing: "0.01em",
              }}
              onMouseEnter={(e) => {
                if (!active) {
                  (e.target as HTMLAnchorElement).style.color = "var(--text-primary)";
                  (e.target as HTMLAnchorElement).style.background = "rgba(255,255,255,0.04)";
                }
              }}
              onMouseLeave={(e) => {
                if (!active) {
                  (e.target as HTMLAnchorElement).style.color = "var(--text-secondary)";
                  (e.target as HTMLAnchorElement).style.background = "transparent";
                }
              }}
            >
              {label}
            </Link>
          );
        })}
      </div>

      {/* Wallet Connect button — always visible */}
      <div style={{ flexShrink: 0 }}>
        <ConnectButton />
      </div>
    </nav>
  );
}