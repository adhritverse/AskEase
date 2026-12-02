"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { X, MapPin, ArrowRight } from "lucide-react";
import type { LocalityInfo } from "@/lib/types";

export function LocationCard({ locality }: { locality: LocalityInfo }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <article className="relative">
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label={`View hostels and details for ${locality.name}, Indore`}
          className="block w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#18181B] rounded-xl"
        >
          <figure className="group relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-slate-200/80 bg-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_38px_rgb(0,0,0,0.09)]">
            <Image
              src={locality.image}
              alt={locality.imageAlt}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />
            <div
              className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-slate-950/75 via-slate-950/20 to-transparent"
              aria-hidden="true"
            />
            <div className="absolute inset-x-0 bottom-0 p-3.5 text-white">
              <h3 className="truncate text-sm font-semibold tracking-tight">
                {locality.name}
              </h3>
            </div>
            <figcaption className="sr-only">
              Hostels and PG accommodations in {locality.name}, Indore.{" "}
              {locality.shortDescription}
            </figcaption>
          </figure>
        </button>
      </article>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby={`loc-title-${locality.slug}`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs"
          onClick={() => setOpen(false)}
        >
          <div
            className="w-full max-w-lg overflow-hidden rounded-2xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/9] w-full bg-slate-100">
              <Image
                src={locality.image}
                alt={locality.imageAlt}
                fill
                sizes="(max-width: 640px) 100vw, 512px"
                className="object-cover"
              />
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close locality details"
                className="absolute right-3 top-3 rounded-lg bg-white/95 p-1.5 text-slate-700 shadow-sm hover:bg-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="p-6">
              <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#18181B]">
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                Indore, Madhya Pradesh
              </p>
              <h3
                id={`loc-title-${locality.slug}`}
                className="mt-1.5 text-xl font-bold text-slate-900"
              >
                Hostels &amp; PGs in {locality.name}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                {locality.overview || locality.shortDescription}
              </p>
              {locality.suitability && (
                <p className="mt-2 text-xs leading-relaxed text-slate-500">
                  {locality.suitability}
                </p>
              )}

              <div className="mt-6 flex items-center justify-between gap-3 border-t border-slate-100 pt-4">
                <Link
                  href={`/hostel-locations-indore#${locality.slug}`}
                  onClick={() => setOpen(false)}
                  className="text-xs font-semibold text-slate-600 hover:text-[#18181B]"
                >
                  Read Locality Guide
                </Link>
                <Link
                  href={`/hostels-in-indore?location=${locality.slug}`}
                  onClick={() => setOpen(false)}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#18181B] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#1E40AF]"
                >
                  Explore Hostels
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
