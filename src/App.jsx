import { experience, profile, projects } from './content.js'
import Harbor from './components/Harbor.jsx'
import Project from './components/Project.jsx'

const contacts = [
  profile.email && { label: profile.email, href: `mailto:${profile.email}` },
  profile.github && { label: 'GitHub', href: profile.github },
  profile.linkedin && { label: 'LinkedIn', href: profile.linkedin },
].filter(Boolean)

export default function App() {
  return (
    <>
      <header className="hero">
        <nav className="nav band" aria-label="Principal">
          <a href="#projetos">Projetos</a>
          <a href="#sobre">Sobre</a>
          <a href="#contato">Contato</a>
        </nav>
        <div className="hero-body">
          <div className="hero-text">
            <h1>{profile.name}</h1>
            <p className="role">{profile.role}</p>
            <p className="intro">{profile.intro}</p>
            <div className="actions">
              <a className="button light" href="#projetos">Ver projetos</a>
              {profile.github && (
                <a className="button outline" href={profile.github}>GitHub</a>
              )}
            </div>
          </div>
          <Harbor />
        </div>
      </header>

      <main>
        <section id="projetos" className="band">
          <h2>Projetos</h2>
          <div className="projects">
            {projects.map((project) => (
              <Project key={project.id} project={project} />
            ))}
          </div>
        </section>

        <section id="sobre" className="band about">
          <div>
            <h2>Quem sou</h2>
            {profile.about.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </div>
          <dl>
            {experience.map(({ title, text }) => (
              <div key={title}>
                <dt>{title}</dt>
                <dd>{text}</dd>
              </div>
            ))}
          </dl>
        </section>
      </main>

      <footer id="contato" className="band">
        <h2>Contato</h2>
        <ul>
          {contacts.map(({ label, href }) => (
            <li key={href}>
              <a href={href}>{label}</a>
            </li>
          ))}
        </ul>
      </footer>
    </>
  )
}
