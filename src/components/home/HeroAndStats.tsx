'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { homeContent } from '@/data/homeContent';
import { AnimatedToothSvg, ParticleConstellation } from '@/components/motion/AmbientVisuals';
import {
  ScrambleText,
  TextMarquee,
  TypewriterText,
  WordRotator,
} from '@/components/motion/TextEffects';
import styles from './Home.module.css';

export function HeroAndStats() {
  const { hero, stats } = homeContent;
  const heroBgRef = useRef<HTMLImageElement>(null);
  const heroFgRef = useRef<HTMLDivElement>(null);

  // Pure DOM rAF parallax — zero React re-renders during scroll
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let raf = 0;
    const applyParallax = () => {
      raf = 0;
      const y = Math.min(600, window.scrollY);
      if (heroBgRef.current) {
        heroBgRef.current.style.transform = `translate3d(0, ${(y * 0.18).toFixed(1)}px, 0) scale(1.05)`;
      }
      if (heroFgRef.current) {
        heroFgRef.current.style.transform = `translate3d(0, ${(-y * 0.05).toFixed(1)}px, 0)`;
      }
    };

    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(applyParallax);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      if (raf) window.cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <>
      <section className={`${styles.hero} aurora-bg`}>
        <div className={styles.heroMedia}>
          <img
            ref={heroBgRef}
            src={hero.backdropImage}
            alt={hero.backdropAlt}
            className={styles.heroImg}
            decoding="async"
            style={{ transform: 'translate3d(0, 0, 0) scale(1.05)', willChange: 'transform' }}
          />
          <div className={styles.heroScrim} />
          <div className={styles.heroGrain} />
          <ParticleConstellation count={18} />
        </div>

        <div
          ref={heroFgRef}
          className={`wrap ${styles.heroContent}`}
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            gap: 24,
            flexWrap: 'wrap',
            willChange: 'transform',
          }}
        >
          <div style={{ flex: '1 1 560px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 14, flexWrap: 'wrap' }}>
              <span className="eyebrow on-dark">{hero.eyebrow}</span>
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '11.5px',
                  letterSpacing: '0.12em',
                  color: 'rgba(245, 239, 230, 0.72)',
                  textTransform: 'uppercase',
                }}
              >
                <TypewriterText
                  phrases={[
                    'Cosmetic Smile Design',
                    'Full-Arch Rehabilitation',
                    'Gentle Oral Surgery',
                  ]}
                />
              </span>
            </div>

            <h1 className={styles.heroTitle}>
              {hero.headlineStart}
              <WordRotator
                words={['from the chair up.', 'with gentle precision.', 'for natural smiles.']}
                className={`${styles.heroAccent} text-gradient-flow`}
              />
            </h1>
            <p className={styles.heroSub}>{hero.subcopy}</p>
            <div className={styles.heroCtas}>
              <Link
                href={hero.primaryCta.href}
                data-magnetic
                className="btn btn-primary anim-glow"
              >
                {hero.primaryCta.label} <ArrowRight size={15} />
              </Link>
              <a
                href={hero.secondaryCta.href}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost anim-glow"
              >
                {hero.secondaryCta.label} <ArrowRight size={15} />
              </a>
            </div>
          </div>

          <div style={{ paddingBottom: 12 }}>
            <AnimatedToothSvg />
          </div>
        </div>

        <div className={styles.heroCurve} aria-hidden="true">
          <svg viewBox="0 0 1440 160" preserveAspectRatio="none">
            <path
              className="wave-layer-2"
              d="M0,54 C420,145 1020,120 1440,34 L1440,160 L0,160 Z"
              fill="rgba(31, 74, 54, 0.42)"
            />
            <path
              className="wave-layer-1"
              d="M0,40 C360,150 1080,150 1440,40 L1440,160 L0,160 Z"
              fill="#0E1712"
            />
          </svg>
        </div>
      </section>

      <section className={styles.statsStrip} aria-label="Clinic highlights">
        <div className={`wrap ${styles.statsGrid}`}>
          {stats.map((stat) => (
            <div key={stat.label} className={styles.statItem} data-reveal="zoom-in">
              <span className={styles.statValue}>
                <ScrambleText text={stat.value} />
              </span>
              <span className={styles.statLabel}>{stat.label}</span>
            </div>
          ))}
        </div>
      </section>

      <TextMarquee
        items={[
          'Porcelain Veneers',
          'Composite Edge Bonding',
          'Clear Aligners',
          'Full-Arch Rehabilitation',
          'Microscopic Root Canal',
          'Titanium Dental Implants',
          'Gentle Wisdom Tooth Surgery',
          'Dr. Aamir Rafiq · Dental Surgeons',
        ]}
      />
    </>
  );
}
