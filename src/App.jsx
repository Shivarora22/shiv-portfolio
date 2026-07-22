import { useState } from "react";
import { profile, experience, projects, skills } from "./data/profile";
import TypeText from "./components/TypeText";
import Terminal from "./components/Terminal";
import Boot from "./components/Boot";

// Small helper: section header styled like an API request log line.
function Endpoint({ method = "GET", path, ms }) {
  return (
    <div className="endpoint">
      <span className="method">{method}</span>
      <span className="path">{path}</span>
      <span className="status">200 OK</span>
      <span className="ms">{ms}ms</span>
    </div>
  );
}

export default function App() {
  // Show the boot screen once per tab (skipped on refresh / back-nav).
  const [booted, setBooted] = useState(() => sessionStorage.getItem("booted") === "1");

  function finishBoot() {
    sessionStorage.setItem("booted", "1");
    setBooted(true);
  }

  return (
    <div className="page">
      {!booted && <Boot onDone={finishBoot} />}
      {/* ── Hero: styled like an inference session booting up ── */}
      <header className="hero">
        <p className="boot-line">$ ./shiv-arora --serve</p>
        <p className="boot-line dim">loading model into memory... done (0.42s)</p>
        <p className="boot-line dim">listening on portfolio:∞</p>
        <h1>
          <TypeText text={profile.name} speed={70} />
        </h1>
        <p className="role">
          {profile.role} @ {profile.company} <span className="dim">· {profile.location}</span>
        </p>
        <p className="tagline">{profile.tagline}</p>
        <nav className="links">
          <a href={profile.github} target="_blank" rel="noreferrer">github</a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer">linkedin</a>
          <a href={`mailto:${profile.email}`}>email</a>
        </nav>
      </header>

      {/* ── Interactive terminal ── */}
      <section>
        <Endpoint method="POST" path="/v1/terminal" ms={1} />
        <Terminal />
      </section>

      {/* ── About ── */}
      <section>
        <Endpoint path="/v1/about" ms={12} />
        {profile.bio.map((line, i) => (
          <p key={i} className="bio">{line}</p>
        ))}
      </section>

      {/* ── Experience ── */}
      <section>
        <Endpoint path="/v1/experience" ms={38} />
        {experience.map((job) => (
          <article key={job.role} className="job">
            <div className="job-head">
              <h3>{job.role}</h3>
              <span className="period">{job.period}</span>
            </div>
            <p className="company">
              {job.company} · {job.location}
            </p>
            <ul>
              {job.highlights.map((h, i) => (
                <li key={i}>{h}</li>
              ))}
            </ul>
          </article>
        ))}
      </section>

      {/* ── Projects: rendered like model cards ── */}
      <section>
        <Endpoint path="/v1/projects" ms={57} />
        <div className="grid">
          {projects.map((p) => (
            <a key={p.name} className={p.wip ? "card wip" : "card"} href={p.url} target="_blank" rel="noreferrer">
              <div className="card-top">
                <span className="card-name">{p.name}</span>
                <span className="card-status">● {p.status}</span>
              </div>
              <p className="card-desc">{p.desc}</p>
              <div className="card-tags">
                {p.tags.map((t) => (
                  <span key={t} className="tag">{t}</span>
                ))}
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* ── Skills: rendered like a config dump ── */}
      <section>
        <Endpoint path="/v1/skills" ms={9} />
        <div className="skills">
          {Object.entries(skills).map(([group, list]) => (
            <div key={group} className="skill-row">
              <span className="skill-key">{group}</span>
              <span className="skill-vals">
                {list.map((s) => (
                  <span key={s} className="tag">{s}</span>
                ))}
              </span>
            </div>
          ))}
        </div>
        <p className="edu dim">
          {profile.education.degree} — {profile.education.school} ({profile.education.period}, {profile.education.gpa})
        </p>
      </section>

      {/* ── Contact ── */}
      <footer>
        <Endpoint path="/v1/contact" ms={4} />
        <p className="contact-big">
          Have an interesting problem? <a href={`mailto:${profile.email}`}>{profile.email}</a>
        </p>
      </footer>
    </div>
  );
}
