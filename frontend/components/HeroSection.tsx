import Link from "next/link";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  CreditCard,
  LayoutDashboard,
  Users,
  Wrench,
  BarChart3,
  BedDouble,
} from "lucide-react";

export default function HeroSection() {
  return (
    <section className="border-b border-[#E5E7EB] bg-white">
      <div className="mx-auto max-w-[1240px] px-4 pt-12 pb-16 sm:px-6 sm:pt-16 sm:pb-20 lg:px-8">
        {/* Centered SaaS Hero Copy */}
        <div className="mx-auto max-w-3xl text-center">
          <p className="inline-flex items-center rounded-md border border-[#E5E7EB] bg-[#EAF1FC] px-3 py-1 text-[11px] font-semibold tracking-widest text-[#2457A7] uppercase">
            The Smarter Way to Manage Accommodation
          </p>

          <h1 className="mt-5 text-3xl font-bold tracking-tight text-[#10264A] sm:text-5xl lg:text-[54px] lg:leading-[1.08]">
            Run Your Accommodation Business.{" "}
            <span className="text-[#2457A7]">Not Your Paperwork.</span>
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[#64748B] sm:text-lg">
            From resident onboarding to everyday operations, bring everything
            together in one intelligent platform designed to make accommodation
            management simpler.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
            <Link
              href="/contact?intent=demo"
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#2457A7] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#10264A] sm:w-auto"
            >
              Book a Free Demo
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="#platform"
              className="inline-flex w-full items-center justify-center rounded-lg border border-[#E5E7EB] bg-white px-6 py-3 text-sm font-semibold text-[#172033] transition-colors hover:bg-[#F6F7F9] sm:w-auto"
            >
              Explore the Platform
            </Link>
          </div>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-medium text-[#64748B]">
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-[#2457A7]" aria-hidden="true" />
              Simplified Operations
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-[#2457A7]" aria-hidden="true" />
              Connected Management
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-[#2457A7]" aria-hidden="true" />
              Better Visibility
            </span>
          </div>
        </div>

        {/* Large-Scale Product Dashboard Preview (Illustrative Demo Data) */}
        <div className="mt-12 rounded-2xl border border-[#E5E7EB] bg-white shadow-[0_20px_50px_-12px_rgba(16,38,74,0.1)] overflow-hidden">
          {/* Top Application Bar */}
          <div className="flex items-center justify-between border-b border-[#E5E7EB] bg-[#F6F7F9] px-4 py-2.5 sm:px-6">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-[#CBD5E1]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#CBD5E1]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#CBD5E1]" />
              <span className="ml-2 text-xs font-semibold text-[#10264A]">
                AskEase Operations Workspace
              </span>
            </div>
            <span className="rounded bg-white px-2 py-0.5 text-[11px] font-medium text-[#64748B] border border-[#E5E7EB]">
              Illustrative Demo Preview
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Compact Sidebar */}
            <aside className="border-b border-[#E5E7EB] bg-white p-4 lg:col-span-3 lg:border-r lg:border-b-0">
              <p className="px-2.5 text-[11px] font-semibold tracking-wider text-[#64748B] uppercase">
                Management
              </p>
              <nav aria-label="Demo workspace navigation" className="mt-2.5 flex gap-1 overflow-x-auto lg:flex-col">
                {[
                  { label: "Overview", icon: LayoutDashboard, active: true },
                  { label: "Properties", icon: Building2, active: false },
                  { label: "Residents", icon: Users, active: false },
                  { label: "Rooms & Beds", icon: BedDouble, active: false },
                  { label: "Payments", icon: CreditCard, active: false },
                  { label: "Maintenance", icon: Wrench, active: false },
                  { label: "Analytics", icon: BarChart3, active: false },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.label}
                      className={`flex items-center gap-2.5 rounded-lg px-3 py-2 text-xs whitespace-nowrap ${
                        item.active
                          ? "bg-[#EAF1FC] font-semibold text-[#2457A7]"
                          : "font-medium text-[#64748B]"
                      }`}
                    >
                      <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{item.label}</span>
                    </div>
                  );
                })}
              </nav>
            </aside>

            {/* Main Dashboard Canvas */}
            <div className="bg-[#F6F7F9]/50 p-4 sm:p-6 lg:col-span-9">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h2 className="text-sm font-bold text-[#10264A] sm:text-base">
                    Operational Overview
                  </h2>
                  <p className="text-xs text-[#64748B]">
                    Sample multi-property summary (illustrative data)
                  </p>
                </div>
                <span className="rounded-lg border border-[#E5E7EB] bg-white px-3 py-1.5 text-xs font-medium text-[#172033]">
                  All Properties
                </span>
              </div>

              {/* Summary Metric Cards */}
              <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {[
                  { label: "Occupancy Rate", value: "92%", note: "Demo metric" },
                  { label: "Active Residents", value: "184", note: "Across 3 blocks" },
                  { label: "Payments Collected", value: "88%", note: "Current cycle" },
                  { label: "Open Requests", value: "4", note: "2 in progress" },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-xl border border-[#E5E7EB] bg-white p-3.5"
                  >
                    <p className="text-[11px] font-medium text-[#64748B]">
                      {stat.label}
                    </p>
                    <p className="mt-1 text-lg font-bold text-[#10264A] sm:text-xl">
                      {stat.value}
                    </p>
                    <p className="mt-0.5 text-[11px] text-[#3976C9]">
                      {stat.note}
                    </p>
                  </div>
                ))}
              </div>

              {/* Lower Panels: Payment Status & Maintenance Requests */}
              <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
                <div className="rounded-xl border border-[#E5E7EB] bg-white p-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xs font-semibold text-[#10264A]">
                      Recent Payment Activity
                    </h3>
                    <span className="text-[11px] font-medium text-[#2457A7]">
                      Sample Records
                    </span>
                  </div>
                  <div className="mt-3 space-y-2.5 text-xs">
                    {[
                      { name: "Resident A • Room 204", status: "Paid", badge: "bg-[#EAF1FC] text-[#2457A7]" },
                      { name: "Resident B • Room 108", status: "Pending", badge: "bg-[#F7F3EA] text-[#172033]" },
                      { name: "Resident C • Room 312", status: "Paid", badge: "bg-[#EAF1FC] text-[#2457A7]" },
                    ].map((row) => (
                      <div
                        key={row.name}
                        className="flex items-center justify-between border-b border-[#E5E7EB]/70 pb-2 last:border-0 last:pb-0"
                      >
                        <span className="font-medium text-[#172033]">
                          {row.name}
                        </span>
                        <span
                          className={`rounded-md px-2 py-0.5 text-[11px] font-semibold ${row.badge}`}
                        >
                          {row.status}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-xl border border-[#E5E7EB] bg-white p-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xs font-semibold text-[#10264A]">
                      Maintenance &amp; Support
                    </h3>
                    <span className="text-[11px] font-medium text-[#64748B]">
                      Workflow Preview
                    </span>
                  </div>
                  <div className="mt-3 space-y-2.5 text-xs">
                    {[
                      { title: "Wi-Fi Router Check • Floor 2", status: "In Progress" },
                      { title: "Plumbing Inspection • Room 105", status: "Assigned" },
                      { title: "AC Filter Service • Block B", status: "Resolved" },
                    ].map((ticket) => (
                      <div
                        key={ticket.title}
                        className="flex items-center justify-between border-b border-[#E5E7EB]/70 pb-2 last:border-0 last:pb-0"
                      >
                        <span className="font-medium text-[#172033]">
                          {ticket.title}
                        </span>
                        <span className="rounded-md border border-[#E5E7EB] bg-[#F6F7F9] px-2 py-0.5 text-[11px] font-medium text-[#64748B]">
                          {ticket.status}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
