import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Rajput Ridham Dharmeshbhai | AI/ML Engineer & Full Stack Developer",
  description:
    "Portfolio of Rajput Ridham Dharmeshbhai — B.Tech CSE (AI & ML) student, Software Developer, and AI Enthusiast. Explore projects, skills, and contact info.",
  keywords: [
    "Rajput Ridham",
    "AI ML Engineer",
    "Full Stack Developer",
    "React",
    "Next.js",
    "Machine Learning",
    "Portfolio",
  ],
  authors: [{ name: "Rajput Ridham Dharmeshbhai" }],
  openGraph: {
    title: "Rajput Ridham Dharmeshbhai | AI/ML Engineer",
    description:
      "Premium portfolio of Rajput Ridham — B.Tech CSE (AI & ML), Software Developer & AI Enthusiast.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body className="bg-[#020010] text-slate-200 antialiased overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
