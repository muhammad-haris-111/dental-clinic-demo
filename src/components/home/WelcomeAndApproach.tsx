'use client';

import Link from 'next/link';
import { ArrowRight, RotateCw } from 'lucide-react';
import { homeContent } from '@/data/homeContent';
import { FlipTiltCard, ShimmerImage } from '@/components/motion/InteractiveCards';
import { ScrambleText } from '@/components/motion/TextEffects';
import styles from './Home.module.css';

const protocolNotes: Record<string, string[]> = {
  Case_01: [
    'Micro-layered composite & ceramic incisal edge matching',
    'Zero-excess gingival emergence profile',
    'Single-session polish & occlusal check',
  ],
  Case_02: [
    'Staged bite elevation & vertical dimension planning',
    'Full-arch zirconia & biomimetic margin seal',
    'Long-term occlusal stability & nightguard protocol',
  ],
  Case_03: [
    'Facial midline & lip-arc proportion design',
    'Natural multi-zone enamel translucency',
    'Direct mock-up approval prior to final finish',
  ],
};

export function WelcomeAndApproach() {
  const { welcome, approach } = homeContent;

  return (
    <>
      <section id="welcome" className={styles.sectionLight}>
        <div className={`wrap ${styles.welcomeGrid}`}>
          <div data-reveal="slide-left">
            <span className="eyebrow">
              <ScrambleText text={welcome.eyebrow} />
            </span>
            <h2 className={styles.sectionHeading} data-reveal="mask-reveal">
              {welcome.title}
            </h2>
            <p className={styles.welcomeLead}>{welcome.lead}</p>
            <Link href={welcome.cta.href} data-magnetic className="btn btn-dark anim-glow">
              {welcome.cta.label} <ArrowRight size={15} />
            </Link>
          </div>

          <div className={styles.welcomeGallery} data-reveal="slide-right">
            <div className={`${styles.gMain} anim-grow`}>
              <ShimmerImage src={welcome.mainImage.src} alt={welcome.mainImage.alt} />
            </div>
            <div className={styles.gSide}>
              {welcome.sideImages.map((img) => (
                <div key={img.src} className={`${styles.gCell} anim-grow`}>
                  <ShimmerImage src={img.src} alt={img.alt} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="approach" className={styles.sectionSoft}>
        <div className="wrap">
          <div className={styles.sectionHeader} data-reveal="fade-up">
            <div>
              <span className="eyebrow">
                <ScrambleText text={approach.eyebrow} />
              </span>
              <h2 className={styles.sectionHeading} data-reveal="mask-reveal">
                {approach.title}
              </h2>
              <p
                style={{
                  margin: '10px 0 0',
                  fontFamily: 'var(--font-mono)',
                  fontSize: 11,
                  letterSpacing: '0.08em',
                  color: 'var(--jade)',
                  textTransform: 'uppercase',
                }}
              >
                Hover to tilt in 3D · Click any case card to flip for clinical notes
              </p>
            </div>
            <Link href="/patient-guide#gallery" className="btn btn-dark btn-sm">
              View Full Smile Gallery <ArrowRight size={14} />
            </Link>
          </div>

          <div className={styles.approachGrid}>
            {approach.cases.map((item) => (
              <div key={item.code} data-reveal="zoom-in">
                <FlipTiltCard
                  ariaLabel={`${item.title} — click to flip for clinical protocol notes`}
                  front={
                    <article className={styles.approachCard} style={{ height: '100%' }}>
                      <div className={styles.approachMedia}>
                        <ShimmerImage src={item.image} alt={item.alt} />
                        <span className={styles.caseCode}>
                          <ScrambleText text={item.code} />
                        </span>
                      </div>
                      <div className={styles.approachBody}>
                        <h3>{item.title}</h3>
                        <p>{item.description}</p>
                        <div
                          style={{
                            marginTop: 14,
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: 6,
                            fontFamily: 'var(--font-mono)',
                            fontSize: 10.5,
                            letterSpacing: '0.08em',
                            color: 'var(--jade)',
                            textTransform: 'uppercase',
                          }}
                        >
                          <RotateCw size={12} /> Flip for protocol
                        </div>
                      </div>
                    </article>
                  }
                  back={
                    <article
                      style={{
                        height: '100%',
                        background: 'var(--ink)',
                        color: 'var(--porcelain)',
                        borderRadius: 20,
                        border: '1px solid rgba(184, 147, 90, 0.4)',
                        padding: 28,
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'space-between',
                      }}
                    >
                      <div>
                        <span className="eyebrow on-dark">{item.code} · CLINICAL PROTOCOL</span>
                        <h3 style={{ marginTop: 14, fontSize: 24, color: 'var(--porcelain)' }}>
                          {item.title}
                        </h3>
                        <ul
                          style={{
                            margin: '18px 0 0',
                            paddingLeft: 18,
                            display: 'flex',
                            flexDirection: 'column',
                            gap: 10,
                            fontSize: 14,
                            color: 'rgba(245, 239, 230, 0.82)',
                          }}
                        >
                          {(protocolNotes[item.code] ?? []).map((note) => (
                            <li key={note}>{note}</li>
                          ))}
                        </ul>
                      </div>
                      <div
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          paddingTop: 16,
                          borderTop: '1px solid var(--ink-line)',
                          fontFamily: 'var(--font-mono)',
                          fontSize: 11,
                          color: 'var(--signal)',
                        }}
                      >
                        <span>BY DR. AAMIR RAFIQ</span>
                        <span>CLICK TO FLIP BACK ↺</span>
                      </div>
                    </article>
                  }
                />
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
