'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ArrowRight, Check, CheckCircle2, Minus, Sparkles } from 'lucide-react';
import SiteShell from '@/components/site/SiteShell';
import { DASHBOARD_URL, PRICING_PLANS, formatINR } from '@/components/site/siteConfig';

const COMPARISON_ROWS = [
  { feature: 'Active Employees', starter: 'Up to 50', pro: 'Up to 250', enterprise: 'Unlimited' },
  { feature: 'Daily & Monthly Attendance', starter: true, pro: true, enterprise: true },
  { feature: 'Digital Employee Joining Forms', starter: true, pro: true, enterprise: true },
  { feature: 'CL / PL Leave Management', starter: true, pro: true, enterprise: true },
  { feature: 'Mobile GPS Attendance App', starter: false, pro: true, enterprise: true },
  { feature: 'Automated Monthly Payroll & Payslips', starter: false, pro: true, enterprise: true },
  { feature: 'Expenses, Reimbursements & Loans', starter: false, pro: true, enterprise: true },
  { feature: 'Shift Rosters & Regularization', starter: false, pro: true, enterprise: true },
  { feature: 'Multi-Company Super Admin Console', starter: false, pro: false, enterprise: true },
  { feature: 'Page & Action-Level RBAC Controls', starter: false, pro: true, enterprise: true },
  { feature: 'Full Security Audit Logs', starter: false, pro: false, enterprise: true },
  { feature: 'Support SLA', starter: 'Email', pro: 'Priority', enterprise: '24/7 Dedicated' },
];

function renderCell(val: boolean | string) {
  if (typeof val === 'string') {
    return (
      <span className="text-xs sm:text-sm font-semibold text-zinc-800 dark:text-zinc-200">
        {val}
      </span>
    );
  }
  return val ? (
    <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#94cb3d]/15 text-[#94cb3d]">
      <Check className="h-4 w-4" />
    </span>
  ) : (
    <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-zinc-100 dark:bg-zinc-800 text-zinc-400">
      <Minus className="h-4 w-4" />
    </span>
  );
}

export default function PricingPage() {
  const [annualBilling, setAnnualBilling] = useState(true);
  const priceRefs = useRef<(HTMLSpanElement | null)[]>([]);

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
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-zinc-200/80 dark:border-zinc-800/80 py-16 lg:py-24">
        <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-[620px] h-[300px] bg-[#94cb3d]/15 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-5 relative z-10">
          <span data-gsap="hero-item" className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-xs font-semibold text-[#94cb3d] shadow-sm">
            <Sparkles className="h-3.5 w-3.5" />
            Simple, Predictable Pricing (INR)
          </span>
          <h1 data-gsap="hero-item" className="text-4xl sm:text-5xl font-bold tracking-tight text-zinc-900 dark:text-white max-w-3xl mx-auto leading-tight">
            Choose the right plan for your{' '}
            <span className="text-[#94cb3d]">growing workforce</span>
          </h1>
          <p data-gsap="hero-item" className="text-base sm:text-lg text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto">
            No hidden setup fees. Switch plans anytime as your organization expands
            across departments and branches.
          </p>

          {/* Toggle */}
          <div className="pt-2">
            <div className="inline-flex items-center gap-3 p-1.5 rounded-2xl bg-zinc-200/70 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
              <button
                type="button"
                onClick={() => setAnnualBilling(false)}
                className={`px-5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                  !annualBilling
                    ? 'bg-white dark:bg-zinc-800 text-zinc-900 dark:text-white shadow-sm'
                    : 'text-zinc-600 dark:text-zinc-400'
                }`}
              >
                Monthly Billing
              </button>
              <button
                type="button"
                onClick={() => setAnnualBilling(true)}
                className={`px-5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                  annualBilling
                    ? 'bg-[#94cb3d] text-white shadow-sm'
                    : 'text-zinc-600 dark:text-zinc-400'
                }`}
              >
                Annual Billing (Save 20%)
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Plan Cards */}
      <section className="py-16 lg:py-20">
        <div data-gsap="stagger" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-3 gap-6">
          {PRICING_PLANS.map((plan, idx) => (
            <div
              key={plan.name}
              data-gsap="stagger-item"
              className={`rounded-3xl p-8 flex flex-col justify-between ${
                plan.popular
                  ? 'bg-zinc-950 text-white border-2 border-[#94cb3d] shadow-2xl relative'
                  : 'bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-sm'
              }`}
            >
              {plan.popular && (
                <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-3.5 py-1 rounded-full bg-[#94cb3d] text-white text-xs font-bold uppercase tracking-wider">
                  Recommended
                </span>
              )}
              <div>
                <h2 className="text-2xl font-bold">{plan.name}</h2>
                <p
                  className={`text-xs sm:text-sm mt-1.5 ${
                    plan.popular ? 'text-zinc-400' : 'text-zinc-500 dark:text-zinc-400'
                  }`}
                >
                  {plan.tagline}
                </p>
                <div className="mt-6 mb-6 flex items-baseline gap-1.5">
                  <span
                    ref={(el) => {
                      priceRefs.current[idx] = el;
                    }}
                    className="text-4xl sm:text-5xl font-bold inline-block"
                  >
                    {formatINR(annualBilling ? plan.annualPrice : plan.monthlyPrice)}
                  </span>
                  <span
                    className={`text-xs ${
                      plan.popular ? 'text-zinc-400' : 'text-zinc-500'
                    }`}
                  >
                    / month {annualBilling ? '(billed annually)' : ''}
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
                  className="w-full text-center py-3.5 rounded-xl border border-zinc-300 dark:border-zinc-700 hover:border-[#94cb3d] text-sm font-semibold transition-colors"
                >
                  {plan.cta}
                </Link>
              ) : (
                <a
                  href={`${DASHBOARD_URL}/auth/signup`}
                  className={`w-full text-center py-3.5 rounded-xl text-sm font-semibold transition-colors ${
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
      </section>

      {/* Feature Comparison Matrix */}
      <section className="py-16 lg:py-24 bg-white dark:bg-zinc-950 border-t border-zinc-200/80 dark:border-zinc-800/80">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-2 mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-zinc-900 dark:text-white">
              Detailed Feature Comparison
            </h2>
            <p className="text-sm text-zinc-600 dark:text-zinc-400">
              Compare every capability across Starter, Professional, and Enterprise tiers.
            </p>
          </div>

          <div data-gsap="reveal" className="overflow-x-auto rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950">
                  <th className="py-4 px-5 text-xs font-bold uppercase tracking-wider text-zinc-500">
                    Capability
                  </th>
                  <th className="py-4 px-5 text-center text-xs font-bold uppercase tracking-wider text-zinc-700 dark:text-zinc-300">
                    Starter
                  </th>
                  <th className="py-4 px-5 text-center text-xs font-bold uppercase tracking-wider text-[#94cb3d]">
                    Professional
                  </th>
                  <th className="py-4 px-5 text-center text-xs font-bold uppercase tracking-wider text-zinc-700 dark:text-zinc-300">
                    Enterprise
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-200/70 dark:divide-zinc-800">
                {COMPARISON_ROWS.map((row) => (
                  <tr
                    key={row.feature}
                    className="hover:bg-zinc-50/70 dark:hover:bg-zinc-950/60 transition-colors"
                  >
                    <td className="py-4 px-5 text-sm font-medium text-zinc-800 dark:text-zinc-200">
                      {row.feature}
                    </td>
                    <td className="py-4 px-5 text-center">{renderCell(row.starter)}</td>
                    <td className="py-4 px-5 text-center">{renderCell(row.pro)}</td>
                    <td className="py-4 px-5 text-center">
                      {renderCell(row.enterprise)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-12 text-center">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#94cb3d] text-white hover:bg-[#82b632] text-sm font-semibold shadow-md shadow-[#94cb3d]/25 transition-all"
            >
              <span>Need a Custom Enterprise Quote? Talk to Sales</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
