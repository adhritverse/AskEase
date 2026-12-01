import type { Metadata } from "next";
import Script from "next/script";
import { Plus_Jakarta_Sans, Playfair_Display } from "next/font/google";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { MotionProvider } from "@/components/MotionPrimitives";
import { SITE_CONFIG } from "@/lib/config";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.siteUrl),
  title: {
    default: "Find Hostels & PGs in Indore | AskEase",
    template: "%s",
  },
  description:
    "Find your ideal hostel or PG in Indore with AskEase. Explore accommodation in Vijay Nagar, Bhawarkuan, Palasia and other popular locations.",
  robots: SITE_CONFIG.isStaging
    ? { index: false, follow: false }
    : { index: true, follow: true },
  verification: {
    ...(SITE_CONFIG.gscVerification ? { google: SITE_CONFIG.gscVerification } : {}),
    ...(SITE_CONFIG.bingVerification
      ? { other: { "msvalidate.01": SITE_CONFIG.bingVerification } }
      : {}),
  },
  openGraph: {
    title: "Find Hostels & PGs in Indore | AskEase",
    description:
      "Find your ideal hostel or PG in Indore with AskEase. Explore accommodation in Vijay Nagar, Bhawarkuan, Palasia and other popular locations.",
    siteName: "AskEase",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Find Hostels & PGs in Indore | AskEase",
    description:
      "Find your ideal hostel or PG in Indore with AskEase. Explore accommodation in Vijay Nagar, Bhawarkuan, Palasia and other popular locations.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${playfair.variable} h-full antialiased scroll-smooth`}
    >
      <body className="flex min-h-full flex-col bg-white text-slate-900 font-sans">
        <MotionProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </MotionProvider>

        {SITE_CONFIG.gaId && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${SITE_CONFIG.gaId}`}
              strategy="afterInteractive"
            />
            <Script id="ga4-init" strategy="afterInteractive">
              {`window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', '${SITE_CONFIG.gaId}', { anonymize_ip: true });`}
            </Script>
          </>
        )}

        {SITE_CONFIG.gtmId && (
          <Script id="gtm-init" strategy="afterInteractive">
            {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${SITE_CONFIG.gtmId}');`}
          </Script>
        )}
      </body>
    </html>
  );
}
