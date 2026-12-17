'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ChevronDown, ChevronRight, Menu, Search, X } from 'lucide-react';
import { siteConfig, type NavCategory } from '@/data/siteConfig';
import { allServicesList } from '@/data/services';
import styles from './Header.module.css';

interface SearchResultItem {
  label: string;
  category: string;
  href: string;
}

export function Header() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<'dental' | 'cases' | null>(null);
  const [activeSubIdx, setActiveSubIdx] = useState<number>(0);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileAccordion, setMobileAccordion] = useState<'dental' | 'cases' | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);
  const searchWrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setOpenDropdown(null);
    setSearchFocused(false);
    setSearchQuery('');
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenDropdown(null);
        setMobileOpen(false);
        setSearchFocused(false);
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      if (searchWrapRef.current && !searchWrapRef.current.contains(e.target as Node)) {
        setSearchFocused(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onClickOutside);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onClickOutside);
    };
  }, []);

  const searchItems = useMemo<SearchResultItem[]>(() => {
    const base: SearchResultItem[] = [
      { label: 'Patient Guide & FAQs', category: 'Guide', href: '/patient-guide' },
      { label: 'Book a Consultation', category: 'Contact', href: '/contact-us' },
      { label: 'Emergency Dental Care', category: 'Urgent Care', href: '/#emergency' },
      { label: 'Dr. Aamir Rafiq — Lead Surgeon', category: 'Clinical Team', href: '/#doctors' },
    ];
    allServicesList.forEach((svc) => {
      base.push({
        label: svc.categoryLabel,
        category: 'Service',
        href: `/services/${svc.slug}`,
      });
      svc.procedures.forEach((proc) => {
        base.push({
          label: proc.title,
          category: svc.categoryLabel,
          href: `/services/${svc.slug}#procedures`,
        });
      });
    });
    return base;
  }, []);

  const filteredSearch = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return searchItems
      .filter(
        (item) =>
          item.label.toLowerCase().includes(q) || item.category.toLowerCase().includes(q)
      )
      .slice(0, 7);
  }, [searchItems, searchQuery]);

  const renderDesktopDropdown = (
    key: 'dental' | 'cases',
    items: NavCategory[]
  ) => {
    if (openDropdown !== key) return null;
    const currentItem = items[activeSubIdx] ?? items[0];

    return (
      <div
        className={styles.dropdownPanel}
        role="menu"
        onMouseLeave={() => setOpenDropdown(null)}
      >
        <div className={styles.dropdownCols}>
          <ul className={styles.dropdownList}>
            {items.map((cat, idx) => (
              <li key={cat.label}>
                <Link
                  href={cat.href}
                  className={`${styles.dropdownItem} ${
                    idx === activeSubIdx ? styles.dropdownItemActive : ''
                  }`}
                  onMouseEnter={() => setActiveSubIdx(idx)}
                  onFocus={() => setActiveSubIdx(idx)}
                >
                  <span>
                    <strong>{cat.label}</strong>
                    <small>{cat.description}</small>
                  </span>
                  <ChevronRight size={14} aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>

          {currentItem && currentItem.subItems.length > 0 && (
            <div className={styles.subFlyout}>
              <span className={styles.flyoutLabel}>{currentItem.label}</span>
              <ul>
                {currentItem.subItems.map((sub) => (
                  <li key={sub.label}>
                    <Link href={sub.href} className={styles.flyoutLink}>
                      {sub.label}
                    </Link>
                  </li>
                ))}
              </ul>
              <Link href={currentItem.href} className={styles.flyoutAll}>
                Explore {currentItem.label} →
              </Link>
            </div>
          )}
        </div>
      </div>
    );
  };

  return (
    <>
      <header className={`${styles.header} ${isScrolled ? styles.isSolid : ''}`}>
        <div className={`wrap ${styles.headerInner}`}>
          <Link href="/" className={styles.brand} aria-label="Dental Surgeons — home">
            <span className={styles.logoFrame}>
              <img src="/images/logo.jpg" alt="Dental Surgeons" className={styles.logoImg} />
            </span>
            <span className={styles.brandText}>
              <span className={styles.brandTitle}>Dental Surgeons</span>
              <span className={styles.brandSub}>Dr. Aamir Rafiq</span>
            </span>
          </Link>

          <nav className={styles.mainNav} aria-label="Primary">
            <Link href="/" className={`${styles.navLink} anim-underline`}>
              Home
            </Link>
            <Link href="/#approach" className={`${styles.navLink} anim-underline`}>
              Our Approach
            </Link>

            <div
              className={styles.dropdownWrap}
              onMouseEnter={() => {
                setOpenDropdown('dental');
                setActiveSubIdx(0);
              }}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <Link
                href="/#services"
                className={`${styles.navLink} ${styles.navTrigger} anim-underline`}
                aria-expanded={openDropdown === 'dental'}
              >
                Dental Care <ChevronDown size={13} aria-hidden="true" />
              </Link>
              {renderDesktopDropdown('dental', siteConfig.dentalCareMenu)}
            </div>

            <div
              className={styles.dropdownWrap}
              onMouseEnter={() => {
                setOpenDropdown('cases');
                setActiveSubIdx(0);
              }}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <Link
                href="/services/smile-makeover"
                className={`${styles.navLink} ${styles.navTrigger} anim-underline`}
                aria-expanded={openDropdown === 'cases'}
              >
                Smile Cases <ChevronDown size={13} aria-hidden="true" />
              </Link>
              {renderDesktopDropdown('cases', siteConfig.smileCasesMenu)}
            </div>

            <Link href="/#doctors" className={`${styles.navLink} anim-underline`}>
              Our Surgeons
            </Link>
            <Link href="/patient-guide" className={`${styles.navLink} anim-underline`}>
              Patient Guide
            </Link>
          </nav>

          <div className={styles.headerActions}>
            <div className={styles.searchWrap} ref={searchWrapRef}>
              <Search size={14} className={styles.searchIcon} aria-hidden="true" />
              <input
                id="searchInput"
                type="search"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setSearchFocused(true);
                }}
                onFocus={() => setSearchFocused(true)}
                placeholder="Search..."
                aria-label="Search dental treatments"
                className={styles.searchInput}
              />
              {searchFocused && searchQuery.trim().length > 0 && (
                <div className={styles.searchResults} role="listbox" aria-label="Search results">
                  {filteredSearch.length > 0 ? (
                    filteredSearch.map((item) => (
                      <Link
                        key={`${item.href}-${item.label}`}
                        href={item.href}
                        className={styles.searchResultItem}
                        onClick={() => {
                          setSearchFocused(false);
                          setSearchQuery('');
                        }}
                      >
                        <span className={styles.searchResultLabel}>{item.label}</span>
                        <span className={styles.searchResultCat}>{item.category}</span>
                      </Link>
                    ))
                  ) : (
                    <div className={styles.searchEmpty}>
                      No treatments found for &ldquo;{searchQuery}&rdquo;
                    </div>
                  )}
                </div>
              )}
            </div>

            <Link href="/contact-us" data-magnetic className="btn btn-primary btn-sm anim-glow">
              Contact
            </Link>
          </div>

          <button
            type="button"
            className={styles.hamburger}
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      <div
        className={`${styles.mobilePanel} ${mobileOpen ? styles.mobilePanelOpen : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile menu"
        aria-hidden={!mobileOpen}
      >
        <div className={styles.mobileInner}>
          <nav className={styles.mobileNav} aria-label="Mobile">
            <Link href="/" className={styles.mobileLink} onClick={() => setMobileOpen(false)}>
              Home
            </Link>
            <Link
              href="/#approach"
              className={styles.mobileLink}
              onClick={() => setMobileOpen(false)}
            >
              Our Approach
            </Link>

            <div className={styles.mobileAccordion}>
              <button
                type="button"
                className={styles.mobileAccBtn}
                onClick={() =>
                  setMobileAccordion((prev) => (prev === 'dental' ? null : 'dental'))
                }
                aria-expanded={mobileAccordion === 'dental'}
              >
                <span>Dental Care</span>
                <ChevronDown
                  size={18}
                  className={mobileAccordion === 'dental' ? styles.rotated : ''}
                />
              </button>
              <div className="accordion-body" data-open={mobileAccordion === 'dental'}>
                <div className="accordion-inner">
                  <div className={styles.mobileSubList}>
                    {siteConfig.dentalCareMenu.map((item) => (
                      <Link
                        key={item.label}
                        href={item.href}
                        className={styles.mobileSubLink}
                        onClick={() => setMobileOpen(false)}
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className={styles.mobileAccordion}>
              <button
                type="button"
                className={styles.mobileAccBtn}
                onClick={() =>
                  setMobileAccordion((prev) => (prev === 'cases' ? null : 'cases'))
                }
                aria-expanded={mobileAccordion === 'cases'}
              >
                <span>Smile Cases</span>
                <ChevronDown
                  size={18}
                  className={mobileAccordion === 'cases' ? styles.rotated : ''}
                />
              </button>
              <div className="accordion-body" data-open={mobileAccordion === 'cases'}>
                <div className="accordion-inner">
                  <div className={styles.mobileSubList}>
                    {siteConfig.smileCasesMenu.map((item) => (
                      <Link
                        key={item.label}
                        href={item.href}
                        className={styles.mobileSubLink}
                        onClick={() => setMobileOpen(false)}
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <Link
              href="/#doctors"
              className={styles.mobileLink}
              onClick={() => setMobileOpen(false)}
            >
              Our Surgeons
            </Link>
            <Link
              href="/patient-guide"
              className={styles.mobileLink}
              onClick={() => setMobileOpen(false)}
            >
              Patient Guide
            </Link>
          </nav>

          <div className={styles.mobileFooter}>
            <Link
              href="/contact-us"
              className={`btn btn-primary ${styles.mobileCta}`}
              onClick={() => setMobileOpen(false)}
            >
              Schedule a Consultation
            </Link>
            <div className={styles.mobileMeta}>
              <a href={siteConfig.phoneHref}>{siteConfig.phoneDisplay}</a>
              <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
              <span>{siteConfig.address}</span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
