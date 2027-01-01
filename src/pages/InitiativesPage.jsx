import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import PublicPageHeader, { PageCallout } from '../components/PublicPageHeader';
import PhotoLightbox from '../components/PhotoLightbox';
import {
  ArrowRightIcon,
  CheckCircleIcon,
  ChevronDownIcon,
} from '../components/LandingIcons';
import { CMPF_GALLERY, INITIATIVES_PAGE_DATA } from '../data/cmpfContent';
import { useScrollRevealList } from '../hooks/useReveal';

export function InitiativesContent() {
  const [lightboxIdx, setLightboxIdx] = useState(null);
  const spotlight =
    CMPF_GALLERY.find((p) => p.id === 'field-desk') || CMPF_GALLERY[2];
  const showcasePhotos = CMPF_GALLERY.slice(0, 4);
  const accents = [
    'doc-card-accent-blue',
    'doc-card-accent-cyan',
    'doc-card-accent-green',
  ];

  return (
    <div className="doc-tab-content">
      <section className="doc-coverage-split">
        <div className="doc-card doc-card-accent-green doc-coverage-copy">
          <p className="section-kicker">Find an initiative near you</p>
          <h2>Attend, volunteer, or host a ward drive</h2>
          <p>
            Browse upcoming camps by area, date, or activity type. Open each
            listing before travelling to verify eligibility, timings, check-in
            location, and required items.
          </p>
          <div className="doc-inline-actions">
            <Link to="/live-updates" className="btn-primary-brand">
              <span>Upcoming &amp; Past Updates</span>
              <ArrowRightIcon />
            </Link>
            <Link to="/get-involved" className="register-signin-chip">
              <span>Volunteer / Partner</span>
              <ArrowRightIcon />
            </Link>
          </div>
        </div>
        <div className="doc-photo-frame">
          <img
            src={spotlight.src}
            alt={spotlight.alt}
            style={{ objectPosition: spotlight.pos }}
          />
          <span className="doc-photo-caption">{spotlight.title}</span>
        </div>
      </section>

      <section aria-labelledby="types-heading">
        <div className="doc-section-head">
          <p className="section-kicker">Types of initiatives</p>
          <h2 id="types-heading">7 core community programme tracks</h2>
        </div>
        <div className="doc-three-col">
          {INITIATIVES_PAGE_DATA.types.map((item, idx) => (
            <article
              key={item.title}
              className={`doc-card ${accents[idx % accents.length]}`}
            >
              <span className="doc-card-index">
                {String(idx + 1).padStart(2, '0')}
              </span>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section aria-labelledby="gallery-heading">
        <div className="doc-section-head doc-gallery-head-row">
          <div>
            <p className="section-kicker">Real field photography</p>
            <h2 id="gallery-heading">CMPF ground camps &amp; outreach in action</h2>
          </div>
          <span className="doc-gallery-hint">Click any photo to view full size</span>
        </div>

        <div className="doc-gallery-grid">
          {showcasePhotos.map((photo, idx) => (
            <button
              key={photo.id}
              type="button"
              onClick={() => setLightboxIdx(idx)}
              className={`doc-gallery-card doc-card-accent-${photo.accent || 'blue'}`}
            >
              <div className="doc-gallery-media">
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading="lazy"
                  style={{ objectPosition: photo.pos }}
                />
              </div>
              <div className="doc-gallery-caption">
                <div className="doc-gallery-meta-row">
                  <span className="doc-gallery-tag">{photo.tag}</span>
                  <span className="doc-gallery-expand">View full</span>
                </div>
                <strong>{photo.title}</strong>
                <p>{photo.caption}</p>
              </div>
            </button>
          ))}
        </div>

        <PhotoLightbox
          photos={showcasePhotos}
          activeIdx={lightboxIdx}
          onChangeIdx={setLightboxIdx}
          onClose={() => setLightboxIdx(null)}
        />
      </section>

      <section className="doc-navy-band">
        <div className="doc-navy-head">
          <p className="doc-navy-kicker">Attend an initiative</p>
          <h2>Four quick steps to join a local camp</h2>
        </div>
        <div className="doc-navy-grid">
          {INITIATIVES_PAGE_DATA.attendSteps.map((s) => (
            <div key={s.step} className="doc-navy-tile">
              <strong>
                {s.step} · {s.title}
              </strong>
              <span>{s.detail}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="doc-card doc-card-accent-blue">
        <p className="section-kicker">Event status &amp; updates</p>
        <h2>How camp statuses work</h2>
        <div className="doc-status-list">
          {INITIATIVES_PAGE_DATA.statuses.map((st) => (
            <div key={st.label} className="doc-status-item">
              <CheckCircleIcon />
              <div>
                <strong>{st.label}:</strong> <span>{st.note}</span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default function InitiativesPage() {
  const scopeRef = useRef(null);
  useScrollRevealList(scopeRef);

  return (
    <div ref={scopeRef} className="doc-page-shell">
      <PublicPageHeader
        eyebrow={INITIATIVES_PAGE_DATA.eyebrow}
        title={INITIATIVES_PAGE_DATA.title}
        lead={INITIATIVES_PAGE_DATA.lead}
        highlights={[
          'Community health camps',
          'Approved blood drives',
          'Safety & relief work',
        ]}
        actions={[
          { label: 'View Live Updates', to: '/live-updates' },
          { label: 'Join an initiative', to: '/register/citizen' },
        ]}
      />

      <InitiativesContent />

      <PageCallout
        kicker="Have an initiative idea for your area?"
        heading="Suggest a neighborhood drive or volunteer at upcoming events."
        primaryLabel="Open Live Updates"
        primaryTo="/live-updates"
        secondaryLabel="Become a Volunteer"
        secondaryTo="/register/volunteer"
      />
    </div>
  );
}
