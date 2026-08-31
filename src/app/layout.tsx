import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import AnimatedBackground from "@/components/ui/AnimatedBackground";

export const metadata: Metadata = {
  title: "Club Infin8 — Where Ideas Become Impact",
  description: "The official portal of Club Infin8 — 8 specialized student clubs united under one ecosystem. Building leaders through technology, innovation, sports, culture, and creativity.",
  keywords: "Club Infin8, student clubs, innovation hub, technical club, media club, sports club, cultural club, women empowerment, film club, financial literacy, campus community",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <AnimatedBackground />
        <Navbar />
        <main style={{ paddingTop: 'var(--navbar-height)' }}>
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
