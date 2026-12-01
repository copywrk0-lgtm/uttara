import "./globals.css";
import { Playfair_Display } from "next/font/google";

const headline = Playfair_Display({
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500"],
  style: ["normal", "italic"],
  variable: "--font-display",
});

export const metadata = {
  title: "Uttara Karnataka Photography — Stories in Frames",
  description: "Wedding, portrait and film photography by Uttara Karnataka Photography.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={headline.variable}>{children}</body>
    </html>
  );
}
