import { profile } from '../data/profile';
import { projects } from '../data/projects';

export function Hero() {
  const [before, after] = profile.headline.split(profile.headlineAccent);
  const stats = [
    profile.stats[0],
    { value: String(projects.filter((p) => p.status === 'In production').length), label: 'apps in production' },
    { value: String(projects.length), label: 'AI/ML projects' },
  ];

  return (
    <section className="hero" id="top">
      <div className="hero__glow" aria-hidden />
      <div className="container hero__inner">
        <div className="hero__copy">
          <span className="pill">
            <span className="dot" />
            {profile.availability}
          </span>
          <p className="hero__hi">Hi, I’m {profile.name}</p>
          <h1 className="hero__title">
            {before}
            <span className="accent">{profile.headlineAccent}</span>
            {after}
          </h1>
          <p className="hero__intro">{profile.intro}</p>
          <div className="hero__ctas">
            <a className="btn btn--primary" href="#projects">
              View my projects →
            </a>
            <a className="btn btn--ghost" href="#contact">
              Get in touch
            </a>
          </div>
        </div>

        <div className="terminal" aria-label="Profile summary">
          <div className="terminal__bar">
            <span className="tdot tdot--warm" />
            <span className="tdot tdot--grey" />
            <span className="tdot tdot--teal" />
            <span className="terminal__path">~/eashwaradhinesh/profile.py</span>
          </div>
          <pre className="terminal__code">
            <code>
              <span className="c-var">engineer</span> = {'{\n'}
              {'  '}<span className="c-key">"focus"</span>:   [<span className="c-str">"GenAI"</span>, <span className="c-str">"Agentic AI"</span>, <span className="c-str">"RAG"</span>],{'\n'}
              {'  '}<span className="c-key">"agents"</span>:  <span className="c-str">"LangGraph + MCP"</span>,{'\n'}
              {'  '}<span className="c-key">"llms"</span>:    [<span className="c-str">"Groq"</span>, <span className="c-str">"Ollama"</span>],{'\n'}
              {'  '}<span className="c-key">"backend"</span>: <span className="c-str">"FastAPI · SQL · Docker"</span>,{'\n'}
              {'  '}<span className="c-key">"status"</span>:  <span className="c-str">"shipping to production"</span>,{'\n'}
              {'}'}
            </code>
          </pre>
          <div className="terminal__stats">
            {stats.map((s) => (
              <div key={s.label} className="stat">
                <strong>{s.value}</strong>
                <span>{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
