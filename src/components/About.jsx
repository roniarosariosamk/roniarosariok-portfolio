import { about, strengths, interests } from '../data/portfolio'

export default function About() {
  const { lead, paragraphs, focus, education } = about
  return (
    <section id="about">
      <div className="wrap split">
        <div><p className="label">01 — Introduction</p><h2>About <em>me</em></h2></div>
        <div>
          <p className="lead">{lead}</p>
          {paragraphs.map((p) => <p key={p}>{p}</p>)}
          <ul className="focus" aria-label="Focus areas">{focus.map((f) => <li key={f}>{f}</li>)}</ul>
          <h3 className="sub">Core strengths</h3>
          <ul className="focus" aria-label="Core strengths">{strengths.map((f) => <li key={f}>{f}</li>)}</ul>
          <div className="edu">
            <p className="label">Education</p>
            <h3>{education.degree}</h3>
            {education.lines.map((l) => <p key={l}>{l}</p>)}
          </div>
          <h3 className="sub">Career interests</h3>
          <ul className="focus" aria-label="Career interests">{interests.map((f) => <li key={f}>{f}</li>)}</ul>
        </div>
      </div>
    </section>
  )
}
