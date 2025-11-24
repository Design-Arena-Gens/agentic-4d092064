import { platformMeta } from "@/lib/platforms";

export default function Header() {
  return (
    <header
      className="glass"
      style={{
        padding: "28px 36px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: "24px",
        marginBottom: "32px"
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "12px",
            fontSize: "15px",
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            color: "#38bdf8"
          }}
        >
          <span
            style={{
              width: "8px",
              height: "8px",
              borderRadius: "999px",
              background:
                "radial-gradient(circle at center, #38bdf8 0%, rgba(56,189,248,0.1) 100%)",
              boxShadow: "0 0 12px rgba(56,189,248,0.8)"
            }}
          />
          Agentic Control Room
        </div>
        <h1
          style={{
            margin: 0,
            fontSize: "32px",
            fontWeight: 700,
            letterSpacing: "-0.02em",
            color: "#f8fafc"
          }}
        >
          PulsePilot — Autonomous Social Media Flight Deck
        </h1>
        <p
          style={{
            margin: 0,
            color: "rgba(226,232,240,0.75)",
            fontSize: "16px",
            maxWidth: "680px",
            lineHeight: 1.5
          }}
        >
          Coordinate AI-generated campaigns, orchestrate cross-platform publishing, and monitor
          engagement pulses from one command interface.
        </p>
      </div>

      <div
        style={{
          display: "flex",
          gap: "12px",
          alignItems: "center"
        }}
      >
        {Object.values(platformMeta).map((platform) => (
          <div
            key={platform.label}
            className="glass"
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              padding: "12px 16px",
              borderRadius: "999px",
              background: platform.gradient,
              color: "#fff",
              fontWeight: 600,
              boxShadow: "0 8px 20px rgba(15,23,42,0.45)"
            }}
          >
            <span style={{ fontSize: "18px" }}>{platform.icon}</span>
            <span>{platform.label}</span>
          </div>
        ))}
      </div>
    </header>
  );
}
