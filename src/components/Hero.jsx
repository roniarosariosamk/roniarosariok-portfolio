import { profile, marquee } from '../data/portfolio'
import Wave3D from './Wave3D'

const bars = Array.from({ length: 56 }, (_, i) => Math.round((Math.abs(Math.sin(i * 0.37) * Math.sin(i * 0.11 + 1)) * 0.85 + 0.12) * 100))

export default function Hero() {
  return (
    <section className="hero">
      <div className="wrap">
        <h1>{profile.name}</h1>
        <p className="role">{profile.title}</p>
        <Wave3D fallback={
          <div className="wave" aria-hidden="true">
            {bars.map((h, i) => <i key={i} style={{ height: `${h}%`, animationDelay: `${i * 18}ms` }} />)}
          </div>
        } />
        <div className="hero-grid">
          <div>
            <p className="chip"><b>Studying</b> {profile.facts[0][1]}</p>
            <p className="lead">{profile.intro}</p>
            <div className="actions">
              <a className="btn primary" href="#contact">Let’s talk</a>
              <a className="btn" href="#projects">View projects</a>
              <a className="btn" href={profile.resume} download>Download resume</a>
            </div>
            <dl className="facts">
              {profile.facts.slice(1).map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
            </dl>
          </div>
          <figure className="photo" data-tilt="12">
            <img src={profile.photo} width="560" height="700" alt={profile.photoAlt} fetchPriority="high" />
          </figure>
        </div>
      </div>
      <div className="marquee" aria-label="Technologies I work with">
        <ul className="track">
          {[...marquee, ...marquee].map((t, i) => <li key={i} aria-hidden={i >= marquee.length}>{t}</li>)}
        </ul>
      </div>
    </section>
  )
}
