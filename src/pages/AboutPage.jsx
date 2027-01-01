import React, { useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import PublicPageHeader, { PageCallout } from '../components/PublicPageHeader';
import { ServicesContent } from './ServicesPage';
import { InitiativesContent } from './InitiativesPage';
import {
  ActivityIcon,
  HeartHandshakeIcon,
  MailIcon,
  MapPinIcon,
  ShieldCheckIcon,
  UsersRoundIcon,
} from '../components/LandingIcons';
import {
  ABOUT_PAGE_DATA,
  CMPF_CONTACT,
  CMPF_GALLERY,
} from '../data/cmpfContent';
import { useScrollRevealList } from '../hooks/useReveal';

const ABOUT_TABS = [
  { id: 'about', label: 'About CMPF', Icon: UsersRoundIcon },
  { id: 'services', label: 'Services', Icon: HeartHandshakeIcon },
  { id: 'initiatives', label: 'Initiatives', Icon: ActivityIcon },
];

export default function AboutPage() {
  const scopeRef = useRef(null);
  const contentTopRef = useRef(null);
  const [searchParams, setSearchParams] = useSearchParams();
  const initialTab = ['about', 'services', 'initiatives'].includes(
    searchParams.get('tab')
  )
    ? searchParams.get('tab')
    : 'about';
  const [activeTab, setActiveTab] = useState(initialTab);
  useScrollRevealList(scopeRef);

  const teamPhoto =
    CMPF_GALLERY.find((p) => p.id === 'field-team') || CMPF_GALLERY[5];

  const switchTab = (tabId) => {
    setActiveTab(tabId);
    setSearchParams(tabId === 'about' ? {} : { tab: tabId }, { replace: true });
    if (contentTopRef.current) {
      const y =
        contentTopRef.current.getBoundingClientRect().top +
        window.scrollY -
        148;
      if (window.scrollY > y) {
        window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
      }
    }
  };

  return (
    <div ref={scopeRef} className="doc-page-shell">
      <PublicPageHeader
        eyebrow={ABOUT_PAGE_DATA.eyebrow}
        title={ABOUT_PAGE_DATA.title}
        lead={ABOUT_PAGE_DATA.whoWeAre}
        showEmergency={false}
        highlights={[
          'People protect people',
          'Verified volunteers',
          'Qualified partners',
        ]}
        actions={[
          { label: 'Join CMPF', to: '/register' },
          { label: 'How It Works', to: '/how-it-works' },
        ]}
      />

      <div
        className="about-tab-strip"
        role="tablist"
        aria-label="Explore About, Services, and Initiatives"
      >
        {ABOUT_TABS.map(({ id, label, Icon }) => {
          const selected = activeTab === id;
          return (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => switchTab(id)}
              className={
                selected ? 'about-tab-btn is-active' : 'about-tab-btn'
              }
            >
              <Icon />
              <span>{label}</span>
            </button>
          );
        })}
      </div>

      <div ref={contentTopRef} className="about-tab-panel" role="tabpanel">
        {activeTab === 'about' && (
          <div className="doc-tab-content">
            <section className="doc-two-col">
              <article className="doc-card doc-card-accent-blue">
                <span className="doc-badge">Our Purpose</span>
                <h2>Our mission</h2>
                <p>{ABOUT_PAGE_DATA.mission}</p>
              </article>
              <article className="doc-card doc-card-accent-green">
                <span className="doc-badge">Long-Term Direction</span>
                <h2>Our vision</h2>
                <p>{ABOUT_PAGE_DATA.vision}</p>
              </article>
            </section>

            <section className="doc-coverage-split">
              <div className="doc-card doc-card-accent-cyan doc-coverage-copy">
                <p className="section-kicker">What we do &amp; where to reach us</p>
                <h2>Verified coordination &amp; guided referrals</h2>
                <p>{ABOUT_PAGE_DATA.whatWeDo}</p>
                <div className="doc-contact-strip">
                  <div>
                    <MapPinIcon />
                    <span>{CMPF_CONTACT.address}</span>
                  </div>
                  <div>
                    <MailIcon />
                    <a href={'mailto:' + CMPF_CONTACT.email}>
                      {CMPF_CONTACT.email}
                    </a>
                  </div>
                </div>
              </div>
              <div className="doc-photo-frame">
                <img
                  src={teamPhoto.src}
                  alt={teamPhoto.alt}
                  style={{ objectPosition: teamPhoto.pos }}
                />
                <span className="doc-photo-caption">{teamPhoto.title}</span>
              </div>
            </section>

            <section className="doc-card doc-note-band">
              <ShieldCheckIcon />
              <div>
                <h3>How we work responsibly</h3>
                <p>{ABOUT_PAGE_DATA.workResponsibly}</p>
              </div>
            </section>
          </div>
        )}

        {activeTab === 'services' && <ServicesContent />}

        {activeTab === 'initiatives' && <InitiativesContent />}
      </div>

      <PageCallout
        kicker="Become part of the network"
        heading="Support neighborhood care as a citizen, donor, or verified volunteer."
        primaryLabel="Get Involved"
        primaryTo="/get-involved"
        secondaryLabel="Register Now"
        secondaryTo="/register"
      />
    </div>
  );
}
