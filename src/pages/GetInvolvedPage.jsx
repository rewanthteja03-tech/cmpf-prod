import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import PublicPageHeader, { PageCallout } from '../components/PublicPageHeader';
import RolePathwayCards from '../components/RolePathwayCards';
import {
  ArrowRightIcon,
  CheckCircleIcon,
  ChevronDownIcon,
} from '../components/LandingIcons';
import { CMPF_GALLERY, GET_INVOLVED_DATA } from '../data/cmpfContent';
import { useScrollRevealList } from '../hooks/useReveal';

export default function GetInvolvedPage() {
  const scopeRef = useRef(null);
  const [openFaq, setOpenFaq] = useState(0);
  useScrollRevealList(scopeRef);
  const awarenessPhoto = CMPF_GALLERY[1];
  const accents = [
    'doc-card-accent-blue',
    'doc-card-accent-cyan',
    'doc-card-accent-green',
  ];

  return (
    <div ref={scopeRef} className="doc-page-shell">
      <PublicPageHeader
        eyebrow={GET_INVOLVED_DATA.eyebrow}
        title={GET_INVOLVED_DATA.title}
        lead={GET_INVOLVED_DATA.lead}
        showEmergency={false}
        highlights={[
          'Local camp support',
          'Verified responder onboarding',
          'Partner & donor tracks',
        ]}
        actions={[
          { label: 'Become a Volunteer', to: '/register/volunteer' },
          { label: 'View Upcoming Initiatives', to: '/initiatives' },
        ]}
      />

      <section className="doc-coverage-split" data-reveal="">
        <div className="doc-card doc-card-accent-green doc-coverage-copy">
          <p className="section-kicker">Volunteer with CMPF</p>
          <h2>Serve on the ground or behind the scenes</h2>
          <div className="doc-status-list">
            {GET_INVOLVED_DATA.volunteerWays.map((way) => (
              <div key={way} className="doc-status-item">
                <CheckCircleIcon />
                <span>{way}</span>
              </div>
            ))}
          </div>
          <div className="doc-inline-actions" style={{ marginTop: '0.6rem' }}>
            <Link to="/register/volunteer" className="btn-primary-brand">
              <span>Apply as Volunteer</span>
              <ArrowRightIcon />
            </Link>
            <Link to="/initiatives" className="register-signin-chip">
              <span>Browse Initiatives</span>
              <ArrowRightIcon />
            </Link>
          </div>
        </div>
        <div className="doc-photo-frame">
          <img
            src={awarenessPhoto.src}
            alt={awarenessPhoto.alt}
            style={{ objectPosition: awarenessPhoto.pos }}
          />
          <span className="doc-photo-caption">{awarenessPhoto.title}</span>
        </div>
      </section>

      <section aria-labelledby="become-volunteer-heading">
        <div className="doc-section-head" data-reveal="">
          <p className="section-kicker">Full onboarding checklist</p>
          <h2 id="become-volunteer-heading">How to become a volunteer</h2>
        </div>
        <div className="doc-timeline-grid">
          {GET_INVOLVED_DATA.volunteerSteps.map((s, idx) => (
            <article
              key={s.step}
              className={`doc-card doc-timeline-card ${
                accents[idx % accents.length]
              }`}
              data-reveal=""
              data-reveal-delay={(idx % 3) * 70}
            >
              <span className="doc-step-num">{s.step}</span>
              <h3>{s.title}</h3>
              <p>{s.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="doc-three-col">
        {GET_INVOLVED_DATA.tracks.map((tr, idx) => (
          <article
            key={tr.title}
            className={`doc-card doc-track-card ${
              accents[idx % accents.length]
            }`}
            data-reveal=""
            data-reveal-delay={idx * 80}
          >
            <span className="doc-badge">Contribution Track</span>
            <h3>{tr.title}</h3>
            <p>{tr.body}</p>
            <Link to={tr.to} className="activity-cta">
              <span>{tr.cta}</span>
              <ArrowRightIcon />
            </Link>
          </article>
        ))}
      </section>

      <section className="join-band" style={{ paddingBottom: 0 }}>
        <div className="join-header-row" data-reveal="">
          <div>
            <p className="section-kicker join-kicker">Start registration</p>
            <h2>Choose your role</h2>
          </div>
          <p className="join-header-lede">
            Register as a Donor, Citizen, or Volunteer.
          </p>
        </div>
        <RolePathwayCards reveal />
      </section>

      <section aria-labelledby="volunteer-faq-heading">
        <div className="doc-section-head" data-reveal="">
          <p className="section-kicker">Common questions</p>
          <h2 id="volunteer-faq-heading">Volunteer &amp; contributor FAQs</h2>
        </div>
        <div className="faq-list">
          {GET_INVOLVED_DATA.faqs.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={item.q} className="faq-item">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                  className="faq-trigger"
                >
                  <span>{item.q}</span>
                  <ChevronDownIcon
                    className={isOpen ? 'faq-chevron is-open' : 'faq-chevron'}
                  />
                </button>
                <div className={isOpen ? 'faq-body is-open' : 'faq-body'}>
                  <div className="faq-body-inner">
                    <p>{item.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <PageCallout
        kicker="Ready to stand with CMPF?"
        heading="Select a donor, citizen, or volunteer track to begin."
        primaryLabel="Choose Registration Track"
        primaryTo="/register"
        secondaryLabel="Sign in"
        secondaryTo="/login"
      />
    </div>
  );
}
