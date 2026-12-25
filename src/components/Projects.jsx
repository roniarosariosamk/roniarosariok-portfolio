import { featured, projects, metrics } from '../data/portfolio'

const ext = { target: '_blank', rel: 'noopener noreferrer' }
const Metrics = ({ title }) => (
  <dl className="metrics">
    {metrics[title].map(([v, k]) => <div key={k}><dt>{v}</dt><dd>{k}</dd></div>)}
  </dl>
)

export default function Projects() {
  return (
    <section id="projects">
      <div className="wrap">
        <p className="label">02 — Work</p>
        <h2>Selected <em>projects</em></h2>
        <article className="feature" data-tilt="3">
          <div>
            <span className="tag">{featured.tag}</span>
            <h3>{featured.title}</h3>
            <p>{featured.summary}</p>
            <Metrics title={featured.title} />
            {featured.links.map(([label, href, primary]) => (
              <a key={href} className={primary ? 'btn primary' : 'btn'} href={href} {...ext}>{label}</a>
            ))}
          </div>
          <ul aria-label="What it does">{featured.points.map((p) => <li key={p}>{p}</li>)}</ul>
        </article>
        <div className="row">
          {projects.map((p) => (
            <article className="proj" data-tilt="4" key={p.title}>
              <span className="tag">{p.tag}</span>
              <h3>{p.title}</h3>
              <p>{p.summary}</p>
              <Metrics title={p.title} />
              <div className="links">{p.links.map(([label, href]) => <a key={href} href={href} {...ext}>{label}</a>)}</div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
