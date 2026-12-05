'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function GsapEffects({ children }: { children: React.ReactNode }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      // 1. Hero staggered text entrance
      const heroItems = container.querySelectorAll('[data-gsap="hero-item"]');
      if (heroItems.length > 0) {
        gsap.from(heroItems, {
          y: 28,
          opacity: 0,
          duration: 0.75,
          stagger: 0.1,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        });
      }

      // 2. Hero showcase card entrance + gentle float
      const heroCard = container.querySelector('[data-gsap="hero-card"]');
      if (heroCard) {
        gsap.from(heroCard, {
          y: 36,
          scale: 0.96,
          opacity: 0,
          duration: 0.9,
          delay: 0.18,
          ease: 'power3.out',
          clearProps: 'opacity,scale',
          onComplete: () => {
            gsap.to(heroCard, {
              y: -8,
              duration: 3.2,
              repeat: -1,
              yoyo: true,
              ease: 'sine.inOut',
            });
          },
        });
      }

      // 3. Animated progress bars inside dashboard preview
      const progressBars = container.querySelectorAll('[data-gsap="progress"]');
      if (progressBars.length > 0) {
        gsap.from(progressBars, {
          scaleX: 0,
          transformOrigin: 'left center',
          duration: 1.05,
          delay: 0.45,
          stagger: 0.14,
          ease: 'power3.out',
        });
      }

      // 4. Scroll-triggered single block reveals
      container.querySelectorAll('[data-gsap="reveal"]').forEach((el) => {
        gsap.from(el, {
          y: 32,
          opacity: 0,
          duration: 0.75,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 86%',
            once: true,
          },
        });
      });

      // 5. Scroll-triggered staggered grids
      container.querySelectorAll('[data-gsap="stagger"]').forEach((group) => {
        const items = group.querySelectorAll('[data-gsap="stagger-item"]');
        if (items.length === 0) return;

        gsap.from(items, {
          y: 32,
          opacity: 0,
          duration: 0.65,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: group,
            start: 'top 84%',
            once: true,
          },
        });
      });
    }, container);

    return () => {
      ctx.revert();
    };
  }, [pathname]);

  return <div ref={containerRef}>{children}</div>;
}
