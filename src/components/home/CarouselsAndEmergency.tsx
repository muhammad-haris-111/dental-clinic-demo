'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  Activity,
  AlertCircle,
  Camera,
  ChevronLeft,
  ChevronRight,
  Phone,
  Scan,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { homeContent, type TechItem } from '@/data/homeContent';
import { siteConfig } from '@/data/siteConfig';
import { ParticleConstellation } from '@/components/motion/AmbientVisuals';
import { ShimmerImage } from '@/components/motion/InteractiveCards';
import { ScrambleText } from '@/components/motion/TextEffects';
import styles from './Home.module.css';

function useCardsPerView() {
  const [perView, setPerView] = useState(4);

  useEffect(() => {
    const update = () => {
      if (window.innerWidth <= 640) setPerView(1);
      else if (window.innerWidth <= 1100) setPerView(2);
      else setPerView(4);
    };
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  return perView;
}

function TechIcon({ name }: { name: TechItem['icon'] }) {
  switch (name) {
    case 'camera':
      return <Camera size={18} />;
    case 'xray':
      return <Activity size={18} />;
    case 'scan':
      return <Scan size={18} />;
    case 'shield':
      return <ShieldCheck size={18} />;
    case 'sparkles':
      return <Sparkles size={18} />;
  }
}

export function CarouselsAndEmergency() {
  const { doctors, technology, emergency } = homeContent;
  const perView = useCardsPerView();
  const [docIndex, setDocIndex] = useState(0);
  const [techIndex, setTechIndex] = useState(0);

  const maxDocIndex = Math.max(0, doctors.items.length - perView);
  const maxTechIndex = Math.max(0, technology.items.length - perView);

  const safeDocIndex = Math.min(docIndex, maxDocIndex);
  const safeTechIndex = Math.min(techIndex, maxTechIndex);

  return (
    <>
      <section id="doctors" className={`${styles.sectionDark} ${styles.doctorsGlow} aurora-bg`}>
        <div className="wrap" style={{ position: 'relative', zIndex: 2 }}>
          <div className={styles.sectionHeader} data-reveal="fade-up">
            <div>
              <span className="eyebrow on-dark">
                <ScrambleText text={doctors.eyebrow} />
              </span>
              <h2 className={styles.sectionHeading} data-reveal="mask-reveal">
                {doctors.title}
              </h2>
            </div>

            <div className={styles.carouselControls}>
              <button
                type="button"
                className={styles.arrowBtn}
                onClick={() => setDocIndex((i) => Math.max(0, i - 1))}
                disabled={safeDocIndex === 0}
                aria-label="Previous team slide"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                type="button"
                className={styles.arrowBtn}
                onClick={() => setDocIndex((i) => Math.min(maxDocIndex, i + 1))}
                disabled={safeDocIndex >= maxDocIndex}
                aria-label="Next team slide"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>

          <div className={styles.carouselViewport}>
            <div
              className={styles.carouselTrack}
              style={{
                transform: `translateX(calc(-${safeDocIndex} * (${100 / perView}% + ${
                  perView === 1 ? '20px' : '5px'
                })))`,
              }}
            >
              {doctors.items.map((doc) => (
                <article key={doc.name} className={`${styles.docCard} anim-glow`} tabIndex={0}>
                  <ShimmerImage src={doc.image} alt={doc.alt} />
                  {doc.isPlaceholder && (
                    <span className={styles.placeholderTag}>Team Slot</span>
                  )}
                  <div className={styles.docScrim}>
                    <span className={styles.docRole}>{doc.role}</span>
                    <h3 className={styles.docName}>{doc.name}</h3>
                    <p className={styles.docBio}>{doc.bio}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div className={styles.dots} role="tablist" aria-label="Team carousel slides">
            {Array.from({ length: maxDocIndex + 1 }).map((_, idx) => (
              <button
                key={idx}
                type="button"
                role="tab"
                aria-selected={safeDocIndex === idx}
                aria-label={`Go to team slide ${idx + 1}`}
                className={`${styles.dot} ${safeDocIndex === idx ? styles.dotActive : ''}`}
                onClick={() => setDocIndex(idx)}
              />
            ))}
          </div>
        </div>
      </section>

      <section id="technology" className={styles.sectionLight}>
        <div className="wrap">
          <div className={styles.sectionHeader} data-reveal="fade-up">
            <div>
              <span className="eyebrow">
                <ScrambleText text={technology.eyebrow} />
              </span>
              <h2 className={styles.sectionHeading} data-reveal="mask-reveal">
                {technology.title}
              </h2>
            </div>

            <div className={styles.carouselControls}>
              <button
                type="button"
                className={`${styles.arrowBtn} ${styles.arrowBtnLight}`}
                onClick={() => setTechIndex((i) => Math.max(0, i - 1))}
                disabled={safeTechIndex === 0}
                aria-label="Previous technology slide"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                type="button"
                className={`${styles.arrowBtn} ${styles.arrowBtnLight}`}
                onClick={() => setTechIndex((i) => Math.min(maxTechIndex, i + 1))}
                disabled={safeTechIndex >= maxTechIndex}
                aria-label="Next technology slide"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>

          <div className={styles.carouselViewport}>
            <div
              className={styles.techTrack}
              style={{
                transform: `translateX(calc(-${safeTechIndex} * (${100 / perView}% + ${
                  perView === 1 ? '14px' : '3.5px'
                })))`,
              }}
            >
              {technology.items.map((tech) => (
                <article key={tech.title} className={`${styles.techCard} anim-grow`}>
                  <div className={styles.techTop}>
                    <span className={styles.techBadge}>
                      <TechIcon name={tech.icon} />
                    </span>
                    <span className={styles.techCat}>{tech.category}</span>
                  </div>
                  <div className={styles.techImg}>
                    <ShimmerImage src={tech.image} alt={tech.alt} className={styles.techImg} />
                  </div>
                  <h3>{tech.title}</h3>
                  <p>{tech.description}</p>
                </article>
              ))}
            </div>
          </div>

          <div className={styles.dots} role="tablist" aria-label="Technology carousel slides">
            {Array.from({ length: maxTechIndex + 1 }).map((_, idx) => (
              <button
                key={idx}
                type="button"
                role="tab"
                aria-selected={safeTechIndex === idx}
                aria-label={`Go to technology slide ${idx + 1}`}
                className={`${styles.dot} ${safeTechIndex === idx ? styles.dotActive : ''}`}
                onClick={() => setTechIndex(idx)}
              />
            ))}
          </div>
        </div>
      </section>

      <section id="emergency" className={`${styles.sectionDark} aurora-bg`}>
        <ParticleConstellation count={18} />
        <div
          className={`wrap ${styles.emergencyGrid}`}
          style={{ position: 'relative', zIndex: 2 }}
        >
          <div data-reveal="slide-left">
            <span className="eyebrow on-dark">
              <ScrambleText text={emergency.eyebrow} />
            </span>
            <h2 className={styles.sectionHeading} data-reveal="mask-reveal">
              {emergency.title}
            </h2>
            <p className={styles.emergencyLead}>{emergency.subtitle}</p>
            <div className={styles.heroCtas}>
              <a
                href={siteConfig.phoneHref}
                data-magnetic
                className="btn btn-primary anim-glow anim-pulse-ring"
              >
                <Phone size={15} /> Call Now
              </a>
              <a
                href={siteConfig.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost anim-glow"
              >
                WhatsApp Us
              </a>
              <Link href="/contact-us" className="btn btn-ghost">
                Request Triage Slot
              </Link>
            </div>
          </div>

          <div className={styles.symptomGrid} data-reveal="slide-right">
            {emergency.symptoms.map((symptom) => (
              <div key={symptom} className={`${styles.symptomItem} anim-glow`}>
                <AlertCircle size={17} className={styles.symptomIcon} aria-hidden="true" />
                <span>{symptom}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
