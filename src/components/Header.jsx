import { profile } from '../data/portfolio'

const links = [['About', '#about'], ['Projects', '#projects'], ['Skills', '#skills'], ['Experience', '#experience'], ['Certificates', '#certifications'], ['Contact', '#contact']]

export default function Header() {
  return (
    <header>
      <div className="wrap">
        <nav aria-label="Main">
          <a className="brand" href="#top">{profile.name}</a>
          <ul>{links.map(([label, href]) => <li key={href}><a href={href}>{label}</a></li>)}</ul>
        </nav>
      </div>
    </header>
  )
}
