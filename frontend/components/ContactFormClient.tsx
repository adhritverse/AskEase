"use client";

import { useState, FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, Send } from "lucide-react";
import { INDORE_LOCALITIES } from "@/data/indore";
import { trackEvent } from "@/lib/analytics";

export function ContactFormClient() {
  const searchParams = useSearchParams();
  const initialLocality = searchParams.get("locality") || "";

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [locality, setLocality] = useState(initialLocality);
  const [requirement, setRequirement] = useState("Boys Hostel");
  const [budget, setBudget] = useState("");
  const [message, setMessage] = useState("");
  const [consent, setConsent] = useState(false);
  const [honeypot, setHoneypot] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError("");

    // Basic spam honeypot check
    if (honeypot) {
      setSubmitted(true);
      return;
    }

    if (!fullName.trim()) {
      setError("Please enter your full name.");
      return;
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }
    if (!phone.trim() || phone.replace(/\D/g, "").length < 10) {
      setError("Please enter a valid 10-digit phone number.");
      return;
    }
    if (!consent) {
      setError("Please accept the privacy consent to submit your enquiry.");
      return;
    }

    trackEvent("contact_form_submitted", {
      locality: locality || "unspecified",
      requirement,
    });
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-8 text-center">
        <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-600" aria-hidden="true" />
        <h2 className="mt-4 text-xl font-bold text-slate-900">
          Enquiry Received
        </h2>
        <p className="mt-2 text-sm text-slate-600">
          Thank you for reaching out to AskEase. Note: live backend submission
          integration is scheduled for launch; our team will respond via the
          configured contact channel once connected.
        </p>
        <button
          type="button"
          onClick={() => {
            setSubmitted(false);
            setFullName("");
            setEmail("");
            setPhone("");
            setMessage("");
          }}
          className="mt-5 rounded-lg bg-[#18181B] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1E40AF]"
        >
          Send Another Enquiry
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="space-y-4 rounded-2xl border border-slate-200/80 bg-white p-6 shadow-[0_8px_30px_rgb(0,0,0,0.03)] sm:p-8"
    >
      {/* Honeypot field for spam protection */}
      <input
        type="text"
        name="company_website"
        value={honeypot}
        onChange={(e) => setHoneypot(e.target.value)}
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden="true"
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600">
            Full Name *
          </label>
          <input
            type="text"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Your full name"
            className="mt-1.5 w-full rounded-lg border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#18181B] focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600">
            Email Address *
          </label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="mt-1.5 w-full rounded-lg border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#18181B] focus:outline-none"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600">
            Phone Number *
          </label>
          <input
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 98765 43210"
            className="mt-1.5 w-full rounded-lg border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#18181B] focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600">
            Preferred Locality in Indore
          </label>
          <select
            value={locality}
            onChange={(e) => setLocality(e.target.value)}
            className="mt-1.5 w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#18181B] focus:outline-none"
          >
            <option value="">Select Locality</option>
            {INDORE_LOCALITIES.map((loc) => (
              <option key={loc.slug} value={loc.slug}>
                {loc.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600">
            Accommodation Requirement
          </label>
          <select
            value={requirement}
            onChange={(e) => setRequirement(e.target.value)}
            className="mt-1.5 w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#18181B] focus:outline-none"
          >
            <option value="Boys Hostel">Boys&apos; Hostel</option>
            <option value="Girls Hostel">Girls&apos; Hostel</option>
            <option value="PG Accommodation">PG Accommodation</option>
            <option value="Co-living">Co-living</option>
            <option value="Hostel Listing Enquiry">Hostel Listing Enquiry</option>
            <option value="Business Collaboration">Business Collaboration</option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600">
            Monthly Budget (₹)
          </label>
          <input
            type="text"
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
            placeholder="e.g. ₹6,000 – ₹9,000"
            className="mt-1.5 w-full rounded-lg border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#18181B] focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600">
          Message
        </label>
        <textarea
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us about your preferred move-in date, room sharing, or food requirements..."
          className="mt-1.5 w-full rounded-lg border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#18181B] focus:outline-none"
        />
      </div>

      <label className="flex items-start gap-2.5 text-xs text-slate-600">
        <input
          type="checkbox"
          checked={consent}
          onChange={(e) => setConsent(e.target.checked)}
          className="mt-0.5 h-4 w-4 rounded border-slate-300 text-[#18181B] focus:ring-[#18181B]"
        />
        <span>
          I consent to AskEase using these details to respond to my accommodation
          or partnership enquiry.
        </span>
      </label>

      {error && (
        <p role="alert" className="text-xs font-medium text-rose-600">
          {error}
        </p>
      )}

      <button
        type="submit"
        className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#18181B] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1E40AF] sm:w-auto"
      >
        <Send className="h-4 w-4" aria-hidden="true" />
        Submit Enquiry
      </button>
    </form>
  );
}
