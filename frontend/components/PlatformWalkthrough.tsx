import Link from "next/link";
import { CheckCircle2, ArrowRight } from "lucide-react";

function DashboardShell({
  title,
  tag,
  children,
}: {
  title: string;
  tag: string;
  children: React.ReactNode;
}) {
  return (
    <div className="overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white shadow-[0_12px_32px_-8px_rgba(16,38,74,0.08)]">
      <div className="flex items-center justify-between border-b border-[#E5E7EB] bg-[#F6F7F9] px-4 py-2.5">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-[#CBD5E1]" />
          <span className="h-2 w-2 rounded-full bg-[#CBD5E1]" />
          <span className="h-2 w-2 rounded-full bg-[#CBD5E1]" />
          <span className="ml-1.5 text-xs font-semibold text-[#10264A]">
            {title}
          </span>
        </div>
        <span className="rounded border border-[#E5E7EB] bg-white px-2 py-0.5 text-[10px] font-medium text-[#64748B]">
          {tag}
        </span>
      </div>
      <div className="p-4 sm:p-5">{children}</div>
    </div>
  );
}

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
              className="rounded-xl border border-[#E5E7EB] bg-[#F6F7F9]/60 p-3"
            >
              <p className="text-xs font-bold text-[#10264A]">{b.name}</p>
              <p className="mt-1 text-[11px] font-semibold text-[#2457A7]">
                {b.occ}
              </p>
              <p className="mt-0.5 text-[10px] text-[#64748B]">{b.tasks}</p>
            </div>
          ))}
        </div>
        <div className="mt-3 rounded-xl border border-[#E5E7EB] bg-white p-3">
          <p className="text-[11px] font-semibold text-[#10264A]">
            Daily Operations Summary
          </p>
          <div className="mt-2 space-y-2 text-xs text-[#64748B]">
            <div className="flex justify-between">
              <span>Check-ins scheduled</span>
              <span className="font-semibold text-[#172033]">3 today</span>
            </div>
            <div className="flex justify-between">
              <span>Pending verifications</span>
              <span className="font-semibold text-[#172033]">2 profiles</span>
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
                  <td className="py-2.5 font-medium text-[#172033]">{r.name}</td>
                  <td className="py-2.5 text-[#64748B]">{r.room}</td>
                  <td className="py-2.5">
                    <span
                      className={`rounded px-2 py-0.5 text-[10px] font-semibold ${
                        r.doc === "Verified"
                          ? "bg-[#EAF1FC] text-[#2457A7]"
                          : "bg-[#F7F3EA] text-[#172033]"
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
          <div className="rounded-xl border border-[#E5E7EB] bg-[#EAF1FC]/50 p-3">
            <p className="text-[11px] text-[#64748B]">Collected This Cycle</p>
            <p className="mt-1 text-base font-bold text-[#10264A]">88% On-Time</p>
          </div>
          <div className="rounded-xl border border-[#E5E7EB] bg-[#F7F3EA]/70 p-3">
            <p className="text-[11px] text-[#64748B]">Pending Follow-ups</p>
            <p className="mt-1 text-base font-bold text-[#10264A]">6 Accounts</p>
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
              <span className="font-medium text-[#172033]">{tx.label}</span>
              <span className="text-[11px] font-semibold text-[#2457A7]">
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
            { room: "201", status: "Full", color: "bg-[#EAF1FC] text-[#2457A7] border-[#2457A7]/20" },
            { room: "202", status: "1 Bed Open", color: "bg-[#F7F3EA] text-[#172033] border-[#E5E7EB]" },
            { room: "203", status: "Full", color: "bg-[#EAF1FC] text-[#2457A7] border-[#2457A7]/20" },
            { room: "204", status: "Full", color: "bg-[#EAF1FC] text-[#2457A7] border-[#2457A7]/20" },
            { room: "205", status: "Available", color: "bg-white text-[#10264A] border-[#E5E7EB]" },
            { room: "206", status: "1 Bed Open", color: "bg-[#F7F3EA] text-[#172033] border-[#E5E7EB]" },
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
                <p className="font-semibold text-[#10264A]">
                  <span className="text-[#64748B]">{t.id}</span> {t.issue}
                </p>
                <p className="mt-0.5 text-[11px] text-[#64748B]">
                  Priority: {t.priority}
                </p>
              </div>
              <span className="rounded-md bg-[#EAF1FC] px-2.5 py-1 text-[11px] font-semibold text-[#2457A7]">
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
          <div className="flex items-end justify-between gap-2 rounded-xl border border-[#E5E7EB] bg-[#F6F7F9]/50 p-4 h-36">
            {[58, 66, 72, 78, 85, 92].map((val, idx) => (
              <div key={idx} className="flex flex-1 flex-col items-center gap-1.5 h-full justify-end">
                <div
                  className="w-full max-w-[28px] rounded-t-md bg-[#2457A7]"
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
          <h2 className="text-3xl font-bold tracking-tight text-[#10264A] sm:text-4xl">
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
              <div
                className={`lg:col-span-5 ${
                  feature.reverse ? "lg:order-2" : "lg:order-1"
                }`}
              >
                <div className="inline-flex items-center gap-2.5 text-xs font-semibold tracking-wider text-[#2457A7] uppercase">
                  <span className="rounded bg-[#EAF1FC] px-2 py-0.5 text-[#2457A7]">
                    {feature.number}
                  </span>
                  <span>{feature.category}</span>
                </div>

                <h3 className="mt-4 text-2xl font-bold tracking-tight text-[#10264A] sm:text-3xl">
                  {feature.headline}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-[#64748B] sm:text-base">
                  {feature.description}
                </p>

                <ul className="mt-6 space-y-2.5">
                  {feature.benefits.map((benefit) => (
                    <li
                      key={benefit}
                      className="flex items-center gap-2.5 text-sm font-medium text-[#172033]"
                    >
                      <CheckCircle2
                        className="h-4 w-4 shrink-0 text-[#2457A7]"
                        aria-hidden="true"
                      />
                      {benefit}
                    </li>
                  ))}
                </ul>

                <div className="mt-7">
                  <Link
                    href="/contact?intent=demo"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2457A7] hover:text-[#10264A]"
                  >
                    See {feature.category} in action
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>

              <div
                className={`lg:col-span-7 ${
                  feature.reverse ? "lg:order-1" : "lg:order-2"
                }`}
              >
                {feature.visual}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
