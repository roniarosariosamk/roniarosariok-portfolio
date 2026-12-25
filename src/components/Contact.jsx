import { profile } from '../data/portfolio'

// The underlined address is the one email link: it opens an Outlook compose window on the web.
const outlook = (email) =>
  `https://outlook.live.com/mail/0/deeplink/compose?to=${encodeURIComponent(email)}&subject=${encodeURIComponent('Hello Ronia')}`

export default function Contact() {
  return (
    <section id="contact" className="contact">
      <div className="wrap">
        <p className="label">06 — Contact</p>
        <h2>Let’s <em>talk</em></h2>
        <p className="lead">I’m open to entry-level roles in machine learning engineering and data-focused work, as well as collaboration and conversations about data and intelligent applications.</p>
        {profile.email && (
          <a className="big-mail" href={outlook(profile.email)} target="_blank" rel="noopener noreferrer" title="Write to me in Outlook">{profile.email}</a>
        )}
        <div className="actions">
          <a className="btn primary" href={profile.linkedin} target="_blank" rel="noopener noreferrer">Connect on LinkedIn</a>
          <a className="btn" href={profile.github} target="_blank" rel="noopener noreferrer">See my GitHub</a>
          <a className="btn" href={profile.resume} download>Download resume</a>
        </div>
        <p style={{ marginTop: 24, color: 'var(--mute)' }}>{profile.location}</p>
      </div>
    </section>
  )
}
