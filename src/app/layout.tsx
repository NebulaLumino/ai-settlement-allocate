import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Settlement Allocate",
  description: "AI-powered Settlement Allocate",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}