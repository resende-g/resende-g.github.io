import { publicPath } from '../../config/site';
import { projects, type Project, type ProjectModule } from '../../content/projects';
import { format, useI18n } from '../../i18n';
import { ExternalLink } from '../ExternalLink';
import { Panel } from '../Panel';
import { PillarChip } from '../PillarChip';

function CaseStudyBody({ project }: { project: Project }) {
  const { t, tr } = useI18n();
  const study = project.caseStudy;
  if (!study) return null;
  return (
    <div className="case-study">
      <h4 className="item__label">{t.projects.caseStudy.method}</h4>
      <ol className="case-study__steps">
        {study.method.map((step, index) => (
          <li key={index}>{tr(step)}</li>
        ))}
      </ol>
      <h4 className="item__label">{t.projects.caseStudy.automated}</h4>
      <p className="item__text case-study__text">{tr(study.automated)}</p>
      <ul className="chips" aria-label={t.projects.technologies}>
        {project.technologies.map((tech) => (
          <li key={tech} className="chip">
            {tech}
          </li>
        ))}
      </ul>
      <h4 className="item__label">{t.projects.caseStudy.skills}</h4>
      <ul className="chips">
        {study.skills.map((skill, index) => (
          <li key={index} className="chip">
            {tr(skill)}
          </li>
        ))}
      </ul>
    </div>
  );
}

function ModuleItem({ module }: { module: ProjectModule }) {
  const { t, tr } = useI18n();
  return (
    <li className="project-architecture__module">
      <div className="project-architecture__head">
        <strong>{module.name}</strong>
        <span className="status">{t.projects.statusValues[module.status]}</span>
      </div>
      <p>{tr(module.description)}</p>
      {module.repositoryUrl && module.repositoryLabel && (
        <div className="project-architecture__actions">
          <ExternalLink className="link-pill" href={module.repositoryUrl}>
            {tr(module.repositoryLabel)}
          </ExternalLink>
        </div>
      )}
    </li>
  );
}

/** Modules that already exist are listed; those still in planning stay collapsed. */
function Modules({ modules }: { modules: ProjectModule[] }) {
  const { t } = useI18n();
  const built = modules.filter((module) => module.status !== 'planning');
  const planned = modules.filter((module) => module.status === 'planning');
  return (
    <div className="project-architecture">
      {built.length > 0 && (
        <ul className="project-architecture__list">
          {built.map((module) => (
            <ModuleItem key={module.name} module={module} />
          ))}
        </ul>
      )}
      {planned.length > 0 && (
        <details className="project-architecture__planned">
          <summary className="item__label">{format(t.projects.plannedModulesToggle, { n: String(planned.length) })}</summary>
          <ul className="project-architecture__list">
            {planned.map((module) => (
              <ModuleItem key={module.name} module={module} />
            ))}
          </ul>
        </details>
      )}
    </div>
  );
}

function ConnectionBox({ project }: { project: Project }) {
  const { t, tr } = useI18n();
  if (!project.connection) return null;
  return (
    <div className="project-connection">
      <h4 className="project-connection__title">{t.projects.connection}</h4>
      <p>{tr(project.connection)}</p>
    </div>
  );
}

function Screenshot({ project }: { project: Project }) {
  const { tr } = useI18n();
  if (!project.screenshot) return null;
  return (
    <img
      className="project-card__screenshot"
      src={publicPath(project.screenshot.src)}
      alt={tr(project.screenshot.alt)}
      width="1280"
      height="800"
      loading="lazy"
      decoding="async"
    />
  );
}

function ProjectLinks({ project }: { project: Project }) {
  const { t } = useI18n();
  const links = [
    { url: project.repositoryUrl, label: t.projects.repository },
    { url: project.siteUrl, label: t.projects.site },
    { url: project.demoUrl, label: t.projects.demo },
  ];
  if (!project.closedSource && links.every((link) => !link.url)) return null;
  return (
    <div className="item__actions">
      {project.closedSource && <span className="meta">{t.projects.closedSource}</span>}
      {links.map(
        ({ url, label }) =>
          url && (
            <ExternalLink key={url} className="link-pill" href={url}>
              {label}
            </ExternalLink>
          ),
      )}
    </div>
  );
}

function ProjectCard({ project }: { project: Project }) {
  const { t, tr } = useI18n();
  const name = typeof project.name === 'string' ? project.name : tr(project.name);
  const modules = project.modules ?? [];
  const className = [
    'item',
    'project-card',
    project.caseStudy && 'item--case-study',
    // On a wide card the second column holds the modules or the screenshot.
    project.wide && 'project-card--wide',
    project.wide && project.screenshot && 'project-card--beside-screenshot',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <article className={className} aria-labelledby={`project-${project.id}`}>
      <div className="project-card__heading">
        {project.icon && (
          // Decorative: the project's name is the heading right beside it.
          <img
            className={`project-card__icon${project.iconTone === 'dark' ? ' project-card__icon--dark' : ''}`}
            src={publicPath(project.icon)}
            alt=""
            width="64"
            height="64"
            loading="lazy"
            decoding="async"
          />
        )}
        <div className="project-card__title">
          <h3 id={`project-${project.id}`}>{name}</h3>
          <span className="status">{t.projects.statusValues[project.status]}</span>
        </div>
      </div>
      {project.pillars.length > 0 && (
        <div className="pillars project-card__pillars" role="group" aria-label={t.projects.pillars}>
          {project.pillars.map((pillar) => (
            <PillarChip key={pillar} pillar={pillar} />
          ))}
        </div>
      )}
      <Screenshot project={project} />
      <div className="project-card__body">
        <div className="project-card__main">
          <p className="item__text">{tr(project.description)}</p>
          <ConnectionBox project={project} />
          <CaseStudyBody project={project} />
          {project.contribution && (
            <dl className="kv">
              <dt>{t.projects.role}</dt>
              <dd>{tr(project.contribution)}</dd>
            </dl>
          )}
        </div>
        {modules.length > 0 && (
          <div className="project-card__aside">
            <Modules modules={modules} />
          </div>
        )}
        {!project.caseStudy && (
          <div className="project-card__foot">
            <ul className="chips" aria-label={t.projects.technologies}>
              {project.technologies.map((tech) => (
                <li key={tech} className="chip">
                  {tech}
                </li>
              ))}
            </ul>
            <ProjectLinks project={project} />
          </div>
        )}
      </div>
    </article>
  );
}

export function Projects() {
  return (
    <Panel id="projects">
      <div className="stack stack--grid">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </Panel>
  );
}
