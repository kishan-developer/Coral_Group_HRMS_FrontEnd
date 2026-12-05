import React from 'react';
import Navbar from './Navbar';
import Footer from './Footer';
import GsapEffects from './GsapEffects';

export default function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col bg-zinc-50 dark:bg-[#09090b] text-zinc-900 dark:text-zinc-100 font-sans selection:bg-[#94cb3d]/30">
      <Navbar />
      <main className="flex-1">
        <GsapEffects>{children}</GsapEffects>
      </main>
      <Footer />
    </div>
  );
}
