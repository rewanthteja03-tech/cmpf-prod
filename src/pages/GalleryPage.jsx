import React, { useMemo, useRef, useState } from 'react';
import PublicPageHeader, { PageCallout } from '../components/PublicPageHeader';
import PhotoLightbox from '../components/PhotoLightbox';
import { CMPF_GALLERY } from '../data/cmpfContent';
import { useScrollRevealList } from '../hooks/useReveal';

const isCarePhoto = (photo) =>
  /medical|senior|care/i.test(`${photo.tag || ''} ${photo.title || ''}`);

const GALLERY_FILTERS = [
  { id: 'all', label: 'All photos' },
  { id: 'outreach', label: 'Outreach & Drives' },
  { id: 'care', label: 'Health & Care' },
];

export default function GalleryPage() {
  const scopeRef = useRef(null);
  const [activeFilter, setActiveFilter] = useState('all');
  const [lightboxIdx, setLightboxIdx] = useState(null);
  useScrollRevealList(scopeRef);

  const counts = useMemo(
    () => ({
      all: CMPF_GALLERY.length,
      care: CMPF_GALLERY.filter(isCarePhoto).length,
      outreach: CMPF_GALLERY.filter((p) => !isCarePhoto(p)).length,
    }),
    []
  );

  const visiblePhotos = useMemo(() => {
    if (activeFilter === 'care') return CMPF_GALLERY.filter(isCarePhoto);
    if (activeFilter === 'outreach') return CMPF_GALLERY.filter((p) => !isCarePhoto(p));
    return CMPF_GALLERY;
  }, [activeFilter]);

  return (
    <div ref={scopeRef} className="doc-page-shell">
      <PublicPageHeader
        eyebrow="Field gallery"
        title="CMPF ground camps, outreach & volunteer action."
        lead="Real photographs from neighborhood safety sessions, local help desks, health consultations, and volunteer coordination drives."
        highlights={[
          `${CMPF_GALLERY.length} real field photos`,
          'Community outreach & camps',
          'Tap any photo to inspect full size',
        ]}
        actions={[
          { label: 'View Initiatives', to: '/initiatives' },
          { label: 'Volunteer With Us', to: '/register/volunteer' },
        ]}
      />

      <section aria-labelledby="gallery-catalogue-heading">
        <div className="doc-section-head doc-gallery-head-row">
          <div>
            <p className="section-kicker">Photo archive</p>
            <h2 id="gallery-catalogue-heading">Browse by activity category</h2>
          </div>
          <span className="doc-gallery-hint">Click any card to open full preview</span>
        </div>

        <div className="doc-tabs gallery-filter-tabs" role="tablist" aria-label="Filter gallery photos">
          {GALLERY_FILTERS.map((f) => (
            <button
              key={f.id}
              type="button"
              role="tab"
              aria-selected={activeFilter === f.id}
              className={`doc-tab${activeFilter === f.id ? ' is-active' : ''}`}
              onClick={() => {
                setActiveFilter(f.id);
                setLightboxIdx(null);
              }}
            >
              <span>{f.label}</span>
              <span className="gallery-tab-count">({counts[f.id]})</span>
            </button>
          ))}
        </div>

        <div className="doc-gallery-grid doc-gallery-grid-gallery">
          {visiblePhotos.map((photo, idx) => (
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
          photos={visiblePhotos}
          activeIdx={lightboxIdx}
          onChangeIdx={setLightboxIdx}
          onClose={() => setLightboxIdx(null)}
        />
      </section>

      <PageCallout
        kicker="Join local outreach"
        heading="Want to volunteer or support the next community camp?"
        primaryLabel="Become a Volunteer"
        primaryTo="/register/volunteer"
        secondaryLabel="Get Involved"
        secondaryTo="/get-involved"
      />
    </div>
  );
}
