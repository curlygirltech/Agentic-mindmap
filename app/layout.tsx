import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Agentic Mindmap — Interactive AI Concepts Explainer",
  description:
    "Understand agentic AI concepts like Workflows, Agents, Subagents, Commands, Skills, and Tools/MCP — explained for both non-technical and technical audiences with interactive visuals.",
  keywords: [
    "agentic AI",
    "AI agents",
    "MCP",
    "Model Context Protocol",
    "AI workflow",
    "subagents",
    "tool use",
    "AI explainer",
  ],
  openGraph: {
    title: "Agentic Mindmap — Interactive AI Concepts Explainer",
    description:
      "Dual-audience interactive explainer for agentic AI concepts. Switch between plain English and technical deep-dives.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Agentic Mindmap",
    description:
      "Understand agentic AI: Workflows, Agents, Subagents, Commands, Skills, Tools/MCP — for every audience.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
