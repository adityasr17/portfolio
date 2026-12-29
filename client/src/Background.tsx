import { ArrowUpRight, BrainCircuit, Braces, Database, Layers, Monitor, Printer, ShieldCheck } from 'lucide-react'
import { SiCisco, SiMeta } from 'react-icons/si'
import { FcGoogle } from 'react-icons/fc'
import { certifications, experience, profile, projects, skills } from './profile'
import { Modal, Tags } from './Modal'

const logos = [
  <FcGoogle/>, <SiMeta color="#1682ff"/>, <SiCisco color="#009cce"/>, <strong className="ibm">IBM</strong>,
]
const icons = [Braces, Monitor, Database, ShieldCheck, Layers]

export function Experience() {
  return <section className="section experience" id="experience" aria-labelledby="experience-title">
    <div className="container">
      <p className="eyebrow">Career</p>
      <h2 id="experience-title">Work experience<span>.</span></h2>
      <div className="timeline">
        {experience.map((item, index) => <article key={item.company}>
          <div className="job-meta">
            <div className="job-icon">{index ? <ShieldCheck/> : <BrainCircuit/>}</div>
            <div><strong>{item.dates}</strong><p>{item.location}</p></div>
          </div>
          <div>
            <h3>{item.role}</h3>
            <p className="employer">{item.company}</p>
            {item.details.map(detail => <p className="detail" key={detail}>{detail}</p>)}
            <Tags values={item.tools}/>
          </div>
        </article>)}
      </div>
    </div>
  </section>
}

export function Skills() {
  return <section className="section skills" id="skills" aria-labelledby="skills-title">
    <div className="container">
      <p className="eyebrow">Toolkit</p>
      <h2 id="skills-title">Technical skills<span>.</span></h2>
      <div className="skill-list">
        {skills.map(({ group, list }, i) => {
          const Icon = icons[i]
          return <div className="skill-row" key={group}><h3><Icon size={20}/>{group}</h3><Tags values={list}/></div>
        })}
      </div>
      <h2 className="cert-title" id="certifications">Certifications<span>.</span></h2>
      <div className="cert-grid">
        {certifications.map(({ issuer, title, platform, url }, i) =>
          <a key={issuer} href={url} target="_blank" rel="noreferrer">
            <div className="cert-logo">{logos[i]}</div>
            <div><h3>{issuer} {title}</h3><p>{platform} · {issuer === 'Cisco' ? 'View course' : 'View credential'}</p></div>
            <ArrowUpRight size={19}/>
          </a>)}
      </div>
    </div>
  </section>
}

export function Resume({ onClose }: { onClose: () => void }) {
  const { education } = profile
  return <Modal onClose={onClose} kind="resume">
    <div className="resume-actions">
      <button className="button primary" onClick={() => window.print()}><Printer size={16}/> Print or save PDF</button>
    </div>
    <h2 id="dialog-title">{profile.name}</h2>
    <div className="resume-links">
      <a href={'mailto:' + profile.email}>{profile.email}</a>
      <a href={'tel:' + profile.phone.replaceAll(' ', '')}>{profile.phone}</a>
      <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
      <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
    </div>
    <h3>Experience</h3>
    {experience.map(job => <div key={job.company} className="entry">
      <strong>{job.role} · {job.company}</strong> <span>{job.dates}</span>
      <ul>{job.details.map(item => <li key={item}>{item}</li>)}</ul>
    </div>)}
    <h3>Education</h3>
    <div className="entry"><strong>{education.institute}</strong> <span>{education.dates}</span>
      <p>{education.course} · GPA {education.gpa} · {education.place}</p>
    </div>
    <h3>Projects</h3>
    {projects.map(project => <div key={project.id} className="entry">
      <strong><a href={project.source} target="_blank" rel="noreferrer">{project.title}</a></strong>
      <p>{project.summary}</p>
      <p className="project-tools">{project.tools.join(' · ')}</p>
    </div>)}
    <h3>Technical skills</h3>
    {skills.map(item => <p key={item.group}><strong>{item.group}</strong> · {item.list.join(', ')}</p>)}
    <h3>Certifications</h3>
    {certifications.map(item => <p key={item.issuer}>
      <a href={item.url} target="_blank" rel="noreferrer">{item.issuer} {item.title}</a> · {item.platform}
    </p>)}
  </Modal>
}
