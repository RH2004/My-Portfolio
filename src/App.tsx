import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowDownRight, ArrowLeft, ArrowUpRight, AtSign, Github, Linkedin, Menu, X } from 'lucide-react'
import { Link, NavLink, Route, Routes, useLocation, useParams } from 'react-router-dom'
import { experience, projects, writing } from './data'

const email = 'redaheddad2004@gmail.com'
const github = 'https://github.com/RH2004'
const linkedin = 'https://www.linkedin.com/in/reda-heddad-7bb686258/'

function usePageTop() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'instant' }) }, [pathname])
}

function Header() {
  const [open, setOpen] = useState(false)
  const location = useLocation()
  useEffect(() => setOpen(false), [location.pathname])
  const links = [['Work', '/work'], ['Research', '/research'], ['Writing', '/writing'], ['About', '/about']]
  return <header className="site-header">
    <Link className="wordmark" to="/" aria-label="Reda Heddad, home"><span>RH</span><i>·</i></Link>
    <nav className="desktop-nav" aria-label="Main navigation">
      {links.map(([label, href]) => <NavLink key={href} to={href} className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>{label}</NavLink>)}
    </nav>
    <a className="header-contact" href={`mailto:${email}`}>Let’s talk <ArrowUpRight size={14} /></a>
    <button className="mobile-toggle" onClick={() => setOpen(v => !v)} aria-label={open ? 'Close menu' : 'Open menu'}>{open ? <X /> : <Menu />}</button>
    <AnimatePresence>{open && <motion.nav className="mobile-nav" initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} aria-label="Mobile navigation">
      {links.map(([label, href]) => <NavLink key={href} to={href}>{label}<ArrowUpRight size={16} /></NavLink>)}
      <a href={`mailto:${email}`}>Contact <ArrowUpRight size={16} /></a>
    </motion.nav>}</AnimatePresence>
  </header>
}

function Footer() {
  return <footer className="footer">
    <div className="footer-top"><span className="eyebrow">HAVE A GOOD PROBLEM?</span><a href={`mailto:${email}`} className="footer-cta">Let’s make it<br/><em>interesting.</em><ArrowUpRight size={32}/></a></div>
    <div className="footer-bottom"><span>© {new Date().getFullYear()} Reda Heddad</span><span>Built with intent, not templates.</span><div className="socials"><a href={github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={16}/></a><a href={linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={16}/></a><a href={`mailto:${email}`} aria-label="Email"><AtSign size={16}/></a></div></div>
  </footer>
}

function ProjectRow({ project, index }: { project: typeof projects[number], index: number }) {
  return <motion.div layoutId={`project-${project.id}`} className="project-row" initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .2 }} transition={{ delay: index * .06, duration: .55 }}>
    <span className="project-number">{project.number}</span>
    <Link to={project.href} className="project-main" aria-label={`Read ${project.title}`}>
      <span className="project-category">{project.category} <span>·</span> {project.year}</span>
      <span className="project-title">{project.title}</span>
      <span className="project-summary">{project.summary}</span>
    </Link>
    <Link to={project.href} className="project-arrow" aria-label={`Open ${project.title}`}><ArrowUpRight size={21}/></Link>
  </motion.div>
}

function Home() {
  return <main>
    <section className="hero page-wrap">
      <div className="hero-meta"><span className="eyebrow">SOFTWARE ENGINEER / EMPIRICAL RESEARCHER</span><span className="availability"><i/> Casablanca · Working worldwide</span></div>
      <h1>Making intelligent<br/>systems <em>make sense.</em></h1>
      <div className="hero-bottom">
        <p className="hero-intro">I’m Reda, a software engineer interested in the systems beneath the interface: reliable infrastructure, applied AI, and the careful work of turning research into something that holds up.</p>
        <a href="#selected-work" className="scroll-cue"><span>SCROLL TO EXPLORE</span><ArrowDownRight size={19}/></a>
      </div>
      <div className="hero-art" aria-label="Abstract diagram of interconnected system layers">
        <div className="art-caption">A SYSTEMS-LEVEL VIEW <span>FIG. 01</span></div>
        <svg viewBox="0 0 1100 300" role="img" aria-labelledby="art-title">
          <title id="art-title">A connected system diagram with interface, logic, and infrastructure layers</title>
          <defs><linearGradient id="lineFade" x1="0" x2="1"><stop stopColor="#b9b5a9" stopOpacity=".12"/><stop offset=".5" stopColor="#58745f"/><stop offset="1" stopColor="#b9b5a9" stopOpacity=".12"/></linearGradient></defs>
          <path d="M50 150 H1050 M180 45 V255 M550 25 V275 M920 45 V255" stroke="url(#lineFade)" strokeWidth="1" fill="none"/>
          <path d="M180 150 L550 70 L920 150 L550 230 Z" fill="none" stroke="#8a9a84" strokeWidth="1.2"/>
          <path d="M180 150 L550 150 L920 150 M550 70 V230" stroke="#8a9a84" strokeWidth="1" strokeDasharray="3 7" fill="none"/>
          {[[180,150],[550,70],[920,150],[550,230],[550,150]].map(([cx,cy],i)=><g key={i}><circle cx={cx} cy={cy} r={i===4?17:10} fill="#f3f1eb" stroke="#45664f" strokeWidth="1.5"/><circle cx={cx} cy={cy} r="3" fill="#45664f"/></g>)}
          <g fill="#79786e" fontSize="10" fontFamily="DM Mono, monospace" letterSpacing="2"><text x="180" y="119" textAnchor="middle">INTERFACE</text><text x="550" y="39" textAnchor="middle">REASONING</text><text x="920" y="119" textAnchor="middle">INFRASTRUCTURE</text><text x="550" y="267" textAnchor="middle">EVIDENCE</text><text x="550" y="185" textAnchor="middle">SYSTEM</text></g>
          <circle r="4" fill="#45664f"><animateMotion dur="7s" repeatCount="indefinite" path="M180 150 L550 70 L920 150 L550 230 Z"/></circle>
        </svg>
      </div>
    </section>

    <section className="intro-strip page-wrap">
      <span className="eyebrow">01 / THE THROUGH-LINE</span>
      <p>Curiosity is the starting point.<br/><em>Reliability is the standard.</em></p>
      <span className="strip-note">I move between building products and asking harder questions about how software behaves.</span>
    </section>

    <section className="work-section page-wrap" id="selected-work">
      <div className="section-heading"><div><span className="eyebrow">02 / SELECTED WORK</span><h2>Things made<br/><em>to hold up.</em></h2></div><Link to="/work" className="text-link">All projects <ArrowUpRight size={15}/></Link></div>
      <div className="project-list">{projects.map((project, i) => <ProjectRow key={project.id} project={project} index={i}/>)}</div>
    </section>

    <section className="research-band">
      <div className="page-wrap research-band-inner">
        <span className="eyebrow">03 / RESEARCH NOTES</span>
        <div><h2>Less hand-waving.<br/><em>More evidence.</em></h2><p>My research interests sit around agent reliability, applied machine learning, and the practical boundaries between promising ideas and dependable systems.</p><Link to="/research" className="text-link light-link">Explore research <ArrowUpRight size={15}/></Link></div>
        <span className="band-index">R—01</span>
      </div>
    </section>

    <section className="writing-feature page-wrap">
      <span className="eyebrow">04 / FROM THE NOTEBOOK</span>
      <div className="writing-feature-body"><span className="writing-kicker">{writing.publication} <i/> {writing.date}</span><a href={writing.href} target="_blank" rel="noreferrer" className="writing-title">{writing.title}<ArrowUpRight size={23}/></a><p>{writing.subtitle}</p></div>
    </section>
  </main>
}

function WorkIndex() {
  return <main className="page-wrap inner-page">
    <div className="page-intro"><span className="eyebrow">SELECTED WORK / 2025—26</span><h1>Build, test,<br/><em>understand.</em></h1><p>A selection of engineering and research projects. Each one starts with a question about how a system should behave, then follows it into implementation.</p></div>
    <div className="project-list full-list">{projects.map((p,i)=><ProjectRow key={p.id} project={p} index={i}/>)}</div>
    <div className="index-footnote">A note on scope: some work is collaborative or private. Project pages distinguish public artefacts from high-level summaries.</div>
  </main>
}


function ExplodedView({ project }: { project: typeof projects[number] }) {
  return <div className="exploded-view" aria-label="An exploded view of the system layers">
    <div className="exploded-caption"><span className="eyebrow">SYSTEM ANATOMY</span><span className="eyebrow">FIG. {project.number}</span></div>
    <svg viewBox="0 0 900 250" role="img" aria-labelledby="layers-title">
      <title id="layers-title">Three separated layers of a software system</title>
      <g fill="none" stroke="#9b9d90" strokeWidth="1">
        <path d="M110 64 L450 20 L790 64 L450 108 Z" fill="#e9e7de" stroke="#8b9885"/>
        <path d="M110 124 L450 80 L790 124 L450 168 Z" fill="#dedfd5" stroke="#8b9885"/>
        <path d="M110 184 L450 140 L790 184 L450 228 Z" fill="#d2d6cb" stroke="#8b9885"/>
        <path d="M450 108V80 M450 168V140" strokeDasharray="3 6"/>
      </g>
      <motion.g initial={{ y: -16, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: .65, delay: .12 }}>
        <path d="M110 64 L450 20 L790 64 L450 108 Z" fill="#f3f1eb" stroke="#45664f" strokeWidth="1.3"/>
        <text x="450" y="62" textAnchor="middle" fill="#30372f" fontSize="11" fontFamily="DM Mono, monospace" letterSpacing="2">APPLICATION</text>
      </motion.g>
      <motion.g initial={{ y: 13, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: .65, delay: .25 }}>
        <path d="M110 124 L450 80 L790 124 L450 168 Z" fill="#e8e8df" stroke="#7d8b78" strokeWidth="1.3"/>
        <text x="450" y="122" textAnchor="middle" fill="#30372f" fontSize="11" fontFamily="DM Mono, monospace" letterSpacing="2">LOGIC & ORCHESTRATION</text>
      </motion.g>
      <motion.g initial={{ y: 25, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: .65, delay: .38 }}>
        <path d="M110 184 L450 140 L790 184 L450 228 Z" fill="#dce1d7" stroke="#45664f" strokeWidth="1.3"/>
        <text x="450" y="182" textAnchor="middle" fill="#30372f" fontSize="11" fontFamily="DM Mono, monospace" letterSpacing="2">DATA & INFRASTRUCTURE</text>
      </motion.g>
    </svg>
    <p>Separate concerns. Explicit boundaries. One coherent system.</p>
  </div>
}

function ProjectDetail() {
  const { id } = useParams()
  const project = projects.find(p => p.id === id)
  if (!project) return <NotFound/>
  return <main className="page-wrap detail-page">
    <Link to="/work" className="back-link"><ArrowLeft size={15}/> All work</Link>
    <motion.div layoutId={`project-${project.id}`} className="detail-head"><span className="eyebrow">{project.category} / {project.year}</span><h1>{project.title}</h1><p>{project.summary}</p></motion.div>
    <div className="detail-rule"><span>PROJECT {project.number}</span><span>{project.stack.join(' / ')}</span></div>
    <ExplodedView project={project}/>
    <section className="detail-content"><div className="detail-label">OVERVIEW</div><div><p className="detail-lede">{project.detail}</p><h2>What the work involved</h2><ul className="detail-points">{project.points.map(point=><li key={point}>{point}</li>)}</ul>{project.note && <p className="detail-note">{project.note}</p>}{project.external && <a className="detail-external" href={project.external} target="_blank" rel="noreferrer">Explore the repository <ArrowUpRight size={16}/></a>}</div></section>
    <div className="next-project"><span className="eyebrow">KEEP EXPLORING</span>{projects[(projects.findIndex(p=>p.id===id)+1)%projects.length] && <Link to={projects[(projects.findIndex(p=>p.id===id)+1)%projects.length].href}>{projects[(projects.findIndex(p=>p.id===id)+1)%projects.length].title}<ArrowUpRight size={19}/></Link>}</div>
  </main>
}

function Research() {
  return <main className="page-wrap inner-page">
    <div className="page-intro"><span className="eyebrow">RESEARCH / QUESTIONS BEFORE CLAIMS</span><h1>Curiosity,<br/><em>with controls.</em></h1><p>I’m drawn to research that meets implementation: ideas that can be made precise, tested against evidence, and understood with their limitations intact.</p></div>
    <div className="research-entry"><span className="entry-date">2026 · AI SAFETY</span><div><h2>Runtime contracts for coding agents</h2><p>Investigating whether executable runtime constraints can improve the reliability of coding agents beyond prompt-level instructions. The work combines a reproducible protocol, explicit violation checks, and paired experimental runs.</p><div className="research-metric"><strong>104</strong><span>paired runs in the reported evaluation</span><strong>0</strong><span>oracle-detected violations in the enforced condition</span></div><p className="small-note">These findings are bounded to the evaluated tasks and setup. They should not be read as a general safety guarantee.</p><a href="https://arxiv.org/abs/2611.19549" target="_blank" rel="noreferrer" className="text-link">Read the paper <ArrowUpRight size={15}/></a></div></div>
    <div className="research-entry"><span className="entry-date">2025–26 · QUANTUM ML</span><div><h2>Quantum-enhanced mixture of experts</h2><p>Collaborative exploration of interference-based routing in hybrid quantum-classical mixture-of-experts systems. The work asks how quantum mechanisms might shape expert selection, with experiments designed to examine behaviour rather than assume an advantage.</p><a href="https://github.com/RH2004/QMoE" target="_blank" rel="noreferrer" className="text-link">Explore the research <ArrowUpRight size={15}/></a></div></div>
    <div className="research-principle"><span className="eyebrow">A WORKING PRINCIPLE</span><p>Interesting results deserve careful boundaries. A useful experiment says not only what happened, but also what it cannot yet tell us.</p></div>
  </main>
}

function Writing() {
  return <main className="page-wrap inner-page">
    <div className="page-intro"><span className="eyebrow">WRITING / BEYOND THE ABSTRACTION</span><h1>Engineering,<br/><em>explained.</em></h1><p>Notes on the decisions, trade-offs, and failure modes behind the software we rely on. Written to clarify my own thinking and share what I learn along the way.</p></div>
    <a className="article-row" href={writing.href} target="_blank" rel="noreferrer"><span className="entry-date">DEC 2026 / DISTRIBUTED SYSTEMS</span><div><span className="article-publication">{writing.publication}</span><h2>{writing.title}</h2><p>{writing.subtitle}</p></div><ArrowUpRight className="article-arrow"/></a>
    <div className="writing-note"><span className="eyebrow">THE INTENT</span><p>Technical writing as a form of engineering practice: make the implicit explicit, explain the failure path, and leave the reader with something they can use.</p></div>
  </main>
}

function About() {
  return <main className="page-wrap inner-page about-page">
    <div className="page-intro"><span className="eyebrow">A LITTLE CONTEXT / REDA HEDDAD</span><h1>Engineer by craft.<br/><em>Researcher by instinct.</em></h1><p>I’m a computer science graduate from Al Akhawayn University, with a focus in Big Data Analysis and a minor in Business Administration. I graduated summa cum laude in June 2026.</p></div>
    <section className="about-columns"><div><span className="eyebrow">HOW I THINK</span></div><div><p className="about-lede">I like work that sits between abstraction and reality: where a clean idea has to survive messy data, imperfect infrastructure, ambiguous requirements, and the expectations of actual people.</p><p>That perspective has taken me from building data-intensive academic tools to studying runtime controls for coding agents, and from backend reliability to writing about the engineering choices in between.</p><p>I value clear reasoning, measured claims, and software that behaves predictably when conditions stop being ideal.</p></div></section>
    <section className="experience-section"><span className="eyebrow">EXPERIENCE / A FEW CHAPTERS</span>{experience.map(item=><div className="experience-row" key={item.company}><span>{item.date}</span><div><h3>{item.role}</h3><strong>{item.company}</strong><p>{item.description}</p></div></div>)}</section>
    <section className="education-line"><span className="eyebrow">EDUCATION</span><div><h3>Al Akhawayn University</h3><p>BSc Computer Science · Big Data Analysis specialization · Business Administration minor</p><p>Summa Cum Laude · June 2026</p><p className="education-extra">Exchange semester · University of Helsinki · Spring 2025</p></div></section>
  </main>
}

function NotFound() {
  return <main className="page-wrap not-found"><span className="eyebrow">404 / WRONG TURN</span><h1>This page<br/><em>isn't here.</em></h1><Link to="/" className="text-link"><ArrowLeft size={15}/> Back home</Link></main>
}

function App() {
  usePageTop()
  return <><Header/><AnimatePresence mode="wait"><motion.div key={useLocation().pathname} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -5 }} transition={{ duration: .28 }}><Routes><Route path="/" element={<Home/>}/><Route path="/work" element={<WorkIndex/>}/><Route path="/work/:id" element={<ProjectDetail/>}/><Route path="/research" element={<Research/>}/><Route path="/writing" element={<Writing/>}/><Route path="/about" element={<About/>}/><Route path="*" element={<NotFound/>}/></Routes></motion.div></AnimatePresence><Footer/></>
}

export default App
