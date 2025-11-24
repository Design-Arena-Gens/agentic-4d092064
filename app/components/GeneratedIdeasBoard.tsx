/* eslint-disable @next/next/no-img-element */
"use client";

import { useState } from "react";
import { format } from "date-fns";
import { platformMeta } from "@/lib/platforms";
import { GeneratedIdea, Platform } from "@/lib/types";

type Props = {
  ideas: GeneratedIdea[];
  onSchedule: (args: { ideaId: string; platform: Platform; datetime: string; caption: string; hashtags: string[] }) => void;
};

const cardStyle: React.CSSProperties = {
  borderRadius: "20px",
  border: "1px solid rgba(148,163,184,0.12)",
  padding: "24px",
  background:
    "radial-gradient(120% 160% at 88% 0%, rgba(56,189,248,0.08) 0%, rgba(15,23,42,0.95) 55%)",
  display: "flex",
  flexDirection: "column",
  gap: "18px",
  color: "#e2e8f0"
};

export default function GeneratedIdeasBoard({ ideas, onSchedule }: Props) {
  const [scheduleMap, setScheduleMap] = useState<Record<string, string>>({});

  if (ideas.length === 0) {
    return (
      <section
        className="glass"
        style={{
          padding: "32px",
          display: "flex",
          flexDirection: "column",
          gap: "12px",
          justifyContent: "center",
          alignItems: "center",
          minHeight: "220px"
        }}
      >
        <h3 style={{ margin: 0, color: "#94a3b8" }}>AI-Generated campaign intel will appear here.</h3>
        <p style={{ margin: 0, color: "rgba(148,163,184,0.65)", maxWidth: "520px", textAlign: "center" }}>
          Select a category, define your vibe, and click deploy to synthesize platform-specific captions, creative ideas, and hashtags.
        </p>
      </section>
    );
  }

  const handleSchedule = (ideaId: string, platform: Platform) => {
    const key = `${ideaId}_${platform}`;
    const datetime = scheduleMap[key];
    if (!datetime) {
      setScheduleMap((prev) => ({
        ...prev,
        [`${ideaId}_${platform}_error`]: "Pick a slot to schedule."
      }));
      return;
    }
    const idea = ideas.find((item) => item.id === ideaId);
    if (!idea) return;
    onSchedule({
      ideaId,
      platform,
      datetime,
      caption: idea.platforms[platform].caption,
      hashtags: idea.platforms[platform].hashtags
    });
    setScheduleMap((prev) => ({
      ...prev,
      [`${ideaId}_${platform}_error`]: "",
      [key]: ""
    }));
  };

  return (
    <section
      className="glass"
      style={{
        padding: "28px",
        display: "flex",
        flexDirection: "column",
        gap: "24px"
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <h2 style={{ margin: 0, color: "#f8fafc" }}>Campaign Blueprint</h2>
          <p style={{ margin: "6px 0 0", color: "rgba(226,232,240,0.7)" }}>
            Review platform-tailored captions, creative directives, and assign them to the scheduler.
          </p>
        </div>
        <span
          style={{
            fontSize: "14px",
            letterSpacing: "0.08em",
            color: "#38bdf8",
            textTransform: "uppercase",
            fontWeight: 600
          }}
        >
          {ideas.length} storyline{ideas.length > 1 ? "s" : ""} online
        </span>
      </div>

      <div
        style={{
          display: "grid",
          gap: "22px",
          gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))"
        }}
      >
        {ideas.map((idea) => (
          <article key={idea.id} style={cardStyle}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <span style={{ color: "#38bdf8", fontSize: "13px", letterSpacing: "0.08em" }}>
                  {idea.category}
                </span>
                <h3 style={{ margin: "6px 0 0", fontSize: "20px", color: "#f8fafc" }}>
                  {idea.topic}
                </h3>
              </div>
              <div
                style={{
                  background: "rgba(148,163,184,0.18)",
                  padding: "8px 12px",
                  borderRadius: "999px",
                  fontSize: "13px",
                  color: "rgba(226,232,240,0.8)"
                }}
              >
                {idea.vibe.toUpperCase()}
              </div>
            </div>

            <p style={{ margin: 0, color: "rgba(226,232,240,0.75)", fontSize: "15px" }}>{idea.inspiration}</p>

            <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              {(Object.keys(idea.platforms) as Platform[]).map((platform) => {
                const plan = idea.platforms[platform];
                const key = `${idea.id}_${platform}`;
                const error = scheduleMap[`${key}_error`];

                return (
                  <div
                    key={platform}
                    style={{
                      borderRadius: "16px",
                      padding: "16px",
                      display: "flex",
                      flexDirection: "column",
                      gap: "12px",
                      background: "rgba(15,23,42,0.75)",
                      border: `1px solid rgba(148,163,184,0.18)`
                    }}
                  >
                    <div style={{ display: "flex", justifyContent: "space-between" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                        <span style={{ fontSize: "18px" }}>{platformMeta[platform].icon}</span>
                        <strong style={{ color: "#f8fafc" }}>{platformMeta[platform].label}</strong>
                      </div>
                      <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
                        <input
                          type="datetime-local"
                          value={scheduleMap[key] ?? ""}
                          onChange={(event) =>
                            setScheduleMap((prev) => ({
                              ...prev,
                              [key]: event.target.value
                            }))
                          }
                          style={{
                            background: "rgba(15,23,42,0.6)",
                            border: "1px solid rgba(148,163,184,0.3)",
                            borderRadius: "10px",
                            padding: "8px 10px",
                            color: "#e2e8f0"
                          }}
                        />
                        <button
                          type="button"
                          onClick={() => handleSchedule(idea.id, platform)}
                          style={{
                            border: "none",
                            padding: "10px 14px",
                            borderRadius: "10px",
                            background: "linear-gradient(120deg, #22d3ee 0%, #38bdf8 100%)",
                            color: "#020617",
                            fontWeight: 600,
                            cursor: "pointer"
                          }}
                        >
                          Queue
                        </button>
                      </div>
                    </div>

                    {error && (
                      <span style={{ color: "#f87171", fontSize: "13px" }}>
                        {error}
                      </span>
                    )}

                    <pre
                      style={{
                        margin: 0,
                        whiteSpace: "pre-wrap",
                        background: "rgba(2,6,23,0.6)",
                        padding: "12px",
                        borderRadius: "12px",
                        color: "rgba(226,232,240,0.85)",
                        fontFamily: "inherit",
                        fontSize: "14px",
                        lineHeight: 1.5
                      }}
                    >
                      {plan.caption}
                    </pre>

                    <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                      <strong style={{ color: "#94a3b8", fontSize: "13px" }}>Hashtags</strong>
                      <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                        {plan.hashtags.map((tag) => (
                          <span
                            key={tag}
                            style={{
                              padding: "6px 9px",
                              borderRadius: "999px",
                              background: "rgba(56,189,248,0.15)",
                              color: "#38bdf8",
                              fontSize: "13px"
                            }}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                      <strong style={{ color: "#94a3b8", fontSize: "13px" }}>Execution Brief</strong>
                      <ul style={{ margin: 0, paddingInlineStart: "22px", color: "rgba(226,232,240,0.8)", fontSize: "14px", lineHeight: 1.6 }}>
                        {plan.postingTips.map((tip) => (
                          <li key={tip}>{tip}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                );
              })}
            </div>

            <footer style={{ display: "flex", justifyContent: "space-between", color: "#94a3b8", fontSize: "13px" }}>
              <span>CTA: {idea.callToAction}</span>
              <span>Idea saved {format(new Date(), "MMM d, HH:mm")}</span>
            </footer>
          </article>
        ))}
      </div>
    </section>
  );
}
