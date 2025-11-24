"use client";

import { useMemo, useState } from "react";
import { addMinutes } from "date-fns";
import Header from "./components/Header";
import ContentGenerator from "./components/ContentGenerator";
import GeneratedIdeasBoard from "./components/GeneratedIdeasBoard";
import ScheduledCalendar from "./components/ScheduledCalendar";
import AccountManager from "./components/AccountManager";
import EngagementInsights from "./components/EngagementInsights";
import { GeneratedIdea, Platform, ScheduledPost, SocialAccount } from "@/lib/types";
import { initialSchedule, seedAccounts, fabricateEngagementFeed } from "@/lib/mockData";
import { platformMeta } from "@/lib/platforms";

const makeId = (prefix: string) =>
  `${prefix}_${Math.random().toString(36).slice(2, 8)}_${Date.now().toString(36)}`;

export default function Home() {
  const [ideas, setIdeas] = useState<GeneratedIdea[]>([]);
  const [scheduledPosts, setScheduledPosts] = useState<ScheduledPost[]>(initialSchedule());
  const [accounts, setAccounts] = useState<SocialAccount[]>(seedAccounts);
  const [engagement, setEngagement] = useState(() => fabricateEngagementFeed());

  const totalFollowers = useMemo(
    () => accounts.reduce((sum, account) => sum + account.followers, 0),
    [accounts]
  );

  const activePlatforms = useMemo(() => {
    const unique = new Set<Platform>();
    accounts.forEach((account) => unique.add(account.platform));
    return Array.from(unique);
  }, [accounts]);

  const handleGeneration = (entries: GeneratedIdea[]) => {
    setIdeas(entries);
  };

  const handleSchedule = ({
    ideaId,
    platform,
    datetime,
    caption,
    hashtags
  }: {
    ideaId: string;
    platform: Platform;
    datetime: string;
    caption: string;
    hashtags: string[];
  }) => {
    const publishAt = new Date(datetime).toString();
    const scheduled: ScheduledPost = {
      id: makeId("sched"),
      ideaId,
      platform,
      caption,
      hashtags,
      publishAt,
      status: "scheduled"
    };

    setScheduledPosts((prev) =>
      [...prev, scheduled].sort(
        (a, b) => new Date(a.publishAt).getTime() - new Date(b.publishAt).getTime()
      )
    );

    setEngagement((prev) => [
      ...prev,
      {
        id: makeId("eng"),
        platform,
        captionPreview: caption.slice(0, 32),
        clicks: Math.floor(Math.random() * 600 + 140),
        comments: Math.floor(Math.random() * 80 + 12),
        saves: Math.floor(Math.random() * 120 + 20),
        reach: Math.floor(Math.random() * 8000 + 2000),
        ctr: Number((Math.random() * 3 + 1.5).toFixed(2)),
        sentiment: Math.random() > 0.6 ? "positive" : Math.random() > 0.4 ? "neutral" : "mixed"
      }
    ]);
  };

  const handleStatusUpdate = (id: string, status: ScheduledPost["status"]) => {
    setScheduledPosts((prev) =>
      prev.map((post) => (post.id === id ? { ...post, status } : post))
    );
  };

  const handleRemovePost = (id: string) => {
    setScheduledPosts((prev) => prev.filter((post) => post.id !== id));
  };

  const handleAddAccount = (account: Omit<SocialAccount, "id">) => {
    setAccounts((prev) => [
      ...prev,
      {
        ...account,
        id: makeId("acct")
      }
    ]);
  };

  const handleAccountStatus = (id: string, status: SocialAccount["status"]) => {
    setAccounts((prev) =>
      prev.map((account) => (account.id === id ? { ...account, status } : account))
    );
  };

  const soonestSlot = useMemo(() => {
    const upcoming = scheduledPosts
      .map((post) => new Date(post.publishAt))
      .filter((date) => date.getTime() > Date.now())
      .sort((a, b) => a.getTime() - b.getTime());
    return upcoming[0];
  }, [scheduledPosts]);

  const nextLaunchSummary = soonestSlot
    ? `${soonestSlot.toDateString()} @ ${soonestSlot.toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit"
      })}`
    : "No launch queued";

  const autoScheduleSuggestion = () => {
    if (ideas.length === 0) return null;
    const first = ideas[0];
    const defaultTime = addMinutes(new Date(), 90);
    return {
      caption: first.platforms.instagram.caption.slice(0, 80),
      time: defaultTime.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
    };
  };

  const upcomingSuggestion = autoScheduleSuggestion();

  return (
    <main
      style={{
        minHeight: "100vh",
        width: "100%",
        padding: "40px",
        display: "flex",
        flexDirection: "column",
        gap: "28px"
      }}
    >
      <Header />

      <section
        className="glass"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "16px",
          padding: "22px",
          alignItems: "stretch"
        }}
      >
        <MetricCard
          label="Total Followers"
          value={totalFollowers.toLocaleString()}
          caption="Across connected profiles"
        />
        <MetricCard
          label="Active Networks"
          value={`${activePlatforms.length}`}
          caption={activePlatforms.map((platform) => platformMeta[platform].label).join(" • ")}
        />
        <MetricCard
          label="Next Launch"
          value={nextLaunchSummary}
          caption="Soonest scheduled drop"
        />
        <MetricCard
          label="AI Suggestion"
          value={upcomingSuggestion ? upcomingSuggestion.caption : "Generate campaigns to unlock suggestions"}
          caption={
            upcomingSuggestion
              ? `Autopilot recommends ${upcomingSuggestion.time}`
              : "No recommendation yet"
          }
        />
      </section>

      <ContentGenerator onGenerate={handleGeneration} />

      <GeneratedIdeasBoard ideas={ideas} onSchedule={handleSchedule} />

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "2fr 1.2fr",
          gap: "22px",
          alignItems: "stretch"
        }}
      >
        <ScheduledCalendar
          posts={scheduledPosts}
          onUpdateStatus={handleStatusUpdate}
          onRemove={handleRemovePost}
        />
        <AccountManager
          accounts={accounts}
          onAdd={handleAddAccount}
          onUpdateStatus={handleAccountStatus}
        />
      </div>

      <EngagementInsights snapshots={engagement} />
    </main>
  );
}

function MetricCard({
  label,
  value,
  caption
}: {
  label: string;
  value: string;
  caption: string;
}) {
  return (
    <div
      style={{
        borderRadius: "18px",
        padding: "18px",
        background: "rgba(15,23,42,0.75)",
        border: "1px solid rgba(148,163,184,0.12)",
        display: "flex",
        flexDirection: "column",
        gap: "8px"
      }}
    >
      <span style={{ color: "rgba(226,232,240,0.7)", fontSize: "13px", letterSpacing: "0.06em" }}>
        {label}
      </span>
      <strong style={{ color: "#f8fafc", fontSize: "18px" }}>{value}</strong>
      <span style={{ color: "rgba(148,163,184,0.75)", fontSize: "13px" }}>{caption}</span>
    </div>
  );
}
