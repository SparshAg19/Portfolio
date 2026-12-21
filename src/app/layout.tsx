import type { Metadata } from "next";
import { controls } from "./controls";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sparsh Agarwal — Cybersecurity & AI",
  description: "Computer science student at VIT Vellore. Selected projects in network security, machine learning and web development.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script id="portfolio-controls" dangerouslySetInnerHTML={{ __html: controls }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
