import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { api } from '../api';
import { Notice } from '../components/Common';
import {
  ArrowRightIcon,
  ClockIcon,
  HeartHandshakeIcon,
  MailIcon,
  ShieldCheckIcon,
  UsersRoundIcon,
} from '../components/LandingIcons';

const TRUST_HIGHLIGHTS = [
  {
    icon: ShieldCheckIcon,
    title: 'Verified access & privacy',
    description:
      'Passwordless Email OTP keeps your account secure and limits case details to authorized coordinators.',
  },
  {
    icon: ClockIcon,
    title: 'Real-time request updates',
    description:
      'Track your assistance reference, location-routed triage, and referral next steps in one place.',
  },
  {
    icon: UsersRoundIcon,
    title: 'Built for everyday communities',
    description:
      'Dedicated portals for Citizens, Verified Volunteers, Donors, and CMPF coordinators.',
  },
];

export default function LoginPage({ onLogin }) {
  const location = useLocation();
  const [email, setEmail] = useState(location.state?.email || '');
  const [challenge, setChallenge] = useState(null);
  const [otp, setOtp] = useState('');
  const [retryAt, setRetryAt] = useState(0);
  const [clock, setClock] = useState(Date.now());
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(location.state?.message || '');
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const t = setInterval(() => setClock(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);

  async function sendCode() {
    const r = await api('/auth/request-otp', 'POST', { email });
    setChallenge(r.challenge_id);
    setOtp('');
    setRetryAt(Date.now() + r.resend_seconds * 1000);
    setSuccess(r.message);
  }

  async function resend() {
    setBusy(true);
    setError('');
    try {
      await sendCode();
    } catch (e) {
      setError(e.message);
    } finally {
      setBusy(false);
    }
  }

  async function submit(e) {
    e.preventDefault();
    setBusy(true);
    setError('');
    try {
      if (!challenge) {
        await sendCode();
      } else {
        const r = await api('/auth/verify-otp', 'POST', {
          email,
          challenge_id: challenge,
          otp,
        });
        sessionStorage.setItem('cmpf_token', r.access_token);
        onLogin(r.user);
      }
    } catch (e) {
      setError(e.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="auth-stage" aria-labelledby="login-heading">
      <div className="auth-ref-grid">
        {/* Left Static Editorial Trust Column */}
        <div className="auth-ref-intro">
          <p className="section-kicker auth-ref-kicker">
            Common Man Protection Force
          </p>
          <h1>
            Community care,{' '}
            <span className="auth-ref-highlight">safer &amp; faster.</span>
          </h1>
          <p className="auth-ref-lede">
            Sign in to submit assistance requests, track verification steps,
            participate in local initiatives, and stay connected with your ward.
          </p>

          <div className="auth-ref-features">
            {TRUST_HIGHLIGHTS.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="auth-ref-feature-item">
                  <span className="auth-ref-feature-icon" aria-hidden="true">
                    <Icon />
                  </span>
                  <div>
                    <strong>{item.title}</strong>
                    <p>{item.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Clean Static Sign-In Card */}
        <div className="auth-ref-card">
          <div className="auth-ref-card-head">
            <img
              className="auth-ref-logo"
              src="/cmpf-logo.png"
              alt="Common Man Protection Force"
            />
            <h1 id="login-heading">Login to CMPF Portal</h1>
            <p className="auth-ref-card-sub">
              {challenge
                ? `Enter the 6-digit verification code sent to ${email}.`
                : 'Continue your community access and coordination journey.'}
            </p>
          </div>

          <div className="auth-ref-switch" role="navigation" aria-label="Portal mode">
            <span className="auth-ref-switch-btn is-active" aria-current="page">
              Login
            </span>
            <Link to="/register" className="auth-ref-switch-btn">
              Register
            </Link>
          </div>

          <div className="auth-ref-otp-tag">
            <MailIcon />
            <span>Passwordless Email OTP Verification</span>
          </div>

          <Notice error={error} success={success} />

          <form onSubmit={submit} className="auth-login-form">
            <div className="formgrid">
              <label className="wide">
                Email address
                <div className="auth-input-wrap">
                  <span className="auth-input-icon" aria-hidden="true">
                    <MailIcon />
                  </span>
                  <input
                    required
                    type="email"
                    placeholder="Enter your email to get OTP"
                    value={email}
                    readOnly={!!challenge}
                    onChange={(e) => setEmail(e.target.value)}
                    autoComplete="email"
                  />
                </div>
              </label>

              {challenge && (
                <>
                  <label className="wide">
                    6-digit Email OTP
                    <div className="auth-otp-box">
                      <input
                        required
                        className="auth-otp-input"
                        placeholder="000000"
                        inputMode="numeric"
                        pattern="[0-9]{6}"
                        maxLength={6}
                        autoComplete="one-time-code"
                        value={otp}
                        onChange={(e) =>
                          setOtp(e.target.value.replace(/[^0-9]/g, ''))
                        }
                      />
                    </div>
                  </label>
                  <div className="actions wide auth-otp-actions">
                    <button
                      type="button"
                      className="outline"
                      disabled={busy || clock < retryAt}
                      onClick={resend}
                    >
                      <ClockIcon />
                      <span>
                        {clock < retryAt
                          ? 'Resend in ' +
                            Math.ceil((retryAt - clock) / 1000) +
                            's'
                          : 'Resend OTP'}
                      </span>
                    </button>
                    <button
                      type="button"
                      className="outline"
                      disabled={busy}
                      onClick={() => {
                        setChallenge(null);
                        setOtp('');
                        setSuccess('');
                        setError('');
                      }}
                    >
                      Change email
                    </button>
                  </div>
                </>
              )}
            </div>

            <button
              className="btn-primary-brand full auth-submit-btn"
              disabled={busy}
            >
              <span>
                {busy
                  ? 'Submitting…'
                  : challenge
                  ? 'Verify OTP and sign in'
                  : 'Send OTP'}
              </span>
              <ArrowRightIcon />
            </button>
          </form>

          <p className="auth-ref-secure-note">
            <ShieldCheckIcon />
            <span>OTP-based secure login · People protect people</span>
          </p>

          <div className="auth-pane-footer">
            <div
              className="auth-quick-roles"
              aria-label="Direct registration roles"
            >
              <Link to="/register/citizen" className="auth-role-card-mini">
                <UsersRoundIcon />
                <span>Citizen</span>
                <ArrowRightIcon />
              </Link>
              <Link to="/register/volunteer" className="auth-role-card-mini">
                <ShieldCheckIcon />
                <span>Volunteer</span>
                <ArrowRightIcon />
              </Link>
              <Link to="/register/donor" className="auth-role-card-mini">
                <HeartHandshakeIcon />
                <span>Donor</span>
                <ArrowRightIcon />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
