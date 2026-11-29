import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "LocalGrow AI — Local business growth",
  description: "AI marketing tools and growth services for local businesses.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
