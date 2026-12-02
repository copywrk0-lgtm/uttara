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
  title: "Wedding Photographer | Uttara Karnataka Photography",
  description: "Wedding photography, portraits and cinematic films by Uttara Karnataka Photography in Karnataka, India.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={headline.variable}>{children}</body>
    </html>
  );
}
