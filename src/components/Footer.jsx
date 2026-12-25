import { profile } from '../data/portfolio'

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div><strong style={{ fontFamily: 'var(--display)' }}>{profile.name}</strong><br />{profile.title}</div>
        <ul aria-label="Footer">
          <li><a href="#about">About</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#experience">Experience</a></li>
          {profile.email && <li><a href="#contact">Email</a></li>}
          <li><a href={profile.github} target="_blank" rel="noopener noreferrer">GitHub</a></li>
          <li><a href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
          <li><a href="#top">Back to top</a></li>
        </ul>
        <div>© {new Date().getFullYear()} {profile.name}</div>
      </div>
    </footer>
  )
}
