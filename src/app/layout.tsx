import type { Metadata } from "next";
import { Bricolage_Grotesque, Inter_Tight, Plus_Jakarta_Sans } from "next/font/google";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { activeMasterclass } from "@/data/masterclass";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

// Stand-in for Neue Montreal (the heading font on the Catalyst site, not freely available).
const display = Inter_Tight({
  variable: "--font-display-face",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

// Accent face used on the Catalyst site (e.g. "We've Got Answers", the footer word box).
const accent = Bricolage_Grotesque({
  variable: "--font-accent-face",
  subsets: ["latin"],
  weight: ["300", "500"],
});

export const metadata: Metadata = {
  title: activeMasterclass.seo.title,
  description: activeMasterclass.seo.description,
  openGraph: {
    title: activeMasterclass.seo.title,
    description: activeMasterclass.seo.description,
    images: [activeMasterclass.seo.shareImage],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Marks JS as available before first paint so intro elements can be pre-hidden for animation. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body className={`${jakarta.variable} ${display.variable} ${accent.variable} antialiased`}>
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
