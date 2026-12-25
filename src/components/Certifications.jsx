import { certifications } from '../data/portfolio'
import CertThumb from './CertThumb'

export default function Certifications() {
  return (
    <section id="certifications">
      <div className="wrap">
        <p className="label">05 — Credentials</p>
        <h2>Certifications</h2>
        <div className="certs">
          {certifications.map(([title, meta, img]) => (
            <div className="cert" key={title}><h3>{title}</h3><p>{meta}</p>{img && <CertThumb {...img} />}</div>
          ))}
        </div>
      </div>
    </section>
  )
}
