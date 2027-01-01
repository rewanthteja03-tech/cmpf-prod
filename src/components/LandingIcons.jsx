import React from 'react';

function Icon({ children, className = 'w-4 h-4', width = 16, height = 16, ...props }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={width}
      height={height}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
      {...props}
    >
      {children}
    </svg>
  );
}

export function ArrowRightIcon(props) {
  return (
    <Icon {...props}>
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </Icon>
  );
}

export function ArrowDownIcon(props) {
  return (
    <Icon {...props}>
      <path d="M12 5v14" />
      <path d="m19 12-7 7-7-7" />
    </Icon>
  );
}

export function ArrowUpIcon(props) {
  return (
    <Icon {...props}>
      <path d="m5 12 7-7 7 7" />
      <path d="M12 19V5" />
    </Icon>
  );
}

export function MenuIcon(props) {
  return (
    <Icon {...props}>
      <line x1="4" x2="20" y1="12" y2="12" />
      <line x1="4" x2="20" y1="6" y2="6" />
      <line x1="4" x2="20" y1="18" y2="18" />
    </Icon>
  );
}

export function CloseIcon(props) {
  return (
    <Icon {...props}>
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </Icon>
  );
}

export function ShieldCheckIcon(props) {
  return (
    <Icon {...props}>
      <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
      <path d="m9 12 2 2 4-4" />
    </Icon>
  );
}

export function HeartHandshakeIcon(props) {
  return (
    <Icon {...props}>
      <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
      <path d="M12 5 9.04 7.96a2.17 2.17 0 0 0 0 3.08c.82.82 2.13.85 3 .07l2.07-1.9a2.82 2.82 0 0 1 3.79 0l2.96 2.66" />
      <path d="m18 15-2-2" />
      <path d="m15 18-2-2" />
    </Icon>
  );
}

export function UsersRoundIcon(props) {
  return (
    <Icon {...props}>
      <path d="M18 21a8 8 0 0 0-16 0" />
      <circle cx="10" cy="8" r="5" />
      <path d="M22 20c0-3.37-2-6.5-4-8a5 5 0 0 0-.45-8.3" />
    </Icon>
  );
}

export function CheckCircleIcon(props) {
  return (
    <Icon {...props}>
      <circle cx="12" cy="12" r="10" />
      <path d="m9 12 2 2 4-4" />
    </Icon>
  );
}

export function ClockIcon(props) {
  return (
    <Icon {...props}>
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </Icon>
  );
}

export function MapPinIcon(props) {
  return (
    <Icon {...props}>
      <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
      <circle cx="12" cy="10" r="3" />
    </Icon>
  );
}

export function PhoneCallIcon(props) {
  return (
    <Icon {...props}>
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
      <path d="M14.05 2a9 9 0 0 1 8 7.94" />
      <path d="M14.05 6A5 5 0 0 1 18 10" />
    </Icon>
  );
}

export function MailIcon(props) {
  return (
    <Icon {...props}>
      <rect width="20" height="16" x="2" y="4" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </Icon>
  );
}

export function ChevronDownIcon(props) {
  return (
    <Icon {...props}>
      <path d="m6 9 6 6 6-6" />
    </Icon>
  );
}

export function HeartIcon(props) {
  return (
    <Icon {...props}>
      <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
    </Icon>
  );
}

export function HandHeartIcon(props) {
  return (
    <Icon {...props}>
      <path d="M11 14h2a2 2 0 1 0 0-4h-3c-.6 0-1.1.2-1.4.6L3 16" />
      <path d="m7 20 1.6-1.4c.3-.4.8-.6 1.4-.6h4c1.1 0 2.1-.4 2.8-1.2l4.6-4.4a2 2 0 0 0-2.75-2.91l-4.2 3.9" />
      <path d="m2 15 6 6" />
      <path d="M19.5 8.5c.7-.7 1.5-1.6 1.5-2.7A2.73 2.73 0 0 0 16 4a2.78 2.78 0 0 0-5 1.8c0 1.2.8 2 1.5 2.8L16 12Z" />
    </Icon>
  );
}

export function HomeIcon(props) {
  return (
    <Icon {...props}>
      <path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" />
      <path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
    </Icon>
  );
}

export function HelpCircleIcon(props) {
  return (
    <Icon {...props}>
      <circle cx="12" cy="12" r="10" />
      <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
      <path d="M12 17h.01" />
    </Icon>
  );
}

export function ActivityIcon(props) {
  return (
    <Icon {...props}>
      <path d="M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2" />
    </Icon>
  );
}

export function UserPlusIcon(props) {
  return (
    <Icon {...props}>
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <line x1="19" x2="19" y1="8" y2="14" />
      <line x1="22" x2="16" y1="11" y2="11" />
    </Icon>
  );
}

export function LogInIcon(props) {
  return (
    <Icon {...props}>
      <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" />
      <polyline points="10 17 15 12 10 7" />
      <line x1="15" x2="3" y1="12" y2="12" />
    </Icon>
  );
}

export function DonorGiftArt() {
  return (
    <svg
      viewBox="0 0 120 96"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Side botanical leaves */}
      <path d="M22 86C14 78 14 66 24 62C29 70 29 79 22 86Z" fill="#a7e3b9" />
      <path d="M24 86C23 76 30 68 38 69C37 78 32 84 24 86Z" fill="#63c786" />
      <path d="M98 86C106 78 106 66 96 62C91 70 91 79 98 86Z" fill="#a7e3b9" />
      <path d="M96 86C97 76 90 68 82 69C83 78 88 84 96 86Z" fill="#63c786" />
      {/* Box base & shadow */}
      <ellipse cx="60" cy="87" rx="30" ry="3.5" fill="#d9e8fa" />
      <rect x="33" y="42" width="54" height="44" rx="4" fill="#d9ecff" />
      <rect x="33" y="42" width="54" height="6" fill="#bddbfa" />
      {/* Box lid */}
      <rect x="29" y="30" width="62" height="14" rx="4" fill="#e9f4ff" stroke="#2563a8" strokeWidth="1.8" />
      <rect x="33" y="42" width="54" height="44" rx="4" stroke="#2563a8" strokeWidth="1.8" />
      {/* Vertical ribbon */}
      <rect x="55" y="30" width="10" height="56" fill="#2b74c7" />
      {/* Ribbon bow loops */}
      <path d="M60 30C53 16 39 17 41 25C43 31 54 30 60 30Z" fill="#60a5fa" stroke="#1e4e8c" strokeWidth="1.6" />
      <path d="M60 30C67 16 81 17 79 25C77 31 66 30 60 30Z" fill="#60a5fa" stroke="#1e4e8c" strokeWidth="1.6" />
      {/* Center heart shield badge */}
      <circle cx="60" cy="64" r="14" fill="#ffffff" stroke="#2563a8" strokeWidth="1.6" />
      <path
        d="M60 72C60 72 51.5 66.8 51.5 61.5C51.5 58.9 53.5 57 55.9 57C57.5 57 59 57.9 60 59.3C61 57.9 62.5 57 64.1 57C66.5 57 68.5 58.9 68.5 61.5C68.5 66.8 60 72 60 72Z"
        fill="#0b4fb3"
      />
    </svg>
  );
}

export function CitizenProfileArt() {
  return (
    <svg
      viewBox="0 0 120 96"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Side botanical leaves */}
      <path d="M23 86C15 77 16 64 26 60C30 69 30 78 23 86Z" fill="#b4ebc6" />
      <path d="M25 86C24 76 31 68 38 70C37 78 32 84 25 86Z" fill="#53be79" />
      {/* Shadow */}
      <ellipse cx="58" cy="87" rx="30" ry="3.5" fill="#d5f0de" />
      {/* Clipboard backing */}
      <rect x="33" y="20" width="48" height="64" rx="6" fill="#0b4fb3" />
      <rect x="38" y="25" width="38" height="54" rx="3" fill="#ffffff" />
      {/* Clip top */}
      <rect x="48" y="15" width="18" height="9" rx="3" fill="#60a5fa" stroke="#0b4fb3" strokeWidth="1.6" />
      {/* Checklist rows */}
      <path d="M44 37l2.5 2.5L51 35" stroke="#22a34a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="55" y="36" width="16" height="3" rx="1.5" fill="#bfd6ee" />
      <path d="M44 49l2.5 2.5L51 47" stroke="#22a34a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="55" y="48" width="16" height="3" rx="1.5" fill="#bfd6ee" />
      <path d="M44 61l2.5 2.5L51 59" stroke="#22a34a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="55" y="60" width="12" height="3" rx="1.5" fill="#bfd6ee" />
      {/* Verified citizen medallion badge */}
      <circle cx="82" cy="70" r="15" fill="#22994a" stroke="#ffffff" strokeWidth="2.5" />
      <circle cx="82" cy="65.5" r="4.2" fill="#ffffff" />
      <path d="M74.5 76.5c1.2-3.3 4.1-5 7.5-5s6.3 1.7 7.5 5" fill="#ffffff" />
    </svg>
  );
}

export function VolunteerVestArt() {
  return (
    <svg
      viewBox="0 0 120 96"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Side botanical leaves */}
      <path d="M23 86C15 78 15 66 25 62C29 70 29 79 23 86Z" fill="#b4ebc6" />
      <path d="M25 86C24 76 31 68 38 70C37 78 32 84 25 86Z" fill="#5ec480" />
      <path d="M97 86C105 78 105 66 95 62C91 70 91 79 97 86Z" fill="#b4ebc6" />
      <path d="M95 86C96 76 89 68 82 70C83 78 88 84 95 86Z" fill="#5ec480" />
      {/* Shadow */}
      <ellipse cx="60" cy="87" rx="28" ry="3.5" fill="#d6f1de" />
      {/* Vest body */}
      <path
        d="M44 20h10l6 14 6-14h10l7 15-4 7v42H41V42l-4-7 7-15Z"
        fill="#2bb557"
        stroke="#156b32"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      {/* Neckline */}
      <path d="M54 20l6 14 6-14" fill="#ffffff" stroke="#156b32" strokeWidth="1.6" strokeLinejoin="round" />
      {/* Center zipper */}
      <line x1="60" y1="34" x2="60" y2="84" stroke="#14532d" strokeWidth="1.8" />
      {/* Reflection stripe / pockets */}
      <rect x="44" y="64" width="12" height="10" rx="2" fill="#1e8a42" stroke="#14532d" strokeWidth="1.3" />
      <rect x="64" y="64" width="12" height="10" rx="2" fill="#1e8a42" stroke="#14532d" strokeWidth="1.3" />
      {/* CMPF badge on vest chest */}
      <rect x="64" y="42" width="13" height="11" rx="2.5" fill="#ffffff" />
      <circle cx="70.5" cy="46.2" r="2.1" fill="#0b4fb3" />
      <path d="M66.8 50.5c1-1.3 2.3-1.8 3.7-1.8s2.7.5 3.7 1.8" stroke="#16a34a" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  );
}
