import type { Metadata } from "next";
import { ComingSoonCountdown } from "@/components/ComingSoonCountdown";
import { SITE_CONFIG } from "@/lib/config";

export const metadata: Metadata = {
  title: "Hostel & PG Assistance in Indore | Contact AskEase",
  description:
    "Need help finding a hostel or PG in Indore? Contact AskEase for accommodation enquiries, room availability, zero-brokerage pricing and student support.",
  alternates: {
    canonical: "/contact-us",
  },
  openGraph: {
    title: "Hostel & PG Assistance in Indore | Contact AskEase",
    description:
      "Need help finding a hostel or PG in Indore? Contact AskEase for accommodation enquiries, room availability, zero-brokerage pricing and student support.",
    url: `${SITE_CONFIG.siteUrl}/contact-us`,
    siteName: "AskEase",
    locale: "en_IN",
    type: "website",
  },
};

export default function ContactUsPage() {
  return <ComingSoonCountdown />;
}
