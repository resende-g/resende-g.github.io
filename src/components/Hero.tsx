import type { ReactElement } from 'react';
import photoUrl from '../assets/profile.webp';
import photoSmallUrl from '../assets/profile-small.webp';
import { CV_FILES, publicPath } from '../config/site';
import { contact } from '../content/contact';
import { profile, type ProfileLink } from '../content/profile';
import { useI18n } from '../i18n';
import { ExternalLink } from './ExternalLink';
import { GitHubIcon, LattesIcon, LinkedInIcon, OrcidIcon } from './Icons';

const LINK_ICONS: Record<ProfileLink['id'], (props: { className?: string }) => ReactElement> = {
  github: GitHubIcon,
  linkedin: LinkedInIcon,
  orcid: OrcidIcon,
  lattes: LattesIcon,
};

/**
 * Opening presentation: one large glass frame holding the identity text (name, roles, pitch, credentials, actions, profiles)
 * beside the owner's photo, cut in a circle, on wide screens, under a smaller circle on narrow ones.
 */
export function Hero() {
  const { t, tr, locale } = useI18n();
  const cvFile = CV_FILES[locale];

  return (
    <section className="hero glass" id="profile" aria-labelledby="profile-name">
      <figure className="hero__photo">
        <img
          src={photoUrl}
          srcSet={`${photoSmallUrl} 400w, ${photoUrl} 800w`}
          sizes="(min-width: 860px) 26rem, 10rem"
          width="800"
          height="800"
          alt={t.hero.photoAlt}
          decoding="async"
          fetchPriority="high"
        />
      </figure>
      <div className="hero__card">
        {profile.availability && <p className="hero__availability">{tr(profile.availability)}</p>}
        <h1 id="profile-name" className="hero__name">
          {profile.name}
        </h1>
        <ul className="hero__roles">
          {profile.tagline.map((item, index) => (
            <li key={index}>{tr(item)}</li>
          ))}
        </ul>
        <p className="hero__summary">{tr(profile.summary)}</p>
        <p className="hero__credentials">{profile.credentials.map((item) => tr(item)).join(' · ')}</p>
        <div className="hero__actions">
          {contact.email && (
            <a className="button button--primary" href={`mailto:${contact.email}`}>
              {t.hero.contactCta}
            </a>
          )}
          {cvFile && (
            <a className="button button--secondary" href={publicPath(cvFile)} download>
              {t.hero.downloadCv}
            </a>
          )}
          <a className="button button--secondary" href="#projects">
            {t.hero.projectsCta}
          </a>
          <a className="button button--secondary" href="#services">
            {t.hero.servicesCta}
          </a>
        </div>
        <ul className="hero__profiles" aria-label={t.hero.profilesLabel}>
          {profile.links.map((link) => {
            const Icon = LINK_ICONS[link.id];
            return (
              <li key={link.id}>
                <ExternalLink className="link-pill link-pill--icon" href={link.url}>
                  <Icon />
                  {link.label}
                </ExternalLink>
              </li>
            );
          })}
        </ul>
        <p className="hero__location">{tr(profile.location)}</p>
      </div>
    </section>
  );
}
