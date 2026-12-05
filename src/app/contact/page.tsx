'use client';

import React, { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  Send,
} from 'lucide-react';
import SiteShell from '@/components/site/SiteShell';
import { DASHBOARD_URL } from '@/components/site/siteConfig';

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    workEmail: '',
    companyName: '',
    teamSize: '51-250',
    topic: 'Book a Live Demo',
    message: '',
  });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <SiteShell>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-zinc-200/80 dark:border-zinc-800/80 py-16 lg:py-20">
        <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-[560px] h-[280px] bg-[#94cb3d]/15 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4 relative z-10">
          <span data-gsap="hero-item" className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-xs font-semibold text-[#94cb3d] shadow-sm">
            <MessageSquare className="h-3.5 w-3.5" />
            Contact & Live Demo
          </span>
          <h1 data-gsap="hero-item" className="text-4xl sm:text-5xl font-bold tracking-tight text-zinc-900 dark:text-white max-w-2xl mx-auto">
            Let&apos;s talk about your{' '}
            <span className="text-[#94cb3d]">HRMS deployment</span>
          </h1>
          <p data-gsap="hero-item" className="text-base text-zinc-600 dark:text-zinc-400 max-w-xl mx-auto">
            Schedule a personalized walkthrough of all five role portals, ask about
            enterprise pricing, or reach our technical onboarding team.
          </p>
        </div>
      </section>

      {/* Contact Grid */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left Info Cards */}
          <div data-gsap="reveal" className="lg:col-span-5 space-y-6">
            <div className="p-7 rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800 shadow-sm space-y-6">
              <h2 className="text-xl font-bold text-zinc-900 dark:text-white">
                Direct Support Channels
              </h2>

              <div className="space-y-4">
                <div className="flex items-start gap-3.5">
                  <div className="p-2.5 rounded-xl bg-[#94cb3d]/15 text-[#94cb3d]">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-zinc-900 dark:text-white">
                      Email Us
                    </p>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400">
                      hr-support@coral-group.in
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="p-2.5 rounded-xl bg-[#94cb3d]/15 text-[#94cb3d]">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-zinc-900 dark:text-white">
                      Sales & Onboarding Desk
                    </p>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400">
                      +91 (800) 123-4567
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="p-2.5 rounded-xl bg-[#94cb3d]/15 text-[#94cb3d]">
                    <Clock className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-zinc-900 dark:text-white">
                      Business Hours
                    </p>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400">
                      Mon – Sat, 9:00 AM – 7:00 PM IST
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="p-2.5 rounded-xl bg-[#94cb3d]/15 text-[#94cb3d]">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-zinc-900 dark:text-white">
                      Corporate Office
                    </p>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400">
                      Coral Group Corporate Park, India
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Already a customer card */}
            <div className="p-7 rounded-3xl bg-zinc-950 text-white border border-zinc-800 space-y-4">
              <h3 className="text-lg font-bold">Already using Coral Group HRMS?</h3>
              <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                Jump directly to the Dashboard portal to access your workspace,
                submit internal support tickets, or manage employees.
              </p>
              <a
                href={`${DASHBOARD_URL}/auth/login`}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#94cb3d] text-white hover:bg-[#82b632] text-xs font-semibold transition-colors"
              >
                <span>Go to Dashboard Login</span>
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Right Form */}
          <div data-gsap="reveal" className="lg:col-span-7">
            <div className="p-8 sm:p-10 rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800 shadow-sm">
              {submitted ? (
                <div className="py-12 text-center space-y-4">
                  <div className="w-16 h-16 rounded-full bg-[#94cb3d]/15 text-[#94cb3d] flex items-center justify-center mx-auto">
                    <CheckCircle2 className="h-9 w-9" />
                  </div>
                  <h2 className="text-2xl font-bold text-zinc-900 dark:text-white">
                    Request Received!
                  </h2>
                  <p className="text-sm text-zinc-600 dark:text-zinc-400 max-w-md mx-auto">
                    Thank you, <span className="font-semibold text-zinc-900 dark:text-white">{formData.fullName}</span>. Our Coral Group HRMS team will contact you at{' '}
                    <span className="font-semibold text-[#94cb3d]">{formData.workEmail}</span> shortly.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({
                        fullName: '',
                        workEmail: '',
                        companyName: '',
                        teamSize: '51-250',
                        topic: 'Book a Live Demo',
                        message: '',
                      });
                    }}
                    className="mt-4 px-5 py-2.5 rounded-xl border border-zinc-300 dark:border-zinc-700 text-xs font-semibold hover:border-[#94cb3d] transition-colors cursor-pointer"
                  >
                    Send Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <h2 className="text-2xl font-bold text-zinc-900 dark:text-white">
                      Book a Demo or Send a Message
                    </h2>
                    <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 mt-1">
                      Fill in your details and our specialists will reach out within 1
                      business day.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1.5">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        name="fullName"
                        required
                        value={formData.fullName}
                        onChange={handleChange}
                        placeholder="e.g. Aarav Sharma"
                        className="w-full px-4 py-2.5 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 text-sm focus:outline-none focus:ring-2 focus:ring-[#94cb3d]/50"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1.5">
                        Work Email *
                      </label>
                      <input
                        type="email"
                        name="workEmail"
                        required
                        value={formData.workEmail}
                        onChange={handleChange}
                        placeholder="you@company.com"
                        className="w-full px-4 py-2.5 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 text-sm focus:outline-none focus:ring-2 focus:ring-[#94cb3d]/50"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1.5">
                        Company Name *
                      </label>
                      <input
                        type="text"
                        name="companyName"
                        required
                        value={formData.companyName}
                        onChange={handleChange}
                        placeholder="Your Organization"
                        className="w-full px-4 py-2.5 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 text-sm focus:outline-none focus:ring-2 focus:ring-[#94cb3d]/50"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1.5">
                        Workforce Size
                      </label>
                      <select
                        name="teamSize"
                        value={formData.teamSize}
                        onChange={handleChange}
                        className="w-full px-4 py-2.5 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 text-sm focus:outline-none focus:ring-2 focus:ring-[#94cb3d]/50"
                      >
                        <option value="1-50">1 – 50 employees</option>
                        <option value="51-250">51 – 250 employees</option>
                        <option value="251-1000">251 – 1,000 employees</option>
                        <option value="1000+">1,000+ employees</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1.5">
                      How can we help?
                    </label>
                    <select
                      name="topic"
                      value={formData.topic}
                      onChange={handleChange}
                      className="w-full px-4 py-2.5 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 text-sm focus:outline-none focus:ring-2 focus:ring-[#94cb3d]/50"
                    >
                      <option value="Book a Live Demo">Book a Live Demo</option>
                      <option value="Enterprise Pricing Quote">
                        Enterprise Pricing Quote
                      </option>
                      <option value="Mobile GPS App Setup">
                        Mobile GPS Attendance App Setup
                      </option>
                      <option value="Technical Support">Technical Support</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1.5">
                      Project Details / Questions
                    </label>
                    <textarea
                      name="message"
                      rows={4}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Tell us about your attendance, payroll, or multi-branch requirements..."
                      className="w-full px-4 py-2.5 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 text-sm focus:outline-none focus:ring-2 focus:ring-[#94cb3d]/50"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-xl bg-[#94cb3d] text-white hover:bg-[#82b632] text-sm font-semibold shadow-lg shadow-[#94cb3d]/25 transition-all cursor-pointer"
                  >
                    <Send className="h-4 w-4" />
                    <span>Submit Request</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
