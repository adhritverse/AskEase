"use client";

import type { ReactNode } from "react";

export function SceneFallback({
  title,
  subtitle,
  children,
  heightClass = "min-h-[340px]",
}: {
  title: string;
  subtitle?: string;
  children?: ReactNode;
  heightClass?: string;
}) {
  return (
    <div
      className={`flex w-full flex-col justify-between rounded-2xl border border-[#E5E7EB] bg-gradient-to-br from-[#FFFFFF] to-[#F6FAFD] p-5 shadow-xs ${heightClass}`}
    >
      <div className="flex items-center justify-between border-b border-[#E5E7EB] pb-3">
        <div>
          <p className="text-xs font-bold text-[#10264A]">{title}</p>
          {subtitle && (
            <p className="mt-0.5 text-[11px] text-[#64748B]">{subtitle}</p>
          )}
        </div>
        <span className="rounded-md bg-[#EAF1FC] px-2 py-0.5 text-[10px] font-semibold text-[#2457A7]">
          Interactive Preview
        </span>
      </div>
      <div className="mt-4 flex-1">{children}</div>
    </div>
  );
}
