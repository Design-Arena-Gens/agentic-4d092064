/* eslint-disable @next/next/no-img-element */
/* eslint-disable @next/next/no-img-element */
"use client";

import { useMemo } from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
  Filler,
  ChartOptions
} from "chart.js";
import { Line } from "react-chartjs-2";
import { EngagementSnapshot } from "@/lib/types";
import { platformMeta } from "@/lib/platforms";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
  Filler
);

type Props = {
  snapshots: EngagementSnapshot[];
};

const sentimentColor: Record<EngagementSnapshot["sentiment"], string> = {
  positive: "#4ade80",
  neutral: "#eab308",
  mixed: "#fb7185"
};

export default function EngagementInsights({ snapshots }: Props) {
  const grouped = useMemo(() => {
    return snapshots.reduce<Partial<Record<keyof typeof platformMeta, EngagementSnapshot[]>>>(
      (acc, item) => {
        const current = acc[item.platform] ?? [];
        acc[item.platform] = [...current, item];
        return acc;
      },
      {}
    );
  }, [snapshots]);

  const chartData = useMemo(() => {
    const values = Object.values(grouped).filter(
      (item): item is EngagementSnapshot[] => Array.isArray(item)
    );
    const lengths = values.map((items) => items.length);
    const maxLength = Math.max(3, ...lengths, 0);
    const labels = Array.from({ length: maxLength }, (_, index) => `Drop ${index + 1}`);

    const datasets = (
      Object.entries(grouped) as [keyof typeof platformMeta, EngagementSnapshot[]][]
    ).map(([platform, records]) => {
      const palette = platformMeta[platform];
      const data = labels.map((_, index) => records[index]?.reach ?? null);

      return {
        label: `${palette.icon} ${palette.label}`,
        data,
        spanGaps: true,
        fill: true,
        tension: 0.4,
        borderColor: palette.accent,
        backgroundColor: `${palette.accent}25`,
        pointBackgroundColor: palette.accent,
        pointBorderColor: "#0f172a",
        pointBorderWidth: 2
      };
    });
    return { labels, datasets };
  }, [grouped]);

  const options: ChartOptions<"line"> = {
    responsive: true,
    plugins: {
      legend: {
        labels: {
          color: "#e2e8f0",
          usePointStyle: true,
          pointStyle: "circle",
          padding: 16
        }
      },
      tooltip: {
        backgroundColor: "rgba(15,23,42,0.92)",
        borderColor: "rgba(148,163,184,0.35)",
        borderWidth: 1,
        padding: 12,
        titleColor: "#f8fafc",
        bodyColor: "#e2e8f0"
      }
    },
    scales: {
      x: {
        ticks: {
          color: "rgba(148,163,184,0.8)"
        },
        grid: {
          color: "rgba(15,23,42,0.6)"
        }
      },
      y: {
        ticks: {
          color: "rgba(148,163,184,0.8)"
        },
        grid: {
          color: "rgba(15,23,42,0.6)"
        }
      }
    }
  };

  return (
    <section
      className="glass"
      style={{
        padding: "24px",
        display: "flex",
        flexDirection: "column",
        gap: "20px",
        height: "100%"
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <h2 style={{ margin: 0, color: "#f8fafc" }}>Engagement Radar</h2>
          <p style={{ marginTop: "6px", color: "rgba(226,232,240,0.7)" }}>
            Track reach, saves, comments, and sentiment across networks.
          </p>
        </div>
        <span style={{ color: "#38bdf8", fontSize: "14px", letterSpacing: "0.08em" }}>
          real-time sync
        </span>
      </div>

      <div style={{ background: "rgba(15,23,42,0.78)", borderRadius: "18px", padding: "16px" }}>
        {snapshots.length === 0 ? (
          <div
            style={{
              height: "220px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "rgba(148,163,184,0.8)"
            }}
          >
            No engagement data yet — queue content to start tracking.
          </div>
        ) : (
          <Line data={chartData} options={options} />
        )}
      </div>

      <div
        className="scrollbar-thin"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))",
          gap: "14px",
          maxHeight: "220px",
          overflowY: "auto"
        }}
      >
        {snapshots.map((snapshot) => (
          <div
            key={snapshot.id}
            style={{
              borderRadius: "14px",
              padding: "16px",
              background: "rgba(15,23,42,0.78)",
              border: "1px solid rgba(148,163,184,0.12)",
              display: "flex",
              flexDirection: "column",
              gap: "10px"
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <span style={{ fontSize: "18px" }}>{platformMeta[snapshot.platform].icon}</span>
                <strong style={{ color: "#f8fafc", fontSize: "14px" }}>
                  {platformMeta[snapshot.platform].label}
                </strong>
              </div>
              <span
                style={{
                  fontSize: "12px",
                  color: sentimentColor[snapshot.sentiment],
                  fontWeight: 600
                }}
              >
                {snapshot.sentiment.toUpperCase()}
              </span>
            </div>
            <p style={{ margin: 0, fontSize: "13px", color: "rgba(226,232,240,0.75)" }}>
              {snapshot.captionPreview}
            </p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "8px" }}>
              <StatBubble label="Reach" value={snapshot.reach.toLocaleString()} />
              <StatBubble label="Comments" value={snapshot.comments.toLocaleString()} />
              <StatBubble label="Saves" value={snapshot.saves.toLocaleString()} />
              <StatBubble label="CTR" value={`${snapshot.ctr}%`} />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function StatBubble({ label, value }: { label: string; value: string }) {
  return (
    <div
      style={{
        background: "rgba(15,23,42,0.65)",
        borderRadius: "12px",
        padding: "10px",
        border: "1px solid rgba(148,163,184,0.12)",
        display: "flex",
        flexDirection: "column",
        gap: "4px"
      }}
    >
      <span style={{ fontSize: "11px", color: "rgba(148,163,184,0.7)", letterSpacing: "0.06em" }}>
        {label}
      </span>
      <strong style={{ color: "#f8fafc" }}>{value}</strong>
    </div>
  );
}
