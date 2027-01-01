import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { PublicUpdates } from './CommunityPages';
import RolePathwayCards from '../components/RolePathwayCards';
import {
  ArrowDownIcon,
  ArrowRightIcon,
  CheckCircleIcon,
  HeartHandshakeIcon,
  ShieldCheckIcon,
  UsersRoundIcon,
} from '../components/LandingIcons';
import { useScrollRevealList } from '../hooks/useReveal';

const ACTIVITIES = [
  {
    id: 'safety-awareness',
    index: '01',
    badge: 'Awareness programmes',
    imageTag: 'Safety & Readiness',
    variant: 'primary',
    icon: ShieldCheckIcon,
    title: 'Safety & awareness programmes',
    description:
      'Road safety, scam prevention, and emergency readiness sessions.',
    image: '/images/cmpf-field-awareness.webp',
    imagePos: 'center 78%',
    imageAlt: 'CMPF volunteers and neighborhood families taking part in an outdoor awareness session',
    ctaTo: '/initiatives',
    ctaLabel: 'Explore initiatives',
    highlights: [
      'Scam & financial fraud awareness',
      'Emergency readiness guidance',
    ],
  },
  {
    id: 'neighborhood-support',
    index: '02',
    badge: 'Community care',
    imageTag: 'Care & Referrals',
    variant: 'secondary',
    icon: HeartHandshakeIcon,
    title: 'Older people & local assistance',
    description:
      'Practical support for seniors, hospital visits, and safe referrals.',
    image: '/images/cmpf-field-care.webp',
    imagePos: 'center 58%',
    imageAlt: 'Healthcare partners and CMPF volunteers assisting senior citizens at a local care desk',
    ctaTo: '/services',
    ctaLabel: 'Explore services',
    highlights: [
      'Senior wellness & errand help',
      'Hospital & blood coordination',
    ],
  },
  {
    id: 'community-outreach',
    index: '03',
    badge: 'Local initiatives',
    imageTag: 'Health & Relief Drives',
    variant: 'secondary',
    icon: UsersRoundIcon,
    title: 'Health camps & relief drives',
    description:
      'Residents, volunteers, and medical partners serving local ward needs.',
    image: '/images/cmpf-field-camp.webp',
    imagePos: 'center 58%',
    imageAlt: 'Nurse checking vitals for a community resident at an outdoor CMPF medical camp',
    ctaTo: '/initiatives',
    ctaLabel: 'See initiatives',
    highlights: [
      'Community health & blood drives',
      'Food & disaster relief support',
    ],
  },
];

const SERVICES_CATALOG = [
  {
    id: 'older-community',
    tabLabel: 'Older People & Community',
    category: 'Community Support',
    title: 'Older people and community support',
    summary:
      'Find guidance and local referrals for older people, vulnerable individuals and families who need practical support.',
    ctaTo: '/services',
    deliverables: [
      'Guidance for older adults & vulnerable residents',
      'Referrals matched to verified volunteers or partner offices',
      'Unique request reference tracked inside your account',
    ],
  },
  {
    id: 'medical-blood',
    tabLabel: 'Medical & Blood Support',
    category: 'Healthcare Coordination',
    title: 'Medical and blood support',
    summary:
      'Learn about hospital navigation or blood coordination through approved centres where available. Qualified providers make all clinical decisions.',
    ctaTo: '/services',
    deliverables: [
      'Hospital navigation & appointment contact guidance',
      'Blood coordination via approved centres where available',
      'Qualified providers handle all clinical decisions',
    ],
  },
  {
    id: 'roadside-safety',
    tabLabel: 'Safety, Road & Disaster',
    category: 'Safety & Referrals',
    title: 'Roadside, accident, disaster & personal safety',
    summary:
      'Find official response services and appropriate reporting channels for roadside support, missing persons, personal safety, and approved disaster relief.',
    ctaTo: '/services',
    deliverables: [
      'Official emergency service pointers first in immediate danger',
      'Safe community & disaster relief coordination where open',
      'Confidential referral channels for personal safety & missing persons',
    ],
  },
  {
    id: 'scams-awareness',
    tabLabel: 'Scams, Fraud & Events',
    category: 'Prevention & Drives',
    title: 'Scams, fraud, public concerns & local events',
    summary:
      'Find where to report suspected scams, fraud or consumer safety concerns, alongside public health camps, awareness programmes and other community activities.',
    ctaTo: '/initiatives',
    deliverables: [
      'Official reporting channels for suspected scams & fraud',
      'Health camps, blood donation drives & awareness sessions',
      'Verified event venue, date, and organizer details',
    ],
  },
];

const APPROACH_PRINCIPLES = [
  {
    number: '01',
    title: 'Tell us what happened',
    description:
      'Share what kind of help is needed, where the situation is taking place and how CMPF can contact you safely.',
  },
  {
    number: '02',
    title: 'CMPF reviews your request',
    description:
      'An authorized coordinator checks the information, assesses urgency and may ask for more details.',
  },
  {
    number: '03',
    title: 'CMPF coordinates or refers',
    description:
      'Depending on the situation, CMPF may connect you with a suitable volunteer, qualified professional, partner organization or official service.',
  },
  {
    number: '04',
    title: 'You can check your updates',
    description:
      'Once CMPF receives your request, you can use the reference and your signed-in account to follow its progress.',
  },
];

export default function HomePage() {
  const [activeServiceId, setActiveServiceId] = useState(SERVICES_CATALOG[0].id);

  const pageRef = useRef(null);

  useScrollRevealList(pageRef);

  const activeService =
    SERVICES_CATALOG.find((s) => s.id === activeServiceId) ||
    SERVICES_CATALOG[0];

  return (
    <div ref={pageRef}>
      {/* Full-bleed Hero */}
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-media" aria-hidden="true">
          <img
            className="hero-image"
            src="/images/cmpf-community-hero.webp"
            alt="Neighbors listening and sharing ideas together outdoors"
          />
        </div>
        <div className="hero-tint" aria-hidden="true" />

        <div className="section-wrap hero-inner">
          <div className="hero-content">
            <p className="hero-eyebrow">
              <span className="hero-mark" aria-hidden="true" />
              Common Man Protection Force
            </p>
            <h1 id="hero-title">Find the right help. Help your community.</h1>
            <p className="hero-intro">
              Building a trusted support network uniting verified volunteers,
              qualified professionals, partner organizations, and official
              services.
            </p>
            <div className="hero-actions">
              <Link to="/register" className="hero-primary-action">
                <span>Join CMPF</span>
                <ArrowRightIcon />
              </Link>
              <Link className="hero-text-link" to="/login">
                <span>Sign in to your account</span>
              </Link>
              <a className="hero-text-link" href="#approach">
                <span>How it works</span>
                <ArrowDownIcon />
              </a>
            </div>
          </div>

          <div className="hero-caption">
            <span className="caption-rule" aria-hidden="true" />
            <span>People protect people. · Call emergency services first in danger.</span>
          </div>
        </div>
      </section>

      {/* Principles Ribbon */}
      <div
        className="principles-ribbon"
        aria-label="CMPF focus areas"
        data-reveal=""
      >
        <span>Verified support</span>
        <span className="ribbon-separator" aria-hidden="true" />
        <span>Safe coordination</span>
        <span className="ribbon-separator" aria-hidden="true" />
        <span>Trusted referrals</span>
      </div>

      {/* Activities Section */}
      <section
        className="activities-section section-wrap"
        id="activities"
        aria-labelledby="activities-title"
      >
        <div className="section-heading">
          <p className="section-kicker" data-reveal="">
            Community initiatives
          </p>
          <h2 id="activities-title" data-reveal="" data-reveal-delay="70">
            Initiatives built around local needs.
          </h2>
          <p className="section-lede" data-reveal="" data-reveal-delay="140">
            CMPF brings together residents, verified volunteers, professionals,
            and partners across health camps, blood drives, and civic care.
          </p>
        </div>

        <div className="activity-grid">
          {ACTIVITIES.map((activity, idx) => {
            const IconComponent = activity.icon;
            const isLast = idx === ACTIVITIES.length - 1;
            return (
              <article
                key={activity.id}
                data-reveal=""
                data-reveal-delay={idx * 90}
                className={`activity-card ${
                  isLast ? 'activity-card-last-tablet' : ''
                }`}
              >
                <div className="activity-image-wrap">
                  <img
                    src={activity.image}
                    alt={activity.imageAlt}
                    loading="lazy"
                    style={{ objectPosition: activity.imagePos }}
                  />
                  <div className="activity-image-scrim" aria-hidden="true" />
                  <span className="activity-index">{activity.index}</span>
                  <span className="activity-tag-pill">
                    <span className="activity-tag-dot" aria-hidden="true" />
                    {activity.imageTag}
                  </span>
                </div>

                <div className="activity-copy">
                  <div
                    className={`activity-label ${
                      activity.variant === 'secondary'
                        ? 'activity-label-secondary'
                        : ''
                    }`}
                  >
                    <IconComponent />
                    <span>{activity.badge}</span>
                  </div>
                  <h3>{activity.title}</h3>
                  <p>{activity.description}</p>

                  <ul className="activity-highlights">
                    {activity.highlights.map((point) => (
                      <li key={point}>
                        <CheckCircleIcon />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  <Link to={activity.ctaTo} className="activity-cta">
                    <span>{activity.ctaLabel}</span>
                    <ArrowRightIcon />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Live Community Events & Updates (API-driven) */}
      <section
        className="section-wrap live-feed-band"
        aria-label="Live community updates"
        data-reveal=""
      >
        <PublicUpdates compact />
      </section>

      {/* Services Section */}
      <section
        id="services"
        aria-labelledby="services-title"
        className="services-section"
      >
        <div className="section-wrap">
          <div className="services-head">
            <div className="services-head-title" data-reveal="">
              <p className="section-kicker">Community services</p>
              <h2 id="services-title">
                Practical support and trusted local referrals.
              </h2>
            </div>
            <p
              className="services-head-desc"
              data-reveal=""
              data-reveal-delay="80"
            >
              Every request is location-routed, urgency-checked, and handled
              privately. Official agencies always lead emergencies, policing, and
              clinical care.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="CMPF service programs"
            className="services-tabs"
            data-reveal=""
            data-reveal-delay="80"
          >
            {SERVICES_CATALOG.map((service) => {
              const selected = service.id === activeServiceId;
              return (
                <button
                  key={service.id}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  onClick={() => setActiveServiceId(service.id)}
                  className={
                    selected ? 'services-tab is-selected' : 'services-tab'
                  }
                >
                  <span className="services-tab-cat">{service.category}</span>
                  <span className="services-tab-name">{service.tabLabel}</span>
                </button>
              );
            })}
          </div>

          <div data-reveal="" data-reveal-delay="120">
            <div role="tabpanel" key={activeService.id} className="services-panel">
            <div className="services-grid">
              <div>
                <span className="services-badge">
                  <span className="services-badge-dot" aria-hidden="true" />
                  {activeService.category}
                </span>
                <h3>{activeService.title}</h3>
                <p className="services-summary">{activeService.summary}</p>
              </div>

              <div className="services-deliverables-box">
                <div>
                  <p className="services-deliverables-title">
                    Included in this service
                  </p>
                  <ul className="services-deliverables-list">
                    {activeService.deliverables.map((item) => (
                      <li key={item}>
                        <CheckCircleIcon />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <Link
                  to="/services"
                  className="btn-primary-brand full"
                >
                  <span>View all services &amp; referrals</span>
                  <ArrowRightIcon />
                </Link>
              </div>
            </div>
          </div>
          </div>
        </div>
      </section>

      {/* Approach Section */}
      <section
        className="approach-section"
        id="approach"
        aria-labelledby="approach-title"
      >
        <div className="approach-inner section-wrap">
          <div className="approach-heading" data-reveal="">
            <p className="section-kicker">How a help request works</p>
            <h2 id="approach-title">Verification, safe coordination &amp; referral.</h2>
          </div>

          <div
            className="approach-content"
            data-reveal=""
            data-reveal-delay="90"
          >
            <p>
              Assistance depends on local coverage, verification, safety and
              availability. Submitting a request does not guarantee assistance or
              a response time.
            </p>
            <Link className="approach-link" to="/how-it-works">
              <span>See How It Works</span>
              <ArrowRightIcon />
            </Link>
          </div>

          <div className="approach-principles">
            {APPROACH_PRINCIPLES.map((item, idx) => (
              <div
                key={item.number}
                data-reveal=""
                data-reveal-delay={(idx + 1) * 90}
                className="approach-principle-item"
              >
                <span className="principle-number">{item.number}</span>
                <strong>{item.title}</strong>
                <span>{item.description}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Join CMPF Role Pathways + Callout */}
      <section id="join" aria-labelledby="join-heading">
        <div className="section-wrap join-band">
          <div className="join-header-row" data-reveal="">
            <div>
              <p className="section-kicker join-kicker">Get involved</p>
              <h2 id="join-heading">Join our community</h2>
            </div>
            <p className="join-header-lede">
              Choose the role that suits you to register or apply.
            </p>
          </div>

          <RolePathwayCards reveal />

          <p className="muted public-note" data-reveal="">
            Volunteer registration is subject to approval. This platform does
            not confer police or enforcement authority.
          </p>
        </div>

        {/* Bottom Service Callout */}
        <div className="section-wrap callout-wrap">
          <div className="callout-banner" data-reveal="">
            <div>
              <p className="callout-banner-kicker">
                Need assistance or want to participate?
              </p>
              <h3>Connect with your neighborhood CMPF desk today.</h3>
            </div>
            <div className="callout-banner-actions">
              <Link to="/register" className="btn-primary-brand">
                <span>Join CMPF</span>
                <ArrowRightIcon />
              </Link>
              <Link to="/login" className="mobile-drawer-outline">
                Sign in
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
