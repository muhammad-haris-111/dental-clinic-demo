import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { siteConfig } from '@/data/siteConfig';
import styles from '@/styles/subpages.module.css';

interface SubpageBannerProps {
  eyebrow?: string;
  heading?: string;
  subtext?: string;
}

export function SubpageBanner({
  eyebrow = 'READY WHEN YOU ARE',
  heading = 'Book a visit, or just ask a question.',
  subtext = 'Consult directly with Dr. Aamir Rafiq and our clinical team for clear answers and unhurried planning.',
}: SubpageBannerProps) {
  return (
    <section className={styles.ctaBanner}>
      <div className={`wrap ${styles.ctaBannerInner}`}>
        <div>
          <span className="eyebrow on-dark">{eyebrow}</span>
          <h2 className={styles.ctaBannerHeading}>{heading}</h2>
          <p className={styles.ctaBannerText}>{subtext}</p>
        </div>
        <div className={styles.ctaBannerActions}>
          <Link href="/contact-us" className="btn btn-primary">
            Request Consultation <ArrowRight size={15} />
          </Link>
          <a
            href={siteConfig.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-ghost"
          >
            WhatsApp Clinic
          </a>
        </div>
      </div>
    </section>
  );
}
