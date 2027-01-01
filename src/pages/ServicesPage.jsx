import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import PublicPageHeader, { PageCallout } from '../components/PublicPageHeader';
import {
  ArrowRightIcon,
  CheckCircleIcon,
  ShieldCheckIcon,
} from '../components/LandingIcons';
import { CMPF_GALLERY, SERVICES_PAGE_DATA } from '../data/cmpfContent';
import { useScrollRevealList } from '../hooks/useReveal';

export function ServicesContent() {
  const [selectedCat, setSelectedCat] = useState('all');
  const explorerRef = useRef(null);
  const deskPhoto = CMPF_GALLERY[4];

  const selectCategory = (catId) => {
    setSelectedCat(catId);
    if (explorerRef.current) {
      const targetY =
        explorerRef.current.getBoundingClientRect().top + window.scrollY - 175;
      if (window.scrollY > targetY) {
        window.scrollTo({ top: Math.max(0, targetY), behavior: 'smooth' });
      }
    }
  };

  const visibleCategories =
    selectedCat === 'all'
      ? SERVICES_PAGE_DATA.categories
      : SERVICES_PAGE_DATA.categories.filter((c) => c.id === selectedCat);

  const accents = [
    'doc-card-accent-blue',
    'doc-card-accent-cyan',
    'doc-card-accent-green',
  ];

  return (
    <div className="doc-tab-content">
      <section className="doc-coverage-split">
        <div className="doc-card doc-card-accent-blue doc-coverage-copy">
          <p className="section-kicker">Find support in your area</p>
          <h2>Location-routed coordination</h2>
          <p>{SERVICES_PAGE_DATA.coverageNote}</p>
          <div className="doc-inline-actions">
            <Link to="/register/citizen" className="btn-primary-brand">
              <span>Request Help</span>
              <ArrowRightIcon />
            </Link>
            <Link to="/login" className="register-signin-chip">
              <span>My Requests (Sign in)</span>
              <ArrowRightIcon />
            </Link>
          </div>
        </div>
        <div className="doc-photo-frame">
          <img
            src={deskPhoto.src}
            alt={deskPhoto.alt}
            style={{ objectPosition: deskPhoto.pos }}
          />
          <span className="doc-photo-caption">{deskPhoto.title}</span>
        </div>
      </section>

      <div
        ref={explorerRef}
        className="doc-section-head"
        style={{ marginBottom: '-0.4rem' }}
      >
        <p className="section-kicker">Support pathways</p>
        <h2>Browse services by category</h2>
      </div>

      <div
        className="doc-tabs doc-tabs-sticky"
        role="tablist"
        aria-label="Service areas"
      >
        <button
          type="button"
          role="tab"
          aria-selected={selectedCat === 'all'}
          className={selectedCat === 'all' ? 'doc-tab is-active' : 'doc-tab'}
          onClick={() => selectCategory('all')}
        >
          All Categories ({SERVICES_PAGE_DATA.categories.length})
        </button>
        {SERVICES_PAGE_DATA.categories.map((cat) => (
          <button
            key={cat.id}
            type="button"
            role="tab"
            aria-selected={selectedCat === cat.id}
            className={
              selectedCat === cat.id ? 'doc-tab is-active' : 'doc-tab'
            }
            onClick={() => selectCategory(cat.id)}
          >
            {cat.title}
          </button>
        ))}
      </div>

      <section className="doc-categories" aria-label="Service categories">
        {visibleCategories.map((cat, idx) => (
          <article
            key={cat.id}
            className={`doc-card doc-category-block ${
              accents[idx % accents.length]
            }`}
          >
            <div className="doc-category-head">
              <span className="doc-badge">{cat.badge}</span>
              <h2>{cat.title}</h2>
            </div>
            <div className="doc-items-grid">
              {cat.items.map((item) => (
                <div key={item.name} className="doc-item-card">
                  <h3>
                    <CheckCircleIcon />
                    <span>{item.name}</span>
                  </h3>
                  <p>{item.detail}</p>
                </div>
              ))}
            </div>
          </article>
        ))}
      </section>

      <section className="doc-two-col">
        {SERVICES_PAGE_DATA.accountability.map((block, idx) => (
          <div
            key={block.title}
            className={`doc-card ${
              idx === 0 ? 'doc-card-accent-blue' : 'doc-card-accent-green'
            }`}
          >
            <p className="section-kicker">Safeguards</p>
            <h3>{block.title}</h3>
            <p>{block.body}</p>
          </div>
        ))}
      </section>

      <section className="doc-card doc-note-band">
        <ShieldCheckIcon />
        <div>
          <h3>Important notice</h3>
          <p>{SERVICES_PAGE_DATA.afterRequest}</p>
        </div>
      </section>
    </div>
  );
}

export default function ServicesPage() {
  const scopeRef = useRef(null);
  useScrollRevealList(scopeRef);

  return (
    <div ref={scopeRef} className="doc-page-shell">
      <PublicPageHeader
        eyebrow={SERVICES_PAGE_DATA.eyebrow}
        title={SERVICES_PAGE_DATA.title}
        lead={SERVICES_PAGE_DATA.lead}
        highlights={[
          'Area-routed intake',
          'Verified local volunteers',
          'Approved referrals',
        ]}
        actions={[
          { label: 'Request Help / Register', to: '/register/citizen' },
          { label: 'How it works', to: '/how-it-works' },
        ]}
      />

      <ServicesContent />

      <PageCallout
        kicker="Need local support or guidance?"
        heading="Create your citizen account to track requests and coverage."
        primaryLabel="Register as Citizen"
        primaryTo="/register/citizen"
        secondaryLabel="Sign in"
        secondaryTo="/login"
      />
    </div>
  );
}
