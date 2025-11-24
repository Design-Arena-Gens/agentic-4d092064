/* eslint-disable @next/next/no-img-element */
"use client";

import { useState } from "react";
import { platformMeta } from "@/lib/platforms";
import { Platform, SocialAccount } from "@/lib/types";

type Props = {
  accounts: SocialAccount[];
  onAdd: (account: Omit<SocialAccount, "id">) => void;
  onUpdateStatus: (id: string, status: SocialAccount["status"]) => void;
};

const statusPalette: Record<SocialAccount["status"], string> = {
  connected: "#4ade80",
  "re-auth": "#facc15",
  paused: "#f87171"
};

export default function AccountManager({ accounts, onAdd, onUpdateStatus }: Props) {
  const [platform, setPlatform] = useState<Platform>("instagram");
  const [handle, setHandle] = useState("");
  const [owner, setOwner] = useState("");

  const handleSubmit = () => {
    if (!handle || !owner) return;
    onAdd({
      platform,
      handle,
      owner,
      status: "connected",
      followers: 0,
      growth: 0
    });
    setHandle("");
    setOwner("");
  };

  return (
    <section
      className="glass"
      style={{
        padding: "24px",
        display: "flex",
        flexDirection: "column",
        gap: "18px"
      }}
    >
      <div>
        <h2 style={{ margin: 0, color: "#f8fafc" }}>Account Control</h2>
        <p style={{ marginTop: "6px", color: "rgba(226,232,240,0.7)" }}>
          Centralize page authentication and track account health across channels.
        </p>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "14px"
        }}
      >
        {accounts.map((account) => (
          <div
            key={account.id}
            style={{
              borderRadius: "16px",
              padding: "18px",
              background: "rgba(15,23,42,0.78)",
              border: "1px solid rgba(148,163,184,0.12)",
              display: "flex",
              flexDirection: "column",
              gap: "10px"
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <span style={{ fontSize: "22px" }}>{platformMeta[account.platform].icon}</span>
              <div>
                <strong style={{ color: "#f8fafc" }}>{account.handle}</strong>
                <div style={{ color: "rgba(148,163,184,0.8)", fontSize: "13px" }}>
                  Owner: {account.owner}
                </div>
              </div>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: "13px", color: "#94a3b8" }}>
              <span>{account.followers.toLocaleString()} followers</span>
              <span>{account.growth}% weekly growth</span>
            </div>
            <select
              value={account.status}
              onChange={(event) =>
                onUpdateStatus(account.id, event.target.value as SocialAccount["status"])
              }
              style={{
                background: "rgba(15,23,42,0.7)",
                borderRadius: "12px",
                padding: "10px 12px",
                color: statusPalette[account.status],
                border: `1px solid ${statusPalette[account.status]}66`,
                fontWeight: 600,
                fontSize: "13px"
              }}
            >
              <option value="connected">Connected</option>
              <option value="re-auth">Re-auth Required</option>
              <option value="paused">Paused</option>
            </select>
          </div>
        ))}
      </div>

      <div
        style={{
          borderRadius: "16px",
          padding: "18px",
          background: "rgba(15,23,42,0.78)",
          border: "1px solid rgba(148,163,184,0.12)",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
          gap: "12px",
          alignItems: "end"
        }}
      >
        <label style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
          <span style={{ color: "rgba(226,232,240,0.8)", fontWeight: 500 }}>Platform</span>
          <select
            value={platform}
            onChange={(event) => setPlatform(event.target.value as Platform)}
            style={{
              background: "rgba(15,23,42,0.6)",
              borderRadius: "12px",
              padding: "10px",
              color: "#e2e8f0",
              border: "1px solid rgba(148,163,184,0.3)"
            }}
          >
            {(Object.keys(platformMeta) as Platform[]).map((key) => (
              <option value={key} key={key}>
                {platformMeta[key].label}
              </option>
            ))}
          </select>
        </label>

        <label style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
          <span style={{ color: "rgba(226,232,240,0.8)", fontWeight: 500 }}>Handle</span>
          <input
            value={handle}
            onChange={(event) => setHandle(event.target.value)}
            placeholder="@brandhandle"
            style={{
              background: "rgba(15,23,42,0.6)",
              borderRadius: "12px",
              padding: "10px",
              color: "#e2e8f0",
              border: "1px solid rgba(148,163,184,0.3)"
            }}
          />
        </label>

        <label style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
          <span style={{ color: "rgba(226,232,240,0.8)", fontWeight: 500 }}>Owner</span>
          <input
            value={owner}
            onChange={(event) => setOwner(event.target.value)}
            placeholder="Campaign lead"
            style={{
              background: "rgba(15,23,42,0.6)",
              borderRadius: "12px",
              padding: "10px",
              color: "#e2e8f0",
              border: "1px solid rgba(148,163,184,0.3)"
            }}
          />
        </label>

        <button
          type="button"
          onClick={handleSubmit}
          style={{
            padding: "12px 16px",
            borderRadius: "12px",
            border: "none",
            background: "linear-gradient(120deg, #38bdf8 0%, #6366f1 100%)",
            color: "#020617",
            fontWeight: 700,
            cursor: "pointer"
          }}
        >
          Connect Account
        </button>
      </div>
    </section>
  );
}
