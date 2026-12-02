"use client";

import { useState, useMemo, useEffect } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import {
  Search,
  SlidersHorizontal,
  X,
  Share2,
  Bookmark,
  MapPin,
  CheckCircle2,
} from "lucide-react";
import { DEMO_HOSTELS, INDORE_LOCALITIES } from "@/data/indore";
import type { HostelListing } from "@/lib/types";
import { HostelCard } from "@/components/HostelCard";
import { trackEvent } from "@/lib/analytics";

type SortOption = "relevance" | "price-asc" | "price-desc" | "recent";

export function ExploreHostelsClient() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const [query, setQuery] = useState(searchParams.get("q") || "");
  const [location, setLocation] = useState(searchParams.get("location") || "");
  const [minBudget, setMinBudget] = useState(searchParams.get("minBudget") || "");
  const [maxBudget, setMaxBudget] = useState(searchParams.get("maxBudget") || "");
  const [gender, setGender] = useState(searchParams.get("gender") || "");
  const [roomType, setRoomType] = useState(searchParams.get("roomType") || "");
  const [furnished, setFurnished] = useState(searchParams.get("furnished") === "true");
  const [wifi, setWifi] = useState(searchParams.get("wifi") === "true");
  const [food, setFood] = useState(searchParams.get("food") === "true");
  const [ac, setAc] = useState(searchParams.get("ac") === "true");
  const [laundry, setLaundry] = useState(searchParams.get("laundry") === "true");
  const [parking, setParking] = useState(searchParams.get("parking") === "true");
  const [security, setSecurity] = useState(searchParams.get("security") === "true");
  const [sortBy, setSortBy] = useState<SortOption>("relevance");

  const [shortlistedIds, setShortlistedIds] = useState<string[]>([]);
  const [selectedHostel, setSelectedHostel] = useState<HostelListing | null>(null);
  const [visibleCount, setVisibleCount] = useState(6);
  const [toast, setToast] = useState("");
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  // Sync URL query parameters
  useEffect(() => {
    const params = new URLSearchParams();
    if (query) params.set("q", query);
    if (location) params.set("location", location);
    if (minBudget) params.set("minBudget", minBudget);
    if (maxBudget) params.set("maxBudget", maxBudget);
    if (gender) params.set("gender", gender);
    if (roomType) params.set("roomType", roomType);
    if (furnished) params.set("furnished", "true");
    if (wifi) params.set("wifi", "true");
    if (food) params.set("food", "true");
    if (ac) params.set("ac", "true");
    if (laundry) params.set("laundry", "true");
    if (parking) params.set("parking", "true");
    if (security) params.set("security", "true");

    const qs = params.toString();
    router.replace(qs ? `/hostels-in-indore?${qs}` : "/hostels-in-indore", {
      scroll: false,
    });
  }, [
    query,
    location,
    minBudget,
    maxBudget,
    gender,
    roomType,
    furnished,
    wifi,
    food,
    ac,
    laundry,
    parking,
    security,
    router,
  ]);

  function showToast(message: string) {
    setToast(message);
    setTimeout(() => setToast(""), 2600);
  }

  function clearAllFilters() {
    setQuery("");
    setLocation("");
    setMinBudget("");
    setMaxBudget("");
    setGender("");
    setRoomType("");
    setFurnished(false);
    setWifi(false);
    setFood(false);
    setAc(false);
    setLaundry(false);
    setParking(false);
    setSecurity(false);
    setSortBy("relevance");
  }

  function toggleShortlist(id: string) {
    setShortlistedIds((prev) => {
      const exists = prev.includes(id);
      const next = exists ? prev.filter((item) => item !== id) : [...prev, id];
      trackEvent("hostel_shortlisted", { hostelId: id, shortlisted: !exists });
      showToast(exists ? "Removed from shortlist" : "Saved to shortlist");
      return next;
    });
  }

  function handleViewDetails(hostel: HostelListing) {
    trackEvent("hostel_viewed", { hostelId: hostel.id, locality: hostel.locality });
    setSelectedHostel(hostel);
  }

  async function handleShare(hostel: HostelListing) {
    const shareUrl = `${window.location.origin}/hostels-in-indore?location=${hostel.localitySlug}`;
    if (navigator.share) {
      try {
        await navigator.share({
          title: hostel.name,
          text: `${hostel.name} in ${hostel.locality}, Indore`,
          url: shareUrl,
        });
        return;
      } catch {
        // Fallback to clipboard
      }
    }
    await navigator.clipboard?.writeText(shareUrl);
    showToast("Listing link copied to clipboard");
  }

  const filteredHostels = useMemo(() => {
    const min = minBudget ? Number(minBudget) : 0;
    const max = maxBudget ? Number(maxBudget) : Infinity;
    const q = query.trim().toLowerCase();

    const list = DEMO_HOSTELS.filter((h) => {
      if (
        q &&
        !h.name.toLowerCase().includes(q) &&
        !h.locality.toLowerCase().includes(q) &&
        !h.nearbyLandmark.toLowerCase().includes(q)
      ) {
        return false;
      }
      if (location && h.localitySlug !== location) return false;
      if (h.monthlyRent < min || h.monthlyRent > max) return false;
      if (gender && h.category !== gender) return false;
      if (roomType && !h.roomTypes.includes(roomType as HostelListing["roomTypes"][number])) {
        return false;
      }
      if (furnished && !h.furnished) return false;
      if (wifi && !h.wifi) return false;
      if (food && !h.foodIncluded) return false;
      if (ac && !h.ac) return false;
      if (laundry && !h.laundry) return false;
      if (parking && !h.parking) return false;
      if (security && !h.security) return false;
      return true;
    });

    if (sortBy === "price-asc") {
      return [...list].sort((a, b) => a.monthlyRent - b.monthlyRent);
    }
    if (sortBy === "price-desc") {
      return [...list].sort((a, b) => b.monthlyRent - a.monthlyRent);
    }
    if (sortBy === "recent") {
      return [...list].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
    }
    return list;
  }, [
    query,
    location,
    minBudget,
    maxBudget,
    gender,
    roomType,
    furnished,
    wifi,
    food,
    ac,
    laundry,
    parking,
    security,
    sortBy,
  ]);

  const activeFiltersCount = [
    query,
    location,
    minBudget,
    maxBudget,
    gender,
    roomType,
    furnished,
    wifi,
    food,
    ac,
    laundry,
    parking,
    security,
  ].filter(Boolean).length;

  const filterControls = (
    <div className="space-y-5">
      <div>
        <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500">
          Location in Indore
        </label>
        <select
          value={location}
          onChange={(e) => {
            setLocation(e.target.value);
            trackEvent("filter_applied", { filter: "location", value: e.target.value });
          }}
          className="mt-1.5 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:border-[#18181B] focus:outline-none"
        >
          <option value="">All Indore Locations</option>
          {INDORE_LOCALITIES.map((loc) => (
            <option key={loc.slug} value={loc.slug}>
              {loc.name}
            </option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-2 gap-2.5">
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500">
            Min Budget (₹)
          </label>
          <input
            type="number"
            min={0}
            step={500}
            placeholder="e.g. 4000"
            value={minBudget}
            onChange={(e) => setMinBudget(e.target.value)}
            className="mt-1.5 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:border-[#18181B] focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500">
            Max Budget (₹)
          </label>
          <input
            type="number"
            min={0}
            step={500}
            placeholder="e.g. 10000"
            value={maxBudget}
            onChange={(e) => setMaxBudget(e.target.value)}
            className="mt-1.5 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:border-[#18181B] focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500">
          Gender Preference
        </label>
        <select
          value={gender}
          onChange={(e) => {
            setGender(e.target.value);
            trackEvent("filter_applied", { filter: "gender", value: e.target.value });
          }}
          className="mt-1.5 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:border-[#18181B] focus:outline-none"
        >
          <option value="">Any</option>
          <option value="Boys">Boys</option>
          <option value="Girls">Girls</option>
          <option value="Co-living">Co-living</option>
        </select>
      </div>

      <div>
        <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500">
          Room Type
        </label>
        <select
          value={roomType}
          onChange={(e) => {
            setRoomType(e.target.value);
            trackEvent("filter_applied", { filter: "roomType", value: e.target.value });
          }}
          className="mt-1.5 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:border-[#18181B] focus:outline-none"
        >
          <option value="">Any Room Type</option>
          <option value="Single">Single Occupancy</option>
          <option value="Double">Double Sharing</option>
          <option value="Triple">Triple Sharing</option>
          <option value="PG">PG Accommodation</option>
        </select>
      </div>

      <div>
        <span className="block text-xs font-semibold uppercase tracking-wider text-slate-500">
          Amenities &amp; Facilities
        </span>
        <div className="mt-2.5 space-y-2">
          {[
            { label: "Furnished", checked: furnished, set: setFurnished },
            { label: "Wi-Fi", checked: wifi, set: setWifi },
            { label: "Food Included", checked: food, set: setFood },
            { label: "Air Conditioning (AC)", checked: ac, set: setAc },
            { label: "Laundry", checked: laundry, set: setLaundry },
            { label: "Parking", checked: parking, set: setParking },
            { label: "Security Facilities", checked: security, set: setSecurity },
          ].map((item) => (
            <label
              key={item.label}
              className="flex cursor-pointer items-center gap-2.5 text-sm text-slate-700"
            >
              <input
                type="checkbox"
                checked={item.checked}
                onChange={(e) => item.set(e.target.checked)}
                className="h-4 w-4 rounded border-slate-300 text-[#18181B] focus:ring-[#18181B]"
              />
              {item.label}
            </label>
          ))}
        </div>
      </div>

      {activeFiltersCount > 0 && (
        <button
          type="button"
          onClick={clearAllFilters}
          className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
        >
          Clear All Filters ({activeFiltersCount})
        </button>
      )}
    </div>
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
      {/* Top Search & Sort Bar */}
      <div className="flex flex-col gap-4 border-b border-slate-200 pb-6 md:flex-row md:items-center md:justify-between">
        <div className="relative flex-1 max-w-md">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by locality, hostel name, or landmark..."
            aria-label="Search hostels in Indore"
            className="w-full rounded-lg border border-slate-200 bg-white py-2.5 pl-10 pr-4 text-sm text-slate-900 focus:border-[#18181B] focus:outline-none"
          />
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setMobileFiltersOpen((prev) => !prev)}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-700 lg:hidden"
          >
            <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
            Filters {activeFiltersCount > 0 ? `(${activeFiltersCount})` : ""}
          </button>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortOption)}
            aria-label="Sort hostels"
            className="rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-700 focus:border-[#18181B] focus:outline-none"
          >
            <option value="relevance">Sort: Relevance</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="recent">Recently Added</option>
          </select>
        </div>
      </div>

      {/* Mobile Filters Drawer */}
      {mobileFiltersOpen && (
        <div className="mt-4 rounded-xl border border-slate-200 bg-white p-5 lg:hidden">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-sm font-semibold text-slate-900">Filter Hostels</h2>
            <button
              type="button"
              onClick={() => setMobileFiltersOpen(false)}
              aria-label="Close filters"
              className="rounded-lg p-1 text-slate-500 hover:bg-slate-100"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
          {filterControls}
        </div>
      )}

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Desktop Sidebar Filters */}
        <aside className="hidden lg:col-span-3 lg:block">
          <div className="sticky top-24 rounded-xl border border-slate-200/80 bg-white p-5 shadow-[0_8px_30px_rgb(0,0,0,0.03)]">
            <h2 className="mb-4 text-sm font-semibold text-slate-900">
              Filter Results
            </h2>
            {filterControls}
          </div>
        </aside>

        {/* Results Grid */}
        <div className="lg:col-span-9">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <p className="text-sm text-slate-600">
              Showing{" "}
              <span className="font-semibold text-slate-900">
                {filteredHostels.length}
              </span>{" "}
              demonstration {filteredHostels.length === 1 ? "listing" : "listings"} in
              Indore
            </p>
            {shortlistedIds.length > 0 && (
              <span className="inline-flex items-center gap-1.5 rounded-md bg-[#FAF8F5] px-2.5 py-1 text-xs font-semibold text-[#18181B]">
                <Bookmark className="h-3.5 w-3.5" aria-hidden="true" />
                {shortlistedIds.length} Shortlisted
              </span>
            )}
          </div>

          {filteredHostels.length === 0 ? (
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-10 text-center">
              <h3 className="text-base font-semibold text-slate-900">
                No matching hostels found
              </h3>
              <p className="mt-2 text-sm text-slate-600">
                Try adjusting your budget range, locality, or amenity filters.
              </p>
              <button
                type="button"
                onClick={clearAllFilters}
                className="mt-4 rounded-lg bg-[#18181B] px-4 py-2 text-sm font-semibold text-white hover:bg-[#1E40AF]"
              >
                Clear Filters
              </button>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                {filteredHostels.slice(0, visibleCount).map((hostel) => (
                  <HostelCard
                    key={hostel.id}
                    hostel={hostel}
                    isShortlisted={shortlistedIds.includes(hostel.id)}
                    onToggleShortlist={toggleShortlist}
                    onViewDetails={handleViewDetails}
                  />
                ))}
              </div>

              {visibleCount < filteredHostels.length && (
                <div className="mt-8 text-center">
                  <button
                    type="button"
                    onClick={() => setVisibleCount((prev) => prev + 6)}
                    className="rounded-lg border border-slate-300 bg-white px-6 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                  >
                    Load More Listings
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>

      {/* Property Details Modal */}
      {selectedHostel && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="hostel-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs"
        >
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl">
            <div className="flex items-start justify-between gap-4">
              <div>
                {selectedHostel.isDemo && (
                  <span className="inline-block rounded-md bg-amber-100 px-2.5 py-0.5 text-xs font-semibold text-amber-900">
                    Demonstration Listing
                  </span>
                )}
                <h2
                  id="hostel-modal-title"
                  className="mt-1.5 text-xl font-bold text-slate-900"
                >
                  {selectedHostel.name}
                </h2>
                <p className="mt-1 flex items-center gap-1.5 text-sm text-slate-600">
                  <MapPin className="h-4 w-4 text-[#18181B]" aria-hidden="true" />
                  {selectedHostel.locality}, Indore • Near {selectedHostel.nearbyLandmark}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedHostel(null)}
                aria-label="Close property details"
                className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="relative mt-4 aspect-[16/9] w-full overflow-hidden rounded-xl bg-slate-100">
              <Image
                src={selectedHostel.image}
                alt={selectedHostel.imageAlt}
                fill
                sizes="(max-width: 768px) 100vw, 640px"
                className="object-cover"
              />
            </div>

            <p className="mt-4 text-sm leading-relaxed text-slate-600">
              {selectedHostel.description}
            </p>

            <div className="mt-4 grid grid-cols-2 gap-3 rounded-xl bg-slate-50 p-4 text-sm">
              <div>
                <span className="text-xs text-slate-500">Monthly Rent</span>
                <p className="font-bold text-slate-900">
                  ₹{selectedHostel.monthlyRent.toLocaleString("en-IN")} / month
                </p>
              </div>
              <div>
                <span className="text-xs text-slate-500">Room Options</span>
                <p className="font-semibold text-slate-900">
                  {selectedHostel.roomTypes.join(", ")}
                </p>
              </div>
            </div>

            <div className="mt-4">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Amenities
              </h3>
              <div className="mt-2 flex flex-wrap gap-2">
                {selectedHostel.amenities.map((amenity) => (
                  <span
                    key={amenity}
                    className="inline-flex items-center gap-1 rounded-md border border-slate-200 px-2.5 py-1 text-xs font-medium text-slate-700"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#18181B]" aria-hidden="true" />
                    {amenity}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-4">
              <button
                type="button"
                onClick={() => handleShare(selectedHostel)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
              >
                <Share2 className="h-4 w-4" aria-hidden="true" />
                Share
              </button>
              <Link
                href={`/contact?locality=${selectedHostel.localitySlug}`}
                onClick={() =>
                  trackEvent("hostel_enquiry_initiated", {
                    hostelId: selectedHostel.id,
                    locality: selectedHostel.locality,
                  })
                }
                className="inline-flex items-center gap-2 rounded-lg bg-[#18181B] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1E40AF]"
              >
                Enquire Now
              </Link>
            </div>
          </div>
        </div>
      )}

      {toast && (
        <div
          role="status"
          className="fixed bottom-5 right-5 z-50 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-medium text-white shadow-lg"
        >
          {toast}
        </div>
      )}
    </div>
  );
}
