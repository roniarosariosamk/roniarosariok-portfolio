import { experience } from '../data/portfolio'
import CertThumb from './CertThumb'

export default function Experience() {
  return (
    <section id="experience">
      <div className="wrap">
        <p className="label">04 — Journey</p>
        <h2>Work &amp; <em>internships</em></h2>
        <ol className="tl">
          {experience.map((e) => (
            <li key={e.org}>
              <time>{e.when.map((w, i) => <span key={w}>{i > 0 && <br />}{w}</span>)}</time>
              <div><h3>{e.role}</h3><div className="org">{e.org}</div><p>{e.text}</p>
                {e.cert && <CertThumb {...e.cert} />}
                {e.gallery && (
                  <>
                    <h4 className="sub">Design work</h4>
                    <div className="gal">{e.gallery.map((g) => <figure key={g.src}><CertThumb {...g} /></figure>)}</div>
                  </>
                )}</div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
