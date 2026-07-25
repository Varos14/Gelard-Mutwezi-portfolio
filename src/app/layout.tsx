import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/context/ThemeContext";

export const metadata: Metadata = {
  title: "Gelard Mutwezi | IT Specialist — Fullstack & Security",
  description:
    "Building products that ship. Securing systems that last. IT Specialist and Fullstack Developer specializing in Next.js, React, DevOps, and cybersecurity.",
  keywords: [
    "IT Specialist",
    "Fullstack Developer",
    "Network Security",
    "Cybersecurity",
    "DevOps Engineer",
    "Next.js",
    "React",
    "AWS",
    "Cloud Infrastructure",
    "TypeScript",
  ],
  authors: [{ name: "Gelard Mutwezi" }],
  openGraph: {
    title: "Gelard Mutwezi | IT Specialist — Fullstack & Security",
    description:
      "Building products that ship. Securing systems that last. Explore my portfolio of fullstack applications, secure infrastructure, and DevOps solutions.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="light scroll-smooth">
      <body className="font-sans antialiased">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
