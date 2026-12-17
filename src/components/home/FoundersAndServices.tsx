'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Maximize2, X } from 'lucide-react';
import { homeContent } from '@/data/homeContent';
import { ShimmerImage, Tilt3DCard } from '@/components/motion/InteractiveCards';
import { ScrambleText } from '@/components/motion/TextEffects';
import styles from './Home.module.css';

export function FoundersAndServices() {
  const { founders, services } = homeContent;
  const [swapped, setSwapped] = useState(false);
  const [enlargedSrc, setEnlargedSrc] = useState<string | null>(null);

  const mainPhoto = swapped ? founders.secondaryImage : founders.primaryImage;
  const insetPhoto = swapped ? founders.primaryImage : founders.secondaryImage;

  return (
    <>
      <section id="about" className={styles.sectionLight}>
        <div className={`wrap ${styles.foundersGrid}`}>
          <div data-reveal="slide-left">
            <div
              className={`${styles.aboutVisual} ${swapped ? styles.swapped : ''}`}
              onClick={() => setSwapped((prev) => !prev)}
              role="button"
              tabIndex={0}
              aria-label="Swap featured Dr. Aamir Rafiq and operatory photos"
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setSwapped((prev) => !prev);
                }
              }}
            >
              <div className={`${styles.aboutBadge} anim-float`}>
                <span>{founders.badgeTop}</span>
                <strong>{founders.badgeBottom}</strong>
              </div>
              <div className={styles.aboutFrameMain}>
                <ShimmerImage src={mainPhoto.src} alt={mainPhoto.alt} />
              </div>
              <div className={styles.aboutFrameSmall}>
                <ShimmerImage src={insetPhoto.src} alt={insetPhoto.alt} />
              </div>
            </div>
            <p className={styles.swapHint}>Click frame to swap photo focus</p>
          </div>

          <div data-reveal="slide-right">
            <span className="eyebrow">
              <ScrambleText text={founders.eyebrow} />
            </span>
            <h2 className={styles.sectionHeading} data-reveal="mask-reveal">
              {founders.title}
            </h2>
            <p className={styles.foundersSub}>{founders.subtitle}</p>
            <div className={styles.foundersBio}>
              {founders.bio.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <div className={styles.foundersActions}>
              <Link href={founders.cta.href} data-magnetic className="btn btn-dark anim-glow">
                {founders.cta.label} <ArrowRight size={15} />
              </Link>
              <button
                type="button"
                className="btn btn-dark btn-sm"
                onClick={() => setEnlargedSrc(mainPhoto.src)}
              >
                <Maximize2 size={14} /> Click to enlarge
              </button>
            </div>
          </div>
        </div>
      </section>

      <section id="services" className={styles.sectionSoft}>
        <div className="wrap">
          <div className={styles.sectionHeader} data-reveal="fade-up">
            <div>
              <span className="eyebrow">
                <ScrambleText text={services.eyebrow} />
              </span>
              <h2 className={styles.sectionHeading} data-reveal="mask-reveal">
                {services.title}
              </h2>
            </div>
            <Link href="/contact-us" data-magnetic className="btn btn-dark btn-sm anim-glow">
              Book Consultation <ArrowRight size={14} />
            </Link>
          </div>

          <div className={styles.servicesGrid}>
            {services.items.map((item) => (
              <div key={item.number} data-reveal="zoom-in">
                <Tilt3DCard intensity={7} className={`${styles.serviceCard} anim-glow`}>
                  <div className={styles.serviceMedia}>
                    <ShimmerImage src={item.image} alt={item.alt} />
                    <div className={styles.servicePills}>
                      <span className={styles.pillNum}>{item.number}</span>
                      <span className={styles.pillCat}>{item.category}</span>
                    </div>
                  </div>
                  <div className={styles.serviceBody}>
                    <Link href={item.href} className={`${styles.serviceTitle} anim-underline`}>
                      {item.title}
                    </Link>
                    <p className={styles.serviceSummary}>{item.summary}</p>
                    <Link href="/contact-us" className={styles.serviceCta}>
                      Book Now
                    </Link>
                  </div>
                </Tilt3DCard>
              </div>
            ))}
          </div>
        </div>
      </section>

      {enlargedSrc && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Enlarged clinic photo"
          className="modal-backdrop"
          onClick={() => setEnlargedSrc(null)}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 200,
            background: 'rgba(14, 23, 18, 0.92)',
            display: 'grid',
            placeItems: 'center',
            padding: '24px',
          }}
        >
          <button
            type="button"
            aria-label="Close enlarged photo"
            onClick={() => setEnlargedSrc(null)}
            style={{
              position: 'absolute',
              top: '20px',
              right: '20px',
              width: '44px',
              height: '44px',
              borderRadius: '50%',
              background: '#0E1712',
              border: '1px solid rgba(184, 147, 90, 0.5)',
              color: '#F5EFE6',
              display: 'grid',
              placeItems: 'center',
            }}
          >
            <X size={20} />
          </button>
          <img
            src={enlargedSrc}
            alt="Dental Surgeons clinic detail"
            className="modal-dialog"
            onClick={(e) => e.stopPropagation()}
            style={{
              maxWidth: '92vw',
              maxHeight: '86vh',
              borderRadius: '16px',
              border: '1px solid rgba(184, 147, 90, 0.35)',
              objectFit: 'contain',
            }}
          />
        </div>
      )}
    </>
  );
}
