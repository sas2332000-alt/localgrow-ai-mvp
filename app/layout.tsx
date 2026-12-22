import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Local Grow AI — Aapki Dukaan Ke Liye Reel, Poster Aur Google Review",
  description:
    "AI Content Studio, Poster Studio, WhatsApp & Google Hub aur Marketing Planner — Launch Offer ₹149/month (pehle ₹299). Pehla demo free.",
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
        <script src="https://checkout.razorpay.com/v1/checkout.js" async />
      </head>
      <body>{children}</body>
    </html>
  );
}
