/* eslint-disable @next/next/no-img-element */
"use client";

import { useMemo, useState } from "react";
import { availableCategories, defaultCallToActions, generateCampaignIdeas, topicsForCategory } from "@/lib/generator";
import { platformMeta } from "@/lib/platforms";
import { GeneratedIdea } from "@/lib/types";

type Props = {
  onGenerate: (ideas: GeneratedIdea[]) => void;
};

const vibes = [
  { id: "playful", label: "Playful & Relatable" },
  { id: "educational", label: "Educational & Trusted" },
  { id: "bold", label: "Bold & Disruptive" }
];

const baseTopics: Record<string, string[]> = {
  wellness: ["Morning Rituals", "Form Correctives", "Recovery Habits", "Fuel Hacks", "Mindful Moments"],
  ecommerce: ["Launch Countdown", "UGC Aggregation", "Product Story", "Founder POV", "Customer Review"],
  travel: ["48h City Guide", "Hotel Spotlight", "Local Eats", "Weekend Escape", "Workcation Setup"],
  food: ["Signature Dish", "Prep Hack", "Seasonal Drop", "Collab Feature", "Behind the Pass"],
  education: ["Framework Teardown", "Live Training", "Course Sneak Peek", "Template Walkthrough", "AMA Recap"]
};

const highlightColor = "rgba(148, 163, 184, 0.35)";

export default function ContentGenerator({ onGenerate }: Props) {
  const [category, setCategory] = useState("wellness");
  const [selectedTopics, setSelectedTopics] = useState<string[]>(["Morning Rituals"]);
  const [vibe, setVibe] = useState("playful");
  const [cadence, setCadence] = useState(4);
  const [cta, setCta] = useState(defaultCallToActions("wellness")[0] ?? "");
  const [customCta, setCustomCta] = useState("");
  const [loading, setLoading] = useState(false);
  const [hashPulse, setHashPulse] = useState<string[]>([]);

  const categories = useMemo(() => availableCategories(), []);
  const topics = useMemo(() => {
    const merge = new Set([
      ...(baseTopics[category] ?? []),
      ...topicsForCategory(category)
    ]);
    return Array.from(merge);
  }, [category]);

  const selectedCta = customCta.trim().length > 0 ? customCta : cta;

  const handleGenerate = () => {
    setLoading(true);
    const ideas = generateCampaignIdeas({
      category,
      topics: selectedTopics,
      vibe,
      callToAction: selectedCta,
      cadence
    });
    onGenerate(ideas);

    const mergedTags = ideas
      .flatMap((idea) => Object.values(idea.platforms).flatMap((platform) => platform.hashtags))
      .filter((tag, idx, arr) => arr.indexOf(tag) === idx)
      .slice(0, 9);
    setHashPulse(mergedTags);

    setLoading(false);
  };

  const toggleTopic = (topic: string) => {
    setSelectedTopics((prev) =>
      prev.includes(topic) ? prev.filter((item) => item !== topic) : [...prev, topic]
    );
  };

  const handleCategoryChange = (value: string) => {
    setCategory(value);
    const defaults = baseTopics[value] ?? [];
    setSelectedTopics(defaults.slice(0, 3));
    const [firstCta] = defaultCallToActions(value);
    setCta(firstCta ?? "");
    setCustomCta("");
  };

  return (
    <section
      className="glass"
      style={{
        padding: "28px",
        display: "flex",
        flexDirection: "column",
        gap: "20px",
        gridColumn: "span 2"
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between"
        }}
      >
        <div>
          <h2 style={{ margin: 0, fontSize: "24px", color: "#f8fafc" }}>
            Campaign Architect
          </h2>
          <p style={{ marginTop: "6px", color: "rgba(226,232,240,0.7)" }}>
            Train the AI pilot on what to build, then launch synchronized creatives for each network.
          </p>
        </div>
        <button
          type="button"
          onClick={handleGenerate}
          disabled={loading}
          style={{
            border: "none",
            padding: "14px 22px",
            borderRadius: "14px",
            fontSize: "15px",
            fontWeight: 600,
            cursor: loading ? "wait" : "pointer",
            background: "linear-gradient(120deg, #22d3ee 0%, #38bdf8 50%, #6366f1 100%)",
            color: "#020617",
            boxShadow: "0 14px 35px rgba(59,130,246,0.35)"
          }}
        >
          {loading ? "Synthesizing…" : "Generate Cross-Platform Campaign"}
        </button>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1.2fr 1fr",
          gap: "22px"
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr",
            gap: "16px"
          }}
        >
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
              gap: "16px"
            }}
          >
            <label style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              <span style={{ color: "rgba(226,232,240,0.8)", fontWeight: 500 }}>
                Campaign Category
              </span>
              <select
                value={category}
                onChange={(event) => handleCategoryChange(event.target.value)}
                style={{
                  background: highlightColor,
                  border: "1px solid rgba(148,163,184,0.2)",
                  borderRadius: "12px",
                  padding: "12px 14px",
                  color: "#e2e8f0",
                  fontSize: "15px"
                }}
              >
                {categories.map((option) => (
                  <option key={option.id} value={option.id}>
                    {option.label}
                  </option>
                ))}
              </select>
            </label>

            <label style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              <span style={{ color: "rgba(226,232,240,0.8)", fontWeight: 500 }}>
                Brand Vibe
              </span>
              <select
                value={vibe}
                onChange={(event) => setVibe(event.target.value)}
                style={{
                  background: highlightColor,
                  border: "1px solid rgba(148,163,184,0.2)",
                  borderRadius: "12px",
                  padding: "12px 14px",
                  color: "#e2e8f0",
                  fontSize: "15px"
                }}
              >
                {vibes.map((option) => (
                  <option key={option.id} value={option.id}>
                    {option.label}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
            <span style={{ color: "rgba(226,232,240,0.8)", fontWeight: 500 }}>
              Topics & Storylines
            </span>
            <div
              className="scrollbar-thin"
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "10px",
                maxHeight: "110px",
                overflowY: "auto",
                paddingRight: "4px"
              }}
            >
              {topics.map((topic) => {
                const selected = selectedTopics.includes(topic);
                return (
                  <button
                    key={topic}
                    type="button"
                    onClick={() => toggleTopic(topic)}
                    style={{
                      border: "none",
                      padding: "10px 14px",
                      borderRadius: "12px",
                      cursor: "pointer",
                      background: selected ? "rgba(56,189,248,0.18)" : highlightColor,
                      color: selected ? "#38bdf8" : "rgba(226,232,240,0.85)",
                      fontWeight: selected ? 600 : 500,
                      transition: "all 0.2s ease"
                    }}
                  >
                    {topic}
                  </button>
                );
              })}
            </div>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "16px",
              alignItems: "center"
            }}
          >
            <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
              <span style={{ color: "rgba(226,232,240,0.8)", fontWeight: 500 }}>
                Weekly Cadence
              </span>
              <input
                type="range"
                min={2}
                max={7}
                value={cadence}
                onChange={(event) => setCadence(Number(event.target.value))}
              />
              <span style={{ fontSize: "14px", color: "rgba(148,163,184,0.8)" }}>
                {cadence} posts scheduled across networks
              </span>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              <span style={{ color: "rgba(226,232,240,0.8)", fontWeight: 500 }}>
                Call To Action
              </span>
              <select
                value={cta}
                onChange={(event) => setCta(event.target.value)}
                style={{
                  background: highlightColor,
                  borderRadius: "12px",
                  border: "1px solid rgba(148,163,184,0.2)",
                  padding: "12px 14px",
                  color: "#e2e8f0",
                  fontSize: "15px"
                }}
              >
                {defaultCallToActions(category).map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
              <input
                value={customCta}
                onChange={(event) => setCustomCta(event.target.value)}
                placeholder="…or craft your own CTA"
                style={{
                  background: "rgba(15,23,42,0.45)",
                  borderRadius: "12px",
                  border: "1px solid rgba(148,163,184,0.25)",
                  padding: "10px 14px",
                  color: "#e2e8f0"
                }}
              />
            </div>
          </div>
        </div>

        <aside
          className="glass"
          style={{
            padding: "20px",
            borderRadius: "18px",
            background: "rgba(15,23,42,0.85)",
            border: "1px solid rgba(148,163,184,0.12)",
            display: "flex",
            flexDirection: "column",
            gap: "16px",
            maxHeight: "285px",
            overflow: "hidden"
          }}
        >
          <span style={{ fontSize: "14px", color: "#38bdf8", fontWeight: 600, letterSpacing: "0.08em" }}>
            Viral Hashtag Pulse
          </span>
          <p style={{ margin: 0, color: "rgba(226,232,240,0.7)", fontSize: "15px" }}>
            Live mix of platform-ready hashtags from your generated campaign. Rebuilds every time you synthesize content.
          </p>
          <div
            className="scrollbar-thin"
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "8px",
              maxHeight: "160px",
              overflowY: "auto"
            }}
          >
            {hashPulse.length === 0 ? (
              <span style={{ color: "rgba(148,163,184,0.65)" }}>
                Generate a campaign to activate hashtag intelligence.
              </span>
            ) : (
              hashPulse.map((tag) => (
                <span
                  key={tag}
                  style={{
                    padding: "8px 12px",
                    background: "rgba(56,189,248,0.18)",
                    color: "#38bdf8",
                    borderRadius: "999px",
                    fontWeight: 600,
                    fontSize: "14px"
                  }}
                >
                  {tag}
                </span>
              ))
            )}
          </div>
        </aside>
      </div>
    </section>
  );
}
