import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api } from '../api';
import { blank, roles } from '../shared';
import { Notice, ProfileFields } from '../components/Common';
import { DirectoryLocationFields } from '../components/DirectoryLocation';
import { LocationFields, emptyLocation, locationPayload } from './CitizenLocationPage';
import {
  ArrowRightIcon,
  CheckCircleIcon,
  CitizenProfileArt,
  DonorGiftArt,
  HandHeartIcon,
  HeartHandshakeIcon,
  ShieldCheckIcon,
  UsersRoundIcon,
  VolunteerVestArt,
} from '../components/LandingIcons';

const ROLE_META = {
  donor: {
    Icon: HandHeartIcon,
    Art: DonorGiftArt,
    badge: 'Supporter Onboarding',
    formHeading: 'Supporter details',
    formNote: 'Fields marked * are required to set up your supporter profile.',
    image: '/images/cmpf-role-donor.jpg',
    imagePos: '52% 20%',
    subtitle:
      'Register your interest to support ward camps, community programs, and verified outreach.',
    timeline: [
      'Complete your supporter contact profile',
      'Sign in anytime via 6-digit Email OTP',
      'Track donations, receipts & sponsorship drives',
    ],
  },
  citizen: {
    Icon: UsersRoundIcon,
    Art: CitizenProfileArt,
    badge: 'Resident Onboarding',
    formHeading: 'Resident details',
    formNote: 'Fields marked * are required to create your neighborhood account.',
    image: '/images/cmpf-role-citizen.jpg',
    imagePos: '64% 22%',
    subtitle:
      'Create your neighborhood account to join local camps, request help, and receive verified alerts.',
    timeline: [
      'Save your profile and neighborhood locality',
      'Sign in instantly using Email OTP',
      'Complete optional verification for priority aid',
    ],
  },
  volunteer: {
    Icon: HeartHandshakeIcon,
    Art: VolunteerVestArt,
    badge: 'Volunteer Application',
    formHeading: 'Applicant details',
    formNote: 'Fields marked * are required for administrative review and KYC check.',
    image: '/images/cmpf-role-volunteer.jpg',
    imagePos: '36% 20%',
    subtitle:
      'Apply to serve your neighborhood with verified status after admin review and physical check.',
    timeline: [
      'Submit identity, locality & contact application',
      'Track verification & KYC steps from your portal',
      'Unlock live field dispatch once verified',
    ],
  },
};

export default function RegisterPage({ role }) {
  const navigate = useNavigate();
  const [form, setForm] = useState({ ...blank, consent: false });
  const [directory, setDirectory] = useState('');
  const [loc, setLoc] = useState({ ...emptyLocation });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const meta = ROLE_META[role] || ROLE_META.citizen;
  const RoleIcon = meta.Icon;
  const RoleArt = meta.Art;

  async function submit(e) {
    e.preventDefault();
    setBusy(true);
    setError('');
    try {
      await api('/register/' + role, 'POST', {
        ...form,
        ...(directory && ['citizen', 'volunteer'].includes(role)
          ? { directory_location_id: directory }
          : {}),
        ...(role === 'citizen' && loc.consent
          ? {
              community_location: locationPayload({
                ...loc,
                address: loc.address || form.address,
              }),
            }
          : {}),
      });
      navigate('/login', {
        replace: true,
        state: {
          email: form.email,
          message:
            role === 'volunteer'
              ? 'Registration received. Sign in to track your verification.'
              : 'Registration successful. You can now sign in.',
        },
      });
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <section
      className={'regform-shell reg-role-' + role}
      aria-labelledby="register-form-heading"
    >
      <div className="regform-banner">
        <div className="regform-banner-main">
          <div className="regform-medallion" aria-hidden="true">
            <RoleIcon />
          </div>
          <div className="regform-banner-thumb" aria-hidden="true">
            <RoleArt />
          </div>
          <div className="regform-banner-copy">
            <span className="regform-badge">{meta.badge}</span>
            <h1 id="register-form-heading">{roles[role]} registration</h1>
            <p className="regform-subtitle">{meta.subtitle}</p>
          </div>
        </div>

        <div className="regform-banner-actions">
          <Link
            to="/register"
            className="register-signin-chip"
            aria-label="Other registration options"
          >
            <span>Switch role</span>
            <ArrowRightIcon />
          </Link>
          <Link
            to="/login"
            className="register-signin-chip is-accent"
            aria-label="Already registered? Sign in"
          >
            <span>Sign in</span>
            <ArrowRightIcon />
          </Link>
        </div>
      </div>

      <div className="regform-layout">
        <div className="panel regform-card">
          <div className="regform-watermark" aria-hidden="true">
            <img src="/cmpf-logo.png" alt="" />
          </div>
          <div className="regform-card-head">
            <div className="regform-card-head-main">
              <div className="regform-card-icon" aria-hidden="true">
                <RoleIcon />
              </div>
              <div>
                <h2 className="regform-card-title">{meta.formHeading}</h2>
                <p className="regform-card-note">{meta.formNote}</p>
              </div>
            </div>
            <span className="regform-otp-chip">
              <ShieldCheckIcon />
              <span>Email OTP account</span>
            </span>
          </div>

          <Notice error={error} />

          <form onSubmit={submit} className="regform-fields">
            <ProfileFields form={form} setForm={setForm} role={role} consent />

            {['citizen', 'volunteer'].includes(role) && (
              <div className="regform-subblock">
                <h2>Location directory</h2>
                <p className="muted">
                  Select your location now or after login.
                  {role === 'volunteer' ? ' Admin approval is required.' : ''}
                </p>
                <DirectoryLocationFields
                  value={directory}
                  onChange={setDirectory}
                />
              </div>
            )}

            {role === 'citizen' && (
              <div className="regform-subblock">
                <h2>Location for nearby activities</h2>
                <p className="muted">
                  Save now, or complete location setup after signing in.
                </p>
                <LocationFields value={loc} onChange={setLoc} />
              </div>
            )}

            <button
              className="btn-primary-brand full regform-submit"
              disabled={busy}
            >
              <span>{busy ? 'Submitting…' : 'Submit registration'}</span>
              <ArrowRightIcon />
            </button>
          </form>

          <p className="authlinks regform-links">
            <Link to="/register">Other registration options</Link>
            <Link to="/login">Already registered? Sign in</Link>
          </p>
        </div>

        <aside className="regform-sidebar">
          <div className="regform-side-photo">
            <img
              src={meta.image}
              alt={roles[role] + ' community role'}
              style={{ objectPosition: meta.imagePos }}
            />
            <div className="regform-side-scrim" aria-hidden="true" />
            <span className="regform-side-tag">
              <span className="join-photo-dot" aria-hidden="true" />
              {roles[role]} Portal
            </span>
          </div>

          <div className="regform-side-body">
            <h3>What happens next</h3>
            <ol className="regform-timeline">
              {meta.timeline.map((step, i) => (
                <li key={step}>
                  <span className="regform-step-num">{i + 1}</span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>

            <div className="regform-security-note">
              <ShieldCheckIcon />
              <span>
                Your information is handled confidentially for CMPF civic
                coordination and verification only.
              </span>
            </div>

            <div className="regform-side-checks">
              <div>
                <CheckCircleIcon />
                <span>Passwordless Email OTP login</span>
              </div>
              <div>
                <CheckCircleIcon />
                <span>Zero registration fee</span>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
