import { useState } from 'react'
import { ArrowUpRight, Check, ChevronLeft, ChevronRight, Cross, IndianRupee, Radio, TrendingUp } from 'lucide-react'
import { FaGithub } from 'react-icons/fa6'
import { projects, profile, type Project } from './profile'
import { Modal, Tags } from './Modal'

function HospitalCover() {
  return <>
    <div className="mini-heading"><Cross fill="currentColor"/> Appointments</div>
    <div className="calendar">
      <div><b>January</b><ChevronLeft/><ChevronRight/></div>
      <div className="week">
        {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((day, i) =>
          <span key={i}>{day}<b>{i + 12}</b></span>)}
      </div>
      <div className="slots"><span>09:00</span><span>10:30</span><span>11:00</span></div>
    </div>
    <div className="corner-badge"><Check strokeWidth={3}/></div>
  </>
}

function FinanceCover() {
  return <>
    <div className="mini-heading"><TrendingUp/> FinSaathi</div>
    <div className="chart">
      <b>Cash flow</b>
      <svg viewBox="0 0 260 100" fill="none">
        <defs><linearGradient id="chart-fill" x2="0" y2="1">
          <stop stopColor="#2ad7a0" stopOpacity=".42"/><stop offset="1" stopColor="#2ad7a0" stopOpacity="0"/>
        </linearGradient></defs>
        {[20, 50, 80].map(y => <path key={y} d={`M0 ${y}h260`} stroke="#deeae5" strokeDasharray="4"/>)}
        <path d="M0 82Q15 81 27 66T60 65T98 47T132 39T172 30T210 26T260 5V100H0Z" fill="url(#chart-fill)"/>
        <path d="M0 82Q15 81 27 66T60 65T98 47T132 39T172 30T210 26T260 5" stroke="#0da879" strokeWidth="3"/>
        <circle cx="172" cy="30" r="5" fill="#09ac73" stroke="white" strokeWidth="2"/>
      </svg>
    </div>
    <div className="corner-badge"><IndianRupee/></div>
  </>
}

function SignalCover() {
  return <>
    <div className="mini-heading"><Radio/> Signal monitor<i/></div>
    <div className="signal">
      <b>Vibration analysis</b>
      <svg viewBox="0 0 260 94" strokeLinecap="round">
        {Array.from({ length: 105 }, (_, i) => {
          const amp = 2 + Math.abs(Math.sin(i / 7) * Math.cos(i / 14) * (25 + Math.sin(i * 42) * 20))
          return <path key={i} d={`M${i * 2.5} ${47 - amp}v${amp * 2}`}
            stroke={i > 58 ? '#7adfff' : '#b39aff'} strokeWidth="1.65"/>
        })}
      </svg>
    </div>
    <div className="signal-key"><i/> Waveform <i/> Frequency</div>
  </>
}

const artwork = { hospital: <HospitalCover/>, finsaathi: <FinanceCover/>, maintenance: <SignalCover/> }

function Cover({ id }: { id: string }) {
  return <div className={'cover ' + id} aria-hidden="true">
    <div className="mini-app">{artwork[id as keyof typeof artwork]}</div>
  </div>
}

export function Projects() {
  const [selected, setSelected] = useState<Project | null>(null)
  return <section className="section projects" id="projects" aria-labelledby="projects-title">
    <div className="container">
      <p className="eyebrow">Selected work</p>
      <div className="section-header">
        <h2 id="projects-title">Featured projects<span>.</span></h2>
        <a href={profile.github + '?tab=repositories'} target="_blank" rel="noreferrer"><FaGithub/> View GitHub <ArrowUpRight size={17}/></a>
      </div>
      <div className="project-grid">
        {projects.map(project => <article className="project" key={project.id}>
          <Cover id={project.id}/>
          <div className="project-info">
            <h3><button onClick={() => setSelected(project)}>{project.title} <ArrowUpRight size={20}/></button></h3>
            <p className="detail">{project.summary}</p>
            <Tags values={project.tools.slice(0, 3)}/>
          </div>
        </article>)}
      </div>
    </div>
    {selected && <Modal onClose={() => setSelected(null)} kind="case-study">
      <Cover id={selected.id}/>
      <div className="project-details">
        <h2 id="dialog-title">{selected.title}</h2>
        <Tags values={selected.tools}/>
        {selected.details.map(text => <p key={text} className="detail">{text}</p>)}
        <a className="button primary" href={selected.source} target="_blank" rel="noreferrer">
          <FaGithub size={18}/> View on GitHub <ArrowUpRight size={16}/>
        </a>
      </div>
    </Modal>}
  </section>
}
