"use client";

import { RiseIn } from "@/components/MotionPrimitives";
import { FileSpreadsheet, FileWarning, MessageSquareWarning, ArrowRight, CheckCircle2, Sparkles } from "lucide-react";

/**
 * Problem Section Visual: Disconnected records, paperwork, scattered spreadsheets, and manual operations.
 */
export function ProblemChaosVisual() {
  return (
    <RiseIn className="mt-10">
      <div className="relative mx-auto max-w-4xl overflow-hidden rounded-2xl border border-[#E5E7EB] bg-gradient-to-br from-[#F8FAFC] via-white to-[#F6FAFD] p-6 sm:p-8">
        {/* Subtle disconnected dashed SVG lines */}
        <svg
          aria-hidden="true"
          viewBox="0 0 800 180"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-45"
          fill="none"
        >
          <path d="M120 50 L 290 115" stroke="#94A3B8" strokeWidth="1.5" strokeDasharray="5 5" />
          <path d="M400 35 L 540 120" stroke="#94A3B8" strokeWidth="1.5" strokeDasharray="5 5" />
          <path d="M670 45 L 490 130" stroke="#EF4444" strokeOpacity="0.35" strokeWidth="1.5" strokeDasharray="4 4" />
          <circle cx="290" cy="115" r="4" fill="#94A3B8" />
          <circle cx="540" cy="120" r="4" fill="#EF4444" fillOpacity="0.5" />
        </svg>

        <div className="relative z-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {/* Card 1: Scattered Spreadsheets */}
          <div className="-rotate-1 rounded-xl border border-[#E5E7EB] bg-white p-4 shadow-xs">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0A192F]">
                <FileSpreadsheet className="h-4 w-4 text-[#64748B]" aria-hidden="true" />
                Rent_Sheet_Final_v4.xlsx
              </span>
              <span className="rounded bg-[#FEF2F2] px-1.5 py-0.5 text-[10px] font-medium text-[#DC2626]">
                Outdated
              </span>
            </div>
            <div className="mt-3 space-y-1.5">
              <div className="h-2 w-full rounded bg-[#F1F5F9]" />
              <div className="h-2 w-4/5 rounded bg-[#F1F5F9]" />
              <div className="h-2 w-3/5 rounded bg-[#FEE2E2]" />
            </div>
          </div>

          {/* Card 2: Disconnected Messages */}
          <div className="rotate-1 rounded-xl border border-[#E5E7EB] bg-white p-4 shadow-xs">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0A192F]">
                <MessageSquareWarning className="h-4 w-4 text-[#D97706]" aria-hidden="true" />
                Unassigned Requests
              </span>
              <span className="rounded bg-[#FFFBEB] px-1.5 py-0.5 text-[10px] font-medium text-[#D97706]">
                14 Unread
              </span>
            </div>
            <div className="mt-3 space-y-1.5 text-[11px] text-[#64748B]">
              <p className="truncate rounded bg-[#F8FAFC] px-2 py-1">&ldquo;Room 204 AC leak — sent 3 days ago&rdquo;</p>
              <p className="truncate rounded bg-[#F8FAFC] px-2 py-1">&ldquo;Payment screenshot lost in chat&rdquo;</p>
            </div>
          </div>

          {/* Card 3: Paperwork & Missing Records */}
          <div className="-rotate-1 rounded-xl border border-[#E5E7EB] bg-white p-4 shadow-xs">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0A192F]">
                <FileWarning className="h-4 w-4 text-[#64748B]" aria-hidden="true" />
                Physical Registers
              </span>
              <span className="rounded bg-[#F1F5F9] px-1.5 py-0.5 text-[10px] font-medium text-[#64748B]">
                Manual
              </span>
            </div>
            <div className="mt-3 space-y-1.5">
              <div className="flex items-center justify-between text-[11px] text-[#64748B]">
                <span>ID Verification</span>
                <span className="font-medium text-[#DC2626]">Missing</span>
              </div>
              <div className="flex items-center justify-between text-[11px] text-[#64748B]">
                <span>Bed Availability</span>
                <span className="font-medium text-[#D97706]">Unverified</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </RiseIn>
  );
}

/**
 * How It Works Visual: Four-stage connected visual journey.
 */
export function HowItWorksJourneyVisual() {
  const stages = [
    { step: "01", label: "Property Setup", sub: "Blocks, floors & beds" },
    { step: "02", label: "Resident Onboarding", sub: "Profiles & documents" },
    { step: "03", label: "Daily Operations", sub: "Dues & maintenance" },
    { step: "04", label: "Live Insights", sub: "Occupancy & reports" },
  ];

  return (
    <RiseIn className="mt-10">
      <div className="rounded-2xl border border-[#E5E7EB] bg-[#F6FAFD]/70 p-5 sm:p-6">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-4">
          {stages.map((s, idx) => (
            <div key={s.step} className="relative flex items-center gap-3 rounded-xl border border-[#E5E7EB] bg-white p-3.5">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#E0F2FE] text-xs font-bold text-[#2563EB]">
                {s.step}
              </div>
              <div className="min-w-0">
                <p className="truncate text-xs font-bold text-[#0A192F]">{s.label}</p>
                <p className="truncate text-[11px] text-[#64748B]">{s.sub}</p>
              </div>
              {idx < stages.length - 1 && (
                <ArrowRight
                  className="hidden h-4 w-4 shrink-0 text-[#94A3B8] sm:absolute sm:-right-3 sm:z-10 sm:block"
                  aria-hidden="true"
                />
              )}
            </div>
          ))}
        </div>
      </div>
    </RiseIn>
  );
}

/**
 * Comparison Visual: Before (Manual) vs After (AskEase Digital Management).
 */
export function ComparisonBeforeAfterVisual() {
  return (
    <RiseIn className="mt-10">
      <div className="grid grid-cols-1 gap-4 rounded-2xl border border-[#E5E7EB] bg-[#F8FAFC] p-5 sm:grid-cols-2 sm:p-6">
        {/* Before */}
        <div className="rounded-xl border border-[#E5E7EB] bg-white p-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-[#64748B] uppercase tracking-wider">
              Before: Fragmented
            </span>
            <span className="rounded bg-[#FEF2F2] px-2 py-0.5 text-[10px] font-semibold text-[#DC2626]">
              High Friction
            </span>
          </div>
          <div className="mt-3 grid grid-cols-3 gap-2">
            {["Spreadsheets", "Paper Files", "Chat Threads"].map((item) => (
              <div
                key={item}
                className="rounded-lg border border-dashed border-[#CBD5E1] bg-[#F8FAFC] px-2 py-2.5 text-center text-[11px] font-medium text-[#64748B]"
              >
                {item}
              </div>
            ))}
          </div>
        </div>

        {/* After */}
        <div className="rounded-xl border border-[#2563EB]/25 bg-white p-4 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2563EB] uppercase tracking-wider">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              After: AskEase Unified
            </span>
            <span className="rounded bg-[#ECFDF5] px-2 py-0.5 text-[10px] font-semibold text-[#059669]">
              1 Workspace
            </span>
          </div>
          <div className="mt-3 grid grid-cols-3 gap-2">
            {["Live Occupancy", "Auto Ledger", "Ticket Flow"].map((item) => (
              <div
                key={item}
                className="flex items-center justify-center gap-1 rounded-lg bg-[#E0F2FE]/70 px-2 py-2.5 text-center text-[11px] font-semibold text-[#0A192F]"
              >
                <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#2563EB]" aria-hidden="true" />
                <span className="truncate">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </RiseIn>
  );
}
