'use client';

import { useState, type FormEvent } from 'react';
import Link from 'next/link';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { siteConfig } from '@/data/siteConfig';
import { allServicesList } from '@/data/services';
import styles from '@/styles/subpages.module.css';

export function ContactFormClient() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [interest, setInterest] = useState('Cosmetic Dentistry');
  const [message, setMessage] = useState('');
  const [submittedMsg, setSubmittedMsg] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !message.trim()) {
      setError('Please complete your name, phone number, and message.');
      setSubmittedMsg(null);
      return;
    }

    setError(null);
    const composed = [
      `Hello Dr. Aamir Rafiq / Dental Surgeons,`,
      `Name: ${name.trim()}`,
      `Phone: ${phone.trim()}`,
      email.trim() ? `Email: ${email.trim()}` : null,
      `Interested in: ${interest}`,
      `Message: ${message.trim()}`,
    ]
      .filter(Boolean)
      .join('\n');

    const waUrl = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(composed)}`;
    setSubmittedMsg(waUrl);
  };

  return (
    <>
      <section className={styles.pageHero}>
        <div className={styles.pageHeroMedia}>
          <img
            src="/images/clinic-operatory.jpg"
            alt="Dental Surgeons consultation suite"
          />
          <div className={styles.pageHeroScrim} />
        </div>
        <div className={`wrap ${styles.pageHeroInner}`}>
          <div className={styles.breadcrumb}>
            <Link href="/">Home</Link> / <span>Contact</span>
          </div>
          <span className="eyebrow on-dark">CONSULTATION BOOKING</span>
          <h1 className={styles.pageTitle}>
            Book Your Dental Consultation{' '}
            <span className={styles.pageAccent}>with Dr. Aamir Rafiq.</span>
          </h1>
          <p className={styles.pageLead}>
            Share your treatment goals or dental concern below. Our team responds promptly to
            confirm your preferred slot.
          </p>
          <div className={styles.heroBtns}>
            <a href="#form" className="btn btn-primary">
              Send a Message <ArrowRight size={15} />
            </a>
            <a
              href={siteConfig.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost"
            >
              WhatsApp Directly
            </a>
          </div>
        </div>
      </section>

      <section id="form" className={styles.bandLight}>
        <div className="wrap">
          <div className={styles.formWrap}>
            <span className="eyebrow">REQUEST AN APPOINTMENT</span>
            <h2 className={styles.bandHeading} style={{ fontSize: 'clamp(26px, 3.2vw, 38px)' }}>
              Request a Dental Consultation
            </h2>
            <p style={{ color: 'var(--text-dim)', marginTop: 10, fontSize: 15 }}>
              Fill in your details to prepare your inquiry for WhatsApp or direct scheduling.
            </p>

            <form onSubmit={handleSubmit} noValidate>
              <div className={styles.formGrid}>
                <div className={styles.field}>
                  <label htmlFor="fullName">Full name *</label>
                  <input
                    id="fullName"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your full name"
                  />
                </div>

                <div className={styles.field}>
                  <label htmlFor="emailAddress">Email address</label>
                  <input
                    id="emailAddress"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                  />
                </div>

                <div className={styles.field}>
                  <label htmlFor="phoneNumber">Phone number *</label>
                  <input
                    id="phoneNumber"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+92 300 0000000"
                  />
                </div>

                <div className={styles.field}>
                  <label htmlFor="interestSelect">I&apos;m interested in</label>
                  <select
                    id="interestSelect"
                    value={interest}
                    onChange={(e) => setInterest(e.target.value)}
                  >
                    {allServicesList.map((svc) => (
                      <option key={svc.slug} value={svc.categoryLabel}>
                        {svc.categoryLabel}
                      </option>
                    ))}
                    <option value="Emergency Dental Care">Emergency Dental Care</option>
                  </select>
                </div>

                <div className={`${styles.field} ${styles.fieldFull}`}>
                  <label htmlFor="messageBox">Your message *</label>
                  <textarea
                    id="messageBox"
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us about your teeth, symptoms, or preferred appointment days..."
                  />
                </div>
              </div>

              {error && (
                <p
                  role="alert"
                  style={{
                    marginTop: 14,
                    color: '#9b2c2c',
                    fontSize: 13.5,
                    fontWeight: 500,
                  }}
                >
                  {error}
                </p>
              )}

              <div className={styles.formActions}>
                <button type="submit" className="btn btn-whatsapp">
                  Send Enquiry via WhatsApp <ArrowRight size={15} />
                </button>
                <a href={siteConfig.phoneHref} className="btn btn-dark btn-sm">
                  Or Call {siteConfig.phoneDisplay}
                </a>
              </div>

              {submittedMsg && (
                <div className={styles.formStatus} role="status">
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 600 }}>
                    <CheckCircle2 size={17} /> Inquiry prepared!
                  </div>
                  <p style={{ margin: '6px 0 10px' }}>
                    Click below to open WhatsApp with your pre-filled consultation details:
                  </p>
                  <a
                    href={submittedMsg}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-dark btn-sm"
                  >
                    Open WhatsApp Message →
                  </a>
                </div>
              )}
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
