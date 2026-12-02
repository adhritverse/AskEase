"use client";

import { useState, FormEvent } from "react";
import { useRouter } from "next/navigation";
import { MapPin, Wallet, Users, BedDouble, Search } from "lucide-react";
import { INDORE_LOCALITIES } from "@/data/indore";
import { trackEvent } from "@/lib/analytics";

export function SearchBar() {
  const router = useRouter();
  const [location, setLocation] = useState("");
  const [maxBudget, setMaxBudget] = useState("");
  const [gender, setGender] = useState("");
  const [roomType, setRoomType] = useState("");

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const params = new URLSearchParams();
    if (location) params.set("location", location);
    if (maxBudget) params.set("maxBudget", maxBudget);
    if (gender) params.set("gender", gender);
    if (roomType) params.set("roomType", roomType);

    trackEvent("hostel_search_initiated", {
      location: location || "any",
      maxBudget: maxBudget || "any",
      gender: gender || "any",
      roomType: roomType || "any",
    });

    const query = params.toString();
    router.push(query ? `/hostels-in-indore?${query}` : "/hostels-in-indore");
  }

  return (
    <form
      onSubmit={handleSubmit}
      aria-label="Search hostels and PGs in Indore"
      className="w-full rounded-2xl border border-slate-200/80 bg-white p-3 shadow-[0_8px_30px_rgb(0,0,0,0.06)] sm:p-4"
    >
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {/* Preferred Location */}
        <label className="flex flex-col gap-1 rounded-xl border border-slate-200/80 bg-slate-50/60 px-3 py-2.5 focus-within:border-[#18181B] focus-within:bg-white">
          <span className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
            <MapPin className="h-3.5 w-3.5 text-[#18181B]" aria-hidden="true" />
            Location
          </span>
          <select
            value={location}
            onChange={(e) => {
              setLocation(e.target.value);
              if (e.target.value) {
                trackEvent("location_selected", { location: e.target.value });
              }
            }}
            aria-label="Preferred location in Indore"
            className="w-full bg-transparent text-sm font-medium text-slate-900 focus:outline-none"
          >
            <option value="">All Indore Locations</option>
            {INDORE_LOCALITIES.map((loc) => (
              <option key={loc.slug} value={loc.slug}>
                {loc.name}
              </option>
            ))}
          </select>
        </label>

        {/* Monthly Budget */}
        <label className="flex flex-col gap-1 rounded-xl border border-slate-200/80 bg-slate-50/60 px-3 py-2.5 focus-within:border-[#18181B] focus-within:bg-white">
          <span className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
            <Wallet className="h-3.5 w-3.5 text-[#18181B]" aria-hidden="true" />
            Monthly Budget
          </span>
          <select
            value={maxBudget}
            onChange={(e) => setMaxBudget(e.target.value)}
            aria-label="Monthly budget"
            className="w-full bg-transparent text-sm font-medium text-slate-900 focus:outline-none"
          >
            <option value="">Any Budget</option>
            <option value="6000">Up to ₹6,000</option>
            <option value="8000">Up to ₹8,000</option>
            <option value="10000">Up to ₹10,000</option>
            <option value="12000">Up to ₹12,000</option>
          </select>
        </label>

        {/* Gender / Category */}
        <label className="flex flex-col gap-1 rounded-xl border border-slate-200/80 bg-slate-50/60 px-3 py-2.5 focus-within:border-[#18181B] focus-within:bg-white">
          <span className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
            <Users className="h-3.5 w-3.5 text-[#18181B]" aria-hidden="true" />
            Stay For
          </span>
          <select
            value={gender}
            onChange={(e) => setGender(e.target.value)}
            aria-label="Boys, girls or co-living accommodation"
            className="w-full bg-transparent text-sm font-medium text-slate-900 focus:outline-none"
          >
            <option value="">Boys / Girls / Co-living</option>
            <option value="Boys">Boys</option>
            <option value="Girls">Girls</option>
            <option value="Co-living">Co-living</option>
          </select>
        </label>

        {/* Room Preference */}
        <label className="flex flex-col gap-1 rounded-xl border border-slate-200/80 bg-slate-50/60 px-3 py-2.5 focus-within:border-[#18181B] focus-within:bg-white">
          <span className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
            <BedDouble className="h-3.5 w-3.5 text-[#18181B]" aria-hidden="true" />
            Room Type
          </span>
          <select
            value={roomType}
            onChange={(e) => setRoomType(e.target.value)}
            aria-label="Room preference"
            className="w-full bg-transparent text-sm font-medium text-slate-900 focus:outline-none"
          >
            <option value="">Any Room Type</option>
            <option value="Single">Single Occupancy</option>
            <option value="Double">Double Sharing</option>
            <option value="Triple">Triple Sharing</option>
            <option value="PG">PG Accommodation</option>
          </select>
        </label>

        {/* Search Button */}
        <button
          type="submit"
          className="flex items-center justify-center gap-2 rounded-xl bg-[#18181B] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1E40AF] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#18181B] focus-visible:ring-offset-2 sm:col-span-2 lg:col-span-1"
        >
          <Search className="h-4 w-4" aria-hidden="true" />
          Search Hostels
        </button>
      </div>
    </form>
  );
}
