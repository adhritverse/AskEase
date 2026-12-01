import { Suspense } from "react";
import type { Metadata } from "next";
import { Mail, Phone, MapPin, MessageCircle, Building2, Headphones } from "lucide-react";
import { ContactFormClient } from "@/components/ContactFormClient";
import { SITE_CONFIG } from "@/lib/config";

export const metadata: Metadata = {
  title: "Contact AskEase | Hostel Discovery Support in Indore",
  description:
    "Contact AskEase for hostel and PG enquiries in Indore, customer support, hostel listing enquiries, and business collaborations.",
  alternates: {
    canonical: "/contact",
  },
};

export default function ContactPage() {
  const whatsappHref = `https://wa.me/${SITE_CONFIG.contact.whatsapp}?text=${encodeURIComponent(
    "Hello AskEase, I am looking for hostel/PG accommodation in Indore."
  )}`;

  return (
    <div className="bg-white">
      <section className="border-b border-slate-200/80 bg-slate-50/60 py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#1D4ED8]">
            Contact Us
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Hostel Discovery Support in Indore
          </h1>
          <p className="mt-3 max-w-2xl text-sm text-slate-600 sm:text-base">
            Have a question about finding a hostel or PG in Indore, listing a
            property, or collaborating with AskEase? Reach out below.
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <Suspense fallback={<div className="h-96 animate-pulse rounded-2xl bg-slate-100" />}>
              <ContactFormClient />
            </Suspense>
          </div>

          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-2xl border border-slate-200/80 bg-white p-6">
              <h2 className="text-base font-bold text-slate-900">
                Direct Support Channels
              </h2>
              <div className="mt-4 space-y-3 text-sm text-slate-600">
                <p className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4 text-[#1D4ED8]" aria-hidden="true" />
                  <span>{SITE_CONFIG.contact.email}</span>
                </p>
                <p className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 text-[#1D4ED8]" aria-hidden="true" />
                  <span>{SITE_CONFIG.contact.phone} (Placeholder)</span>
                </p>
                <p className="flex items-center gap-2.5">
                  <MapPin className="h-4 w-4 text-[#1D4ED8]" aria-hidden="true" />
                  <span>Indore, Madhya Pradesh, India</span>
                </p>
              </div>

              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-700"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Enquire on WhatsApp
              </a>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-1">
              <div className="rounded-xl border border-slate-200/80 p-5">
                <h3 className="flex items-center gap-2 text-sm font-semibold text-slate-900">
                  <Headphones className="h-4 w-4 text-[#1D4ED8]" aria-hidden="true" />
                  Accommodation &amp; Customer Support
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                  Guidance for students, working professionals, and parents
                  searching across Vijay Nagar, Bhawarkuan, Palasia, and Rau.
                </p>
              </div>

              <div className="rounded-xl border border-slate-200/80 p-5">
                <h3 className="flex items-center gap-2 text-sm font-semibold text-slate-900">
                  <Building2 className="h-4 w-4 text-[#1D4ED8]" aria-hidden="true" />
                  Hostel Listings &amp; Collaborations
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                  Hostel operators and institutional partners in Indore can
                  register interest ahead of the {SITE_CONFIG.launchDate} launch.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
