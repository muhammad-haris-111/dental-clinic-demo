'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ChevronDown, Clock, Mail, MapPin, Phone, X } from 'lucide-react';
import { guideContent, type GalleryItem } from '@/data/guideContent';
import { siteConfig } from '@/data/siteConfig';
import styles from '@/styles/subpages.module.css';

export function PatientGuideClient() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [selectedGallery, setSelectedGallery] = useState<GalleryItem | null>(null);

  return (
    <>
      <section className={styles.pageHero}>
        <div className={styles.pageHeroMedia}>
          <img src={guideContent.hero.image} alt={guideContent.hero.alt} />
          <div className={styles.pageHeroScrim} />
        </div>
        <div className={`wrap ${styles.pageHeroInner}`}>
          <div className={styles.breadcrumb}>
            <Link href="/">Home</Link> / <span>Patient Guide</span>
          </div>
          <span className="eyebrow on-dark">{guideContent.hero.eyebrow}</span>
          <h1 className={styles.pageTitle}>{guideContent.hero.title}</h1>
          <p className={styles.pageLead}>{guideContent.hero.lead}</p>
          <div className={styles.heroBtns}>
            <Link href="/contact-us" className="btn btn-primary">
              Book Consultation
            </Link>
            <a href="#faq" className="btn btn-ghost">
              Common Questions
            </a>
          </div>
        </div>
      </section>

      <section id="how-it-works" className={styles.bandLight}>
        <div className={`wrap ${styles.journeyGrid}`}>
          <div>
            <span className="eyebrow">{guideContent.journey.eyebrow}</span>
            <h2 className={styles.bandHeading}>{guideContent.journey.title}</h2>
            <div className={styles.stepsList}>
              {guideContent.journey.steps.map((step) => (
                <div key={step.number} className={styles.stepRow}>
                  <span className={styles.stepNum}>{step.number}</span>
                  <div>
                    <h3>{step.title}</h3>
                    <p>{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className={styles.journeyImgWrap}>
            <img src={guideContent.journey.image} alt={guideContent.journey.alt} />
          </div>
        </div>
      </section>

      <section id="before-visit" className={styles.bandSoft}>
        <div className="wrap">
          <span className="eyebrow">{guideContent.prep.eyebrow}</span>
          <h2 className={styles.bandHeading}>{guideContent.prep.title}</h2>
          <div className={styles.prepGrid}>
            {guideContent.prep.items.map((item) => (
              <article key={item.number} className={styles.prepCard}>
                <span className={styles.prepNum}>{item.number}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="gallery" className={styles.bandLight}>
        <div className="wrap">
          <span className="eyebrow">{guideContent.gallery.eyebrow}</span>
          <h2 className={styles.bandHeading}>{guideContent.gallery.title}</h2>
          <p style={{ color: 'var(--text-dim)', marginTop: 10 }}>
            {guideContent.gallery.subtitle}
          </p>
          <div className={styles.galleryGrid}>
            {guideContent.gallery.items.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`${styles.galleryBtn} anim-grow anim-glow`}
                onClick={() => setSelectedGallery(item)}
                data-reveal="zoom-in"
              >
                <img src={item.image} alt={item.alt} />
                <div className={styles.galleryOverlay}>
                  <span>{item.category}</span>
                  <strong>{item.title}</strong>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section id="reviews" className={styles.bandDark}>
        <div className="wrap">
          <span className="eyebrow on-dark">{guideContent.reviews.eyebrow}</span>
          <h2 className={styles.bandHeading}>{guideContent.reviews.title}</h2>
          <p className={styles.reviewsNote}>{guideContent.reviews.note}</p>
          <div className={styles.reviewsGrid}>
            {guideContent.reviews.items.map((review) => (
              <article key={review.id} className={styles.reviewCard}>
                <p>&ldquo;{review.quote}&rdquo;</p>
                <div className={styles.reviewMeta}>
                  <strong>{review.author}</strong>
                  <span>{review.treatment}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="faq" className={styles.bandSoft}>
        <div className={`wrap ${styles.faqGrid}`}>
          <div>
            <span className="eyebrow">{guideContent.faq.eyebrow}</span>
            <h2 className={styles.bandHeading}>{guideContent.faq.title}</h2>
            <p style={{ color: 'var(--text-dim)', marginTop: 14 }}>
              Still unsure about a procedure? Message our clinic directly on WhatsApp for quick
              guidance.
            </p>
          </div>

          <div className={styles.faqList}>
            {guideContent.faq.items.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={item.question}
                  className={`${styles.faqItem} ${isOpen ? styles.faqItemActive : ''}`}
                >
                  <button
                    type="button"
                    className={styles.faqBtn}
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                  >
                    <span>{item.question}</span>
                    <ChevronDown size={19} className={styles.faqChevron} />
                  </button>
                  <div className="accordion-body" data-open={isOpen}>
                    <div className="accordion-inner">
                      <div className={styles.faqAnswer}>{item.answer}</div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section id="contact" className={styles.bandLight}>
        <div className={`wrap ${styles.locationGrid}`}>
          <div className={styles.locationCard}>
            <span className="eyebrow">FIND THE CLINIC</span>
            <h3>Dental Surgeons — {siteConfig.leadDoctor}</h3>
            <div className={styles.locationMeta}>
              <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                <MapPin size={18} style={{ flexShrink: 0, marginTop: 3 }} />
                <span>{siteConfig.address}</span>
              </div>
              <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                <Phone size={18} style={{ flexShrink: 0 }} />
                <a href={siteConfig.phoneHref}>{siteConfig.phoneDisplay}</a>
              </div>
              <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                <Mail size={18} style={{ flexShrink: 0 }} />
                <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
              </div>
              <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                <Clock size={18} style={{ flexShrink: 0, marginTop: 3 }} />
                <span>
                  {siteConfig.hoursPrimary}
                  <br />
                  {siteConfig.hoursSecondary}
                </span>
              </div>
            </div>
            <Link href="/contact-us" className="btn btn-dark" style={{ alignSelf: 'flex-start' }}>
              Schedule Visit
            </Link>
          </div>

          <div className={styles.mapFrame}>
            <iframe
              title="Clinic Location Map"
              src={siteConfig.mapEmbedUrl}
              loading="lazy"
            />
          </div>
        </div>
      </section>

      {selectedGallery && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedGallery.title}
          className="modal-backdrop"
          onClick={() => setSelectedGallery(null)}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 210,
            background: 'rgba(14, 23, 18, 0.94)',
            display: 'grid',
            placeItems: 'center',
            padding: 24,
          }}
        >
          <div
            className="modal-dialog"
            onClick={(e) => e.stopPropagation()}
            style={{
              maxWidth: 880,
              width: '100%',
              background: '#16241C',
              borderRadius: 18,
              border: '1px solid rgba(184, 147, 90, 0.35)',
              overflow: 'hidden',
            }}
          >
            <div style={{ position: 'relative' }}>
              <img
                src={selectedGallery.image}
                alt={selectedGallery.alt}
                style={{ width: '100%', maxHeight: '68vh', objectFit: 'contain', background: '#0E1712' }}
              />
              <button
                type="button"
                aria-label="Close gallery modal"
                onClick={() => setSelectedGallery(null)}
                style={{
                  position: 'absolute',
                  top: 14,
                  right: 14,
                  width: 40,
                  height: 40,
                  borderRadius: '50%',
                  background: '#0E1712',
                  border: '1px solid rgba(245,239,230,0.3)',
                  color: '#F5EFE6',
                  display: 'grid',
                  placeItems: 'center',
                }}
              >
                <X size={18} />
              </button>
            </div>
            <div style={{ padding: '20px 24px', color: '#F5EFE6' }}>
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: 11,
                  color: 'var(--signal)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.1em',
                }}
              >
                {selectedGallery.category}
              </span>
              <h3 style={{ marginTop: 6, fontSize: 24 }}>{selectedGallery.title}</h3>
              <p style={{ margin: '8px 0 0', color: 'rgba(245,239,230,0.78)', fontSize: 14.5 }}>
                {selectedGallery.caption}
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
