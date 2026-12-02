"use client";

export function SceneLoader({
  label = "Loading interactive 3D view...",
  heightClass = "h-[360px] sm:h-[420px]",
}: {
  label?: string;
  heightClass?: string;
}) {
  return (
    <div
      className={`flex w-full items-center justify-center rounded-2xl border border-[#E5E7EB] bg-gradient-to-br from-[#FFFFFF] via-[#FAF8F5] to-[#EAF1FC]/60 ${heightClass}`}
      role="status"
      aria-label={label}
    >
      <div className="flex flex-col items-center gap-3 px-4 text-center">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-[#2457A7]/25 border-t-[#2457A7]" />
        <p className="text-xs font-medium text-[#64748B]">{label}</p>
      </div>
    </div>
  );
}
