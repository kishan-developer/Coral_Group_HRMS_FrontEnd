import React from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Award,
  Building2,
  Cpu,
  Globe2,
  HeartHandshake,
  ShieldCheck,
  Target,
} from 'lucide-react';
import SiteShell from '@/components/site/SiteShell';
import { DASHBOARD_URL } from '@/components/site/siteConfig';

const VALUES = [
  {
    icon: Target,
    title: 'Precision in Every Calculation',
    description:
      'From daily attendance minutes to monthly payslips and CL/PL accruals, we engineer deterministic HR workflows teams can trust.',
  },
  {
    icon: ShieldCheck,
    title: 'Security by Architecture',
    description:
      'With separated public and dashboard applications, JWT authentication, OTP verification, and role-based permissions, workforce data stays protected.',
  },
  {
    icon: HeartHandshake,
    title: 'Employee-First Simplicity',
    description:
      'Powerful enterprise tools should feel effortless—for Super Admins configuring policies and for employees submitting leaves on mobile.',
  },
  {
    icon: Cpu,
    title: 'Modern Full-Stack Engineering',
    description:
      'Built on Next.js, Node.js, MongoDB, and our dedicated Android Attendance App to deliver snappy performance across every device.',
  },
];

export default function AboutPage() {
  return (
    <SiteShell>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-zinc-200/80 dark:border-zinc-800/80 py-16 lg:py-24">
        <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-[#94cb3d]/15 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-5 relative z-10">
          <span data-gsap="hero-item" className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-xs font-semibold text-[#94cb3d] shadow-sm">
            <Building2 className="h-3.5 w-3.5" />
            About Coral Group HRMS
          </span>
          <h1 data-gsap="hero-item" className="text-4xl sm:text-5xl font-bold tracking-tight text-zinc-900 dark:text-white max-w-3xl mx-auto leading-tight">
            Empowering organizations with{' '}
            <span className="text-[#94cb3d]">intelligent workforce systems</span>
          </h1>
          <p data-gsap="hero-item" className="text-base sm:text-lg text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto leading-relaxed">
            Coral Group HRMS was designed to eliminate fragmented HR spreadsheets and
            give modern enterprises a single source of truth for people, attendance,
            and payroll.
          </p>
        </div>
      </section>

      {/* Story & Architecture Overview */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-5">
            <span className="text-xs font-bold uppercase tracking-widest text-[#94cb3d]">
              Our Mission
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-zinc-900 dark:text-white leading-tight">
              Built for real operational complexity across offices and field sites
            </h2>
            <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed">
              Managing a hybrid workforce across multiple branches means coordinating
              HR managers, finance controllers, IT support staff, and on-site field
              teams simultaneously. Legacy HR software forces everyone into clunky,
              one-size-fits-all screens.
            </p>
            <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed">
              Coral Group HRMS takes a clean, modular approach: a fast public FrontEnd
              for corporate presence and candidate joining forms, a dedicated
              multi-role Dashboard for internal operations, a robust API BackEnd, and
              a native Android Attendance App for live GPS check-ins.
            </p>
          </div>

          <div data-gsap="stagger" className="lg:col-span-6 grid grid-cols-2 gap-4">
            {[
              { icon: Globe2, value: 'Multi-Branch', label: 'Scalable Tenant Architecture' },
              { icon: ShieldCheck, value: '5 Portals', label: 'Role-Scoped Access Control' },
              { icon: Award, value: '99.9%', label: 'Reliable Payroll Accuracy' },
              { icon: Building2, value: 'End-to-End', label: 'Hire to Payslip Coverage' },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  data-gsap="stagger-item"
                  className="p-6 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800 shadow-sm space-y-3"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#94cb3d]/15 text-[#94cb3d] flex items-center justify-center">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="text-2xl font-bold text-zinc-900 dark:text-white">
                    {item.value}
                  </div>
                  <div className="text-xs text-zinc-500 dark:text-zinc-400">
                    {item.label}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-16 lg:py-24 bg-white dark:bg-zinc-950 border-y border-zinc-200/80 dark:border-zinc-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto text-center space-y-3 mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold text-zinc-900 dark:text-white">
              What Drives Coral Group
            </h2>
            <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400">
              Four core principles that guide every feature we build.
            </p>
          </div>

          <div data-gsap="stagger" className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {VALUES.map((val) => {
              const Icon = val.icon;
              return (
                <div
                  key={val.title}
                  data-gsap="stagger-item"
                  className="p-8 rounded-2xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800 flex items-start gap-5"
                >
                  <div className="w-12 h-12 rounded-2xl bg-[#94cb3d]/15 text-[#94cb3d] flex items-center justify-center shrink-0">
                    <Icon className="h-6 w-6" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-lg font-bold text-zinc-900 dark:text-white">
                      {val.title}
                    </h3>
                    <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                      {val.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-16 lg:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <h2 className="text-3xl font-bold text-zinc-900 dark:text-white">
            Experience Coral Group HRMS with your team
          </h2>
          <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 max-w-xl mx-auto">
            Ready to transform attendance, payroll, and onboarding? Get in touch or
            jump right into the dashboard.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <a
              href={`${DASHBOARD_URL}/auth/login`}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-[#94cb3d] text-white hover:bg-[#82b632] text-sm font-semibold shadow-lg shadow-[#94cb3d]/25 transition-all"
            >
              <span>Sign In to Dashboard</span>
              <ArrowRight className="h-4 w-4" />
            </a>
            <Link
              href="/contact"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 hover:border-[#94cb3d] text-sm font-semibold text-zinc-800 dark:text-zinc-100 transition-colors"
            >
              <span>Contact Our Team</span>
            </Link>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
