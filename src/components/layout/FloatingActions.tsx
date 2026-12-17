'use client';

import { Phone } from 'lucide-react';
import { siteConfig } from '@/data/siteConfig';
import styles from './FloatingActions.module.css';

export function FloatingActions() {
  return (
    <div className={styles.fabs} aria-label="Quick contact actions">
      <a
        href={siteConfig.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        className={`${styles.fab} ${styles.whatsapp} anim-pulse-ring`}
        aria-label="Chat on WhatsApp"
        title="Chat on WhatsApp"
      >
        <svg viewBox="0 0 24 24" width="21" height="21" fill="currentColor" aria-hidden="true">
          <path d="M12.03 2a9.97 9.97 0 0 0-8.65 14.95L2 22l5.2-1.36A9.98 9.98 0 1 0 12.03 2Zm5.81 14.12c-.25.7-1.45 1.33-2 1.41-.51.07-1.15.1-1.85-.12-.43-.14-.98-.32-1.69-.63-2.97-1.28-4.91-4.27-5.06-4.47-.15-.2-1.21-1.61-1.21-3.07 0-1.46.76-2.18 1.03-2.48.27-.3.59-.38.79-.38h.57c.18 0 .43-.07.67.51.25.6.85 2.07.92 2.22.07.15.12.33.02.53-.1.2-.15.33-.3.51-.15.18-.31.4-.44.54-.15.15-.3.31-.13.61.18.3.78 1.29 1.67 2.09 1.15 1.02 2.12 1.34 2.42 1.49.3.15.48.13.66-.08.18-.2.76-.88.96-1.18.2-.3.4-.25.67-.15.27.1 1.74.82 2.04.97.3.15.5.22.57.35.07.12.07.72-.18 1.42Z" />
        </svg>
      </a>
      <a
        href={siteConfig.phoneHref}
        className={`${styles.fab} ${styles.call}`}
        aria-label="Call Dental Surgeons"
        title={`Call ${siteConfig.phoneDisplay}`}
      >
        <Phone size={19} strokeWidth={1.8} />
      </a>
    </div>
  );
}
