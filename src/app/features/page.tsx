'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import {
  ArrowRight,
  BarChart3,
  Briefcase,
  CalendarClock,
  CheckCircle2,
  Clock,
  CreditCard,
  FileSpreadsheet,
  GraduationCap,
  Laptop,
  Lock,
  MapPin,
  Receipt,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react';
import SiteShell from '@/components/site/SiteShell';
import { DASHBOARD_URL } from '@/components/site/siteConfig';

type Category = 'All' | 'Attendance' | 'Payroll' | 'Workforce' | 'Security';

const CATEGORIES: Category[] = [
  'All',
  'Attendance',
  'Payroll',
  'Workforce',
  'Security',
];

const FEATURE_MODULES = [
  {
    category: 'Attendance' as Category,
    icon: Clock,
    title: 'Daily & Monthly Attendance Engine',
    summary:
      'Monitor live workforce presence across departments with automated status strips, late-arrival alerts, and bulk CSV log uploads.',
    capabilities: [
      'Real-time daily check-in/out monitoring',
      'Monthly attendance calendar grids & heatmaps',
      'CSV import & regularization approval workflow',
      'Department & hourly punch analytics',
    ],
  },
  {
    category: 'Attendance' as Category,
    icon: MapPin,
    title: 'Mobile GPS & Shift Scheduling',
    summary:
      'Sync field staff GPS check-ins from the Coral Group Android app and organize rotating or fixed shift rosters effortlessly.',
    capabilities: [
      'Verified GPS coordinates on every field punch',
      'Shift creation, assignment & conflict alerts',
      'Shift audit logs & calendar view',
      'Desk vs. field attendance reports',
    ],
  },
  {
    category: 'Payroll' as Category,
    icon: CreditCard,
    title: 'Automated Monthly Payroll',
    summary:
      'Calculate error-free salaries directly from verified attendance, leaves, configurable earnings, and statutory deductions.',
    capabilities: [
      'Custom salary structures & components',
      'Attendance-linked pro-rata deductions',
      'Instant PDF payslip generation & distribution',
      'Tax management & statutory compliance reports',
    ],
  },
  {
    category: 'Payroll' as Category,
    icon: Receipt,
    title: 'Expenses, Reimbursements & Loans',
    summary:
      'Manage employee expense claims, travel reimbursements, and salary advance loans inside one auditable finance pipeline.',
    capabilities: [
      'Configurable expense policies & limits',
      'Multi-level Accounts approval workflows',
      'Employee loan tracking & EMI recovery',
      'Financial & expense summary exports',
    ],
  },
  {
    category: 'Workforce' as Category,
    icon: Users,
    title: 'Digital Onboarding & Joining Forms',
    summary:
      'Generate tokenized joining links for new hires to submit personal, banking, education, and family details online before Day 1.',
    capabilities: [
      'Time-bound secure candidate joining URLs',
      'HR submission review & draft approval',
      'Resend & deactivate link controls',
      'Automatic conversion into employee records',
    ],
  },
  {
    category: 'Workforce' as Category,
    icon: CalendarClock,
    title: 'Leave Management & Probation Rules',
    summary:
      'Automate Casual Leave (CL) and Privilege Leave (PL) accrual with probation-aware policies, holiday bars, and email alerts.',
    capabilities: [
      'Auto-credit CL/PL based on joining date',
      'Real-time balance tracking for employees',
      'Manager approval emails & remark trails',
      'Leave reports & policy templates',
    ],
  },
  {
    category: 'Workforce' as Category,
    icon: Briefcase,
    title: 'Recruitment & Performance Appraisals',
    summary:
      'Track open job requisitions, interview pipelines, OKR goals, and periodic performance reviews in one HR workspace.',
    capabilities: [
      'Candidate & interview stage tracking',
      'Employee goal setting & KPI reviews',
      'Structured appraisal cycles',
      'Team performance drawers & insights',
    ],
  },
  {
    category: 'Workforce' as Category,
    icon: Laptop,
    title: 'Assets & Employee Training',
    summary:
      'Maintain a live inventory of laptops and hardware assigned to employees alongside training courses and calendars.',
    capabilities: [
      'Company asset inventory & assignment logs',
      'Return tracking on employee exit',
      'Training catalog & scheduled sessions',
      'Employee certification history',
    ],
  },
  {
    category: 'Security' as Category,
    icon: ShieldCheck,
    title: 'Multi-Tenant RBAC & Access Control',
    summary:
      'Assign Super Admin, HR Manager, Accounts, Support, and Employee roles with fine-grained page and action permissions.',
    capabilities: [
      'Per-user page & action permission toggles',
      'Multi-company branch management',
      'Protected role guards on every route',
      'Subscription & master configuration controls',
    ],
  },
  {
    category: 'Security' as Category,
    icon: Lock,
    title: 'Audit Logs & OTP Account Security',
    summary:
      'Safeguard sensitive payroll and personnel records with email OTP verification, login alerts, and full administrative audit trails.',
    capabilities: [
      '6-digit OTP verification & password reset',
      'Automated login security notification emails',
      'JWT session lifecycle management',
      'Exportable Super Admin audit logs',
    ],
  },
  {
    category: 'Workforce' as Category,
    icon: FileSpreadsheet,
    title: 'Master Workforce Reporting Suite',
    summary:
      'Generate ready-to-share daily, monthly, yearly, staff log, and executive compliance reports without manual formulas.',
    capabilities: [
      'Daily, monthly & yearly attendance exports',
      'Master employee directory spreadsheets',
      'Executive summary downloads',
      'Role-scoped report visibility',
    ],
  },
  {
    category: 'Workforce' as Category,
    icon: GraduationCap,
    title: 'Internal Support Desk & Knowledge Base',
    summary:
      'Resolve HR and IT queries faster with employee ticketing, live chat support, announcements, and self-service guides.',
    capabilities: [
      'Prioritized support ticket queues',
      'Live chat & quick ticket updates',
      'Searchable company knowledge base',
      'Company-wide announcements feed',
    ],
  },
];

export default function FeaturesPage() {
  const [selectedCategory, setSelectedCategory] = useState<Category>('All');
  const gridRef = useRef<HTMLDivElement>(null);

  const filteredModules =
    selectedCategory === 'All'
      ? FEATURE_MODULES
      : FEATURE_MODULES.filter((m) => m.category === selectedCategory);

  useEffect(() => {
    if (!gridRef.current) return;
    const cards = gridRef.current.querySelectorAll('[data-feature-card]');
    if (cards.length === 0) return;
    gsap.fromTo(
      cards,
      { opacity: 0, y: 22, scale: 0.98 },
      { opacity: 1, y: 0, scale: 1, duration: 0.45, stagger: 0.05, ease: 'power3.out' }
    );
  }, [selectedCategory]);

  return (
    <SiteShell>
      {/* Hero Banner */}
      <section className="relative overflow-hidden border-b border-zinc-200/80 dark:border-zinc-800/80 py-16 lg:py-24">
        <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-[640px] h-[320px] bg-[#94cb3d]/15 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-5 relative z-10">
          <span data-gsap="hero-item" className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-xs font-semibold text-[#94cb3d] shadow-sm">
            <Sparkles className="h-3.5 w-3.5" />
            12+ Integrated Enterprise Modules
          </span>
          <h1 data-gsap="hero-item" className="text-4xl sm:text-5xl font-bold tracking-tight text-zinc-900 dark:text-white max-w-3xl mx-auto leading-tight">
            Powerful HRMS features built for{' '}
            <span className="text-[#94cb3d]">speed, accuracy & scale</span>
          </h1>
          <p data-gsap="hero-item" className="text-base sm:text-lg text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto">
            Explore every module powering Coral Group HRMS—from GPS attendance and
            automated payroll to digital onboarding and granular RBAC governance.
          </p>

          {/* Category Filter Pills */}
          <div className="pt-4 flex flex-wrap items-center justify-center gap-2">
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                    active
                      ? 'bg-[#94cb3d] text-white shadow-md shadow-[#94cb3d]/25'
                      : 'bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-800 hover:border-[#94cb3d]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Modules Grid */}
      <section className="py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredModules.map((mod) => {
              const Icon = mod.icon;
              return (
                <div
                  key={mod.title}
                  data-feature-card
                  className="p-7 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800 hover:border-[#94cb3d] shadow-sm hover:shadow-xl transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <div className="w-12 h-12 rounded-2xl bg-[#94cb3d]/15 text-[#94cb3d] flex items-center justify-center">
                        <Icon className="h-6 w-6" />
                      </div>
                      <span className="px-2.5 py-1 rounded-lg bg-zinc-100 dark:bg-zinc-800 text-[11px] font-semibold text-zinc-600 dark:text-zinc-400">
                        {mod.category}
                      </span>
                    </div>
                    <h2 className="text-lg font-bold text-zinc-900 dark:text-white mb-2">
                      {mod.title}
                    </h2>
                    <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed mb-5">
                      {mod.summary}
                    </p>
                  </div>
                  <ul className="space-y-2 pt-4 border-t border-zinc-100 dark:border-zinc-800">
                    {mod.capabilities.map((cap) => (
                      <li
                        key={cap}
                        className="flex items-start gap-2 text-xs font-medium text-zinc-700 dark:text-zinc-300"
                      >
                        <CheckCircle2 className="h-4 w-4 text-[#94cb3d] shrink-0 mt-0.5" />
                        <span>{cap}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Bottom Integration & CTA Strip */}
      <section className="py-16 bg-white dark:bg-zinc-950 border-t border-zinc-200/80 dark:border-zinc-800/80">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <div className="w-14 h-14 rounded-2xl bg-[#94cb3d]/15 text-[#94cb3d] flex items-center justify-center mx-auto">
            <BarChart3 className="h-7 w-7" />
          </div>
          <h2 className="text-3xl font-bold text-zinc-900 dark:text-white">
            Want to see these modules live in action?
          </h2>
          <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 max-w-xl mx-auto">
            Sign directly into your Coral Group HRMS Dashboard or book a guided
            walkthrough with our product specialists.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <a
              href={`${DASHBOARD_URL}/auth/login`}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#94cb3d] text-white hover:bg-[#82b632] text-sm font-semibold shadow-md shadow-[#94cb3d]/25 transition-all"
            >
              <span>Launch Dashboard</span>
              <ArrowRight className="h-4 w-4" />
            </a>
            <Link
              href="/solutions"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 hover:border-[#94cb3d] text-sm font-semibold text-zinc-800 dark:text-zinc-100 transition-colors"
            >
              <span>Explore Role Solutions</span>
            </Link>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
