import type { Metadata } from "next";
import { Mona_Sans } from "next/font/google"; // Changed from Inter
import "./globals.css";

// Changed from Inter
const mona_sans = Mona_Sans({
  subsets: ["latin"],
  variable: '--font-mona-sans',
});

// Updated metadata
export const metadata: Metadata = {
  title: "PrepWise",
  description: "An AI-powered platform for preparing for mock interviews",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // Added className="dark"
    <html lang="en" className="dark">
      {/* Applied the new font's className */}
      <body className={mona_sans.className}>{children}</body>
    </html>
  );
}