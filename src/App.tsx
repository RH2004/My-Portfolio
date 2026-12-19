import { lazy, Suspense, useEffect, useId, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowLeft, ArrowUpRight, AtSign, Github, Linkedin, Menu, X } from 'lucide-react'
import { Link, NavLink, Route, Routes, useLocation, useParams } from 'react-router-dom'
import { experience, projects, writing } from './data'

const email = 'redaheddad2004@gmail.com'
const github = 'https://github.com/RH2004'
const linkedin = 'https://www.linkedin.com/in/reda-heddad-7bb686258/'
const WorkPage = lazy(() => import('./pages/WorkPage'))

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
    <Link className="wordmark" to="/" aria-label="Reda Heddad, home">reda<span>.</span></Link>
    <nav className="desktop-nav" aria-label="Main navigation">
      {links.map(([label, href]) => <NavLink key={href} to={href} className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>{label}</NavLink>)}
    </nav>
    <a className="header-contact" href={`mailto:${email}`}>Get in touch <ArrowUpRight size={14}/></a>
    <button className="mobile-toggle" onClick={() => setOpen(v => !v)} aria-label={open ? 'Close menu' : 'Open menu'}>{open ? <X/> : <Menu/>}</button>
    <AnimatePresence>{open && <motion.nav className="mobile-nav" initial={{opacity:0,y:-8}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-8}} aria-label="Mobile navigation">
      {links.map(([label,href]) => <NavLink key={href} to={href}>{label}<ArrowUpRight size={16}/></NavLink>)}
      <a href={`mailto:${email}`}>Contact <ArrowUpRight size={16}/></a>
    </motion.nav>}</AnimatePresence>
  </header>
}

function FolioMark({ className = '' }: { className?: string }) {
  const reduce = useReducedMotion()
  return <svg className={className} viewBox="0 0 620 430" role="img" aria-labelledby="folio-title">
    <title id="folio-title">A generative branching line drawing, like a route being explored</title>
    <defs>
      <linearGradient id="branch-ink" x1="0" y1="1" x2="1" y2="0"><stop stopColor="#9a5d43"/><stop offset=".52" stopColor="#506b59"/><stop offset="1" stopColor="#263d32"/></linearGradient>
    </defs>
    <g fill="none" stroke="url(#branch-ink)" strokeLinecap="round" strokeLinejoin="round">
      <motion.path d="M44 376 C105 355 107 292 165 273 C215 257 213 201 263 180 C305 163 314 114 366 100 C414 87 438 45 500 36" strokeWidth="2.1" initial={reduce?false:{pathLength:0}} animate={{pathLength:1}} transition={{duration:1.8,ease:'easeInOut'}}/>
      <motion.path d="M165 273 C139 229 108 219 84 181 C65 151 78 118 55 89 M263 180 C238 142 246 103 222 69 C207 47 185 39 176 17 M366 100 C350 65 365 39 351 14 M500 36 C530 63 552 64 584 59" strokeWidth="1.5" initial={reduce?false:{pathLength:0}} animate={{pathLength:1}} transition={{duration:1.35,delay:.35,ease:'easeInOut'}}/>
      <motion.path d="M165 273 C203 292 224 322 226 362 C228 386 248 401 273 411 M263 180 C296 203 341 211 366 246 C385 273 379 308 410 328 M366 100 C407 120 435 145 445 181 C454 214 485 224 520 232 M84 181 C112 171 137 148 144 119 M222 69 C249 82 277 76 296 55 M351 14 C326 37 309 46 296 55 M584 59 C572 93 581 119 603 139" strokeWidth="1.2" initial={reduce?false:{pathLength:0}} animate={{pathLength:1}} transition={{duration:1.4,delay:.7,ease:'easeInOut'}}/>
      <path d="M44 376 C88 393 116 401 142 418 M445 181 C427 166 411 159 394 157 M410 328 C446 343 463 371 461 404 M520 232 C550 214 568 191 574 164" strokeWidth="1" opacity=".55"/>
    </g>
    <g fill="#f2eee4" stroke="#506b59" strokeWidth="1.4">
      <circle cx="44" cy="376" r="4"/><circle cx="165" cy="273" r="4"/><circle cx="263" cy="180" r="4"/><circle cx="366" cy="100" r="4"/><circle cx="500" cy="36" r="4"/>
      <circle cx="84" cy="181" r="2.8"/><circle cx="222" cy="69" r="2.8"/><circle cx="445" cy="181" r="2.8"/><circle cx="410" cy="328" r="2.8"/><circle cx="520" cy="232" r="2.8"/><circle cx="273" cy="411" r="2.8"/><circle cx="603" cy="139" r="2.8"/>
    </g>
    <g fill="none" stroke="#506b59" strokeOpacity=".25"><circle cx="44" cy="376" r="9"/><circle cx="165" cy="273" r="9"/><circle cx="263" cy="180" r="9"/><circle cx="366" cy="100" r="9"/><circle cx="500" cy="36" r="9"/></g>
    <g className="drawing-notes" fill="currentColor"><text x="35" y="408">01 / TRACE</text><text x="467" y="20">FIG. A</text><text x="498" y="270">OPEN ENDS</text></g>
  </svg>
}

function Footer() {
  return <footer className="footer">
    <div className="footer-main"><div><span className="eyebrow">A GOOD QUESTION IS A GOOD START</span><h2>Have something<br/><em>worth figuring out?</em></h2></div><a href={`mailto:${email}`} className="footer-link">Let’s talk <ArrowUpRight size={19}/></a></div>
    <div className="footer-bottom"><span>© {new Date().getFullYear()} Reda Heddad</span><span>Made with curiosity and care.</span><div className="socials"><a href={github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={16}/></a><a href={linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={16}/></a><a href={`mailto:${email}`} aria-label="Email"><AtSign size={16}/></a></div></div>
  </footer>
}

function FlowNode({ x, y, w, h, title, detail, active = false }: { x: number; y: number; w: number; h: number; title: string; detail?: string; active?: boolean }) {
  return <g>
    <motion.rect x={x} y={y} width={w} height={h} rx="7" fill="var(--diagram-node)" stroke={active ? "var(--rust)" : "var(--green)"} strokeWidth={active ? 2 : 1.35} initial={{opacity:0,scale:.94}} whileInView={{opacity:1,scale:1}} viewport={{once:true}} transition={{duration:.45}} />
    <text x={x+w/2} y={y+h/2-(detail?3:0)} textAnchor="middle" className="diagram-title">{title}</text>
    {detail && <text x={x+w/2} y={y+h/2+13} textAnchor="middle" className="diagram-detail">{detail}</text>}
  </g>
}

function FlowLine({ d, delay = 0, color = "var(--green)" }: { d: string; delay?: number; color?: string }) {
  return <g>
    <motion.path d={d} fill="none" stroke={color} strokeWidth="1.7" strokeLinecap="round" initial={{pathLength:0,opacity:.35}} whileInView={{pathLength:1,opacity:1}} viewport={{once:true}} transition={{duration:.9,delay,ease:"easeInOut"}} />
  </g>
}

function ProjectArtwork({ id }: { id: string }) {
  const label = id === "runtime-contracts" ? "Agent execution is checked by runtime contracts before an action is allowed or blocked." : id === "compas" ? "Curriculum documents are extracted into structured course and skill relationships, then used by an advisory interface." : id === "qmoe" ? "A hybrid mixture of experts routes an input through candidate expert pathways and combines their outputs." : "A message moves through publish, consume, acknowledgement, retry, and dead-letter handling.";
  return <svg className={`project-system-svg artwork-${id}`} viewBox="0 0 720 300" role="img" aria-label={label}>
    <defs><marker id={`arrow-${id}`} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="var(--green)"/></marker></defs>
    {id === "runtime-contracts" && <>
      <text x="42" y="45" className="diagram-overline">EXECUTION PIPELINE</text>
      <FlowLine d="M178 150H270" delay={.1}/><FlowLine d="M450 150H542" delay={.45}/>
      <FlowNode x={38} y={105} w={140} h={90} title="Agent" detail="tool / code action"/>
      <FlowNode x={270} y={83} w={180} h={134} title="Runtime monitor" detail="contracts · invariants" active/>
      <FlowNode x={542} y={105} w={140} h={90} title="Decision" detail="allow / block"/>
      <motion.path d="M360 218V250H112V198" fill="none" stroke="var(--rust)" strokeDasharray="5 5" strokeWidth="1.5" initial={{pathLength:0}} whileInView={{pathLength:1}} viewport={{once:true}} transition={{duration:1,delay:.8}}/>
      <text x="235" y="270" className="diagram-detail">VIOLATION → ENFORCEMENT / RECOVERY</text>
      
    </>}
    {id === "compas" && <>
      <text x="40" y="45" className="diagram-overline">DOCUMENT-TO-ADVISORY PIPELINE</text>
      <FlowLine d="M170 150H220" delay={.1}/><FlowLine d="M365 150H415" delay={.35}/><FlowLine d="M560 150H610" delay={.6}/>
      <FlowNode x={28} y={108} w={142} h={84} title="Documents" detail="PDF · curriculum"/>
      <FlowNode x={220} y={108} w={145} h={84} title="Extraction" detail="text · entities"/>
      <FlowNode x={415} y={108} w={145} h={84} title="Knowledge graph" detail="courses · skills" active/>
      <FlowNode x={610} y={108} w={82} h={84} title="Advice" detail="pathways"/>
      <g fill="none" stroke="var(--rust)" strokeWidth="1.4"><path d="M480 192V230H290V192" strokeDasharray="4 5"/></g>
      <text x="385" y="251" textAnchor="middle" className="diagram-detail">PREREQUISITES · SKILL RELATIONSHIPS · VALIDATION</text>
      
    </>}
    {id === "qmoe" && <>
      <text x="40" y="45" className="diagram-overline">HYBRID EXPERT ROUTING · RESEARCH CONCEPT</text>
      <FlowNode x={34} y={116} w={116} h={70} title="Input" detail="representation"/>
      <FlowNode x={250} y={65} w={138} h={70} title="Expert A" detail="classical path"/>
      <FlowNode x={250} y={174} w={138} h={70} title="Expert B" detail="quantum path" active/>
      <FlowNode x={500} y={65} w={138} h={70} title="Expert C" detail="specialist path"/>
      <FlowNode x={500} y={174} w={138} h={70} title="Expert D" detail="specialist path"/>
      <FlowLine d="M150 151C190 151 205 100 250 100" delay={.1}/><FlowLine d="M150 151C190 151 205 209 250 209" delay={.25}/>
      <FlowLine d="M388 100H500" delay={.4}/><FlowLine d="M388 209H500" delay={.55}/>
      <FlowLine d="M638 100C675 100 675 151 686 151" delay={.7}/><FlowLine d="M638 209C675 209 675 151 686 151" delay={.85}/>
      
      <text x="360" y="282" textAnchor="middle" className="diagram-detail">ROUTING / EXPERT OUTPUTS / MIXTURE</text>
    </>}
    {id === "reliable-processing" && <>
      <text x="40" y="45" className="diagram-overline">MESSAGE LIFECYCLE</text>
      <FlowLine d="M158 145H214" delay={.1}/><FlowLine d="M354 145H410" delay={.3}/><FlowLine d="M550 145H606" delay={.5}/>
      <FlowNode x={22} y={103} w={136} h={84} title="Publish" detail="persistent message"/>
      <FlowNode x={214} y={103} w={140} h={84} title="Consume" detail="idempotent handler"/>
      <FlowNode x={410} y={103} w={140} h={84} title="Retry" detail="backoff policy" active/>
      <FlowNode x={606} y={103} w={92} h={84} title="DLQ" detail="inspect"/>
      <motion.path d="M480 187V238H284V187" fill="none" stroke="var(--rust)" strokeWidth="1.5" strokeDasharray="5 5" initial={{pathLength:0}} whileInView={{pathLength:1}} viewport={{once:true}} transition={{duration:1,delay:.7}}/>
      <text x="380" y="262" textAnchor="middle" className="diagram-detail">FAILURE → RETRY → EXHAUSTED → DEAD LETTER</text>
      
    </>}
  </svg>
}
function ProjectRow({ project, index }: { project: typeof projects[number], index: number }) {
  return <motion.article className={`project-row project-${project.id}`} initial={{opacity:0,y:18}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.16}} transition={{duration:.55,delay:index*.04}}>
    <span className="project-index">{project.number}<span> / {project.year}</span></span>
    <Link to={project.href} className="project-visual-link" aria-label={`Explore ${project.title}`}><motion.div layoutId={`project-art-${project.id}`} className="project-visual"><ProjectArtwork id={project.id}/><span className="visual-open"><ArrowUpRight size={17}/></span></motion.div></Link>
    <div className="project-copy"><span className="eyebrow">{project.category}</span><Link to={project.href} className="project-title" aria-label={`Read ${project.title}`}><motion.span layoutId={`project-title-${project.id}`}>{project.title}</motion.span><ArrowUpRight size={18}/></Link><p>{project.summary}</p><div className="project-tags">{project.stack.map(tag=><span key={tag}>{tag}</span>)}</div></div>
  </motion.article>
}

function Home() {
  return <main>
    <section className="hero page-wrap">
      <div className="hero-grid hero-grid-human">
        <div className="hero-copy"><h1>Curious about<br/>what makes<br/><em>systems hold.</em></h1><p className="hero-intro">I’m Reda. I build dependable software and study the behaviour of intelligent systems, moving between engineering practice, applied AI, and empirical research.</p><div className="hero-actions"><Link to="/work" className="button-link">Explore selected work <ArrowUpRight size={16}/></Link><a href={`mailto:${email}`} className="quiet-link">Start a conversation</a></div></div>
        
      </div>
    </section>

    <section className="thesis-strip"><div className="page-wrap thesis-inner"><span className="eyebrow">THE THROUGH-LINE</span><p>Understand the system.<br/><em>Then make it better.</em></p><span className="thesis-note">From dependable infrastructure to agent behaviour, I’m interested in what happens when ideas meet real constraints.</span></div></section>

    <section className="work-section page-wrap" id="selected-work">
      <div className="section-heading"><div><span className="eyebrow">01 / SELECTED WORK</span><h2>Questions turned<br/><em>into working things.</em></h2></div><Link to="/work" className="text-link">All projects <ArrowUpRight size={15}/></Link></div>
      <div className="project-list">{projects.map((project,i)=><ProjectRow key={project.id} project={project} index={i}/>)}</div>
    </section>

    <section className="research-band"><div className="page-wrap research-inner"><div><span className="eyebrow">02 / RESEARCH</span><span className="research-mark">R—01</span></div><div className="research-content"><h2>Claims are easy.<br/><em>Evidence takes work.</em></h2><p>My research asks how intelligent systems behave under constraints, and how we can test those behaviours without overstating what the results prove.</p><Link to="/research" className="light-link">Research notes <ArrowUpRight size={15}/></Link></div><div className="research-graphic"><ResearchNetwork compact/></div></div></section>

    <section className="writing-feature page-wrap"><div className="writing-side"><span className="eyebrow">03 / FIELD NOTES</span><span className="writing-volume">BEYOND THE ABSTRACTION<br/>VOL. 01 — DEC 2026</span></div><div className="writing-main"><span className="writing-kicker">{writing.publication} <i/> {writing.date}</span><a href={writing.href} target="_blank" rel="noreferrer" className="writing-title">{writing.title}<ArrowUpRight size={20}/></a><p>{writing.subtitle}</p><a href={writing.href} target="_blank" rel="noreferrer" className="text-link">Read the article <ArrowUpRight size={14}/></a></div></section>
  </main>
}

function SystemDiagram({ id }: { id: string }) {
  return <motion.div layoutId={`project-art-${id}`} className={`system-diagram diagram-${id}`}><div className="diagram-heading"><span className="eyebrow">SYSTEM STUDY</span><span className="eyebrow">FIG. {projects.find(p=>p.id===id)?.number}</span></div><ProjectArtwork id={id}/><p>{id==='runtime-contracts'?'Agent action → runtime monitor → explicit enforcement.':id==='compas'?'Documents become structured relationships, then navigable academic guidance.':id==='qmoe'?'A research hypothesis about routing across hybrid expert pathways.':'Publish, consume, retry, acknowledge, and route failures deliberately.'}</p></motion.div>
}

function ProjectDetail() {
  const {id=''}=useParams()
  const project=projects.find(p=>p.id===id)
  if(!project) return <NotFound/>
  const index=projects.findIndex(p=>p.id===id)
  const next=projects[(index+1)%projects.length]
  return <main className="page-wrap detail-page"><Link to="/work" className="back-link"><ArrowLeft size={15}/> All work</Link>
    <div className="detail-head"><span className="eyebrow">{project.category} / {project.year}</span><motion.h1 layoutId={`project-title-${project.id}`}>{project.title}</motion.h1><p>{project.summary}</p></div>
    <div className="detail-meta"><span>PROJECT {project.number}</span><span>{project.stack.join(' · ')}</span></div>
    <SystemDiagram id={project.id}/>
    <section className="detail-body"><div className="detail-label"><span className="eyebrow">OVERVIEW</span><span>01 — 03</span></div><div><p className="detail-lede">{project.detail}</p><h2>What the work involved</h2><ul>{project.points.map(point=><li key={point}>{point}</li>)}</ul>{project.note&&<p className="detail-note">{project.note}</p>}{project.external&&<a className="text-link" href={project.external} target="_blank" rel="noreferrer">Explore the public repository <ArrowUpRight size={15}/></a>}</div></section>
    <div className="next-project"><span className="eyebrow">NEXT INVESTIGATION</span><Link to={next.href}>{next.title}<ArrowUpRight size={18}/></Link></div>
  </main>
}

function ResearchNetwork({ compact = false }: { compact?: boolean }) {
  const reduce = useReducedMotion()
  const gradientId = useId().replace(/:/g, '')
  const paths = [
    "M72 142C122 142 125 75 184 75S242 142 292 142",
    "M72 142C122 142 125 209 184 209S242 142 292 142",
    "M292 142C342 142 350 82 412 82",
    "M292 142C342 142 350 202 412 202"
  ]
  return <svg className={compact ? "research-network research-network-compact" : "research-network"} viewBox="0 0 480 280" role="img" aria-label="Research process branching from a question into experiments, evidence, and limitations">
    <defs><linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="0"><stop stopColor="var(--rust)"/><stop offset="1" stopColor="var(--green)"/></linearGradient></defs>
    <g fill="none" stroke="var(--line)" strokeWidth="1"><path d="M28 142H452" strokeDasharray="2 8"/><path d="M184 34V246M292 34V246" strokeDasharray="2 8" opacity=".65"/></g>
    {paths.map((d,i)=><motion.path key={d} d={d} fill="none" stroke={`url(#${gradientId})`} strokeWidth={i<2?2:1.5} strokeLinecap="round" initial={reduce?{pathLength:1,opacity:.8}:{pathLength:0,opacity:.25}} whileInView={{pathLength:1,opacity:1}} viewport={{once:true}} transition={{duration:1.25,delay:i*.16,ease:"easeInOut"}}/>)}
    <g fill="var(--paper)" stroke="var(--green)" strokeWidth="2"><circle cx="72" cy="142" r="8"/><circle cx="184" cy="75" r="7"/><circle cx="184" cy="209" r="7"/><circle cx="292" cy="142" r="9"/><circle cx="412" cy="82" r="7"/><circle cx="412" cy="202" r="7"/></g>
    <g fill="var(--muted)" fontFamily="var(--mono)" fontSize="9" letterSpacing="1.1"><text x="48" y="174">QUESTION</text><text x="157" y="52">TEST A</text><text x="157" y="237">TEST B</text><text x="267" y="119">EVIDENCE</text><text x="385" y="58">RESULT</text><text x="382" y="228">LIMITS</text></g>
    {!reduce && <motion.circle r="4.5" fill="var(--rust)" initial={{cx:72,cy:142}} animate={{cx:[72,184,292,412],cy:[142,75,142,82]}} transition={{duration:5.5,repeat:Infinity,ease:"easeInOut",repeatDelay:.5}}/>}
    {!compact && <g fill="var(--muted)" fontFamily="var(--mono)" fontSize="8"><text x="28" y="266">A QUESTION BECOMES A TESTABLE CLAIM</text><text x="345" y="266">FIG. 01</text></g>}
  </svg>
}

function Research() {
  return <main className="page-wrap inner-page"><div className="page-heading"><span className="eyebrow">RESEARCH / QUESTIONS BEFORE CLAIMS</span><h1>Curiosity,<br/><em>with controls.</em></h1><p>Research is where an interesting intuition has to become a precise question, a testable method, and a result with honest boundaries.</p></div>
    <article className="research-feature"><div className="research-feature-art"><ResearchNetwork/></div><div className="research-feature-copy"><span className="eyebrow">2026 / AI SAFETY</span><h2>Beyond Prompts</h2><p className="research-lede">Runtime contracts for coding agents.</p><p>Can executable constraints improve agent reliability beyond prompt-level instructions? This work tests runtime enforcement as an engineering control through a reproducible protocol, paired runs, and explicit violation checks.</p><div className="finding-line"><div><strong>104</strong><span>paired runs</span></div><div><strong>0</strong><span>oracle-detected violations in the enforced condition</span></div><div><strong>31 pp</strong><span>reduction in violating runs in the third study</span></div></div><p className="small-note">Bounded evidence from targeted tasks, a small fixture, and inexpensive models. Not a general safety guarantee.</p><div className="link-row"><a href="https://arxiv.org/abs/2611.19549" target="_blank" rel="noreferrer" className="text-link">Read the paper <ArrowUpRight size={14}/></a><a href="https://github.com/RH2004/Beyond-Prompts-Runtime-Contracts-for-Coding-Agents" target="_blank" rel="noreferrer" className="text-link">Repository <ArrowUpRight size={14}/></a></div></div></article>
    <article className="research-secondary"><span className="eyebrow">2025—26 / QUANTUM MACHINE LEARNING</span><div><h2>Quantum-Enhanced Mixture of Experts</h2><p>Collaborative exploration of interference-based routing in hybrid quantum-classical mixture-of-experts systems. The work investigates behaviour through experiments rather than assuming a quantum advantage.</p><a href="https://github.com/RH2004/QMoE" target="_blank" rel="noreferrer" className="text-link">Explore the research <ArrowUpRight size={14}/></a></div><ProjectArtwork id="qmoe"/></article>
    <div className="research-principle"><span className="eyebrow">A WORKING PRINCIPLE</span><p>An interesting result is only as useful as the boundaries around it.</p></div>
  </main>
}

function Writing() {
  return <main className="page-wrap inner-page"><div className="page-heading"><span className="eyebrow">WRITING / BEYOND THE ABSTRACTION</span><h1>Make the implicit<br/><em>explicit.</em></h1><p>Technical writing as a way to understand the decisions, trade-offs, and failure paths behind the software we rely on.</p></div>
    <a className="article-feature" href={writing.href} target="_blank" rel="noreferrer"><div className="article-index"><span className="eyebrow">FIELD NOTE 001</span><span>DECEMBER 2026</span></div><div><span className="article-publication">{writing.publication}</span><h2>{writing.title}</h2><p>{writing.subtitle}</p><span className="text-link">Read on Substack <ArrowUpRight size={14}/></span></div><ProjectArtwork id="reliable-processing"/></a>
  </main>
}

function About() {
  return <main className="page-wrap inner-page about-page"><div className="page-heading"><span className="eyebrow">A LITTLE CONTEXT / REDA HEDDAD</span><h1>Engineer by craft.<br/><em>Curious by nature.</em></h1><p>Computer science graduate, software engineer, and empirical researcher based in Morocco.</p></div>
    <section className="about-opening"><div className="about-aside"><span className="eyebrow">OUTSIDE THE JOB TITLE</span><span className="about-note">A practice of paying attention.</span></div><div><p className="about-lede">I like work that sits between abstraction and reality: where a clean idea has to survive messy data, imperfect infrastructure, ambiguous requirements, and the expectations of actual people.</p><p>That perspective has taken me from building data-intensive academic tools to studying runtime controls for coding agents, and from backend reliability to writing about the engineering choices in between.</p><p>I value clear reasoning, measured claims, and software that behaves predictably when conditions stop being ideal.</p></div></section>
    <section className="experience-section"><div className="section-label"><span className="eyebrow">EXPERIENCE</span><span className="eyebrow">SELECTED CHAPTERS</span></div>{experience.map(item=><div className="experience-row" key={item.company+item.role}><span>{item.date}</span><div><h3>{item.role}</h3><strong>{item.company}</strong><p>{item.description}</p></div></div>)}</section>
    <section className="education-line"><span className="eyebrow">EDUCATION</span><div><h3>Al Akhawayn University</h3><p>BSc Computer Science · Big Data Analysis specialization · Business Administration minor</p><p>Summa Cum Laude · June 2026</p><p className="education-extra">Exchange semester · University of Helsinki · Spring 2025</p></div></section>
  </main>
}

function NotFound() { return <main className="page-wrap not-found"><span className="eyebrow">404 / WRONG TURN</span><h1>This page<br/><em>isn’t here.</em></h1><Link to="/" className="text-link"><ArrowLeft size={15}/> Back home</Link></main> }

function App() {
  usePageTop()
  const location=useLocation()
  return <><Header/><AnimatePresence mode="wait"><motion.div key={location.pathname} initial={{opacity:0,y:8}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-5}} transition={{duration:.24}}><Routes><Route path="/" element={<Home/>}/><Route path="/work" element={<Suspense fallback={<main className="page-wrap inner-page"><p>Loading selected work…</p></main>}><WorkPage/></Suspense>}/><Route path="/work/:id" element={<ProjectDetail/>}/><Route path="/research" element={<Research/>}/><Route path="/writing" element={<Writing/>}/><Route path="/about" element={<About/>}/><Route path="*" element={<NotFound/>}/></Routes></motion.div></AnimatePresence><Footer/></>
}

export default App
