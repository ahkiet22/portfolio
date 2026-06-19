import type { Metadata } from "next";
import {
  Archivo_Narrow,
  Hanken_Grotesk,
  JetBrains_Mono,
} from "next/font/google";
import "./globals.css";

const archivoNarrow = Archivo_Narrow({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-archivo-narrow",
});

const hankenGrotesk = Hanken_Grotesk({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-hanken-grotesk",
});

const jetBrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["500"],
  variable: "--font-jetbrains-mono",
});

export const metadata: Metadata = {
  title: "Ahkit - Software Engineer",
  description:
    "Neo-brutalist software engineer portfolio for Ahkit, featuring work experience, Framer templates, and selected digital product work.",
  keywords: [
    "Ahkit",
    "Software Engineer",
    "Portfolio",
    "Next.js",
    "React",
    "Framer",
    "Frontend Development",
  ],
  authors: [{ name: "Ahkit" }],
  openGraph: {
    title: "Ahkit - Software Engineer",
    description:
      "Explore Ahkit's software engineering portfolio, work experience, and featured Framer template projects.",
    url: "https://example.com",
    siteName: "Ahkit Portfolio",
    images: [
      {
        url: "/images/hero-portrait.jpg",
        width: 1200,
        height: 630,
        alt: "Ahkit Portfolio",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ahkit - Software Engineer",
    description:
      "Ahkit's personal portfolio showcasing software engineering experience and selected Framer template projects.",
    images: ["/images/hero-portrait.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
  },
  metadataBase: new URL("https://example.com"),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html className="scroll-smooth" lang="en">
      <body
        className={`${archivoNarrow.variable} ${hankenGrotesk.variable} ${jetBrainsMono.variable} bg-background font-body-md text-primary antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
