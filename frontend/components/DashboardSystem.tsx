import type { ReactNode } from "react";

export type BadgeTone = "blue" | "cream" | "neutral" | "navy";

const BADGE_STYLES: Record<BadgeTone, string> = {
  blue: "bg-[#E0F2FE] text-[#2563EB] border-[#BAE6FD]",
  cream: "bg-[#F6FAFD] text-[#1E293B] border-[#E5E7EB]",
  neutral: "bg-[#F6FAFD] text-[#64748B] border-[#E5E7EB]",
  navy: "bg-[#0A192F] text-white border-[#0A192F]",
};

export function StatusBadge({
  children,
  tone = "blue",
  className = "",
}: {
  children: ReactNode;
  tone?: BadgeTone;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center rounded-md border px-2 py-0.5 text-[11px] font-semibold leading-tight ${BADGE_STYLES[tone]} ${className}`}
    >
      {children}
    </span>
  );
}

export function DashboardShell({
  title,
  tag,
  children,
  className = "",
}: {
  title: string;
  tag: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`overflow-hidden rounded-2xl border border-[#BAE6FD] bg-white shadow-[0_16px_40px_-12px_rgba(16,38,74,0.1)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#0EA5E9]/50 hover:shadow-[0_22px_50px_-12px_rgba(16,38,74,0.14)] ${className}`}
    >
      <div className="flex items-center justify-between border-b border-[#E5E7EB] bg-[#F6FAFD] px-4 py-2.5">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-[#CBD5E1]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#CBD5E1]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#CBD5E1]" />
          <span className="ml-1.5 text-xs font-semibold text-[#0A192F]">
            {title}
          </span>
        </div>
        <span className="rounded-md border border-[#E5E7EB] bg-white px-2 py-0.5 text-[10px] font-medium text-[#64748B]">
          {tag}
        </span>
      </div>
      <div className="p-4 sm:p-5">{children}</div>
    </div>
  );
}

export function DashboardMetricCard({
  label,
  value,
  note,
}: {
  label: string;
  value: string;
  note: string;
}) {
  return (
    <div className="rounded-xl border border-[#E5E7EB] bg-white p-3.5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#BAE6FD] hover:shadow-xs">
      <p className="text-[11px] font-medium text-[#64748B]">{label}</p>
      <p className="mt-1 text-lg font-bold tracking-tight text-[#0A192F] sm:text-xl">
        {value}
      </p>
      <p className="mt-0.5 text-[11px] font-medium text-[#2563EB]">{note}</p>
    </div>
  );
}

export function MiniBarChart({
  data,
  heightClass = "h-16",
}: {
  data: { label: string; value: number; active?: boolean }[];
  heightClass?: string;
}) {
  return (
    <div className={`flex items-end justify-between gap-2 ${heightClass}`}>
      {data.map((bar) => (
        <div key={bar.label} className="flex flex-1 flex-col items-center gap-1.5 h-full justify-end">
          <div className="w-full flex-1 flex items-end">
            <div
              className={`w-full rounded-t-md transition-colors duration-200 ${
                bar.active ? "bg-[#2563EB]" : "bg-[#BAE6FD] hover:bg-[#0EA5E9]"
              }`}
              style={{ height: `${Math.max(18, Math.min(100, bar.value))}%` }}
            />
          </div>
          <span className="text-[10px] font-medium text-[#64748B]">
            {bar.label}
          </span>
        </div>
      ))}
    </div>
  );
}

export function OccupancyMatrix({
  rooms,
}: {
  rooms: { id: string; occupied: boolean }[];
}) {
  return (
    <div className="grid grid-cols-4 gap-2 sm:grid-cols-6">
      {rooms.map((room) => (
        <div
          key={room.id}
          className={`flex flex-col items-center justify-center rounded-lg border py-2 text-[11px] font-semibold transition-colors ${
            room.occupied
              ? "border-[#BAE6FD] bg-[#E0F2FE] text-[#2563EB]"
              : "border-[#E5E7EB] bg-[#F6FAFD] text-[#64748B]"
          }`}
        >
          <span>{room.id}</span>
          <span className="mt-0.5 text-[9px] font-medium opacity-80">
            {room.occupied ? "Occupied" : "Open"}
          </span>
        </div>
      ))}
    </div>
  );
}
