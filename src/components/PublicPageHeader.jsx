import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRightIcon,
  CheckCircleIcon,
  PhoneCallIcon,
} from './LandingIcons';
import { CMPF_CONTACT } from '../data/cmpfContent';

export function PageCallout({
  kicker = 'Need assistance or want to participate?',
  heading = 'Connect with your neighborhood CMPF desk today.',
  primaryLabel = 'Join CMPF',
  primaryTo = '/register',
  secondaryLabel = 'Member Sign in',
  secondaryTo = '/login',
  reveal = true,
}) {
  return (
    <div className="callout-banner" {...(reveal ? { 'data-reveal': '' } : {})}>
      <div>
        <p className="callout-banner-kicker">{kicker}</p>
        <h3>{heading}</h3>
      </div>
      <div className="callout-banner-actions">
        <Link to={primaryTo} className="btn-primary-brand">
          <span>{primaryLabel}</span>
          <ArrowRightIcon />
        </Link>
        <Link to={secondaryTo} className="mobile-drawer-outline">
          {secondaryLabel}
        </Link>
      </div>
    </div>
  );
}

export default function PublicPageHeader({
  eyebrow,
  title,
  lead,
  highlights = [],
  actions = [],
  showEmergency = true,
}) {
  return (
    <div className="doc-hero-stack">
      <div className="doc-hero-banner" data-reveal="">
        <div className="doc-hero-main">
          <div className="doc-hero-crest">
            <img src="/cmpf-logo.png" alt="Common Man Protection Force emblem" />
          </div>
          <div className="doc-hero-copy">
            <p className="section-kicker">{eyebrow}</p>
            <h1>{title}</h1>
            <p className="doc-hero-lead">{lead}</p>
            {highlights.length > 0 && (
              <div className="doc-hero-chips">
                {highlights.map((chip) => (
                  <span key={chip} className="doc-hero-chip">
                    <CheckCircleIcon />
                    <span>{chip}</span>
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>

        {actions.length > 0 && (
          <div className="doc-hero-actions">
            {actions.map((action, idx) => (
              <Link
                key={action.to}
                to={action.to}
                className={
                  idx === 0 ? 'btn-primary-brand' : 'register-signin-chip'
                }
              >
                <span>{action.label}</span>
                <ArrowRightIcon />
              </Link>
            ))}
          </div>
        )}
      </div>

      {showEmergency && (
        <div className="doc-emergency-bar" data-reveal="">
          <PhoneCallIcon />
          <span>{CMPF_CONTACT.emergencyNotice}</span>
        </div>
      )}
    </div>
  );
}
