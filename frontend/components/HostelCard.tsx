"use client";

import Image from "next/image";
import Link from "next/link";
import { Bookmark } from "lucide-react";
import type { HostelListing } from "@/lib/types";

interface HostelCardProps {
  hostel: HostelListing;
  isShortlisted?: boolean;
  onToggleShortlist?: (id: string) => void;
  onViewDetails?: (hostel: HostelListing) => void;
}

export function HostelCard({
  hostel,
  isShortlisted = false,
  onToggleShortlist,
  onViewDetails,
}: HostelCardProps) {
  const cardContent = (
    <figure className="group relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-slate-200/80 bg-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_38px_rgb(0,0,0,0.09)]">
      <Image
        src={hostel.image}
        alt={hostel.imageAlt}
        fill
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
      />

      {/* Subtle bottom gradient for minimal 2% text readability */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-slate-950/75 via-slate-950/25 to-transparent"
        aria-hidden="true"
      />

      {/* Minimal 2% visible text */}
      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-3.5 text-white">
        <span className="truncate text-sm font-semibold tracking-tight">
          {hostel.locality}
        </span>
        <span className="shrink-0 text-xs font-medium text-white/95">
          ₹{hostel.monthlyRent.toLocaleString("en-IN")}/mo
        </span>
      </div>

      {/* SEO-friendly crawlable summary */}
      <figcaption className="sr-only">
        {hostel.name} in {hostel.locality}, Indore. Category: {hostel.category}.
        Room types: {hostel.roomTypes.join(", ")}. Monthly rent: ₹
        {hostel.monthlyRent.toLocaleString("en-IN")}. Amenities:{" "}
        {hostel.amenities.join(", ")}. {hostel.description}
      </figcaption>
    </figure>
  );

  return (
    <article className="relative">
      {onToggleShortlist && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onToggleShortlist(hostel.id);
          }}
          aria-label={
            isShortlisted
              ? `Remove ${hostel.name} from shortlist`
              : `Shortlist ${hostel.name}`
          }
          aria-pressed={isShortlisted}
          className={`absolute right-3 top-3 z-10 rounded-lg p-2 shadow-sm transition-colors ${
            isShortlisted
              ? "bg-[#1D4ED8] text-white"
              : "bg-white/90 text-slate-700 hover:bg-white"
          }`}
        >
          <Bookmark className="h-4 w-4" aria-hidden="true" />
        </button>
      )}

      {onViewDetails ? (
        <button
          type="button"
          onClick={() => onViewDetails(hostel)}
          aria-label={`View details for ${hostel.name} in ${hostel.locality}`}
          className="block w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] rounded-xl"
        >
          {cardContent}
        </button>
      ) : (
        <Link
          href={`/hostels-in-indore?location=${hostel.localitySlug}`}
          aria-label={`View details for ${hostel.name} in ${hostel.locality}`}
          className="block w-full focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] rounded-xl"
        >
          {cardContent}
        </Link>
      )}
    </article>
  );
}
