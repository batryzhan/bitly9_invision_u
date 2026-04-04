import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "Bitly9 — AI Candidate Screening",
  description:
    "AI-powered candidate screening and analysis platform for inVision U, inDrive's scholarship program in Kazakhstan.",
  keywords: [
    "Bitly9",
    "AI screening",
    "inVision U",
    "inDrive",
    "scholarship",
    "Kazakhstan",
  ],
  icons: {
    icon: "/Bitly9.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} antialiased`}>
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-surface text-on-surface font-sans">
        {children}
      </body>
    </html>
  );
}
