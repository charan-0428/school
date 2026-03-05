import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "OwnApp — Digital Transformation & Software Engineering",
  description:
    "We bridge the gap between complex business problems and scalable, production-grade software solutions. DevOps, Web Development, and Enterprise Engineering.",
  keywords: [
    "software engineering",
    "DevOps",
    "web development",
    "app development",
    "digital transformation",
    "cloud native",
    "GCP",
    "React",
    "Next.js",
  ],
  openGraph: {
    title: "OwnApp — Digital Transformation & Software Engineering",
    description:
      "We bridge the gap between complex business problems and scalable software solutions.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} antialiased`}>{children}</body>
    </html>
  );
}
