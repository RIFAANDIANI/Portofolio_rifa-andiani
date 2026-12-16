import type { Metadata } from "next";
import "./globals.css";
import { profile } from "@/lib/data";
import CustomCursor from "@/components/CustomCursor";
import ScrollProgress from "@/components/ScrollProgress";
import Background from "@/components/Background";

export const metadata: Metadata = {
  title: `${profile.name} — Portofolio`,
  description: profile.tagline,
  keywords: ["Data Analyst", "Portofolio", "Rifa Andiani", "Data Science"],
  openGraph: {
    title: `${profile.name} — Portofolio`,
    description: profile.tagline,
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;0,900;1,500&family=Plus+Jakarta+Sans:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans antialiased grain">
        <Background />
        <ScrollProgress />
        <CustomCursor />
        {children}
      </body>
    </html>
  );
}
