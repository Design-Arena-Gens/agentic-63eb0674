import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

export const metadata: Metadata = {
  title: "Ranu | Creative Shopping Studio",
  description:
    "Discover Ranu, a creative shopping destination blending artful design, curated collections, and concierge styling.",
  keywords: [
    "Ranu",
    "shopping",
    "creative studio",
    "fashion",
    "boutique",
    "lookbook",
  ],
  openGraph: {
    title: "Ranu | Creative Shopping Studio",
    description:
      "Explore curated collections, bespoke styling, and immersive shopping experiences crafted by Ranu.",
    url: "https://agentic-63eb0674.vercel.app",
    siteName: "Ranu",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
