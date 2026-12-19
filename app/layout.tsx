import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Local Grow AI — Aapki Dukaan Ke Liye Reel, Poster Aur Google Review",
  description:
    "AI Content Studio, Poster Studio, WhatsApp & Google Hub aur Marketing Planner — ₹299/month. Pehla demo free.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="hi">
      <head>
  <link rel="stylesheet" href="/style.css" />
</head>
      <body>{children}</body>
    </html>
  );
}
