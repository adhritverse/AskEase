'use client';

import React, { useState } from 'react';

type SidebarItemKey = 'home' | 'hostels' | 'properties' | 'bookings' | 'messages' | 'profile';

const SIDEBAR_ITEMS: { key: SidebarItemKey; label: string }[] = [
  { key: 'home', label: 'Home' },
  { key: 'hostels', label: 'Hostels & PGs' },
  { key: 'properties', label: 'Properties' },
  { key: 'bookings', label: 'My Bookings' },
  { key: 'messages', label: 'Messages' },
  { key: 'profile', label: 'Profile' },
];

function SidebarIcon({ itemKey }: { itemKey: SidebarItemKey }) {
  switch (itemKey) {
    case 'home':
      return (
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 10.5L12 3l9 7.5" />
          <path d="M5 9.5V20a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9.5" />
        </svg>
      );
    case 'hostels':
      return (
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <path d="M2 4v16" />
          <path d="M2 8h18a2 2 0 0 1 2 2v10" />
          <path d="M2 17h20" />
          <path d="M6 8v9" />
        </svg>
      );
    case 'properties':
      return (
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <rect x="4" y="2" width="16" height="20" rx="2" />
          <path d="M9 22v-4h6v4" />
          <path d="M8 6h.01" />
          <path d="M16 6h.01" />
          <path d="M8 10h.01" />
          <path d="M16 10h.01" />
          <path d="M8 14h.01" />
          <path d="M16 14h.01" />
        </svg>
      );
    case 'bookings':
      return (
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="4" width="18" height="18" rx="2" />
          <line x1="16" y1="2" x2="16" y2="6" />
          <line x1="8" y1="2" x2="8" y2="6" />
          <line x1="3" y1="10" x2="21" y2="10" />
        </svg>
      );
    case 'messages':
      return (
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
        </svg>
      );
    case 'profile':
      return (
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
          <circle cx="12" cy="7" r="4" />
        </svg>
      );
  }
}

export default function HeroSection() {
  const [activeNav, setActiveNav] = useState<SidebarItemKey>('home');

  return (
    <div className="bg-white text-[#101B35] antialiased selection:bg-[#155EEF]/15 selection:text-[#155EEF]">
      {/* Main Hero Section */}
      <main
        className="pt-10 pb-16 px-4 sm:px-6 lg:px-8"
        style={{
          background:
            'radial-gradient(60% 45% at 50% 48%, rgba(239, 245, 255, 0.9) 0%, rgba(255, 255, 255, 0) 100%)',
        }}
      >
        <div className="max-w-7xl mx-auto flex flex-col items-center">
          {/* 2. Hero Heading */}
          <div className="text-center w-full max-w-7xl mx-auto mb-8">
            {/* Location Label */}
            <div className="inline-flex items-center gap-3 text-xs sm:text-sm font-semibold text-slate-600 mb-3">
              <span className="hidden sm:inline-block w-10 h-px bg-slate-200" />
              <span className="inline-flex items-center gap-1.5 text-[#101B35]">
                <svg className="text-[#155EEF]" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                Indore, Madhya Pradesh
              </span>
              <span className="hidden sm:inline-block w-10 h-px bg-slate-200" />
            </div>

            {/* Curved / Arched Headline + Curved Blue Underline */}
            <div className="relative w-full max-w-[1240px] mx-auto">
              <svg viewBox="0 0 1240 185" className="w-full h-auto overflow-visible" role="img" aria-label="Find Your Perfect Hostel in Indore">
                <defs>
                  <path id="askeaseHeadlineArch" d="M 24,142 Q 620,44 1216,142" />
                </defs>

                <text fill="#101B35" fontFamily="inherit" fontSize="62" fontWeight="800" letterSpacing="-1.4">
                  <textPath href="#askeaseHeadlineArch" startOffset="50%" textAnchor="middle">
                    Find Your Perfect Hostel in <tspan fill="#155EEF">Indore</tspan>
                  </textPath>
                </text>

                <path
                  d="M 70,162 Q 620,92 1170,162"
                  fill="none"
                  stroke="#155EEF"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  opacity="0.75"
                />

                <g stroke="#155EEF" strokeWidth="3" strokeLinecap="round">
                  <line x1="1184" y1="46" x2="1198" y2="26" />
                  <line x1="1202" y1="62" x2="1222" y2="50" />
                  <line x1="1204" y1="82" x2="1226" y2="83" />
                </g>
              </svg>
            </div>

            {/* Supporting Description */}
            <p className="mt-1 text-sm sm:text-base text-slate-600 max-w-xl mx-auto leading-relaxed">
              A smarter platform to discover, compare and manage hostels, PGs and student accommodation.
            </p>
          </div>

          {/* 3. Main Browser Mockup (85-90% content width) */}
          <section
            aria-label="AskEase Platform Preview"
            className="w-full lg:w-[88%] max-w-6xl mx-auto rounded-2xl bg-white overflow-hidden"
            style={{
              boxShadow:
                '0 28px 64px -16px rgba(21, 94, 239, 0.14), 0 12px 32px -10px rgba(16, 27, 53, 0.08), 0 0 0 1px rgba(203, 213, 225, 0.75)',
            }}
          >
            {/* Browser Top Chrome: Tabs + Traffic Lights */}
            <div className="bg-[#F1F5F9] border-b border-slate-200/80 px-4 pt-2.5 flex items-center gap-4">
              <div className="flex items-center gap-2 pb-2.5">
                <span className="w-3 h-3 rounded-full bg-[#FF5F56] border border-black/10" />
                <span className="w-3 h-3 rounded-full bg-[#FFBD2E] border border-black/10" />
                <span className="w-3 h-3 rounded-full bg-[#27C93F] border border-black/10" />
              </div>

              <div className="flex items-center gap-2">
                <div className="bg-white border border-b-0 border-slate-200/90 rounded-t-lg px-3.5 py-2 flex items-center gap-2.5 text-xs font-medium text-[#101B35] shadow-sm">
                  <svg className="text-[#155EEF] shrink-0" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M3 10.5L12 3l9 7.5" />
                    <path d="M5 9.5V20a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9.5" />
                  </svg>
                  <span className="truncate max-w-[200px] sm:max-w-none">
                    AskEase – Hostels, PGs &amp; Student Living
                  </span>
                  <span className="text-slate-400 hover:text-slate-600 ml-1 cursor-pointer">&times;</span>
                </div>
                <button type="button" aria-label="New Tab" className="pb-2 text-slate-500 hover:text-[#101B35] text-lg leading-none px-1.5">
                  +
                </button>
              </div>
            </div>

            {/* Browser Address Bar */}
            <div className="bg-white border-b border-slate-200/80 px-4 py-2 flex items-center gap-3">
              <div className="flex items-center gap-1.5 text-slate-400">
                <button type="button" aria-label="Back" className="p-1 rounded hover:bg-slate-100 text-slate-500">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M19 12H5" />
                    <path d="m12 19-7-7 7-7" />
                  </svg>
                </button>
                <button type="button" aria-label="Forward" className="p-1 rounded hover:bg-slate-100 text-slate-300">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                </button>
                <button type="button" aria-label="Refresh" className="p-1 rounded hover:bg-slate-100 text-slate-500">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 12a9 9 0 1 1-2.64-6.36" />
                    <path d="M21 3v6h-6" />
                  </svg>
                </button>
              </div>

              <div className="flex-1 bg-slate-100/80 border border-slate-200/70 rounded-lg px-3 py-1.5 flex items-center gap-2 text-xs text-slate-700">
                <svg className="text-slate-500 shrink-0" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                  <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                </svg>
                <span className="font-medium text-[#101B35]">askease.in</span>
              </div>

              <div className="hidden sm:flex items-center gap-2 text-slate-500">
                <button type="button" aria-label="Bookmark" className="p-1 rounded hover:bg-slate-100">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                  </svg>
                </button>
                <button type="button" aria-label="More options" className="p-1 rounded hover:bg-slate-100">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="5" r="1" />
                    <circle cx="12" cy="12" r="1" />
                    <circle cx="12" cy="19" r="1" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Browser Viewport Content */}
            <div className="flex flex-col md:flex-row bg-[#FAFCFF] min-h-[470px]">
              {/* A. Left Sidebar */}
              <aside className="w-full md:w-56 shrink-0 bg-white border-b md:border-b-0 md:border-r border-slate-200/80 p-4 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 px-2.5 py-2 mb-4">
                    <span className="w-7 h-7 rounded-lg bg-[#155EEF]/10 text-[#155EEF] flex items-center justify-center">
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M3 10.5L12 3l9 7.5" />
                        <path d="M5 9.5V20a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9.5" />
                      </svg>
                    </span>
                    <span className="text-sm font-extrabold text-[#101B35]">
                      Ask<span className="text-[#155EEF]">Ease</span>
                    </span>
                  </div>

                  <nav className="flex md:flex-col gap-1 overflow-x-auto pb-1 md:pb-0">
                    {SIDEBAR_ITEMS.map((item) => {
                      const isActive = activeNav === item.key;
                      return (
                        <button
                          key={item.key}
                          type="button"
                          onClick={() => setActiveNav(item.key)}
                          className={`flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs whitespace-nowrap transition-colors ${
                            isActive
                              ? 'bg-[#155EEF] text-white font-semibold shadow-sm'
                              : 'text-slate-600 font-medium hover:bg-slate-100 hover:text-[#101B35]'
                          }`}
                        >
                          <SidebarIcon itemKey={item.key} />
                          {item.label}
                        </button>
                      );
                    })}
                  </nav>
                </div>
              </aside>

              {/* Main Content Column */}
              <div className="flex-1 p-4 sm:p-5 flex flex-col gap-4">
                {/* B. Main Hero Area */}
                <div className="relative rounded-xl bg-gradient-to-br from-[#EFF5FF]/80 via-white to-[#EFF5FF]/40 border border-slate-200/80 overflow-hidden min-h-[210px] flex items-center">
                  <div className="relative z-10 p-5 sm:p-6 max-w-md">
                    <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white border border-slate-200/80 text-[11px] font-semibold text-[#155EEF] mb-3 shadow-sm">
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
                        <path d="M6 12v5c3 3 9 3 12 0v-5" />
                      </svg>
                      Student Living, Simplified
                    </div>

                    <h2 className="text-2xl sm:text-[28px] font-extrabold text-[#101B35] leading-tight tracking-tight">
                      Discover Hostels &amp; PGs
                      <br />
                      That <span className="text-[#155EEF]">Feel Like Home</span>
                    </h2>

                    <p className="mt-2.5 text-xs sm:text-[13px] text-slate-600 leading-relaxed max-w-sm">
                      Verified stays, essential amenities and the right environment for students and professionals.
                    </p>
                  </div>

                  {/* Right Architectural Building Photo */}
                  <div className="hidden sm:block absolute inset-y-0 right-0 w-[56%] pointer-events-none">
                    <img
                      src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=85"
                      alt="Modern architectural hostel and PG building"
                      className="w-full h-full object-cover"
                      style={{
                        WebkitMaskImage:
                          'linear-gradient(to right, transparent 0%, rgba(0, 0, 0, 0.85) 22%, #000 45%)',
                        maskImage:
                          'linear-gradient(to right, transparent 0%, rgba(0, 0, 0, 0.85) 22%, #000 45%)',
                      }}
                    />
                  </div>
                </div>

                {/* C. Feature Navigation Row */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                  <div className="bg-white border border-slate-200/80 rounded-xl p-3 flex items-center gap-3 hover:border-[#155EEF]/40 transition-colors">
                    <div className="w-9 h-9 rounded-lg bg-[#EFF5FF] text-[#155EEF] flex items-center justify-center shrink-0">
                      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M2 4v16" />
                        <path d="M2 8h18a2 2 0 0 1 2 2v10" />
                        <path d="M2 17h20" />
                        <path d="M6 8v9" />
                      </svg>
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-[#101B35] truncate">Hostels &amp; PGs</p>
                      <p className="text-[11px] text-slate-500 truncate">For students &amp; working pros</p>
                    </div>
                  </div>

                  <div className="bg-white border border-slate-200/80 rounded-xl p-3 flex items-center gap-3 hover:border-[#155EEF]/40 transition-colors">
                    <div className="w-9 h-9 rounded-lg bg-[#EFF5FF] text-[#155EEF] flex items-center justify-center shrink-0">
                      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="4" y="2" width="16" height="20" rx="2" />
                        <path d="M9 22v-4h6v4" />
                        <path d="M8 6h.01" />
                        <path d="M16 6h.01" />
                        <path d="M8 10h.01" />
                        <path d="M16 10h.01" />
                      </svg>
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-[#101B35] truncate">List Your Property</p>
                      <p className="text-[11px] text-slate-500 truncate">Reach the right tenants</p>
                    </div>
                  </div>

                  <div className="bg-white border border-slate-200/80 rounded-xl p-3 flex items-center gap-3 hover:border-[#155EEF]/40 transition-colors">
                    <div className="w-9 h-9 rounded-lg bg-[#EFF5FF] text-[#155EEF] flex items-center justify-center shrink-0">
                      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                        <path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z" />
                        <path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z" />
                        <path d="M7 21h10" />
                        <path d="M12 3v18" />
                        <path d="M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2" />
                      </svg>
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-[#101B35] truncate">Compare Options</p>
                      <p className="text-[11px] text-slate-500 truncate">Facilities, prices &amp; more</p>
                    </div>
                  </div>

                  <div className="bg-white border border-slate-200/80 rounded-xl p-3 flex items-center gap-3 hover:border-[#155EEF]/40 transition-colors">
                    <div className="w-9 h-9 rounded-lg bg-[#EFF5FF] text-[#155EEF] flex items-center justify-center shrink-0">
                      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                        <path d="m9 12 2 2 4-4" />
                      </svg>
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-[#101B35] truncate">Verified Stays</p>
                      <p className="text-[11px] text-slate-500 truncate">Trusted &amp; reliable listings</p>
                    </div>
                  </div>
                </div>

                {/* D. Bottom Content Area */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                  {/* For Students */}
                  <div className="bg-gradient-to-br from-[#EFF5FF]/60 to-white border border-slate-200/80 rounded-xl p-3.5 flex items-center gap-4">
                    <img
                      src="https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=400&q=80"
                      alt="Comfortable student bedroom"
                      className="w-28 h-20 rounded-lg object-cover shrink-0 border border-slate-200/60"
                    />
                    <div className="min-w-0">
                      <div className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#155EEF] mb-1">
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                          <circle cx="9" cy="7" r="4" />
                          <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                          <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                        </svg>
                        For Students
                      </div>
                      <h3 className="text-sm font-bold text-[#101B35] leading-snug">
                        Comfortable &amp; Affordable Stays
                      </h3>
                      <p className="text-[11px] text-slate-500 mt-0.5 leading-relaxed">
                        Find safe, convenient and student-friendly accommodation.
                      </p>
                    </div>
                  </div>

                  {/* For Owners */}
                  <div className="bg-gradient-to-br from-[#FFF7ED]/70 to-white border border-slate-200/80 rounded-xl p-3.5 flex items-center gap-4">
                    <div className="w-24 h-20 rounded-lg bg-white border border-slate-200/70 flex items-center justify-center shrink-0">
                      <svg width="44" height="44" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M8 18L12 10H36L40 18H8Z" fill="#FEF3C7" stroke="#9A3412" strokeWidth="1.75" strokeLinejoin="round" />
                        <rect x="10" y="18" width="28" height="20" rx="1.5" fill="#FFFFFF" stroke="#9A3412" strokeWidth="1.75" />
                        <rect x="19" y="26" width="10" height="12" rx="1" fill="#FFEDD5" stroke="#9A3412" strokeWidth="1.75" />
                        <path d="M14 22H18M30 22H34" stroke="#9A3412" strokeWidth="1.75" strokeLinecap="round" />
                      </svg>
                    </div>
                    <div className="min-w-0">
                      <div className="inline-flex items-center gap-1 text-[11px] font-semibold text-amber-700 mb-1">
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                          <polyline points="9 22 9 12 15 12 15 22" />
                        </svg>
                        For Owners
                      </div>
                      <h3 className="text-sm font-bold text-[#101B35] leading-snug">
                        List &amp; Manage Your Property
                      </h3>
                      <p className="text-[11px] text-slate-500 mt-0.5 leading-relaxed">
                        Showcase your hostel or PG and connect with the right tenants.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 4. Bottom Trust Indicators */}
          <section
            aria-label="Trust Indicators"
            className="w-full lg:w-[85%] max-w-5xl mx-auto mt-10 grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-slate-200"
          >
            <div className="flex items-center justify-center sm:justify-start gap-3.5 py-4 sm:py-0 sm:pr-6">
              <div className="w-10 h-10 rounded-lg bg-[#EFF5FF] text-[#155EEF] flex items-center justify-center shrink-0">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="8" r="6" />
                  <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" />
                  <path d="m9.5 8 1.5 1.5L14.5 6" />
                </svg>
              </div>
              <div>
                <p className="text-sm font-bold text-[#101B35]">Verified Listings</p>
                <p className="text-xs text-slate-500">Genuine and quality accommodations.</p>
              </div>
            </div>

            <div className="flex items-center justify-center gap-3.5 py-4 sm:py-0 sm:px-6">
              <div className="w-10 h-10 rounded-lg bg-[#EFF5FF] text-[#155EEF] flex items-center justify-center shrink-0">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  <path d="m9 12 2 2 4-4" />
                </svg>
              </div>
              <div>
                <p className="text-sm font-bold text-[#101B35]">Safe &amp; Reliable</p>
                <p className="text-xs text-slate-500">Secure, transparent and trusted platform.</p>
              </div>
            </div>

            <div className="flex items-center justify-center sm:justify-end gap-3.5 py-4 sm:py-0 sm:pl-6">
              <div className="w-10 h-10 rounded-lg bg-[#EFF5FF] text-[#155EEF] flex items-center justify-center shrink-0">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
                </svg>
              </div>
              <div>
                <p className="text-sm font-bold text-[#101B35]">Student Focused</p>
                <p className="text-xs text-slate-500">Built for students and young professionals.</p>
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
