'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  ChevronDown,
  Clock,
  CreditCard,
  FileCheck2,
  Lock,
  MapPin,
  BarChart3,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Users,
  CalendarClock,
  Quote,
} from 'lucide-react';
import SiteShell from '@/components/site/SiteShell';
import {
  DASHBOARD_URL,
  FAQS,
  PRICING_PLANS,
  ROLE_PORTALS,
  TESTIMONIALS,
  formatINR,
} from '@/components/site/siteConfig';

const CORE_MODULES = [
  {
    icon: Clock,
    title: 'Live Attendance & Shifts',
    description:
      'Track daily desk punches, mobile GPS check-ins, shift schedules, late arrivals, and regularization requests in real time.',
    bullets: ['Daily & monthly registers', 'Shift roster builder', 'CSV bulk sync'],
  },
  {
    icon: CreditCard,
    title: 'Automated Payroll & Slips',
    description:
      'Turn verified attendance into accurate monthly salaries with configurable allowances, deductions, loans, and instant PDF payslips.',
    bullets: ['Attendance-linked salary', 'Reimbursements & loans', '1-click payslips'],
  },
  {
    icon: Users,
    title: 'Digital Onboarding',
    description:
      'Dispatch secure, time-bound joining links so candidates submit personal, banking, and family records before Day 1.',
    bullets: ['Tokenized joining URLs', 'Draft review queue', 'Instant profile creation'],
  },
  {
    icon: CalendarClock,
    title: 'Leave & Policy Engine',
    description:
      'Configure CL/PL accrual rules, probation policies, holiday calendars, and multi-stage approval workflows with email alerts.',
    bullets: ['Automated CL & PL rules', 'Live leave balances', 'Manager approvals'],
  },
  {
    icon: ShieldCheck,
    title: 'Granular RBAC Security',
    description:
      'Five purpose-built portals with Super Admin controls down to individual pages, actions, audit logs, and JWT sessions.',
    bullets: ['5 role-based workspaces', 'Page & action permissions', 'Full audit trail'],
  },
  {
    icon: BarChart3,
    title: 'Executive Analytics & Reports',
    description:
      'Export daily, monthly, yearly, GPS, desk attendance, and master workforce reports tailored for leadership and compliance.',
    bullets: ['Real-time KPI widgets', 'Department breakdowns', 'Exportable reports'],
  },
];

const WORKFLOW_STEPS = [
  {
    step: '01',
    title: 'Onboard Digitally in Minutes',
    description:
      'HR generates a tokenized joining form link from the Dashboard. New hires complete their details on the public portal for instant review.',
  },
  {
    step: '02',
    title: 'Capture Live Attendance & Leaves',
    description:
      'Employees check in from the office or mobile GPS app while shift rosters, regularizations, and CL/PL leave requests sync automatically.',
  },
  {
    step: '03',
    title: 'Run Error-Free Monthly Payroll',
    description:
      'Accounts reviews verified attendance hours, applies reimbursements or deductions, and generates compliant monthly payslips in one click.',
  },
];

export default function HomePage() {
  const [activeRoleId, setActiveRoleId] = useState(ROLE_PORTALS[0].id);
  const [annualBilling, setAnnualBilling] = useState(true);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const rolePanelRef = useRef<HTMLDivElement>(null);
  const priceRefs = useRef<(HTMLSpanElement | null)[]>([]);

  const activeRole =
    ROLE_PORTALS.find((role) => role.id === activeRoleId) || ROLE_PORTALS[0];

  useEffect(() => {
    if (!rolePanelRef.current) return;
    gsap.fromTo(
      rolePanelRef.current,
      { opacity: 0, y: 16 },
      { opacity: 1, y: 0, duration: 0.45, ease: 'power2.out' }
    );
  }, [activeRoleId]);

  useEffect(() => {
    const els = priceRefs.current.filter(Boolean);
    if (els.length === 0) return;
    gsap.fromTo(
      els,
      { opacity: 0.35, y: -8, scale: 0.94 },
      { opacity: 1, y: 0, scale: 1, duration: 0.35, stagger: 0.05, ease: 'back.out(1.7)' }
    );
  }, [annualBilling]);

  return (
    <SiteShell>
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden border-b border-zinc-200/80 dark:border-zinc-800/80">
        {/* Ambient Glow */}
        <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[720px] h-[420px] bg-[#94cb3d]/15 dark:bg-[#94cb3d]/15 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-20 lg:pt-24 lg:pb-28 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Hero Left Copy */}
            <div className="lg:col-span-6 space-y-6 text-center lg:text-left">
              <div
                data-gsap="hero-item"
                className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-xs font-semibold text-zinc-700 dark:text-zinc-300 shadow-sm"
              >
                <Building2 className="h-3.5 w-3.5 text-[#94cb3d]" />
                <span>Coral Group Enterprise HRMS</span>
                <span className="w-2 h-2 rounded-full bg-[#94cb3d] animate-pulse" />
              </div>

              <h1
                data-gsap="hero-item"
                className="text-4xl sm:text-5xl lg:text-[3.25rem] font-bold tracking-tight text-zinc-900 dark:text-zinc-50 leading-[1.12]"
              >
                One unified platform for{' '}
                <span className="text-[#94cb3d]">modern HR, attendance & payroll</span>
              </h1>

              <p
                data-gsap="hero-item"
                className="text-base sm:text-lg text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-xl mx-auto lg:mx-0"
              >
                Streamline workforce operations across every branch with live GPS
                attendance tracking, digital employee onboarding, automated monthly
                payroll, and five dedicated role-based portals.
              </p>

              {/* Hero CTAs */}
              <div
                data-gsap="hero-item"
                className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 pt-2"
              >
                <a
                  href={`${DASHBOARD_URL}/auth/login`}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-[#94cb3d] text-white hover:bg-[#82b632] text-sm font-semibold shadow-lg shadow-[#94cb3d]/25 transition-all hover:-translate-y-0.5"
                >
                  <span>Sign In to Dashboard</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
                <Link
                  href="/features"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 hover:bg-zinc-100 dark:hover:bg-zinc-800 text-sm font-semibold text-zinc-800 dark:text-zinc-200 transition-colors"
                >
                  <span>Explore Features</span>
                </Link>
              </div>

              {/* Trust Chips */}
              <div
                data-gsap="hero-item"
                className="pt-4 flex flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-2 text-xs font-medium text-zinc-500 dark:text-zinc-400"
              >
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-[#94cb3d]" />
                  Multi-role RBAC ready
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-[#94cb3d]" />
                  Mobile GPS Attendance App
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-[#94cb3d]" />
                  5 Custom Enterprise Themes
                </span>
              </div>
            </div>

            {/* Hero Right Live Dashboard Preview */}
            <div className="lg:col-span-6">
              <div
                data-gsap="hero-card"
                className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-2xl overflow-hidden"
              >
                {/* Browser Chrome */}
                <div className="px-5 py-3.5 bg-zinc-100/90 dark:bg-zinc-950 border-b border-zinc-200 dark:border-zinc-800 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-red-400" />
                    <span className="w-3 h-3 rounded-full bg-amber-400" />
                    <span className="w-3 h-3 rounded-full bg-[#94cb3d]" />
                  </div>
                  <div className="px-3 py-1 rounded-lg bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-[11px] font-medium text-zinc-500">
                    dashboard.coral-group.cloud / overview
                  </div>
                  <span className="text-[11px] font-semibold text-[#94cb3d] flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-[#94cb3d] animate-pulse" />
                    Live
                  </span>
                </div>

                {/* Dashboard Preview Body */}
                <div className="p-6 space-y-5">
                  {/* Top KPI Row */}
                  <div className="grid grid-cols-3 gap-3">
                    <div className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-950 border border-zinc-200/80 dark:border-zinc-800">
                      <p className="text-[11px] font-medium text-zinc-500">Present Today</p>
                      <p className="text-2xl font-bold text-zinc-900 dark:text-white mt-1">
                        96.4%
                      </p>
                      <span className="text-[11px] font-semibold text-[#94cb3d]">
                        +2.1% vs last wk
                      </span>
                    </div>
                    <div className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-950 border border-zinc-200/80 dark:border-zinc-800">
                      <p className="text-[11px] font-medium text-zinc-500">Active Staff</p>
                      <p className="text-2xl font-bold text-zinc-900 dark:text-white mt-1">
                        428
                      </p>
                      <span className="text-[11px] font-medium text-zinc-500">
                        6 branches live
                      </span>
                    </div>
                    <div className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-950 border border-zinc-200/80 dark:border-zinc-800">
                      <p className="text-[11px] font-medium text-zinc-500">Payroll Batch</p>
                      <p className="text-2xl font-bold text-[#94cb3d] mt-1">Ready</p>
                      <span className="text-[11px] font-medium text-zinc-500">
                        0 discrepancies
                      </span>
                    </div>
                  </div>

                  {/* Department Attendance Progress */}
                  <div className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-950 border border-zinc-200/80 dark:border-zinc-800 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-zinc-800 dark:text-zinc-200">
                        Department Attendance Sync
                      </span>
                      <span className="text-[11px] text-zinc-500">Updated just now</span>
                    </div>
                    {[
                      { dept: 'Engineering & IT', pct: '98%' },
                      { dept: 'Field Operations (GPS)', pct: '95%' },
                      { dept: 'Finance & Accounts', pct: '100%' },
                    ].map((row) => (
                      <div key={row.dept} className="space-y-1">
                        <div className="flex justify-between text-xs">
                          <span className="text-zinc-600 dark:text-zinc-400">{row.dept}</span>
                          <span className="font-semibold text-zinc-900 dark:text-zinc-100">
                            {row.pct}
                          </span>
                        </div>
                        <div className="h-2 w-full rounded-full bg-zinc-200 dark:bg-zinc-800 overflow-hidden">
                          <div
                            data-gsap="progress"
                            className="h-full rounded-full bg-[#94cb3d]"
                            style={{ width: row.pct }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Recent Activity Strip */}
                  <div className="flex items-center justify-between gap-3 p-3.5 rounded-2xl bg-[#94cb3d]/10 border border-[#94cb3d]/30">
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-xl bg-[#94cb3d] text-white">
                        <FileCheck2 className="h-4 w-4" />
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-zinc-900 dark:text-white">
                          Digital Joining Form Approved
                        </p>
                        <p className="text-[11px] text-zinc-600 dark:text-zinc-400">
                          3 new joiners onboarded & synced to Payroll
                        </p>
                      </div>
                    </div>
                    <a
                      href={`${DASHBOARD_URL}/auth/login`}
                      className="text-xs font-semibold text-[#94cb3d] hover:underline shrink-0"
                    >
                      Open →
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. METRICS / TRUST BAR */}
      <section className="bg-white dark:bg-zinc-950 border-b border-zinc-200/80 dark:border-zinc-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div data-gsap="stagger" className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {[
              { value: '99.9%', label: 'Platform Uptime & Reliability' },
              { value: '5 Portals', label: 'Dedicated Role Workspaces' },
              { value: '5x Faster', label: 'Monthly Payroll Processing' },
              { value: 'GPS + Web', label: 'Unified Attendance Tracking' },
            ].map((stat) => (
              <div key={stat.label} data-gsap="stagger-item" className="space-y-1">
                <div className="text-3xl sm:text-4xl font-bold text-zinc-900 dark:text-white tracking-tight">
                  {stat.value}
                </div>
                <div className="text-xs sm:text-sm font-medium text-zinc-500 dark:text-zinc-400">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. CORE MODULES GRID */}
      <section className="py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div data-gsap="reveal" className="max-w-3xl mx-auto text-center space-y-3 mb-14">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#94cb3d]/15 text-[#94cb3d] text-xs font-semibold uppercase tracking-wider">
              <Sparkles className="h-3.5 w-3.5" />
              Complete HRMS Modules
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900 dark:text-white">
              Everything your HR, Finance & Operations teams need
            </h2>
            <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400">
              Replace scattered spreadsheets and disconnected tools with a single
              cohesive platform built for real-world workforce workflows.
            </p>
          </div>

          <div data-gsap="stagger" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {CORE_MODULES.map((mod) => {
              const Icon = mod.icon;
              return (
                <div
                  key={mod.title}
                  data-gsap="stagger-item"
                  className="group p-7 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800 hover:border-[#94cb3d] shadow-sm hover:shadow-xl transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="w-12 h-12 rounded-2xl bg-[#94cb3d]/15 text-[#94cb3d] flex items-center justify-center mb-5 group-hover:scale-105 transition-transform">
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="text-lg font-bold text-zinc-900 dark:text-white mb-2">
                      {mod.title}
                    </h3>
                    <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed mb-5">
                      {mod.description}
                    </p>
                  </div>
                  <ul className="space-y-2 pt-4 border-t border-zinc-100 dark:border-zinc-800">
                    {mod.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-center gap-2 text-xs font-medium text-zinc-700 dark:text-zinc-300"
                      >
                        <CheckCircle2 className="h-4 w-4 text-[#94cb3d] shrink-0" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>

          <div className="mt-12 text-center">
            <Link
              href="/features"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 hover:border-[#94cb3d] text-sm font-semibold text-zinc-800 dark:text-zinc-100 transition-colors"
            >
              <span>View All Features & Deep-Dive Modules</span>
              <ArrowRight className="h-4 w-4 text-[#94cb3d]" />
            </Link>
          </div>
        </div>
      </section>

      {/* 4. INTERACTIVE ROLE-BASED PORTALS */}
      <section className="py-20 lg:py-24 bg-white dark:bg-zinc-950 border-y border-zinc-200/80 dark:border-zinc-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center space-y-3 mb-12">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#94cb3d]/15 text-[#94cb3d] text-xs font-semibold uppercase tracking-wider">
              Role-Based Workspaces
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900 dark:text-white">
              Tailored dashboards for every role in your organization
            </h2>
            <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400">
              Select a role below to explore how Coral Group HRMS adapts to each team.
            </p>
          </div>

          {/* Role Selector Tabs */}
          <div className="flex flex-wrap justify-center gap-2 mb-10">
            {ROLE_PORTALS.map((role) => {
              const isSelected = role.id === activeRole.id;
              return (
                <button
                  key={role.id}
                  type="button"
                  onClick={() => setActiveRoleId(role.id)}
                  className={`px-4 py-2.5 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-[#94cb3d] text-white shadow-md shadow-[#94cb3d]/25'
                      : 'bg-zinc-100 dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-800 hover:border-[#94cb3d]'
                  }`}
                >
                  {role.name}
                </button>
              );
            })}
          </div>

          {/* Role Detail Panel */}
          <div
            ref={rolePanelRef}
            className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/70 p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
          >
            <div className="lg:col-span-7 space-y-5">
              <span className="inline-block px-3 py-1 rounded-lg bg-[#94cb3d]/15 text-[#94cb3d] text-xs font-semibold">
                {activeRole.badge}
              </span>
              <h3 className="text-2xl sm:text-3xl font-bold text-zinc-900 dark:text-white">
                {activeRole.name} Portal — {activeRole.tagline}
              </h3>
              <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed">
                {activeRole.description}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {activeRole.highlights.map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-2.5 p-3 rounded-xl bg-white dark:bg-zinc-950 border border-zinc-200/80 dark:border-zinc-800"
                  >
                    <CheckCircle2 className="h-4 w-4 text-[#94cb3d] shrink-0 mt-0.5" />
                    <span className="text-xs sm:text-sm font-medium text-zinc-700 dark:text-zinc-300">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
              <div className="pt-2 flex flex-wrap gap-3">
                <a
                  href={`${DASHBOARD_URL}/auth/login`}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#94cb3d] text-white hover:bg-[#82b632] text-xs sm:text-sm font-semibold transition-colors"
                >
                  <span>Sign in as {activeRole.name}</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
                <Link
                  href="/solutions"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-950 text-xs sm:text-sm font-semibold text-zinc-800 dark:text-zinc-200 hover:border-[#94cb3d] transition-colors"
                >
                  Compare All Solutions
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 grid grid-cols-1 gap-4">
              {activeRole.metrics.map((m) => (
                <div
                  key={m.label}
                  className="p-6 rounded-2xl bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 flex items-center justify-between shadow-sm"
                >
                  <span className="text-sm font-medium text-zinc-500 dark:text-zinc-400">
                    {m.label}
                  </span>
                  <span className="text-2xl font-bold text-[#94cb3d]">{m.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. HOW IT WORKS (3-STEP WORKFLOW) */}
      <section className="py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto text-center space-y-3 mb-14">
            <span className="inline-block px-3.5 py-1 rounded-full bg-[#94cb3d]/15 text-[#94cb3d] text-xs font-semibold uppercase tracking-wider">
              How It Works
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900 dark:text-white">
              From onboarding to payday in three seamless steps
            </h2>
          </div>

          <div data-gsap="stagger" className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {WORKFLOW_STEPS.map((item) => (
              <div
                key={item.step}
                data-gsap="stagger-item"
                className="relative p-8 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800 shadow-sm space-y-4"
              >
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-[#94cb3d] text-white font-bold text-lg shadow-md shadow-[#94cb3d]/25">
                  {item.step}
                </div>
                <h3 className="text-xl font-bold text-zinc-900 dark:text-white">
                  {item.title}
                </h3>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. MOBILE GPS APP + ENTERPRISE SECURITY SPOTLIGHT */}
      <section className="py-20 bg-zinc-950 text-white border-y border-zinc-800">
        <div data-gsap="stagger" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Mobile Attendance Spotlight */}
          <div data-gsap="stagger-item" className="p-8 sm:p-10 rounded-3xl bg-zinc-900 border border-zinc-800 space-y-5">
            <div className="w-12 h-12 rounded-2xl bg-[#94cb3d]/15 text-[#94cb3d] flex items-center justify-center">
              <Smartphone className="h-6 w-6" />
            </div>
            <h3 className="text-2xl font-bold">
              Field-Ready Mobile GPS Attendance App
            </h3>
            <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
              Equip on-site and remote employees with our dedicated Android Attendance
              App. Every punch logs GPS coordinates, timestamps, and shift status
              straight into HR daily reports.
            </p>
            <ul className="space-y-2.5 text-sm text-zinc-300">
              <li className="flex items-center gap-2.5">
                <MapPin className="h-4 w-4 text-[#94cb3d]" />
                <span>Verified GPS check-in & check-out locations</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock className="h-4 w-4 text-[#94cb3d]" />
                <span>Live shift alerts & late-mark tracking</span>
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 text-[#94cb3d]" />
                <span>Instant sync with monthly payroll sheets</span>
              </li>
            </ul>
          </div>

          {/* Security & Architecture Spotlight */}
          <div data-gsap="stagger-item" className="p-8 sm:p-10 rounded-3xl bg-zinc-900 border border-zinc-800 space-y-5">
            <div className="w-12 h-12 rounded-2xl bg-[#94cb3d]/15 text-[#94cb3d] flex items-center justify-center">
              <Lock className="h-6 w-6" />
            </div>
            <h3 className="text-2xl font-bold">
              Enterprise-Grade Security & Separated Architecture
            </h3>
            <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
              Built with clean separation between your public corporate portal and
              authenticated Dashboard workspace—backed by JWT authentication, OTP
              verification, and full Super Admin audit logs.
            </p>
            <ul className="space-y-2.5 text-sm text-zinc-300">
              <li className="flex items-center gap-2.5">
                <ShieldCheck className="h-4 w-4 text-[#94cb3d]" />
                <span>Granular page & action-level permission guards</span>
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 text-[#94cb3d]" />
                <span>OTP email verification & login security alerts</span>
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 text-[#94cb3d]" />
                <span>Dedicated audit logs for every administrative change</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* 7. PRICING PREVIEW SECTION */}
      <section className="py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto text-center space-y-4 mb-12">
            <span className="inline-block px-3.5 py-1 rounded-full bg-[#94cb3d]/15 text-[#94cb3d] text-xs font-semibold uppercase tracking-wider">
              Transparent Pricing
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900 dark:text-white">
              Plans that scale with your workforce
            </h2>

            {/* Billing Toggle */}
            <div className="inline-flex items-center gap-3 p-1.5 rounded-2xl bg-zinc-200/70 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
              <button
                type="button"
                onClick={() => setAnnualBilling(false)}
                className={`px-4 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  !annualBilling
                    ? 'bg-white dark:bg-zinc-800 text-zinc-900 dark:text-white shadow-sm'
                    : 'text-zinc-600 dark:text-zinc-400'
                }`}
              >
                Monthly
              </button>
              <button
                type="button"
                onClick={() => setAnnualBilling(true)}
                className={`px-4 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  annualBilling
                    ? 'bg-[#94cb3d] text-white shadow-sm'
                    : 'text-zinc-600 dark:text-zinc-400'
                }`}
              >
                Annual (Save 20%)
              </button>
            </div>
          </div>

          <div data-gsap="stagger" className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {PRICING_PLANS.map((plan, idx) => (
              <div
                key={plan.name}
                data-gsap="stagger-item"
                className={`rounded-3xl p-8 flex flex-col justify-between transition-all ${
                  plan.popular
                    ? 'bg-zinc-950 text-white border-2 border-[#94cb3d] shadow-2xl relative'
                    : 'bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-sm'
                }`}
              >
                {plan.popular && (
                  <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-3.5 py-1 rounded-full bg-[#94cb3d] text-white text-xs font-bold uppercase tracking-wider">
                    Most Popular
                  </span>
                )}
                <div>
                  <h3 className="text-xl font-bold">{plan.name}</h3>
                  <p
                    className={`text-xs mt-1.5 ${
                      plan.popular ? 'text-zinc-400' : 'text-zinc-500 dark:text-zinc-400'
                    }`}
                  >
                    {plan.tagline}
                  </p>
                  <div className="mt-6 mb-6 flex items-baseline gap-1">
                    <span
                      ref={(el) => {
                        priceRefs.current[idx] = el;
                      }}
                      className="text-4xl font-bold inline-block"
                    >
                      {formatINR(annualBilling ? plan.annualPrice : plan.monthlyPrice)}
                    </span>
                    <span
                      className={`text-xs ${
                        plan.popular ? 'text-zinc-400' : 'text-zinc-500'
                      }`}
                    >
                      / month
                    </span>
                  </div>
                  <ul className="space-y-3 mb-8">
                    {plan.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5 text-sm">
                        <CheckCircle2 className="h-4 w-4 text-[#94cb3d] shrink-0 mt-0.5" />
                        <span
                          className={
                            plan.popular
                              ? 'text-zinc-200'
                              : 'text-zinc-700 dark:text-zinc-300'
                          }
                        >
                          {feat}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {plan.name === 'Enterprise' ? (
                  <Link
                    href="/contact"
                    className="w-full text-center py-3 rounded-xl border border-zinc-300 dark:border-zinc-700 hover:border-[#94cb3d] text-sm font-semibold transition-colors"
                  >
                    {plan.cta}
                  </Link>
                ) : (
                  <a
                    href={`${DASHBOARD_URL}/auth/signup`}
                    className={`w-full text-center py-3 rounded-xl text-sm font-semibold transition-colors ${
                      plan.popular
                        ? 'bg-[#94cb3d] text-white hover:bg-[#82b632]'
                        : 'bg-zinc-900 dark:bg-zinc-800 text-white hover:bg-[#94cb3d]'
                    }`}
                  >
                    {plan.cta}
                  </a>
                )}
              </div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              href="/pricing"
              className="text-sm font-semibold text-[#94cb3d] hover:underline"
            >
              See full feature comparison matrix →
            </Link>
          </div>
        </div>
      </section>

      {/* 8. TESTIMONIALS & FAQ */}
      <section className="py-20 lg:py-24 bg-white dark:bg-zinc-950 border-t border-zinc-200/80 dark:border-zinc-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
          {/* Testimonials */}
          <div>
            <div className="max-w-2xl mx-auto text-center space-y-3 mb-12">
              <span className="inline-block px-3.5 py-1 rounded-full bg-[#94cb3d]/15 text-[#94cb3d] text-xs font-semibold uppercase tracking-wider">
                Customer Stories
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900 dark:text-white">
                Trusted by HR & Finance leaders
              </h2>
            </div>

            <div data-gsap="stagger" className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {TESTIMONIALS.map((t) => (
                <div
                  key={t.author}
                  data-gsap="stagger-item"
                  className="p-7 rounded-2xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800 flex flex-col justify-between space-y-6"
                >
                  <div className="space-y-4">
                    <Quote className="h-7 w-7 text-[#94cb3d]/60" />
                    <p className="text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
                      &ldquo;{t.quote}&rdquo;
                    </p>
                  </div>
                  <div className="pt-4 border-t border-zinc-200 dark:border-zinc-800">
                    <p className="text-sm font-bold text-zinc-900 dark:text-white">
                      {t.author}
                    </p>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400">
                      {t.role} · {t.company}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* FAQ Accordion */}
          <div className="max-w-3xl mx-auto">
            <div className="text-center space-y-2 mb-10">
              <h2 className="text-2xl sm:text-3xl font-bold text-zinc-900 dark:text-white">
                Frequently Asked Questions
              </h2>
              <p className="text-sm text-zinc-600 dark:text-zinc-400">
                Quick answers about deployment, attendance tracking, and security.
              </p>
            </div>

            <div className="space-y-3">
              {FAQS.map((faq, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div
                    key={faq.q}
                    className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                      className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 cursor-pointer"
                    >
                      <span className="text-sm sm:text-base font-semibold text-zinc-900 dark:text-white">
                        {faq.q}
                      </span>
                      <ChevronDown
                        className={`h-5 w-5 text-zinc-500 shrink-0 transition-transform ${
                          isOpen ? 'rotate-180 text-[#94cb3d]' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-6 pb-5 text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed border-t border-zinc-200/70 dark:border-zinc-800 pt-3">
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 9. FINAL CTA BANNER */}
      <section className="py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div data-gsap="reveal" className="relative overflow-hidden rounded-3xl bg-zinc-950 text-white border border-zinc-800 px-8 py-14 sm:px-14 text-center space-y-6">
            <div className="absolute inset-0 bg-gradient-to-r from-[#94cb3d]/20 via-transparent to-[#94cb3d]/20 pointer-events-none" />
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight relative z-10 max-w-2xl mx-auto">
              Ready to modernize your HR & workforce operations?
            </h2>
            <p className="text-sm sm:text-base text-zinc-400 max-w-xl mx-auto relative z-10">
              Launch your Coral Group HRMS Dashboard today or connect with our team
              for a tailored enterprise walkthrough.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2 relative z-10">
              <a
                href={`${DASHBOARD_URL}/auth/signup`}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-[#94cb3d] text-white hover:bg-[#82b632] text-sm font-semibold shadow-lg shadow-[#94cb3d]/25 transition-all"
              >
                <span>Create Free Account</span>
                <ArrowRight className="h-4 w-4" />
              </a>
              <Link
                href="/contact"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl border border-zinc-700 bg-zinc-900 hover:bg-zinc-800 text-sm font-semibold text-white transition-colors"
              >
                <span>Book a Live Demo</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
