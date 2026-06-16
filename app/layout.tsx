import type { Metadata } from "next";
import { Inter, Merriweather } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap"
});

const merriweather = Merriweather({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-merriweather",
  display: "swap"
});

export const metadata: Metadata = {
  title: "Samuel Vitale | Technology, Governance & Transformation Leader",
  description:
    "Executive portfolio of Samuel Vitale, focused on Technology Leadership, Governance, Digital Transformation, AI Governance, Operational Resilience and Business Applications."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${merriweather.variable} font-sans antialiased`}>{children}</body>
    </html>
  );
}
