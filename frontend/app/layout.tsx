import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Playfair_Display } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const playfair = Playfair_Display({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "AskEase — Find Your Perfect Student Stay",
  description:
    "Discover verified hostels and PGs, compare accommodation options, and book your next stay with confidence using AskEase.",
  openGraph: {
    title: "AskEase — Find Your Perfect Student Stay",
    description:
      "Discover verified hostels and PGs, compare accommodation options, and book your next stay with confidence using AskEase.",
    siteName: "AskEase",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${playfair.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-[#faf6f0] text-[#162032] font-sans">
        {children}
      </body>
    </html>
  );
}
