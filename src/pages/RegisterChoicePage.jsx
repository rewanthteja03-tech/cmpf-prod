import React from 'react';
import { Link } from 'react-router-dom';
import RolePathwayCards from '../components/RolePathwayCards';
import { PageCallout } from '../components/PublicPageHeader';
import { ArrowRightIcon, ShieldCheckIcon } from '../components/LandingIcons';

export default function RegisterChoicePage() {
  return (
    <section
      className="register-choice-shell"
      aria-labelledby="register-choice-heading"
    >
      <div className="register-hero-banner">
        <div className="register-hero-lead">
          <div className="register-hero-crest" aria-hidden="true">
            <img src="/cmpf-logo.png" alt="" />
          </div>

          <div className="register-hero-copy">
            <p className="section-kicker" style={{ marginBottom: '0.5rem' }}>
              Become a member
            </p>
            <h1 id="register-choice-heading">Choose how you stand with CMPF.</h1>
            <p className="register-hero-lede">
              Select your registration pathway below. Every member signs in
              passwordlessly using Email OTP after registration.
            </p>
          </div>
        </div>

        <div className="register-hero-side">
          <Link to="/login" className="register-signin-chip">
            <span>Already registered? Sign in</span>
            <ArrowRightIcon />
          </Link>
        </div>
      </div>

      <div className="join-band register-choice-cards">
        <RolePathwayCards />
      </div>

      <PageCallout
        kicker="Unsure which role fits best?"
        heading="Explore how CMPF coordinates requests and volunteer roles."
        primaryLabel="See How It Works"
        primaryTo="/how-it-works"
        secondaryLabel="Get Involved Guide"
        secondaryTo="/get-involved"
        reveal={false}
      />

      <div className="register-choice-footer">
        <ShieldCheckIcon />
        <span>
          Volunteer applications undergo administrative review and verification.
          CMPF coordinates civic support and does not confer police authority.
        </span>
      </div>
    </section>
  );
}
