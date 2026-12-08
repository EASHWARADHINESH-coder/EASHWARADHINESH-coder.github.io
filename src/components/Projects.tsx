import { useMemo, useState } from 'react';
import { profile } from '../data/profile';
import { projects, type Project, type ProjectStatus } from '../data/projects';
import { SectionHeading } from './SectionHeading';

const FILTERS: ('All' | ProjectStatus)[] = ['All', 'In production', 'Case study', 'In progress'];

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const live = project.status === 'In production';
  return (
    <article className={`project reveal ${project.featured ? 'project--featured' : ''}`} id={project.id}>
      <div className="project__cover">
        <div className="project__glow" aria-hidden />
        <div className="project__top">
          <span className="project__index">{String(index + 1).padStart(2, '0')}</span>
          <span className="status">
            <span className={`dot ${live ? '' : 'dot--warm'}`} />
            {project.status}
          </span>
        </div>
        <span className="project__category">{project.category}</span>
      </div>

      <div className="project__body">
        <h3>{project.title}</h3>
        <p className="muted">{project.summary}</p>
        <ul className="arrow-list">
          {project.highlights.map((h) => (
            <li key={h}>{h}</li>
          ))}
        </ul>
        <hr />
        <p className="project__stack">{project.stack.join(' · ')}</p>
        <div className="project__links">
          {project.links?.demo && (
            <a href={project.links.demo} target="_blank" rel="noreferrer">
              Live demo →
            </a>
          )}
          <a href={project.links?.github ?? profile.github} target="_blank" rel="noreferrer">
            {project.links?.github ? 'View code →' : 'More on GitHub →'}
          </a>
        </div>
      </div>
    </article>
  );
}

export function Projects() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>('All');
  const available = FILTERS.filter((f) => f === 'All' || projects.some((p) => p.status === f));
  const shown = useMemo(
    () =>
      projects
        .map((p, i) => ({ p, i }))
        .filter(({ p }) => filter === 'All' || p.status === filter),
    [filter],
  );

  return (
    <section className="section section--tinted" id="projects">
      <div className="container">
        <SectionHeading
          eyebrow="02 / Projects"
          title="Things I’ve built and shipped."
          sub="Two of these run a real business every day. The rest are end-to-end ML builds, from data to deployed app."
        />

        {available.length > 2 && (
          <div className="filters" role="tablist" aria-label="Filter projects">
            {available.map((f) => (
              <button
                key={f}
                role="tab"
                aria-selected={filter === f}
                className={`chip ${filter === f ? 'is-active' : ''}`}
                onClick={() => setFilter(f)}
              >
                {f}
                <span className="chip__count">
                  {f === 'All' ? projects.length : projects.filter((p) => p.status === f).length}
                </span>
              </button>
            ))}
          </div>
        )}

        <div className="project-grid">
          {shown.map(({ p, i }) => (
            <ProjectCard key={p.id} project={p} index={i} />
          ))}
          {filter === 'All' && (
            <div className="project-next reveal">
              <span className="accent project-next__plus">+</span>
              <strong>Next project in progress</strong>
              <span className="muted">New builds land here as they ship.</span>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
