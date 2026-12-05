import React from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Compass,
  Layers,
  ShieldCheck,
  Users,
} from 'lucide-react';
import SiteShell from '@/components/site/SiteShell';
import { DASHBOARD_URL, ROLE_PORTALS } from '@/components/site/siteConfig';

const INDUSTRY_SOLUTIONS = [
  {
    icon: Building2,
    title: 'Multi-Branch Enterprises',
    description:
      'Manage multiple subsidiaries, office locations, and department hierarchies under one Super Admin console with centralized policies and branch-level HR managers.',
    points: [
      'Branch-wise employee & payroll segregation',
      'Unified master data & leave policies',
      'Executive cross-company reporting',
    ],
  },
  {
    icon: Compass,
    title: 'Field & On-Site Workforce',
    description:
      'Keep distributed engineering, logistics, and service teams connected with verified mobile GPS attendance check-ins, live shift tracking, and expense claims.',
    points: [
      'Android GPS check-in & location verification',
      'Real-time field attendance logs & alerts',
      'Instant travel reimbursement workflows',
    ],
  },
  {
    icon: Layers,
    title: 'Fast-Scaling Organizations',
    description:
      'Accelerate hiring with digital onboarding links, automated probation-based leave rules, and plug-and-play payroll that grows seamlessly from 20 to 2,000+ staff.',
    points: [
      'Paperless candidate joining forms',
      'Automated CL/PL accrual after probation',
      '5 enterprise themes & rapid team setup',
    ],
  },
];

export default function SolutionsPage() {
  return (
    <SiteShell>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-zinc-200/80 dark:border-zinc-800/80 py-16 lg:py-24">
        <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-[620px] h-[300px] bg-[#94cb3d]/15 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-5 relative z-10">
          <span data-gsap="hero-item" className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-xs font-semibold text-[#94cb3d] shadow-sm">
            <Users className="h-3.5 w-3.5" />
            Role-Based & Industry Solutions
          </span>
          <h1 data-gsap="hero-item" className="text-4xl sm:text-5xl font-bold tracking-tight text-zinc-900 dark:text-white max-w-3xl mx-auto leading-tight">
            Built for every team, from{' '}
            <span className="text-[#94cb3d]">Super Admins to frontline staff</span>
          </h1>
          <p data-gsap="hero-item" className="text-base sm:text-lg text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto">
            Each role gets a focused workspace with exact tools and permissions—zero
            clutter, maximum accountability.
          </p>
        </div>
      </section>

      {/* All 5 Role Portals */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {ROLE_PORTALS.map((role, index) => (
            <div
              key={role.id}
              data-gsap="reveal"
              className="rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800 p-8 lg:p-10 shadow-sm hover:border-[#94cb3d] transition-colors grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
            >
              <div className="lg:col-span-8 space-y-4">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="px-3 py-1 rounded-lg bg-[#94cb3d] text-white text-xs font-bold">
                    0{index + 1}
                  </span>
                  <span className="px-3 py-1 rounded-lg bg-[#94cb3d]/15 text-[#94cb3d] text-xs font-semibold">
                    {role.badge}
                  </span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold text-zinc-900 dark:text-white">
                  {role.name} Portal
                </h2>
                <p className="text-sm font-semibold text-zinc-700 dark:text-zinc-300">
                  {role.tagline}
                </p>
                <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  {role.description}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  {role.highlights.map((item) => (
                    <div
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-zinc-700 dark:text-zinc-300"
                    >
                      <CheckCircle2 className="h-4 w-4 text-[#94cb3d] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-4 space-y-3">
                {role.metrics.map((m) => (
                  <div
                    key={m.label}
                    className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-950 border border-zinc-200/80 dark:border-zinc-800 flex items-center justify-between"
                  >
                    <span className="text-xs font-medium text-zinc-500">
                      {m.label}
                    </span>
                    <span className="text-lg font-bold text-[#94cb3d]">
                      {m.value}
                    </span>
                  </div>
                ))}
                <a
                  href={`${DASHBOARD_URL}/auth/login`}
                  className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl bg-zinc-900 dark:bg-zinc-800 hover:bg-[#94cb3d] text-white text-xs font-semibold transition-colors"
                >
                  <span>Access {role.name} Portal</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Industry Use Cases */}
      <section className="py-16 lg:py-24 bg-white dark:bg-zinc-950 border-t border-zinc-200/80 dark:border-zinc-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto text-center space-y-3 mb-14">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#94cb3d]/15 text-[#94cb3d] text-xs font-semibold uppercase tracking-wider">
              <ShieldCheck className="h-3.5 w-3.5" />
              Designed to Adapt
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-zinc-900 dark:text-white">
              Solutions by Organization Type
            </h2>
          </div>

          <div data-gsap="stagger" className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {INDUSTRY_SOLUTIONS.map((sol) => {
              const Icon = sol.icon;
              return (
                <div
                  key={sol.title}
                  data-gsap="stagger-item"
                  className="p-8 rounded-2xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800 flex flex-col justify-between space-y-6"
                >
                  <div className="space-y-4">
                    <div className="w-12 h-12 rounded-2xl bg-[#94cb3d]/15 text-[#94cb3d] flex items-center justify-center">
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="text-xl font-bold text-zinc-900 dark:text-white">
                      {sol.title}
                    </h3>
                    <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                      {sol.description}
                    </p>
                  </div>
                  <ul className="space-y-2 pt-4 border-t border-zinc-200 dark:border-zinc-800">
                    {sol.points.map((pt) => (
                      <li
                        key={pt}
                        className="flex items-start gap-2 text-xs font-medium text-zinc-700 dark:text-zinc-300"
                      >
                        <CheckCircle2 className="h-4 w-4 text-[#94cb3d] shrink-0 mt-0.5" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>

          <div className="mt-14 text-center">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-[#94cb3d] text-white hover:bg-[#82b632] text-sm font-semibold shadow-lg shadow-[#94cb3d]/25 transition-all"
            >
              <span>Request a Custom Enterprise Demo</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
