import { contact } from '../../content/contact';
import { profile } from '../../content/profile';
import { services } from '../../content/services';
import { useI18n } from '../../i18n';
import { ExternalLink } from '../ExternalLink';
import { Panel } from '../Panel';
import { PillarChip } from '../PillarChip';

/** What recruiters and clients can hire for, followed by a direct contact call to action. */
export function Services() {
  const { t, tr } = useI18n();
  const linkedin = profile.links.find((link) => link.id === 'linkedin');

  return (
    <Panel id="services">
      <ul className="services-grid">
        {services.map((service) => (
          <li key={service.id} className="item service" id={`service-${service.id}`}>
            <PillarChip pillar={service.pillar} />
            <h3 className="service__title">{tr(service.title)}</h3>
            <p className="service__text">{tr(service.description)}</p>
            <h4 className="item__label">{t.services.deliverables}</h4>
            <ul className="chips">
              {service.deliverables.map((item, index) => (
                <li key={index} className="chip">
                  {tr(item)}
                </li>
              ))}
            </ul>
            {service.evidence && <p className="meta service__evidence">{tr(service.evidence)}</p>}
          </li>
        ))}
      </ul>

      <div className="services-cta" id="contact">
        <div>
          <h3 className="services-cta__title">{t.services.ctaTitle}</h3>
          <p className="services-cta__text">{t.services.ctaText}</p>
        </div>
        <div className="hero__actions">
          {contact.email && (
            <a className="button button--primary" href={`mailto:${contact.email}`}>
              {t.services.emailCta}
            </a>
          )}
          {linkedin && (
            <ExternalLink className="button button--secondary" href={linkedin.url}>
              {t.services.linkedinCta}
            </ExternalLink>
          )}
        </div>
      </div>
    </Panel>
  );
}
