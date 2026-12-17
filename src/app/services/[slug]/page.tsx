import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight } from 'lucide-react';
import { allServicesList, servicesData } from '@/data/services';
import { SubpageBanner } from '@/components/common/SubpageBanner';
import styles from '@/styles/subpages.module.css';

interface ServicePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return allServicesList.map((svc) => ({ slug: svc.slug }));
}

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = servicesData[slug];
  if (!service) {
    return { title: 'Service Not Found | Dental Surgeons' };
  }
  return {
    title: `${service.categoryLabel} | Dental Surgeons — Dr. Aamir Rafiq`,
    description: service.lead,
  };
}

export default async function ServiceDetailPage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = servicesData[slug];
  if (!service) notFound();

  const related = service.relatedSlugs
    .map((s) => servicesData[s])
    .filter(Boolean);

  return (
    <>
      <section className={styles.pageHero}>
        <div className={styles.pageHeroMedia}>
          <img src={service.heroImage} alt={service.heroAlt} />
          <div className={styles.pageHeroScrim} />
        </div>
        <div className={`wrap ${styles.pageHeroInner}`}>
          <div className={styles.breadcrumb}>
            <Link href="/">Home</Link> / <Link href="/#services">Services</Link> /{' '}
            <span>{service.categoryLabel}</span>
          </div>
          <span className="eyebrow on-dark">{service.eyebrow}</span>
          <h1 className={styles.pageTitle}>
            {service.headlineStart}
            <span className={styles.pageAccent}>{service.headlineAccent}</span>
          </h1>
          <p className={styles.pageLead}>{service.lead}</p>
          <div className={styles.heroBtns}>
            <Link href="/contact-us" className="btn btn-primary">
              Book a Consultation <ArrowRight size={15} />
            </Link>
            <a href="#compare" className="btn btn-ghost">
              Why We&apos;re Different
            </a>
          </div>
        </div>
      </section>

      <section id="procedures" className={styles.bandLight}>
        <div className="wrap">
          <span className="eyebrow">INCLUDED TREATMENTS</span>
          <h2 className={styles.bandHeading}>Procedures in {service.categoryLabel}</h2>
          <div className={styles.procGrid}>
            {service.procedures.map((proc) => (
              <article key={proc.number} className={styles.procCard}>
                <div className={styles.procTop}>
                  <span>{proc.number}</span>
                  <span>{proc.duration}</span>
                </div>
                <h3>{proc.title}</h3>
                <p>{proc.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="article" className={styles.bandSoft}>
        <div className={`wrap ${styles.editorialGrid}`}>
          <article className={styles.articleBody}>
            <span className="eyebrow">CLINICAL JOURNAL</span>
            <h2>{service.articleTitle}</h2>
            {service.articleSections.map((sec) => (
              <div key={sec.id} id={sec.id} className={styles.articleSection}>
                <h3>{sec.heading}</h3>
                {sec.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            ))}
          </article>

          <aside className={styles.stickyAside}>
            <div className={styles.asideCard}>
              <h4>On this page</h4>
              <ul className={styles.asideLinks}>
                <li>
                  <a href="#procedures">Included Procedures</a>
                </li>
                {service.articleSections.map((sec) => (
                  <li key={sec.id}>
                    <a href={`#${sec.id}`}>{sec.heading}</a>
                  </li>
                ))}
                <li>
                  <a href="#compare">Clinical Comparison</a>
                </li>
              </ul>
            </div>

            <div className={styles.asideCard}>
              <h4>Related services</h4>
              <ul className={styles.asideLinks}>
                {related.map((rel) => (
                  <li key={rel.slug}>
                    <Link href={`/services/${rel.slug}`}>{rel.categoryLabel} →</Link>
                  </li>
                ))}
              </ul>
            </div>

            <div
              className={styles.asideCard}
              style={{ background: 'var(--ink)', color: 'var(--porcelain)' }}
            >
              <h4 style={{ color: 'var(--signal)' }}>Ready to start?</h4>
              <p style={{ fontSize: 13.5, color: 'rgba(245,239,230,0.75)', margin: '0 0 16px' }}>
                Book an unhurried assessment with Dr. Aamir Rafiq to discuss your best options.
              </p>
              <Link href="/contact-us" className="btn btn-primary btn-sm">
                Book Consultation
              </Link>
            </div>
          </aside>
        </div>
      </section>

      <section id="compare" className={styles.bandLight}>
        <div className="wrap">
          <span className="eyebrow">CLINICAL STANDARDS</span>
          <h2 className={styles.bandHeading}>How Dental Surgeons compares</h2>
          <div className={styles.compareTableWrap}>
            <table className={styles.compareTable}>
              <thead>
                <tr>
                  <th>Feature</th>
                  <th>Dental Surgeons (Dr. Aamir Rafiq)</th>
                  <th>Typical Clinic</th>
                </tr>
              </thead>
              <tbody>
                {service.comparisonRows.map((row) => (
                  <tr key={row.feature}>
                    <td>
                      <strong>{row.feature}</strong>
                    </td>
                    <td className={styles.compareOurs}>{row.ours}</td>
                    <td style={{ color: 'var(--text-dim)' }}>{row.typical}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <SubpageBanner />
    </>
  );
}
