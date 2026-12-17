import Link from 'next/link';
import { siteConfig } from '@/data/siteConfig';
import styles from './Footer.module.css';

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`wrap ${styles.footerGrid}`}>
        <div className={styles.brandCol}>
          <Link href="/" className={styles.brandLockup}>
            <span className={styles.logoBadge}>
              <img src="/images/logo.jpg" alt="Dental Surgeons emblem" />
            </span>
            <div>
              <strong>{siteConfig.brandName}</strong>
              <span>Led by {siteConfig.leadDoctor}</span>
            </div>
          </Link>
          <p className={styles.summary}>
            Cosmetic smile artistry, restorative rehabilitation, implants, and gentle oral surgery
            delivered with unhurried precision.
          </p>
          <div className={styles.socials}>
            <a
              href={siteConfig.socials.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className={styles.socialBtn}
            >
              IG
            </a>
            <a
              href={siteConfig.socials.facebook}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className={styles.socialBtn}
            >
              FB
            </a>
            <a
              href={siteConfig.socials.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className={styles.socialBtn}
            >
              WA
            </a>
          </div>
        </div>

        <div className={styles.col}>
          <h4 className={styles.colHeading}>Quick Links</h4>
          <ul>
            {siteConfig.footerQuickLinks.map((item) => (
              <li key={item.label}>
                <Link href={item.href} className="anim-underline">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.col}>
          <h4 className={styles.colHeading}>Treatments</h4>
          <ul>
            {siteConfig.footerServices.map((item) => (
              <li key={item.label}>
                <Link href={item.href} className="anim-underline">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.col}>
          <h4 className={styles.colHeading}>Visit Us</h4>
          <ul className={styles.contactList}>
            <li>{siteConfig.address}</li>
            <li>
              <a href={siteConfig.phoneHref}>{siteConfig.phoneDisplay}</a>
            </li>
            <li>
              <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
            </li>
            <li className={styles.hours}>
              {siteConfig.hoursPrimary}
              <br />
              {siteConfig.hoursSecondary}
            </li>
          </ul>
        </div>
      </div>

      <div className={`wrap ${styles.bottomBar}`}>
        <span>
          © {new Date().getFullYear()} {siteConfig.brandName} · {siteConfig.leadDoctor}
        </span>
        <span>All clinical photography &amp; smile cases belong to Dental Surgeons.</span>
      </div>
    </footer>
  );
}
