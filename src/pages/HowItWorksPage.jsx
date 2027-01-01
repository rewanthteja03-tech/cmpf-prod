import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import PublicPageHeader, { PageCallout } from '../components/PublicPageHeader';
import {
  ArrowRightIcon,
  CheckCircleIcon,
  ChevronDownIcon,
  ShieldCheckIcon,
} from '../components/LandingIcons';
import { HOW_IT_WORKS_DATA } from '../data/cmpfContent';
import { useScrollRevealList } from '../hooks/useReveal';

export default function HowItWorksPage() {
  const scopeRef = useRef(null);
  const [activeStepIdx, setActiveStepIdx] = useState(0);
  const [mobileOpenIdx, setMobileOpenIdx] = useState(null);
  const [activeExampleIdx, setActiveExampleIdx] = useState(0);
  useScrollRevealList(scopeRef);

  const steps = HOW_IT_WORKS_DATA.steps;
  const currentStep = steps[activeStepIdx] || steps[0];
  const progressPct = Math.round(((activeStepIdx + 1) / steps.length) * 100);
  const currentExample =
    HOW_IT_WORKS_DATA.examples[activeExampleIdx] ||
    HOW_IT_WORKS_DATA.examples[0];

  const handleStepClick = (idx) => {
    setActiveStepIdx(idx);
    setMobileOpenIdx((prev) => (prev === idx ? null : idx));
  };

  return (
    <div ref={scopeRef} className="doc-page-shell">
      <PublicPageHeader
        eyebrow={HOW_IT_WORKS_DATA.eyebrow}
        title={HOW_IT_WORKS_DATA.title}
        lead={HOW_IT_WORKS_DATA.lead}
        highlights={[
          '7 guided stages',
          'Location-aware routing',
          'Request reference tracking',
        ]}
        actions={[
          { label: 'Register to Request Help', to: '/register/citizen' },
          { label: 'Explore Services', to: '/services' },
        ]}
      />

      <section aria-labelledby="steps-heading">
        <div className="doc-section-head" data-reveal="">
          <p className="section-kicker">Interactive walkthrough</p>
          <h2 id="steps-heading">Follow the 7 stages from intake to closure</h2>
        </div>

        <div className="how-flow-split" data-reveal="">
          <div
            className="how-stepper-rail"
            role="tablist"
            aria-label="CMPF request lifecycle steps"
          >
            {steps.map((s, idx) => {
              const selected = idx === activeStepIdx;
              const passed = idx < activeStepIdx;
              const mobileOpen = idx === mobileOpenIdx;
              const mobilePassed = mobileOpenIdx !== null && idx < mobileOpenIdx;
              const btnClasses = [
                'how-step-btn',
                selected ? 'is-selected' : passed ? 'is-passed' : '',
                mobileOpen ? 'is-mobile-open' : mobilePassed ? 'is-mobile-passed' : '',
              ]
                .filter(Boolean)
                .join(' ');
              return (
                <div key={s.num} className="how-step-item">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    aria-expanded={mobileOpen}
                    onClick={() => handleStepClick(idx)}
                    className={btnClasses}
                  >
                    <span className="how-step-dot">{s.num}</span>
                    <span className="how-step-meta">
                      <small>{s.phase}</small>
                      <strong>{s.title}</strong>
                    </span>
                    <ChevronDownIcon
                      className={
                        mobileOpen
                          ? 'how-step-chevron is-open'
                          : 'how-step-chevron'
                      }
                    />
                  </button>

                  {mobileOpen && (
                    <div className="how-step-inline">
                      <p className="how-stage-body">{s.body}</p>
                      <div className="how-stage-tip">
                        <CheckCircleIcon />
                        <span>{s.tip}</span>
                      </div>
                      <div className="how-stage-controls">
                        <button
                          type="button"
                          className="outline"
                          disabled={idx === 0}
                          onClick={() => {
                            const nextIdx = Math.max(0, idx - 1);
                            setActiveStepIdx(nextIdx);
                            setMobileOpenIdx(nextIdx);
                          }}
                        >
                          Previous
                        </button>
                        {idx < steps.length - 1 ? (
                          <button
                            type="button"
                            className="btn-primary-brand"
                            onClick={() => {
                              const nextIdx = Math.min(steps.length - 1, idx + 1);
                              setActiveStepIdx(nextIdx);
                              setMobileOpenIdx(nextIdx);
                            }}
                          >
                            <span>Next stage</span>
                            <ArrowRightIcon />
                          </button>
                        ) : (
                          <Link to="/register/citizen" className="btn-primary-brand">
                            <span>Get Started</span>
                            <ArrowRightIcon />
                          </Link>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div
            className="how-stage-panel"
            role="tabpanel"
            aria-live="polite"
          >
            <div className="how-stage-top">
              <span className="doc-badge">{currentStep.phase}</span>
              <span className="how-stage-counter">
                Stage {currentStep.num} of 0{steps.length}
              </span>
            </div>

            <div className="how-progress-track" aria-hidden="true">
              <div
                className="how-progress-fill"
                style={{ width: `${progressPct}%` }}
              />
            </div>

            <h3>{currentStep.title}</h3>
            <p className="how-stage-body">{currentStep.body}</p>

            <div className="how-stage-tip">
              <CheckCircleIcon />
              <span>{currentStep.tip}</span>
            </div>

            <div className="how-stage-controls">
              <button
                type="button"
                className="outline"
                disabled={activeStepIdx === 0}
                onClick={() => setActiveStepIdx((v) => Math.max(0, v - 1))}
              >
                Previous step
              </button>
              {activeStepIdx < steps.length - 1 ? (
                <button
                  type="button"
                  className="btn-primary-brand"
                  onClick={() =>
                    setActiveStepIdx((v) => Math.min(steps.length - 1, v + 1))
                  }
                >
                  <span>Next stage</span>
                  <ArrowRightIcon />
                </button>
              ) : (
                <Link to="/register/citizen" className="btn-primary-brand">
                  <span>Start Citizen Account</span>
                  <ArrowRightIcon />
                </Link>
              )}
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="examples-heading">
        <div className="doc-section-head" data-reveal="">
          <p className="section-kicker">Examples of how CMPF may help</p>
          <h2 id="examples-heading">Switch a scenario to see the pathway</h2>
        </div>

        <div className="doc-tabs" role="tablist" aria-label="Help scenarios">
          {HOW_IT_WORKS_DATA.examples.map((ex, idx) => (
            <button
              key={ex.id}
              type="button"
              role="tab"
              aria-selected={idx === activeExampleIdx}
              onClick={() => setActiveExampleIdx(idx)}
              className={
                idx === activeExampleIdx ? 'doc-tab is-active' : 'doc-tab'
              }
            >
              {ex.title}
            </button>
          ))}
        </div>

        <div
          className="doc-card doc-card-accent-green doc-coverage-copy"
          style={{ marginTop: '1rem' }}
        >
          <span className="doc-badge">{currentExample.tag}</span>
          <h2>{currentExample.title}</h2>
          <p>{currentExample.body}</p>

          <ol className="how-scenario-flow">
            {currentExample.flow.map((stepLabel, i) => (
              <li key={stepLabel}>
                <span className="how-scenario-num">{i + 1}</span>
                <span>{stepLabel}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="doc-card doc-note-band" data-reveal="">
        <ShieldCheckIcon />
        <div>
          <h3>Your privacy and what you can expect</h3>
          <p>{HOW_IT_WORKS_DATA.privacyNote}</p>
        </div>
      </section>

      <PageCallout
        kicker="Ready to submit or follow a request?"
        heading="Create your account or sign in with Email OTP to track updates."
        primaryLabel="Register as Citizen"
        primaryTo="/register/citizen"
        secondaryLabel="Sign in to My Requests"
        secondaryTo="/login"
      />
    </div>
  );
}
