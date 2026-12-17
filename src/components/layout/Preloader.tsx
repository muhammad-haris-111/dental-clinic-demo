'use client';

import { useEffect, useState } from 'react';
import styles from './Preloader.module.css';

export function Preloader() {
  const [hidden, setHidden] = useState(false);
  const [removed, setRemoved] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || sessionStorage.getItem('ds_seen_loader')) {
      setHidden(true);
      setRemoved(true);
      return;
    }

    const fadeTimer = window.setTimeout(() => {
      setHidden(true);
      sessionStorage.setItem('ds_seen_loader', '1');
    }, 220);

    const removeTimer = window.setTimeout(() => {
      setRemoved(true);
    }, 520);

    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(removeTimer);
    };
  }, []);

  if (removed) return null;

  return (
    <div
      className={`${styles.preloader} ${hidden ? styles.isHidden : ''}`}
      role="status"
      aria-label="Loading Dental Surgeons"
    >
      <div className={styles.inner}>
        <div className={styles.badge}>
          <img src="/images/logo.jpg" alt="Dental Surgeons crest" className={styles.logo} />
          <span className={styles.ring} aria-hidden="true" />
        </div>
        <span className={styles.brand}>DENTAL SURGEONS · DR. AAMIR RAFIQ</span>
      </div>
    </div>
  );
}
