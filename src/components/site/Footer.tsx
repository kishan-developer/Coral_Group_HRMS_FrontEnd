import React from 'react';
import Link from 'next/link';
import { Mail, MapPin, Phone, ShieldCheck, ArrowUpRight } from 'lucide-react';
import { DASHBOARD_URL } from './siteConfig';

export default function Footer() {
  return (
    <footer className="bg-zinc-950 text-zinc-300 border-t border-zinc-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Column */}
          <div className="space-y-4">
            <Link href="/" className="inline-flex items-center gap-3">
              <div className="p-2 bg-white rounded-xl shadow-sm">
                <img
                  src="/logo.png"
                  alt="Coral Group Logo"
                  className="h-7 w-auto object-contain"
                />
              </div>
              <div>
                <div className="text-base font-bold text-white leading-tight">
                  Coral Group
                </div>
                <div className="text-[11px] font-semibold uppercase tracking-widest text-[#94cb3d]">
                  HRMS Platform
                </div>
              </div>
            </Link>
            <p className="text-sm text-zinc-400 leading-relaxed">
              Modern enterprise Human Resource Management System for live GPS
              attendance, automated payroll, digital onboarding, and role-based
              workforce governance.
            </p>
            <div className="inline-flex items-center gap-2 text-xs text-zinc-400 bg-zinc-900 border border-zinc-800 px-3 py-1.5 rounded-full">
              <ShieldCheck className="h-4 w-4 text-[#94cb3d]" />
              <span>Enterprise RBAC & Audit Ready</span>
            </div>
          </div>

          {/* Product Column */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Product
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/features" className="text-zinc-400 hover:text-[#94cb3d] transition-colors">
                  All Features & Modules
                </Link>
              </li>
              <li>
                <Link href="/solutions" className="text-zinc-400 hover:text-[#94cb3d] transition-colors">
                  Role-Based Portals
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="text-zinc-400 hover:text-[#94cb3d] transition-colors">
                  Pricing & Plans
                </Link>
              </li>
              <li>
                <a
                  href={`${DASHBOARD_URL}/auth/login`}
                  className="inline-flex items-center gap-1 text-zinc-400 hover:text-[#94cb3d] transition-colors"
                >
                  <span>Dashboard Login</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </li>
            </ul>
          </div>

          {/* Company Column */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Company
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/about" className="text-zinc-400 hover:text-[#94cb3d] transition-colors">
                  About Coral Group
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-zinc-400 hover:text-[#94cb3d] transition-colors">
                  Contact & Book a Demo
                </Link>
              </li>
              <li>
                <a
                  href={`${DASHBOARD_URL}/auth/signup`}
                  className="text-zinc-400 hover:text-[#94cb3d] transition-colors"
                >
                  Create Workspace Account
                </a>
              </li>
              <li>
                <a
                  href={`${DASHBOARD_URL}/auth/reset-password`}
                  className="text-zinc-400 hover:text-[#94cb3d] transition-colors"
                >
                  Reset Account Password
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Get in Touch
            </h3>
            <ul className="space-y-3 text-sm text-zinc-400">
              <li className="flex items-start gap-2.5">
                <Mail className="h-4 w-4 text-[#94cb3d] shrink-0 mt-0.5" />
                <span>hr-support@coral-group.in</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="h-4 w-4 text-[#94cb3d] shrink-0 mt-0.5" />
                <span>+91 (800) 123-4567</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-[#94cb3d] shrink-0 mt-0.5" />
                <span>Coral Group Corporate Park, India</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-6 border-t border-zinc-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
          <p>© {new Date().getFullYear()} Coral Group HRMS. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="/about" className="hover:text-zinc-300 transition-colors">
              Privacy & Security
            </Link>
            <Link href="/contact" className="hover:text-zinc-300 transition-colors">
              Support SLA
            </Link>
            <a
              href={`${DASHBOARD_URL}/auth/login`}
              className="text-[#94cb3d] hover:underline font-medium"
            >
              Launch Dashboard →
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
