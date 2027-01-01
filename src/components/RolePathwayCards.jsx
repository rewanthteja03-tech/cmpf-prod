import React from 'react';
import { Link } from 'react-router-dom';
import { roles } from '../shared';
import {
  ArrowRightIcon,
  CitizenProfileArt,
  DonorGiftArt,
  HandHeartIcon,
  HeartHandshakeIcon,
  HeartIcon,
  HomeIcon,
  ShieldCheckIcon,
  UsersRoundIcon,
  VolunteerVestArt,
} from './LandingIcons';

export const ROLE_PATHWAYS = [
  {
    role: 'donor',
    pill: 'Make an Impact',
    PillIcon: HeartIcon,
    CardIcon: HandHeartIcon,
    Art: DonorGiftArt,
    description: 'Support community initiatives with your contribution.',
  },
  {
    role: 'citizen',
    pill: 'Access Services',
    PillIcon: HomeIcon,
    CardIcon: UsersRoundIcon,
    Art: CitizenProfileArt,
    description: 'Join as a citizen and manage your community profile.',
  },
  {
    role: 'volunteer',
    pill: 'Be a Helping Hand',
    PillIcon: ShieldCheckIcon,
    CardIcon: HeartHandshakeIcon,
    Art: VolunteerVestArt,
    description: 'Apply to volunteer. Complete admin review and verification.',
  },
];

export default function RolePathwayCards({ reveal = false } = {}) {
  return (
    <div className="cards join-cards">
      {ROLE_PATHWAYS.map((item, idx) => {
        const CardIcon = item.CardIcon;
        const PillIcon = item.PillIcon;
        const Art = item.Art;
        return (
          <article
            className={'panel join role-' + item.role}
            key={item.role}
            {...(reveal
              ? { 'data-reveal': '', 'data-reveal-delay': idx * 90 }
              : {})}
          >
            <div className="join-ref-head">
              <div className="join-ref-title-wrap">
                <span className="join-ref-icon" aria-hidden="true">
                  <CardIcon />
                </span>
                <h2>{roles[item.role]}</h2>
              </div>

              <span className="join-ref-pill">
                <PillIcon />
                <span>{item.pill}</span>
              </span>
            </div>

            <div className="join-ref-mid">
              <p>{item.description}</p>
              <div className="join-ref-art">
                <Art />
              </div>
            </div>

            <Link className="buttonlink" to={'/register/' + item.role}>
              <span>Register as {roles[item.role]}</span>
              <ArrowRightIcon />
            </Link>
          </article>
        );
      })}
    </div>
  );
}
