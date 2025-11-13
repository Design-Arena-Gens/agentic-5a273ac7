import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sora AI — Imagination to Cinematic Reality",
  description: "Sora AI transforms text prompts into cinematic stories for creators, brands, and visionaries.",
  openGraph: {
    title: "Sora AI",
    description: "Transform text prompts into cinematic stories in seconds.",
    url: "https://agentic-5a273ac7.vercel.app",
    siteName: "Sora AI",
    images: [
      {
        url: "https://images.unsplash.com/photo-1525182008055-f88b95ff7980?auto=format&fit=crop&w=1200&q=80",
        width: 1200,
        height: 630,
        alt: "Sora AI generated scene"
      }
    ],
    locale: "en_US",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "Sora AI — Imagination to Cinematic Reality",
    description: "Transform text prompts into cinematic stories in seconds.",
    images: ["https://images.unsplash.com/photo-1525182008055-f88b95ff7980?auto=format&fit=crop&w=1200&q=80"]
  },
  keywords: ["Sora AI", "text to video", "generative AI", "cinematic AI"],
  metadataBase: new URL("https://agentic-5a273ac7.vercel.app")
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
