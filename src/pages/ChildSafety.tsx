import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import PublicPageHeader, { PageCallout } from '../components/PublicPageHeader';
import {
  CheckCircleIcon,
  MailIcon,
  MapPinIcon,
  PhoneCallIcon,
  ShieldCheckIcon,
} from '../components/LandingIcons';
import { useScrollRevealList } from '../hooks/useReveal';

const URGENT_CARD_STYLE = `
.child-safety-urgent-card {
  border: 1.5px solid #d32f2f;
  background: linear-gradient(135deg, rgba(211, 47, 47, 0.06), rgba(211, 47, 47, 0.02));
}
.child-safety-urgent-head {
  display: flex;
  align-items: center;
  gap: 10px;
  color: #b71c1c;
  margin-bottom: 8px;
}
.child-safety-urgent-head svg {
  width: 20px;
  height: 20px;
  flex-shrink: 0;
}
.child-safety-urgent-head h2 {
  margin: 0;
  font-size: 1.08rem;
  color: #b71c1c;
}
.child-safety-urgent-card p {
  margin: 0;
  color: var(--ink, #111);
}
.child-safety-urgent-card a {
  color: #b71c1c;
  font-weight: 700;
  text-decoration: underline;
}
.child-safety-steps {
  margin: 10px 0 14px;
  padding-left: 22px;
  display: grid;
  gap: 6px;
}
.child-safety-subblock {
  margin-top: 12px;
}
.child-safety-mark {
  background: #ffe08a;
  color: inherit;
  padding: 1px 4px;
  border-radius: 3px;
}
`;

export default function ChildSafety(): React.JSX.Element {
  const scopeRef = useRef<HTMLDivElement>(null);
  useScrollRevealList(scopeRef);

  useEffect(() => {
    const previousTitle = document.title;
    document.title = 'Child Safety Standards | CMPF';

    let metaDescription = document.querySelector('meta[name="description"]');
    const createdMeta = !metaDescription;
    const previousDescription = metaDescription?.getAttribute('content') ?? null;

    if (!metaDescription) {
      metaDescription = document.createElement('meta');
      metaDescription.setAttribute('name', 'description');
      document.head.appendChild(metaDescription);
    }
    metaDescription.setAttribute(
      'content',
      "CMPF's published standards against child sexual abuse and exploitation (CSAE), and how to report a concern."
    );

    return () => {
      document.title = previousTitle;
      if (createdMeta) {
        metaDescription?.remove();
      } else if (previousDescription !== null) {
        metaDescription?.setAttribute('content', previousDescription);
      }
    };
  }, []);

  return (
    <div ref={scopeRef} className="doc-page-shell">
      <style>{URGENT_CARD_STYLE}</style>

      <PublicPageHeader
        eyebrow="Child Safety &amp; Protection"
        title="Child Safety Standards"
        lead="These standards apply to everyone who uses the CMPF app, including citizens, volunteers and administrators."
        highlights={[
          'Zero tolerance for CSAE & CSAM',
          'Emergency 112 & Childline 1098',
          'Dedicated admin review',
        ]}
        actions={[
          { label: 'Privacy Policy', to: '/privacy-policy' },
          { label: 'Back to Home', to: '/' },
        ]}
      />

      {/* TO CONFIRM: highlighted text must be checked by CMPF. Remove every <mark> tag before publishing. */}
      <aside
        className="legal-doc-notice doc-card"
        role="note"
        aria-label="Document publication status"
      >
        <div className="legal-doc-notice-head">
          <span className="doc-badge">
            Last updated: <mark className="child-safety-mark">[date you publish]</mark>
          </span>
          <Link to="/privacy-policy" className="legal-switch-link">
            View Privacy Policy &rarr;
          </Link>
        </div>
        <p>
          Common Man Protection Force (CMPF) publishes these standards to protect children across
          all community programs, chats, and volunteer interactions. Highlighted items must be
          confirmed by CMPF before publishing.
        </p>
      </aside>

      <section
        className="doc-card child-safety-urgent-card"
        role="alert"
        aria-label="Immediate child emergency contacts"
      >
        <div className="child-safety-urgent-head">
          <PhoneCallIcon />
          <h2>Is a child in danger right now?</h2>
        </div>
        <p>
          Call <a href="tel:112">112</a> (emergency) or <a href="tel:1098">1098</a> (Childline,
          India). Do not wait for a reply from CMPF.
        </p>
      </section>

      <div className="legal-section-list">
        <section className="doc-card doc-card-accent-blue legal-clause-card">
          <div className="legal-clause-head">
            <span className="legal-clause-num">01</span>
            <h2>What we do not allow</h2>
          </div>
          <p className="legal-clause-summary">
            CMPF prohibits child sexual abuse and exploitation (CSAE) in every form. A child is
            anyone under 18. No one may use CMPF to:
          </p>
          <ul className="legal-clause-list">
            <li>
              <CheckCircleIcon />
              <span>
                share, request, store, sell or link to child sexual abuse material (CSAM), including
                images, video, text, and drawn or AI-generated content;
              </span>
            </li>
            <li>
              <CheckCircleIcon />
              <span>groom a child, or contact a child for a sexual purpose;</span>
            </li>
            <li>
              <CheckCircleIcon />
              <span>sexualise a child in messages, files, profiles or events;</span>
            </li>
            <li>
              <CheckCircleIcon />
              <span>
                threaten or blackmail a child with sexual images or information (sextortion);
              </span>
            </li>
            <li>
              <CheckCircleIcon />
              <span>traffic a child, or offer or seek sexual access to a child;</span>
            </li>
            <li>
              <CheckCircleIcon />
              <span>encourage, praise or give instructions for any of these acts.</span>
            </li>
          </ul>
        </section>

        <section className="doc-card doc-card-accent-cyan legal-clause-card">
          <div className="legal-clause-head">
            <span className="legal-clause-num">02</span>
            <h2>Who can use CMPF</h2>
          </div>
          <p className="legal-clause-summary">
            Registration is intended for people aged 18 or older. Under-18s may attend public camps
            only with a parent or legal guardian.
          </p>
        </section>

        <section className="doc-card doc-card-accent-green legal-clause-card">
          <div className="legal-clause-head">
            <span className="legal-clause-num">03</span>
            <h2>How to report a concern</h2>
          </div>
          <p className="legal-clause-summary">
            <strong>A chat message or file, in the app:</strong>
          </p>
          <ol className="child-safety-steps">
            <li>Press and hold the other person&apos;s message.</li>
            <li>Write what is wrong with it. If it involves a child, please say so.</li>
            <li>
              Tap <strong>Report</strong>. CMPF administrators review it.
            </li>
          </ol>

          <ul className="legal-clause-list child-safety-subblock">
            <li>
              <CheckCircleIcon />
              <span>
                <strong>A volunteer who accepted your help request, in the app:</strong> open{' '}
                <strong>Complaints</strong> and tap <strong>Report misconduct</strong>. Only CMPF
                administrators see your complaint. The volunteer does not.
              </span>
            </li>
            <li>
              <CheckCircleIcon />
              <span>
                <strong>Anything else:</strong> email{' '}
                <mark className="child-safety-mark">
                  <a href="mailto:cmpfsupport@gmail.com?subject=Child%20safety%20concern">
                    cmpfsupport@gmail.com
                  </a>
                </mark>{' '}
                with the subject &quot;Child safety concern&quot;.
              </span>
            </li>
            <li>
              <CheckCircleIcon />
              <span>
                <strong>
                  Please do not download, copy, forward or email us suspected CSAM.
                </strong>{' '}
                Tell us where you saw it, who posted it and when.
              </span>
            </li>
            <li>
              <CheckCircleIcon />
              <span>
                You can also report directly to your local police or the National Cyber Crime
                Reporting Portal at{' '}
                <a href="https://cybercrime.gov.in" target="_blank" rel="noreferrer">
                  cybercrime.gov.in
                </a>
                . You do not need to contact CMPF first.
              </span>
            </li>
          </ul>
        </section>

        <section className="doc-card doc-card-accent-blue legal-clause-card">
          <div className="legal-clause-head">
            <span className="legal-clause-num">04</span>
            <h2>What we do when we learn of a violation</h2>
          </div>
          <ul className="legal-clause-list">
            <li>
              <CheckCircleIcon />
              <span>
                <mark className="child-safety-mark">
                  We review child safety reports before other reports.
                </mark>
              </span>
            </li>
            <li>
              <CheckCircleIcon />
              <span>
                <mark className="child-safety-mark">
                  We remove CSAM and other content that breaks these standards as soon as we become
                  aware of it.
                </mark>
              </span>
            </li>
            <li>
              <CheckCircleIcon />
              <span>
                <mark className="child-safety-mark">
                  We suspend the accounts of people who break these standards.
                </mark>
              </span>
            </li>
            <li>
              <CheckCircleIcon />
              <span>
                <mark className="child-safety-mark">
                  We report CSAM and suspected sexual offences against children to the Special
                  Juvenile Police Unit, the local police or the National Cyber Crime Reporting
                  Portal, as Indian law requires.
                </mark>
              </span>
            </li>
            <li>
              <CheckCircleIcon />
              <span>
                <mark className="child-safety-mark">
                  We preserve related records for the authorities where the law requires it, and
                  cooperate with their investigations.
                </mark>
              </span>
            </li>
          </ul>
        </section>

        <section className="doc-card doc-card-accent-cyan legal-clause-card">
          <div className="legal-clause-head">
            <span className="legal-clause-num">05</span>
            <h2>Following the law</h2>
          </div>
          <p className="legal-clause-summary">
            <mark className="child-safety-mark">
              CMPF follows the child safety laws that apply to it, including India&apos;s Protection
              of Children from Sexual Offences (POCSO) Act, 2012 and Information Technology Act,
              2000.
            </mark>
          </p>
        </section>
      </div>

      <section className="doc-card doc-card-accent-green legal-contact-card">
        <div className="legal-clause-head">
          <ShieldCheckIcon />
          <h2>Child safety contact</h2>
        </div>
        <p className="legal-clause-summary">
          For questions about these standards or how we prevent CSAE, contact the CMPF child safety
          contact:
        </p>
        <div className="legal-contact-grid">
          <div className="legal-contact-item">
            <MailIcon />
            <div>
              <strong>Common Man Protection Force (CMPF)</strong>
              <mark className="child-safety-mark">
                <a href="mailto:cmpfsupport@gmail.com">cmpfsupport@gmail.com</a>
              </mark>
            </div>
          </div>
          <div className="legal-contact-item">
            <MapPinIcon />
            <div>
              <strong>Address</strong>
              <span>May Fair Gardens, Road No. 12, Banjara Hills, Hyderabad - 34</span>
            </div>
          </div>
        </div>
      </section>

      <PageCallout
        kicker="Looking for CMPF platform policies?"
        heading="Review our Privacy Policy and Terms & Conditions."
        primaryLabel="Privacy Policy"
        primaryTo="/privacy-policy"
        secondaryLabel="Terms & Conditions"
        secondaryTo="/terms"
      />
    </div>
  );
}
