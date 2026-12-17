'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

export function ScrollRevealObserver() {
  const pathname = usePathname();

  useEffect(() => {
    const pending = new Set(Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]')));
    if (pending.size === 0) return;

    const reveal = (el: HTMLElement) => {
      el.classList.add('is-visible');
      pending.delete(el);
    };

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || typeof IntersectionObserver === 'undefined') {
      pending.forEach((el) => reveal(el));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            reveal(entry.target as HTMLElement);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0, rootMargin: '0px 0px 40px 0px' }
    );

    const sweep = () => {
      const limit = window.innerHeight + 40;
      pending.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top <= limit) {
          reveal(el);
          observer.unobserve(el);
        }
      });
      if (pending.size === 0) {
        window.removeEventListener('scroll', onScroll);
      }
    };

    let raf = 0;
    const onScroll = () => {
      if (!raf) {
        raf = window.requestAnimationFrame(() => {
          raf = 0;
          sweep();
        });
      }
    };

    pending.forEach((el) => observer.observe(el));
    sweep();

    if (pending.size > 0) {
      window.addEventListener('scroll', onScroll, { passive: true });
    }

    return () => {
      if (raf) window.cancelAnimationFrame(raf);
      observer.disconnect();
      window.removeEventListener('scroll', onScroll);
    };
  }, [pathname]);

  return null;
}
