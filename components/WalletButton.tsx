"use client";

import { ConnectButton } from "@mysten/dapp-kit";
import { useState } from "react";

export default function WalletButton() {
  return (
    <div style={{ zIndex: 9999, position: "relative" }}>
      <ConnectButton />
    </div>
  );
}
