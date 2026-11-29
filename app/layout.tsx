import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";

export const metadata: Metadata = {
  title: "Uttara Karnataka Photography — Stories in Frames",
  description: "Wedding, portrait and film photography by Uttara Karnataka Photography.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}<Script src="/script.js" strategy="afterInteractive" /></body>
    </html>
  );
}
