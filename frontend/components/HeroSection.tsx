"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  CreditCard,
  LayoutDashboard,
  Users,
  Wrench,
  BarChart3,
  BedDouble,
} from "lucide-react";
import {
  EASE_PREMIUM,
  dashboardReveal,
  staggerContainer,
  staggerItem,
} from "@/lib/motion";
import {
  DashboardMetricCard,
  MiniBarChart,
  StatusBadge,
} from "@/components/DashboardSystem";

export default function HeroSection() {
  const [activeNav, setActiveNav] = useState("Overview");

  return (
    <section className="relative overflow-hidden border-b border-[#E5E7EB] bg-white">
      {/* Subtle architectural grid & radial blue lighting */}
      <div className="bg-grid-subtle pointer-events-none absolute inset-0 opacity-55" />
      <div className="bg-radial-blue pointer-events-none absolute inset-0" />

      <div className="relative mx-auto max-w-[1240px] px-4 pt-14 pb-16 sm:px-6 sm:pt-20 sm:pb-24 lg:px-8">
        {/* Centered SaaS Hero Copy */}
        <motion.div
          variants={staggerContainer(0.11, 0.05)}
          initial="hidden"
          animate="visible"
          className="mx-auto max-w-4xl text-center"
        >
          <motion.div variants={staggerItem}>
            <p className="inline-flex items-center rounded-lg border border-slate-200/80 bg-[#EAF1FC] px-3.5 py-1 text-[11px] font-semibold tracking-widest text-[#2457A7] uppercase">
              The Smarter Way to Manage Accommodation
            </p>
          </motion.div>

          <motion.h1
            variants={staggerItem}
            className="mt-6 text-[clamp(2.125rem,4.4vw,3.75rem)] leading-[1.08] font-bold tracking-tight text-[#0A192F]"
          >
            Run Your Accommodation Business.{" "}
            <br className="hidden sm:inline" />
            <span className="text-[#2563EB]">Not Your Paperwork.</span>
          </motion.h1>

          <motion.p
            variants={staggerItem}
            className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-[#64748B] [text-wrap:balance] sm:text-lg"
          >
            From resident onboarding to everyday operations, bring everything
            together in one intelligent platform designed to make accommodation
            management simpler.
          </motion.p>

          <motion.div
            variants={staggerItem}
            className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4"
          >
            <Link
              href="/contact?intent=demo"
              className="group inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-6 py-3 text-sm font-semibold text-white transition-all duration-200 hover:bg-[#0A192F] active:scale-[0.98] sm:w-auto"
            >
              Book a Free Demo
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
            <Link
              href="#platform"
              className="inline-flex w-full items-center justify-center rounded-lg border border-[#E5E7EB] bg-white px-6 py-3 text-sm font-semibold text-[#1E293B] transition-all duration-200 hover:border-[#CBD5E1] hover:bg-[#F6FAFD] active:scale-[0.98] sm:w-auto"
            >
              Explore the Platform
            </Link>
          </motion.div>

          <motion.div
            variants={staggerContainer(0.08, 0.05)}
            className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-medium text-[#64748B]"
          >
            {[
              "Simplified Operations",
              "Connected Management",
              "Better Visibility",
            ].map((item) => (
              <motion.span
                key={item}
                variants={staggerItem}
                className="inline-flex items-center gap-1.5"
              >
                <CheckCircle2
                  className="h-4 w-4 text-[#2563EB]"
                  aria-hidden="true"
                />
                {item}
              </motion.span>
            ))}
          </motion.div>
        </motion.div>

        {/* Large-Scale Product Dashboard Preview (Illustrative Demo Data) */}
        <motion.div
          variants={dashboardReveal.container}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.25, duration: 0.7, ease: EASE_PREMIUM }}
          className="mt-14 overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white shadow-[0_20px_50px_-12px_rgba(16,38,74,0.1)] transition-shadow duration-300 hover:shadow-[0_24px_60px_-14px_rgba(16,38,74,0.14)]"
        >
          {/* Top Application Bar */}
          <div className="flex items-center justify-between border-b border-slate-200/80 bg-white px-4 py-3 sm:px-6">
            <div className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-full bg-[#FF5F56]" />
              <span className="h-3 w-3 rounded-full bg-[#FFBD2E]" />
              <span className="h-3 w-3 rounded-full bg-[#27C93F]" />
              <span className="ml-2 text-xs font-semibold text-[#0A192F]">
                AskEase Operations Workspace · {activeNav}
              </span>
            </div>
            <span className="rounded-lg border border-slate-200/80 bg-slate-50 px-2.5 py-0.5 text-[11px] font-medium text-[#64748B]">
              Illustrative Demo Preview
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Compact Sidebar */}
            <motion.aside
              variants={dashboardReveal.sidebar}
              className="border-b border-[#E5E7EB] bg-white p-4 lg:col-span-3 lg:border-r lg:border-b-0"
            >
              <p className="px-2.5 text-[11px] font-semibold tracking-wider text-[#64748B] uppercase">
                Management
              </p>
              <nav
                aria-label="Demo workspace navigation"
                className="mt-2.5 flex gap-1 overflow-x-auto lg:flex-col"
              >
                {[
                  { label: "Overview", icon: LayoutDashboard, active: true },
                  { label: "Properties", icon: Building2, active: false },
                  { label: "Residents", icon: Users, active: false },
                  { label: "Rooms & Beds", icon: BedDouble, active: false },
                  { label: "Payments", icon: CreditCard, active: false },
                  { label: "Maintenance", icon: Wrench, active: false },
                  { label: "Analytics", icon: BarChart3, active: false },
                ].map((item) => {
                  const Icon = item.icon;
                  const isActive = activeNav === item.label;
                  return (
                    <button
                      key={item.label}
                      type="button"
                      onClick={() => setActiveNav(item.label)}
                      className={`flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left text-xs whitespace-nowrap transition-colors duration-150 ${
                        isActive
                          ? "bg-[#E0F2FE] font-semibold text-[#2563EB]"
                          : "font-medium text-[#64748B] hover:bg-[#F6FAFD] hover:text-[#1E293B]"
                      }`}
                    >
                      <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </nav>
            </motion.aside>

            {/* Main Dashboard Canvas */}
            <div className="bg-[#F6FAFD]/50 p-4 sm:p-6 lg:col-span-9">
              <motion.div
                variants={dashboardReveal.header}
                className="flex flex-wrap items-center justify-between gap-2"
              >
                <div>
                  <h2 className="text-sm font-bold text-[#0A192F] sm:text-base">
                    Operational Overview
                  </h2>
                  <p className="text-xs text-[#64748B]">
                    Sample multi-property summary (illustrative data)
                  </p>
                </div>
                <span className="rounded-lg border border-[#E5E7EB] bg-white px-3 py-1.5 text-xs font-medium text-[#1E293B]">
                  All Properties
                </span>
              </motion.div>

              {/* Summary Metric Cards */}
              <motion.div
                variants={dashboardReveal.metrics}
                className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4"
              >
                {[
                  { label: "Occupancy Rate", value: "92%", note: "Demo metric" },
                  {
                    label: "Active Residents",
                    value: "184",
                    note: "Across 3 blocks",
                  },
                  {
                    label: "Payments Collected",
                    value: "88%",
                    note: "Current cycle",
                  },
                  { label: "Open Requests", value: "4", note: "2 in progress" },
                ].map((stat) => (
                  <DashboardMetricCard
                    key={stat.label}
                    label={stat.label}
                    value={stat.value}
                    note={stat.note}
                  />
                ))}
              </motion.div>

              {/* Lower Panels: Occupancy Trend & Activity */}
              <motion.div
                variants={dashboardReveal.content}
                className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2"
              >
                <div className="rounded-xl border border-[#E5E7EB] bg-white p-4 transition-colors duration-200 hover:border-[#BAE6FD]">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xs font-semibold text-[#0A192F]">
                      Recent Payment Activity
                    </h3>
                    <StatusBadge tone="blue">Sample Records</StatusBadge>
                  </div>
                  <div className="mt-3 space-y-2.5 text-xs">
                    {[
                      {
                        name: "Resident A • Room 204",
                        status: "Paid",
                        tone: "blue" as const,
                      },
                      {
                        name: "Resident B • Room 108",
                        status: "Pending",
                        tone: "cream" as const,
                      },
                      {
                        name: "Resident C • Room 312",
                        status: "Paid",
                        tone: "blue" as const,
                      },
                    ].map((row) => (
                      <div
                        key={row.name}
                        className="flex items-center justify-between border-b border-[#E5E7EB]/70 pb-2 last:border-0 last:pb-0"
                      >
                        <span className="font-medium text-[#1E293B]">
                          {row.name}
                        </span>
                        <StatusBadge tone={row.tone}>{row.status}</StatusBadge>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-xl border border-[#E5E7EB] bg-white p-4 transition-colors duration-200 hover:border-[#BAE6FD]">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xs font-semibold text-[#0A192F]">
                      Monthly Occupancy Overview
                    </h3>
                    <StatusBadge tone="neutral">6-Month Trend</StatusBadge>
                  </div>
                  <div className="mt-4">
                    <MiniBarChart
                      heightClass="h-24"
                      data={[
                        { label: "Jul", value: 78 },
                        { label: "Aug", value: 82 },
                        { label: "Sep", value: 85 },
                        { label: "Oct", value: 88 },
                        { label: "Nov", value: 90 },
                        { label: "Dec", value: 92, active: true },
                      ]}
                    />
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
