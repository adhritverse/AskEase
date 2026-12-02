import Link from "next/link";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { RiseIn, StaggerGroup, StaggerItem } from "@/components/MotionPrimitives";
import { DashboardShell } from "@/components/DashboardSystem";

const FEATURES = [
  {
    number: "01",
    category: "Centralized Management",
    headline: "Every Property. One Clear Overview.",
    description:
      "Get a unified view of your accommodation operations. Understand property activity, occupancy, pending tasks and performance without switching between multiple systems.",
    benefits: [
      "Centralized property information",
      "Consolidated operational overview",
      "Easier monitoring across locations",
    ],
    reverse: false,
    visual: (
      <DashboardShell title="Multi-Property Overview" tag="Sample Workspace">
        <div className="grid grid-cols-3 gap-2.5">
          {[
            { name: "Block A", occ: "94% Occupied", tasks: "1 open task" },
            { name: "Block B", occ: "89% Occupied", tasks: "2 open tasks" },
            { name: "Annex C", occ: "91% Occupied", tasks: "All clear" },
          ].map((b) => (
            <div
              key={b.name}
              className="rounded-xl border border-[#E5E7EB] bg-[#FCFBF9]/60 p-3"
            >
              <p className="text-xs font-bold text-[#3F3F46]">{b.name}</p>
              <p className="mt-1 text-[11px] font-semibold text-[#52525B]">
                {b.occ}
              </p>
              <p className="mt-0.5 text-[10px] text-[#64748B]">{b.tasks}</p>
            </div>
          ))}
        </div>
        <div className="mt-3 rounded-xl border border-[#E5E7EB] bg-white p-3">
          <p className="text-[11px] font-semibold text-[#3F3F46]">
            Daily Operations Summary
          </p>
          <div className="mt-2 space-y-2 text-xs text-[#64748B]">
            <div className="flex justify-between">
              <span>Check-ins scheduled</span>
              <span className="font-semibold text-[#1E293B]">3 today</span>
            </div>
            <div className="flex justify-between">
              <span>Pending verifications</span>
              <span className="font-semibold text-[#1E293B]">2 profiles</span>
            </div>
          </div>
        </div>
      </DashboardShell>
    ),
  },
  {
    number: "02",
    category: "Resident Management",
    headline: "Make Every Resident Interaction Simpler.",
    description:
      "Keep resident profiles, room assignments, documents and important information organized in a connected management experience.",
    benefits: [
      "Organized resident profiles",
      "Simplified onboarding",
      "Easily accessible records",
    ],
    reverse: true,
    visual: (
      <DashboardShell title="Resident Directory" tag="Demo Records">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-[#E5E7EB] text-[11px] text-[#64748B]">
                <th className="pb-2 font-medium">Resident</th>
                <th className="pb-2 font-medium">Room</th>
                <th className="pb-2 font-medium">Documents</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5E7EB]/70">
              {[
                { name: "Resident Profile 01", room: "Room 201", doc: "Verified" },
                { name: "Resident Profile 02", room: "Room 104", doc: "Verified" },
                { name: "Resident Profile 03", room: "Room 308", doc: "Pending" },
              ].map((r) => (
                <tr key={r.name}>
                  <td className="py-2.5 font-medium text-[#1E293B]">{r.name}</td>
                  <td className="py-2.5 text-[#64748B]">{r.room}</td>
                  <td className="py-2.5">
                    <span
                      className={`rounded px-2 py-0.5 text-[10px] font-semibold ${
                        r.doc === "Verified"
                          ? "bg-[#E0F2FE] text-[#52525B]"
                          : "bg-[#FCFBF9] text-[#1E293B]"
                      }`}
                    >
                      {r.doc}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </DashboardShell>
    ),
  },
  {
    number: "03",
    category: "Payment & Financial Tracking",
    headline: "Bring Financial Clarity to Everyday Operations.",
    description:
      "Keep track of payment records, pending dues, expenses and financial activity with a clearer and more organized workflow.",
    benefits: [
      "Payment status overview",
      "Pending payment tracking",
      "Financial summaries and reports",
    ],
    reverse: false,
    visual: (
      <DashboardShell title="Financial Ledger" tag="Illustrative Data">
        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-xl border border-[#E5E7EB] bg-[#E0F2FE]/50 p-3">
            <p className="text-[11px] text-[#64748B]">Collected This Cycle</p>
            <p className="mt-1 text-base font-bold text-[#3F3F46]">88% On-Time</p>
          </div>
          <div className="rounded-xl border border-[#E5E7EB] bg-[#FCFBF9]/70 p-3">
            <p className="text-[11px] text-[#64748B]">Pending Follow-ups</p>
            <p className="mt-1 text-base font-bold text-[#3F3F46]">6 Accounts</p>
          </div>
        </div>
        <div className="mt-3 space-y-2 text-xs">
          {[
            { label: "Monthly Rent • Room 204", status: "Settled" },
            { label: "Utility Expense • Block A", status: "Recorded" },
            { label: "Monthly Rent • Room 112", status: "Due" },
          ].map((tx) => (
            <div
              key={tx.label}
              className="flex items-center justify-between rounded-lg border border-[#E5E7EB] px-3 py-2"
            >
              <span className="font-medium text-[#1E293B]">{tx.label}</span>
              <span className="text-[11px] font-semibold text-[#52525B]">
                {tx.status}
              </span>
            </div>
          ))}
        </div>
      </DashboardShell>
    ),
  },
  {
    number: "04",
    category: "Room & Occupancy Management",
    headline: "Know What's Happening Across Every Room.",
    description:
      "Get better visibility into room assignments, occupancy status, availability and upcoming changes.",
    benefits: [
      "Organized room information",
      "Occupancy status visibility",
      "Easier room allocation",
    ],
    reverse: true,
    visual: (
      <DashboardShell title="Room & Bed Matrix" tag="Floor 02 Preview">
        <div className="grid grid-cols-3 gap-2.5 text-xs">
          {[
            { room: "201", status: "Full", color: "bg-[#E0F2FE] text-[#52525B] border-[#52525B]/20" },
            { room: "202", status: "1 Bed Open", color: "bg-[#FCFBF9] text-[#1E293B] border-[#E5E7EB]" },
            { room: "203", status: "Full", color: "bg-[#E0F2FE] text-[#52525B] border-[#52525B]/20" },
            { room: "204", status: "Full", color: "bg-[#E0F2FE] text-[#52525B] border-[#52525B]/20" },
            { room: "205", status: "Available", color: "bg-white text-[#3F3F46] border-[#E5E7EB]" },
            { room: "206", status: "1 Bed Open", color: "bg-[#FCFBF9] text-[#1E293B] border-[#E5E7EB]" },
          ].map((cell) => (
            <div
              key={cell.room}
              className={`rounded-xl border p-3 ${cell.color}`}
            >
              <p className="font-bold">Room {cell.room}</p>
              <p className="mt-1 text-[11px] font-medium">{cell.status}</p>
            </div>
          ))}
        </div>
      </DashboardShell>
    ),
  },
  {
    number: "05",
    category: "Complaints & Maintenance",
    headline: "Every Issue Deserves a Clear Resolution.",
    description:
      "Bring maintenance requests and resident complaints into one organized workflow so teams can assign, track and resolve issues efficiently.",
    benefits: [
      "Organized complaint records",
      "Priority-based tracking",
      "Resolution status visibility",
    ],
    reverse: false,
    visual: (
      <DashboardShell title="Maintenance Tickets" tag="Workflow View">
        <div className="space-y-2.5 text-xs">
          {[
            { id: "#TK-104", issue: "Electrical socket check • Room 202", priority: "High", state: "In Progress" },
            { id: "#TK-105", issue: "Water purifier filter • Floor 1", priority: "Medium", state: "Assigned" },
            { id: "#TK-106", issue: "Door latch adjustment • Room 305", priority: "Low", state: "Resolved" },
          ].map((t) => (
            <div
              key={t.id}
              className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#E5E7EB] p-3"
            >
              <div>
                <p className="font-semibold text-[#3F3F46]">
                  <span className="text-[#64748B]">{t.id}</span> {t.issue}
                </p>
                <p className="mt-0.5 text-[11px] text-[#64748B]">
                  Priority: {t.priority}
                </p>
              </div>
              <span className="rounded-md bg-[#E0F2FE] px-2.5 py-1 text-[11px] font-semibold text-[#52525B]">
                {t.state}
              </span>
            </div>
          ))}
        </div>
      </DashboardShell>
    ),
  },
  {
    number: "06",
    category: "Reports & Analytics",
    headline: "Turn Daily Operations into Better Decisions.",
    description:
      "Understand operational performance through organized reports and meaningful insights.",
    benefits: [
      "Occupancy reporting",
      "Financial summaries",
      "Operational performance insights",
    ],
    reverse: true,
    visual: (
      <DashboardShell title="Operational Analytics" tag="Monthly Trend">
        <div className="space-y-3">
          <div className="flex items-end justify-between gap-2 rounded-xl border border-[#E5E7EB] bg-[#FCFBF9]/50 p-4 h-36">
            {[58, 66, 72, 78, 85, 92].map((val, idx) => (
              <div key={idx} className="flex flex-1 flex-col items-center gap-1.5 h-full justify-end">
                <div
                  className="w-full max-w-[28px] rounded-t-md bg-[#52525B]"
                  style={{ height: `${val}%` }}
                />
                <span className="text-[10px] font-medium text-[#64748B]">
                  M{idx + 1}
                </span>
              </div>
            ))}
          </div>
          <p className="text-[11px] text-[#64748B]">
            Illustrative occupancy &amp; collection trend across reporting periods.
          </p>
        </div>
      </DashboardShell>
    ),
  },
];

export function PlatformWalkthrough() {
  return (
    <section id="platform" className="border-b border-[#E5E7EB] bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-[#3F3F46] sm:text-4xl">
            Everything Works Better When It&apos;s Connected.
          </h2>
          <p className="mt-3 text-base text-[#64748B]">
            One connected platform to simplify everyday accommodation operations.
          </p>
        </div>

        <div className="mt-16 space-y-20">
          {FEATURES.map((feature) => (
            <div
              key={feature.number}
              className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14"
            >
              <RiseIn
                direction={feature.reverse ? "right" : "left"}
                className={`lg:col-span-5 ${
                  feature.reverse ? "lg:order-2" : "lg:order-1"
                }`}
              >
                <div className="inline-flex items-center gap-2.5 text-xs font-semibold tracking-wider text-[#52525B] uppercase">
                  <span className="rounded bg-[#E0F2FE] px-2 py-0.5 text-[#52525B]">
                    {feature.number}
                  </span>
                  <span>{feature.category}</span>
                </div>

                <h3 className="mt-4 max-w-md text-2xl font-bold tracking-tight text-[#3F3F46] sm:text-3xl">
                  {feature.headline}
                </h3>

                <p className="mt-3 max-w-lg text-sm leading-relaxed text-[#64748B] sm:text-base">
                  {feature.description}
                </p>

                <StaggerGroup staggerDelay={0.1} className="mt-6 space-y-2.5">
                  {feature.benefits.map((benefit) => (
                    <StaggerItem key={benefit}>
                      <div className="flex items-center gap-2.5 text-sm font-medium text-[#1E293B]">
                        <CheckCircle2
                          className="h-4 w-4 shrink-0 text-[#52525B]"
                          aria-hidden="true"
                        />
                        {benefit}
                      </div>
                    </StaggerItem>
                  ))}
                </StaggerGroup>

                <div className="mt-7">
                  <Link
                    href="/contact?intent=demo"
                    className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[#52525B] transition-colors duration-200 hover:text-[#3F3F46]"
                  >
                    See {feature.category} in action
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </RiseIn>

              <RiseIn
                direction={feature.reverse ? "left" : "right"}
                delay={0.08}
                className={`lg:col-span-7 ${
                  feature.reverse ? "lg:order-1" : "lg:order-2"
                }`}
              >
                {feature.visual}
              </RiseIn>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
