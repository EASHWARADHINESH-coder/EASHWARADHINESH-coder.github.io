import { about, education, experience, profile, skillGroups } from '../data/profile';
import { SectionHeading } from './SectionHeading';

export function Skills() {
  return (
    <section className="section" id="about">
      <div className="container">
        <SectionHeading eyebrow="01 / About & Skills" title="From the field to the model." sub={about} />
        <div className="skill-grid" id="skills">
          {skillGroups.map((g) => (
            <div key={g.title} className="card reveal">
              <h3>{g.title}</h3>
              <div className="tags">
                {g.items.map((t) => (
                  <span key={t} className="tag">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Experience() {
  return (
    <section className="section" id="experience">
      <div className="container">
        <SectionHeading eyebrow="03 / Experience" title="Where I work." />
        {experience.map((job) => (
          <article key={job.company} className="card job reveal">
            <div className="job__meta">
              <span className="eyebrow">{job.period}</span>
              <h3>{job.company}</h3>
              <span className="muted">{job.place}</span>
            </div>
            <div className="job__details">
              <h4>{job.role}</h4>
              <ul className="arrow-list muted">
                {job.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export function Education() {
  return (
    <section className="section" id="education">
      <div className="container">
        <SectionHeading eyebrow="04 / Education" title="Learning, formally and on the job." />
        <div className="edu-grid">
          {education.map((e) => (
            <div key={e.title} className="card reveal">
              <span className="eyebrow eyebrow--warm">{e.kind}</span>
              <h3>{e.title}</h3>
              <p className="muted">{e.org}</p>
              <span className="mono muted">{e.year}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Contact() {
  return (
    <section className="section" id="contact">
      <div className="container">
        <div className="contact reveal">
          <div className="contact__glow" aria-hidden />
          <span className="eyebrow">05 / Contact</span>
          <h2>Let’s build something intelligent.</h2>
          <p className="muted lead">
            Open to AI/ML Engineer roles in Bengaluru, Chennai or remote. The fastest way to reach me is email.
          </p>
          <div className="contact__links">
            <a className="btn btn--primary" href={`mailto:${profile.email}`}>
              {profile.email}
            </a>
            <a className="btn btn--ghost" href={profile.github} target="_blank" rel="noreferrer">
              GitHub
            </a>
            <a className="btn btn--ghost" href={profile.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <span>Designed in Figma · Built with React</span>
      </div>
    </footer>
  );
}
