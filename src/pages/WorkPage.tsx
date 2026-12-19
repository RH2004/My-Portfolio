import { Component, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { projects } from '../data'

function ProjectSketch({ index }: { index: number }) {
  const patterns = [
    <><path d="M20 70H90L125 35H205" /><path d="M125 35V105H205" /><circle cx="90" cy="70" r="5"/><circle cx="125" cy="35" r="5"/><circle cx="125" cy="105" r="5"/><path d="M205 35l-9 -5m9 5l-9 5M205 105l-9 -5m9 5l-9 5"/></>,
    <><rect x="18" y="28" width="48" height="74" rx="2"/><path d="M66 65H103M103 65L145 35M103 65L145 95M145 35H205M145 95H205"/><circle cx="103" cy="65" r="5"/><circle cx="145" cy="35" r="4"/><circle cx="145" cy="95" r="4"/></>,
    <><circle cx="35" cy="65" r="13"/><path d="M48 65C80 65 82 28 116 28S151 65 180 65M48 65C80 65 82 102 116 102S151 65 180 65M180 65H210"/><circle cx="116" cy="28" r="5"/><circle cx="116" cy="102" r="5"/><circle cx="180" cy="65" r="5"/></>,
    <><rect x="18" y="42" width="46" height="46" rx="2"/><path d="M64 65H105H148H205M105 65V105H148V65M148 65V25H205"/><circle cx="105" cy="65" r="5"/><circle cx="148" cy="65" r="5"/><circle cx="148" cy="25" r="4"/></>
  ]
  return <svg className="work-sketch" viewBox="0 0 230 130" role="img" aria-label={['Runtime contract flow','Curriculum knowledge graph','Hybrid expert routing','Reliable message lifecycle'][index] || 'System architecture sketch'}>
    <g fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">{patterns[index % patterns.length]}</g>
  </svg>
}

class WorkPageBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() { return { failed: true } }
  render() {
    if (this.state.failed) return <main className="page-wrap inner-page"><h1>Work is temporarily unavailable.</h1><p>The rest of the portfolio is still available.</p><Link to="/">Return home</Link></main>
    return this.props.children
  }
}

function WorkPageContent() {
  return <main className="page-wrap inner-page work-page">
    <header className="page-heading work-page-heading">
      <span className="eyebrow">SELECTED WORK / 2025—26</span>
      <h1>Build. Test.<br/><em>Understand.</em></h1>
      <p>Research and engineering, presented as separate investigations. Each project has its own question, system, and set of constraints.</p>
    </header>
    <div className="work-page-list">
      {projects.map((project, index) => <article className="work-page-item" key={project.id}>
        <div className="work-page-number">{project.number}<span> / {project.year}</span></div>
        <div className="work-page-art"><ProjectSketch index={index}/></div>
        <div className="work-page-copy">
          <span className="eyebrow">{project.category}</span>
          <h2><Link to={project.href}>{project.title}<ArrowUpRight size={18}/></Link></h2>
          <p>{project.summary}</p>
          <div className="work-page-tags">{project.stack.map(tag => <span key={tag}>{tag}</span>)}</div>
          <Link className="work-page-open" to={project.href}>Explore project <ArrowUpRight size={14}/></Link>
        </div>
      </article>)}
    </div>
    <p className="work-page-note">Some work is collaborative or private. Project pages distinguish public artefacts from high-level summaries.</p>
  </main>
}

export default function WorkPage() {
  return <WorkPageBoundary><WorkPageContent/></WorkPageBoundary>
}
