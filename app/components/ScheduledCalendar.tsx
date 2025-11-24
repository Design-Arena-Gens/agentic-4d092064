/* eslint-disable @next/next/no-img-element */
"use client";

import { addDays, format, isSameDay, startOfWeek } from "date-fns";
import { ScheduledPost } from "@/lib/types";
import { platformMeta } from "@/lib/platforms";

type Props = {
  posts: ScheduledPost[];
  onUpdateStatus: (id: string, status: ScheduledPost["status"]) => void;
  onRemove: (id: string) => void;
};

const statusColors: Record<ScheduledPost["status"], string> = {
  scheduled: "#38bdf8",
  queued: "#eab308",
  published: "#4ade80"
};

export default function ScheduledCalendar({ posts, onUpdateStatus, onRemove }: Props) {
  const weekStart = startOfWeek(new Date(), { weekStartsOn: 1 });
  const days = Array.from({ length: 7 }).map((_, index) => addDays(weekStart, index));

  const postsByDay = days.map((day) => ({
    day,
    posts: posts
      .filter((post) => isSameDay(new Date(post.publishAt), day))
      .sort((a, b) => new Date(a.publishAt).getTime() - new Date(b.publishAt).getTime())
  }));

  return (
    <section
      className="glass"
      style={{
        padding: "24px",
        display: "flex",
        flexDirection: "column",
        gap: "18px",
        height: "100%"
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <h2 style={{ margin: 0, color: "#f8fafc" }}>Autopilot Scheduler</h2>
          <p style={{ marginTop: "6px", color: "rgba(226,232,240,0.7)" }}>
            Drag-free timeline sorted by the AI; adjust statuses as posts deploy.
          </p>
        </div>
        <span style={{ color: "#38bdf8", fontSize: "14px", letterSpacing: "0.08em" }}>
          {posts.length} posts in flight
        </span>
      </div>

      <div
        className="scrollbar-thin"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(7, minmax(180px, 1fr))",
          gap: "14px",
          overflowX: "auto",
          paddingBottom: "8px"
        }}
      >
        {postsByDay.map(({ day, posts: dayPosts }) => (
          <div
            key={day.toISOString()}
            style={{
              borderRadius: "18px",
              background: "rgba(15,23,42,0.78)",
              border: "1px solid rgba(148,163,184,0.12)",
              padding: "16px",
              minHeight: "220px",
              display: "flex",
              flexDirection: "column",
              gap: "12px"
            }}
          >
            <div>
              <strong style={{ color: "#f8fafc", fontSize: "16px" }}>
                {format(day, "EEE")}
              </strong>
              <div style={{ color: "rgba(148,163,184,0.8)", fontSize: "13px" }}>
                {format(day, "MMM d")}
              </div>
            </div>

            {dayPosts.length === 0 ? (
              <span
                style={{
                  marginTop: "auto",
                  fontSize: "13px",
                  color: "rgba(148,163,184,0.6)"
                }}
              >
                No posts yet.
              </span>
            ) : (
              dayPosts.map((post) => (
                <div
                  key={post.id}
                  style={{
                    borderRadius: "14px",
                    padding: "12px",
                    background: "rgba(15,23,42,0.9)",
                    border: `1px solid ${statusColors[post.status]}33`,
                    display: "flex",
                    flexDirection: "column",
                    gap: "8px"
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      gap: "10px"
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                      <span style={{ fontSize: "18px" }}>
                        {platformMeta[post.platform].icon}
                      </span>
                      <div style={{ display: "flex", flexDirection: "column" }}>
                        <span style={{ color: "#f8fafc", fontSize: "14px", fontWeight: 600 }}>
                          {platformMeta[post.platform].label}
                        </span>
                        <span style={{ color: "rgba(148,163,184,0.8)", fontSize: "12px" }}>
                          {format(new Date(post.publishAt), "HH:mm")}
                        </span>
                      </div>
                    </div>
                    <select
                      value={post.status}
                      onChange={(event) => onUpdateStatus(post.id, event.target.value as ScheduledPost["status"])}
                      style={{
                        background: "rgba(15,23,42,0.7)",
                        border: `1px solid ${statusColors[post.status]}66`,
                        borderRadius: "10px",
                        color: statusColors[post.status],
                        fontWeight: 600,
                        padding: "6px 8px",
                        fontSize: "13px"
                      }}
                    >
                      <option value="scheduled">Scheduled</option>
                      <option value="queued">Queued</option>
                      <option value="published">Published</option>
                    </select>
                  </div>

                  <p
                    style={{
                      margin: 0,
                      fontSize: "13px",
                      color: "rgba(226,232,240,0.8)",
                      lineHeight: 1.4
                    }}
                  >
                    {post.caption.slice(0, 160)}…
                  </p>

                  <div
                    style={{
                      display: "flex",
                      gap: "6px",
                      flexWrap: "wrap"
                    }}
                  >
                    {post.hashtags.slice(0, 3).map((tag) => (
                      <span
                        key={`${post.id}_${tag}`}
                        style={{
                          fontSize: "11px",
                          padding: "4px 8px",
                          borderRadius: "999px",
                          background: "rgba(56,189,248,0.15)",
                          color: "#38bdf8"
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span style={{ fontSize: "11px", color: "rgba(148,163,184,0.65)" }}>
                      flight #{post.id.slice(-5)}
                    </span>
                    <button
                      type="button"
                      onClick={() => onRemove(post.id)}
                      style={{
                        border: "none",
                        background: "transparent",
                        color: "rgba(248,113,113,0.75)",
                        cursor: "pointer",
                        fontSize: "12px"
                      }}
                    >
                      remove
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
