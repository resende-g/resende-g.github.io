import type { ReactElement } from 'react';
import photoUrl from '../assets/profile.webp';
import photoSmallUrl from '../assets/profile-small.webp';
import { CV_FILES, publicPath } from '../config/site';
import { contact } from '../content/contact';
import { profile, type ProfileLink } from '../content/profile';
import { services } from '../content/services';
import { useI18n } from '../i18n';
import { ExternalLink } from './ExternalLink';
import { GitHubIcon, LattesIcon, LinkedInIcon, OrcidIcon } from './Icons';
import { RichText } from './RichText';
import { SectionMeta } from './SectionMeta';

const LINK_ICONS: Record<ProfileLink['id'], (props: { className?: string }) => ReactElement> = {
  github: GitHubIcon,
  linkedin: LinkedInIcon,
  orcid: OrcidIcon,
  lattes: LattesIcon,
};

/**
 * Opening screen, after the dark portfolio reference: a giant outlined word behind everything, the name on a red
 * block, the cut-out photo over a red square in the middle, and numbered service cards on the right. Wide screens
 * show three columns; narrow screens stack them in reading order (identity, photo, cards).
 */
export function Hero() {
  const { t, tr, locale } = useI18n();
  const cvFile = CV_FILES[locale];

  return (
    <section className="hero" id="profile" aria-labelledby="profile-name">
      <p className="hero__bigword" aria-hidden="true">
        {t.hero.bigWord}
      </p>

      <div className="hero__grid">
        <div className="hero__card">
          <p className="hero__greeting">{t.hero.greeting}</p>
          <h1 id="profile-name" className="hero__name">
            <span className="hero__name-mark">{profile.name}.</span>
          </h1>
          {profile.availability && <p className="hero__availability">{tr(profile.availability)}</p>}
          <ul className="hero__roles">
            {profile.tagline.map((item, index) => (
              <li key={index}>{tr(item)}</li>
            ))}
          </ul>
          <p className="hero__summary">
            <RichText text={tr(profile.summary)} />
          </p>
          <div className="hero__actions">
            {contact.email && (
              <a className="button button--primary" href={`mailto:${contact.email}`}>
                {t.hero.contactCta} →
              </a>
            )}
            <a className="button button--secondary" href="#services">
              {t.hero.servicesCta}
            </a>
            {cvFile && (
              <a className="button button--secondary" href={publicPath(cvFile)} download>
                {t.hero.downloadCv}
              </a>
            )}
          </div>
          <dl className="hero__stats">
            {profile.stats.map((stat) => (
              <div key={stat.value} className="hero__stat">
                <dt>{stat.value}</dt>
                <dd>{tr(stat.label)}</dd>
              </div>
            ))}
          </dl>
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
        </div>

        <figure className="hero__photo">
          <span className="hero__photo-frame">
            <img
              src={photoUrl}
              srcSet={`${photoSmallUrl} 400w, ${photoUrl} 800w`}
              sizes="(min-width: 1100px) 24rem, 18rem"
              width="800"
              height="840"
              alt={t.hero.photoAlt}
              decoding="async"
              fetchPriority="high"
            />
          </span>
          <figcaption className="hero__location">{tr(profile.location)}</figcaption>
        </figure>

        <div className="hero__cards">
          <h2 className="hero__cards-title">{t.hero.cardsLabel}</h2>
          <ol className="hero__card-list">
            {services.slice(0, 3).map((service, index) => (
              <li key={service.id} className="hero-card">
                <div className="hero-card__head">
                  <span>{String(index + 1).padStart(2, '0')}.</span>
                  <span className="hero-card__tag">{tr(service.tag)}</span>
                </div>
                <h3 className="hero-card__title">{tr(service.title)}</h3>
                <p className="hero-card__text">{tr(service.deliverables[0]!)}</p>
              </li>
            ))}
          </ol>
          <ul className="chips hero__stack">
            {profile.stack.map((item) => (
              <li key={item} className="chip">
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <SectionMeta id="profile" />
    </section>
  );
}
