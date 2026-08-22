import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Market Square — Connective Social Layer",
  description: "The social, information and discovery layer of the Market ecosystem.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="antialiased bg-[#0a0a0a] text-white min-h-screen">
        {children}
      </body>
    </html>
  );
}
