import { skills } from '../data/portfolio'

export default function Skills() {
  return (
    <section id="skills">
      <div className="wrap">
        <p className="label">03 — Toolkit</p>
        <h2>Skills &amp; <em>tools</em></h2>
        <div className="skills">
          {skills.map(([group, items]) => <div key={group}><h3>{group}</h3><p>{items}</p></div>)}
        </div>
      </div>
    </section>
  )
}
