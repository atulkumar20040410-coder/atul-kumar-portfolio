import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Atul Kumar — Mechanical Engineering Portfolio",
  description:
    "Mechanical Engineering (EV) student at VIT Vellore & B.S. Data Science at IIT Madras. Formula Student chassis fabrication, SolidWorks CAD, ANSYS Fluent CFD, and thermal digital twins.",
  keywords: [
    "Atul Kumar",
    "Mechanical Engineering Portfolio",
    "VIT Vellore",
    "IIT Madras",
    "Formula Student",
    "Team Uttejit",
    "SolidWorks",
    "ANSYS Fluent",
    "CFD",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <body
        className="min-h-screen bg-[#0b0d10] font-[var(--font-inter)] text-[#f4f4f1] antialiased"
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}
