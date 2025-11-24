import type { Metadata } from "next";
import "./globals.css";
import { ReactNode } from "react";

export const metadata: Metadata = {
  title: "PulsePilot | Social Media Command Center",
  description:
    "Plan, automate, and analyze cross-platform social content with AI-assisted creation.",
  keywords: [
    "social media management",
    "content scheduler",
    "instagram automation",
    "facebook posting",
    "pinterest planner",
    "ai marketing"
  ]
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
