'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { ScrambleText } from './TextEffects';
import styles from './HorizontalScrollShowcase.module.css';

interface WorkflowStage {
  step: string;
  tag: string;
  title: string;
  description: string;
  image: string;
  alt: string;
}

const workflowStages: WorkflowStage[] = [
  {
    step: 'STAGE 01',
    tag: 'DIAGNOSTICS',
    title: 'High-Resolution Clinical Capture',
    description:
      'Every cosmetic or restorative case begins with studio intraoral views and low-dose digital imaging.',
    image: '/images/tech-scanner.jpg',
    alt: 'Digital intraoral scanner and monitor in clinic',
  },
  {
    step: 'STAGE 02',
    tag: 'MOCK-UP',
    title: 'Facial Proportion & Shade Mapping',
    description:
      'Tooth length, incisal translucency, and lip line harmony are planned around your natural smile.',
    image: '/images/case-smile-1.jpg',
    alt: 'Anterior smile design before and after comparison',
  },
  {
    step: 'STAGE 03',
    tag: 'CONSERVATION',
    title: 'Biomimetic Minimally Invasive Prep',
    description:
      'Tooth structure is preserved wherever possible using adhesive bonding and ultra-thin ceramic planes.',
    image: '/images/dr-aamir-procedure.jpg',
    alt: 'Dr. Aamir Rafiq performing precision dental care',
  },
  {
    step: 'STAGE 04',
    tag: 'PROSTHETICS',
    title: 'Layered Ceramic & Bite Calibration',
    description:
      'Multi-layer zirconia and E-Max restorations verified for occlusion comfort and natural enamel texture.',
    image: '/images/implants-ceramic.jpg',
    alt: 'Precision ceramic dental crown model',
  },
  {
    step: 'STAGE 05',
    tag: 'LONGEVITY',
    title: 'Full-Arch Harmony & Recall Care',
    description:
      'Balanced chewing forces, polishing maintenance, and protective retainers to keep results lasting.',
    image: '/images/case-smile-2.jpg',
    alt: 'Full-arch clinical before and after result',
  },
];

export function HorizontalScrollShowcase() {
  const outerRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  // Direct DOM rAF transform — zero React re-renders during scroll
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let raf = 0;
    const updateTrack = () => {
      raf = 0;
      const track = trackRef.current;
      const el = outerRef.current;
      if (!track || !el) return;

      if (window.innerWidth <= 900) {
        track.style.transform = '';
        return;
      }

      const rect = el.getBoundingClientRect();
      const scrollable = el.offsetHeight - window.innerHeight;
      if (scrollable <= 0) return;
      const raw = Math.min(1, Math.max(0, -rect.top / scrollable));
      track.style.transform = `translate3d(-${(raw * 52).toFixed(2)}%, 0, 0)`;
    };

    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(updateTrack);
    };

    updateTrack();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (raf) window.cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <section
      ref={outerRef}
      aria-label="Clinical workflow horizontal showcase"
      className={`${styles.outer} aurora-bg`}
    >
      <div className={styles.sticky}>
        <div className={`wrap ${styles.headerRow}`}>
          <div>
            <span className="eyebrow on-dark">
              <ScrambleText text="STICKY · HORIZONTAL WORKFLOW" />
            </span>
            <h2 className={styles.heading}>From scan to final smile, step by step.</h2>
          </div>
          <Link href="/patient-guide#how-it-works" className="btn btn-ghost btn-sm anim-glow">
            Full Visit Guide <ArrowRight size={14} />
          </Link>
        </div>

        <div className={`wrap ${styles.trackWrap}`}>
          <div ref={trackRef} className={styles.track}>
            {workflowStages.map((stage) => (
              <article key={stage.step} className={`${styles.card} anim-glow`}>
                <div className={styles.media}>
                  <img src={stage.image} alt={stage.alt} decoding="async" />
                </div>
                <div className={styles.body}>
                  <div className={styles.meta}>
                    <span>{stage.step}</span>
                    <span>{stage.tag}</span>
                  </div>
                  <h3>{stage.title}</h3>
                  <p>{stage.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
