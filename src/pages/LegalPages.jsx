import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import PublicPageHeader, { PageCallout } from '../components/PublicPageHeader';
import {
  CheckCircleIcon,
  MailIcon,
  MapPinIcon,
  ShieldCheckIcon,
} from '../components/LandingIcons';
import { CMPF_CONTACT } from '../data/cmpfContent';
import { useScrollRevealList } from '../hooks/useReveal';

const DRAFT_EFFECTIVE_LABEL = 'Draft v1.0 · Prepared for App & Play Store Review (Pending Client Sign-Off)';

const PRIVACY_SECTIONS = [
  {
    id: '01',
    title: 'Information we collect',
    accent: 'blue',
    summary:
      'We collect only the details needed to operate community coordination, verify member identity, and connect approved help requests.',
    bullets: [
      'Account & Contact Details: Full name, verified email address (used for Email OTP sign-in), mobile number, city, and neighborhood landmark or address.',
      'Location Coordinates (Optional / On Demand): Current GPS latitude and longitude are read only when you turn location ON, update your citizen base location, or submit a live help request.',
      'Verification & Screening Records: Identity verification records submitted by volunteers or citizens (handled privately for coordinator screening).',
      'Safety & Activity Logs: Help request notes, community event RSVPs, and confidential safety complaint descriptions or attachments you choose to upload.',
    ],
  },
  {
    id: '02',
    title: 'How your information is used',
    accent: 'cyan',
    summary:
      'Data inside the CMPF portal is used strictly for verified community assistance and public-interest operations — never for advertising or third-party data resale.',
    bullets: [
      'Authenticate sessions securely via Email OTP and role-based access control.',
      'Route neighborhood help requests and proximity alerts to screened CMPF coordinators and verified volunteers.',
      'Maintain donor/supporter contact preferences for upcoming camps, medical drives, and approved outreach programs.',
      'Review confidential safety complaints fairly and suspend abusive or unverified accounts.',
    ],
  },
  {
    id: '03',
    title: 'Location permission & Play Store Data Safety',
    accent: 'green',
    summary:
      'CMPF requests device location only for active request coordination and ward/area matching.',
    bullets: [
      'No hidden background tracking: Location preview stays OFF by default until you tap Turn ON or submit an assistance request.',
      'No third-party ad networks, behavioral tracking SDKs, or cross-app ad profiling.',
      'If device GPS is unavailable, you may enter or describe your meeting landmark directly inside your request.',
    ],
  },
  {
    id: '04',
    title: 'Data protection, retention & deletion requests',
    accent: 'blue',
    summary:
      'Verification files and complaint evidence are restricted to authorized CMPF administrators.',
    bullets: [
      'Transport & Storage: Application traffic runs over encrypted HTTPS connections and role-scoped session tokens.',
      'Retention: Account records remain active while your CMPF membership stays active or as reasonably required for safety audit trails.',
      `Access & Deletion: You may request profile updates, data export, or account deletion at any time by writing to ${CMPF_CONTACT.email}. Verified deletion requests are processed within a reasonable review window unless retention is required by law.`,
    ],
  },
  {
    id: '05',
    title: 'Emergency disclaimer & children’s privacy',
    accent: 'cyan',
    summary:
      'CMPF is a civic, community-led network intended for adults and legally eligible participants.',
    bullets: [
      'Emergency 112 Notice: CMPF provides voluntary assistance and cannot replace police, ambulance, or fire dispatch. In immediate danger in India, always dial 112 first.',
      'Age Requirement: Registration is intended for individuals 18 years or older (or minors strictly accompanied by a parent or legal guardian at public camps).',
    ],
  },
];

const TERMS_SECTIONS = [
  {
    id: '01',
    title: 'Scope of the CMPF platform',
    accent: 'blue',
    summary:
      'By accessing the Common Man Protection Force (CMPF) web or mobile application, you agree to these Terms & Conditions governing Citizens, Volunteers, and Supporters/Donors.',
    bullets: [
      'CMPF facilitates local help requests, verified volunteer dispatch, awareness sessions, health camps, and public event updates.',
      'CMPF acts as a voluntary coordination platform and does not guarantee immediate response times or act as a law-enforcement authority.',
    ],
  },
  {
    id: '02',
    title: 'Non-emergency & public safety rule (Dial 112)',
    accent: 'cyan',
    summary:
      'Community volunteers assist with non-commercial civic support, referrals, and neighborhood readiness.',
    bullets: [
      'If you or anyone nearby faces immediate physical threat, crime, medical trauma, or fire, contact official 112 emergency services in India before waiting on a volunteer ticket.',
      'Do not confront dangerous individuals or put yourself at personal risk to gather evidence or file a complaint.',
    ],
  },
  {
    id: '03',
    title: 'Member accounts & verification rules',
    accent: 'green',
    summary:
      'Every participant must maintain accurate account details and complete required verification before accessing protected tools.',
    bullets: [
      'You must register with an email address and phone number that belong to you and keep OTP access confidential.',
      'Volunteers must submit genuine identification and await coordinator approval before claiming field status or acting under the CMPF name.',
      'Submitting forged documents, false identities, or misleading location data leads to immediate suspension.',
    ],
  },
  {
    id: '04',
    title: 'Acceptable conduct & code of ethics',
    accent: 'blue',
    summary:
      'All members are expected to uphold dignity, safety, and transparent civic conduct across every interaction.',
    bullets: [
      'Zero tolerance for harassment, discrimination, coercion, false emergency reports, or solicitation of unofficial fees.',
      'Volunteers may never demand money, personal favors, or private gifts from citizens in exchange for CMPF help.',
      'Misconduct or policy violations can be reported confidentially through the Safety Complaints workspace.',
    ],
  },
  {
    id: '05',
    title: 'Availability, liability & policy updates',
    accent: 'cyan',
    summary:
      'CMPF coordinates local outreach on a best-effort basis using trained community volunteers and partner camps.',
    bullets: [
      'We may modify platform features, suspend maintenance windows, or update these terms as operations and client legal guidance evolve.',
      'To the maximum extent permitted by applicable Indian law, CMPF is not liable for indirect loss arising from third-party delays, network outages, or volunteer unavailability.',
    ],
  },
];

function LegalDocumentLayout({
  eyebrow,
  title,
  lead,
  highlights,
  alternateLabel,
  alternateTo,
  sections,
  draftNote,
}) {
  const scopeRef = useRef(null);
  useScrollRevealList(scopeRef);

  return (
    <div ref={scopeRef} className="doc-page-shell">
      <PublicPageHeader
        eyebrow={eyebrow}
        title={title}
        lead={lead}
        highlights={highlights}
        actions={[
          { label: alternateLabel, to: alternateTo },
          { label: 'Back to Home', to: '/' },
        ]}
      />

      <aside className="legal-doc-notice doc-card" role="note" aria-label="Document review status">
        <div className="legal-doc-notice-head">
          <span className="doc-badge">{DRAFT_EFFECTIVE_LABEL}</span>
          <Link to={alternateTo} className="legal-switch-link">
            View {alternateLabel} &rarr;
          </Link>
        </div>
        <p>{draftNote}</p>
      </aside>

      <div className="legal-section-list">
        {sections.map((sec) => (
          <section
            key={sec.id}
            className={`doc-card doc-card-accent-${sec.accent} legal-clause-card`}
          >
            <div className="legal-clause-head">
              <span className="legal-clause-num">{sec.id}</span>
              <h2>{sec.title}</h2>
            </div>
            <p className="legal-clause-summary">{sec.summary}</p>
            <ul className="legal-clause-list">
              {sec.bullets.map((item) => (
                <li key={item}>
                  <CheckCircleIcon />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      <section className="doc-card doc-card-accent-green legal-contact-card">
        <div className="legal-clause-head">
          <ShieldCheckIcon />
          <h2>Official contact &amp; data / policy inquiries</h2>
        </div>
        <p className="legal-clause-summary">
          For policy questions, account deletion requests, or verified organizational inquiries, reach the CMPF coordination desk directly:
        </p>
        <div className="legal-contact-grid">
          <div className="legal-contact-item">
            <MailIcon />
            <div>
              <strong>Support Email</strong>
              <a href={`mailto:${CMPF_CONTACT.email}`}>{CMPF_CONTACT.email}</a>
            </div>
          </div>
          <div className="legal-contact-item">
            <MapPinIcon />
            <div>
              <strong>Coordination Desk</strong>
              <span>{CMPF_CONTACT.address}</span>
            </div>
          </div>
        </div>
      </section>

      <PageCallout
        kicker="Questions about CMPF access or verification?"
        heading="Explore how Citizen, Volunteer, and Donor portals work together."
        primaryLabel="How CMPF Works"
        primaryTo="/how-it-works"
        secondaryLabel={alternateLabel}
        secondaryTo={alternateTo}
      />
    </div>
  );
}

export function PrivacyPolicyPage() {
  return (
    <LegalDocumentLayout
      eyebrow="Legal & Data Safety"
      title="Privacy Policy"
      lead="How Common Man Protection Force (CMPF) handles member profiles, OTP authentication, optional location coordinates, and verification records."
      highlights={[
        'Zero ad SDKs or data resale',
        'Location read only on demand',
        'Account deletion via email',
      ]}
      alternateLabel="Terms & Conditions"
      alternateTo="/terms"
      sections={PRIVACY_SECTIONS}
      draftNote="Placeholder / Draft Policy Notice: This Privacy Policy reflects the exact fields and permissions used in the CMPF web & mobile application so testing and Google Play review links remain functional while awaiting final legal approval and client sign-off."
    />
  );
}

export function TermsPage() {
  return (
    <LegalDocumentLayout
      eyebrow="Legal & Platform Rules"
      title="Terms & Conditions"
      lead="Usage guidelines, verification rules, safety expectations, and volunteer conduct standards across the Common Man Protection Force platform."
      highlights={[
        'Dial 112 for emergencies',
        'Verified community conduct',
        'Zero unauthorized fees',
      ]}
      alternateLabel="Privacy Policy"
      alternateTo="/privacy-policy"
      sections={TERMS_SECTIONS}
      draftNote="Placeholder / Draft Terms Notice: These Terms & Conditions outline standard community platform rules tailored to CMPF workflows while awaiting final legal text from the client / CMPF leadership team."
    />
  );
}
