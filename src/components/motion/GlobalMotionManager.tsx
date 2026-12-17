'use client';

import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';

export function GlobalMotionManager() {
  const pathname = usePathname();
  const progressRef = useRef<HTMLDivElement>(null);
  const [curtainActive, setCurtainActive] = useState(false);
  const firstMount = useRef(true);

  // Scroll reading progress bar via direct DOM style mutation (zero React re-renders)
  useEffect(() => {
    let raf = 0;

    const updateProgress = () => {
      raf = 0;
      const bar = progressRef.current;
      if (!bar) return;
      const doc = document.documentElement;
      const maxScroll = doc.scrollHeight - window.innerHeight;
      const pct = maxScroll > 0 ? Math.min(100, Math.max(0, (window.scrollY / maxScroll) * 100)) : 0;
      bar.style.transform = `scaleX(${(pct / 100).toFixed(4)})`;
    };

    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(updateProgress);
    };

    updateProgress();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (raf) window.cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [pathname]);

  // Quick, non-blocking page fade transition on route change
  useEffect(() => {
    if (firstMount.current) {
      firstMount.current = false;
      return;
    }
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    setCurtainActive(true);
    const timer = window.setTimeout(() => setCurtainActive(false), 260);
    return () => window.clearTimeout(timer);
  }, [pathname]);

  // Delegated click ripple + scoped magnetic hover ONLY while pointer is over [data-magnetic]
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const onPointerDown = (e: PointerEvent) => {
      const target = (e.target as HTMLElement | null)?.closest<HTMLElement>('.btn');
      if (!target) return;

      const rect = target.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      const wave = document.createElement('span');
      wave.className = 'ripple-wave';
      wave.style.width = `${size}px`;
      wave.style.height = `${size}px`;
      wave.style.left = `${e.clientX - rect.left - size / 2}px`;
      wave.style.top = `${e.clientY - rect.top - size / 2}px`;

      target.appendChild(wave);
      window.setTimeout(() => wave.remove(), 620);
    };

    let activeMagnetic: HTMLElement | null = null;
    let activeRect: DOMRect | null = null;

    const onPointerOver = (e: PointerEvent) => {
      const el = (e.target as HTMLElement | null)?.closest<HTMLElement>('[data-magnetic]');
      if (el) {
        activeMagnetic = el;
        activeRect = el.getBoundingClientRect();
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!activeMagnetic || !activeRect) return;
      const dx = e.clientX - (activeRect.left + activeRect.width / 2);
      const dy = e.clientY - (activeRect.top + activeRect.height / 2);
      activeMagnetic.style.transform = `translate3d(${(dx * 0.22).toFixed(1)}px, ${(dy * 0.22).toFixed(1)}px, 0)`;
    };

    const onPointerOut = (e: PointerEvent) => {
      if (!activeMagnetic) return;
      const related = e.relatedTarget as HTMLElement | null;
      if (!related || !activeMagnetic.contains(related)) {
        activeMagnetic.style.transform = '';
        activeMagnetic = null;
        activeRect = null;
      }
    };

    document.addEventListener('pointerdown', onPointerDown, { passive: true });
    document.addEventListener('pointerover', onPointerOver, { passive: true });
    document.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('pointerout', onPointerOut, { passive: true });

    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('pointerover', onPointerOver);
      document.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('pointerout', onPointerOut);
    };
  }, []);

  return (
    <>
      <div
        ref={progressRef}
        aria-hidden="true"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          height: '3px',
          background: 'linear-gradient(90deg, #1F4A36, #B8935A, #F5EFE6)',
          transformOrigin: 'left center',
          transform: 'scaleX(0)',
          zIndex: 1000,
          pointerEvents: 'none',
          willChange: 'transform',
        }}
      />

      <div
        aria-hidden="true"
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 999,
          background: 'var(--ink)',
          pointerEvents: 'none',
          opacity: curtainActive ? 0.55 : 0,
          transition: 'opacity 0.26s var(--ease)',
        }}
      />
    </>
  );
}
