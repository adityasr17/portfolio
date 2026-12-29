import { useEffect, useRef, useState } from 'react'
import { ArrowDown, ArrowUp, ArrowUpRight, FileText, GraduationCap, Mail, Menu, Moon, Sun, X } from 'lucide-react'
import { FaGithub, FaLinkedin, FaNodeJs } from 'react-icons/fa6'
import { SiGit, SiPostgresql, SiPython, SiMongodb, SiReact, SiTypescript } from 'react-icons/si'
import { StackArt } from './StackArt'
import { Contact } from './Contact'
import { Projects } from './Projects'
import { Experience, Skills, Resume } from './Background'
import { profile } from './profile'

const navigation = ['Home', 'Projects', 'Experience', 'Skills', 'About', 'Contact']
const tech = [
  { name: 'React', icon: SiReact, color: '#00b9ea' },
  { name: 'TypeScript', icon: SiTypescript, color: '#3178c6' },
  { name: 'Node.js', icon: FaNodeJs, color: '#4aa64c' },
  { name: 'Python', icon: SiPython, color: '#4282bc' },
  { name: 'MongoDB', icon: SiMongodb, color: '#00a654' },
  { name: 'PostgreSQL', icon: SiPostgresql, color: '#4477a1' },
  { name: 'Git', icon: SiGit, color: '#f05133' },
]

function Logo() {
  return <a className="logo" href="#home" aria-label={profile.name + ' home'}>
    <svg viewBox="0 0 44 36" fill="none" aria-hidden="true">
      <path d="M12 9 3 18l9 9m20-18 9 9-9 9M26 3l-8 30" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="4.6"/>
    </svg>
    <span>{profile.firstName}<b>.</b></span>
  </a>
}

function Header() {
  const [dark, setDark] = useState(document.documentElement.dataset.theme === 'dark')
  const [menu, setMenu] = useState(false)
  const menuButton = useRef<HTMLButtonElement>(null)
  const [current, setCurrent] = useState('Home')
  useEffect(() => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light'
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', dark ? '#080f20' : '#f8fbff')
  }, [dark])

  useEffect(() => {
    const sections = navigation.map(label => document.getElementById(label.toLowerCase())!)
    const update = () => {
      const bottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4
      const active = sections.filter(section => section.getBoundingClientRect().top < window.innerHeight * .36)
      setCurrent(bottom ? 'Contact' : navigation[Math.max(0, active.length - 1)])
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  useEffect(() => {
    if (menu) document.querySelector<HTMLAnchorElement>('#main-nav a')?.focus({ preventScroll: true })
  }, [menu])

  function toggleTheme() {
    setDark(!dark)
    try { localStorage.setItem('portfolio-theme', dark ? 'light' : 'dark') } catch { /* Private browsing */ }
  }

  return <header onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) setMenu(false) }}
    onKeyDown={event => {
      if (event.key === 'Escape' && menu) {
        setMenu(false)
        menuButton.current?.focus()
      }
    }}>
    <div className="container nav-bar" onClick={e => { if ((e.target as Element).closest('a')) setMenu(false) }}>
      <Logo />
      <nav className={menu ? 'open' : ''} aria-label="Main navigation" id="main-nav">
        {navigation.slice(0, -1).map(label => <a href={'#' + label.toLowerCase()} key={label}
          aria-current={current === label ? 'location' : undefined}>{label}</a>)}
      </nav>
      <div className="nav-actions">
        <button className="theme-toggle icon-button" onClick={toggleTheme} aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}>
          {dark ? <Sun/> : <Moon/>}
        </button>
        <a href="#contact" className="button primary nav-button">Let’s talk <ArrowUpRight size={18}/></a>
        <button ref={menuButton} className="menu-toggle icon-button" aria-label={menu ? 'Close menu' : 'Open menu'}
          aria-expanded={menu} aria-controls="main-nav" onClick={() => setMenu(!menu)}>
          {menu ? <X/> : <Menu/>}
        </button>
      </div>
    </div>
  </header>
}

function Hero() {
  const [resume, setResume] = useState(false)
  return <section className="hero" id="home" aria-labelledby="hero-title">
    <div className="container hero-inner">
      <div className="intro">
        {profile.invitation && <p className="status"><i/>{profile.invitation}</p>}
        <h1 id="hero-title" aria-label={'Hi, I’m ' + profile.name + '.'}>
          Hi, I’m <span>{profile.firstName}.</span>
        </h1>
        <p className="role">{profile.role}</p>
        <p className="description">{profile.introduction}</p>
        <div className="hero-actions">
          <a href="#projects" className="button primary">View projects <ArrowDown size={19}/></a>
          <button onClick={() => setResume(true)} className="button secondary"><FileText size={18}/> View résumé</button>
        </div>
        {(profile.github || profile.linkedin) && <div className="socials">
          {profile.github && <a href={profile.github} aria-label="GitHub" target="_blank" rel="noreferrer"><FaGithub/></a>}
          {profile.linkedin && <a href={profile.linkedin} aria-label="LinkedIn" target="_blank" rel="noreferrer"><FaLinkedin/></a>}
          <a href={'mailto:' + profile.email} aria-label="Email Aditya"><Mail size={23}/></a>
        </div>}
        {resume && <Resume onClose={() => setResume(false)}/>}
      </div>
      <StackArt />
    </div>
  </section>
}

function TechStack() {
  return <div className="tech-band">
    <div className="container tech-row">
      <h2>Tech stack</h2>
      <ul>
        {tech.map(({ name, icon: Icon, color }) => <li key={name}>
          <Icon aria-hidden="true" color={color} data-logo={name}/>{name}
        </li>)}
      </ul>
    </div>
  </div>
}

function About() {
  return <section id="about" className="section about" aria-labelledby="about-title">
    <div className="container split">
      <div>
        <p className="eyebrow">About me</p>
        <h2 id="about-title">{profile.name}<span>.</span></h2>
        <p className="body-text">{profile.about}</p>
        <p className="body-text">{profile.aboutMore}</p>
        <div className="education">
          <GraduationCap size={25}/>
          <div><strong>{profile.education.institute}</strong>
            <p>{profile.education.course}</p>
            <p>{profile.education.dates} · GPA {profile.education.gpa}</p>
          </div>
        </div>
      </div>
      <div className="code-window">
        <div className="code-bar"><i/><i/><i/><span>profile.ts</span></div>
        <pre><code><b>const</b> developer = {'{'}{'\n'}
          {'  '}name: <em>'{profile.name}'</em>,{'\n'}
          {'  '}role: <em>'{profile.role}'</em>,{'\n'}
          {'  '}frontend: [<em>'React'</em>, <em>'TypeScript'</em>],{'\n'}
          {'  '}backend: [<em>'Node.js'</em>, <em>'Express'</em>],{'\n'}
          {'  '}database: <em>'MongoDB'</em>{'\n'}
          {'}'}</code></pre>
      </div>
    </div>
  </section>
}

export function App() {
  return <>
    <a href="#home" className="skip">Skip to content</a>
    <Header />
    <main>
      <Hero/>
      <TechStack/>
      <Projects/>
      <Experience/>
      <Skills/>
      <About/>
      <Contact/>
    </main>
    <footer><div className="container">
      <p>© {new Date().getFullYear()} {profile.name}</p>
      <a href="#home">Back to top <ArrowUp size={16}/></a>
    </div></footer>
  </>
}
