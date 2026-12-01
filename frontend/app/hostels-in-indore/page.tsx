import { Suspense } from "react";
import type { Metadata } from "next";
import { ExploreHostelsClient } from "@/components/ExploreHostelsClient";

export const metadata: Metadata = {
  title: "Hostels in Indore | Find Boys, Girls & PG Accommodation",
  description:
    "Explore boys hostels, girls hostels, and PG accommodations across Indore. Filter by Vijay Nagar, Bhawarkuan, Palasia, budget, room type, and amenities.",
  alternates: {
    canonical: "/hostels-in-indore",
  },
};

function ListingsSkeleton() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="h-10 w-64 animate-pulse rounded-lg bg-slate-200" />
      <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {[1, 2, 3].map((n) => (
          <div
            key={n}
            className="h-80 animate-pulse rounded-xl border border-slate-200 bg-slate-100"
          />
        ))}
      </div>
    </div>
  );
}

export default function HostelsInIndorePage() {
  return (
    <div className="bg-white">
      <section className="border-b border-slate-200/80 bg-slate-50/60 py-10 sm:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl lg:text-4xl">
            Hostels &amp; PG Accommodations in Indore
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base">
            Filter by Indore locality, monthly budget, gender preference, room
            sharing, and essential amenities.
          </p>
        </div>
      </section>

      <Suspense fallback={<ListingsSkeleton />}>
        <ExploreHostelsClient />
      </Suspense>
    </div>
  );
}
