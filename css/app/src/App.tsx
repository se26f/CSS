import { useEffect, useState } from 'react'
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, ChevronDown, Menu, Search, X } from 'lucide-react'
import SystemMap from './SystemMap'
import {
  designDecisions,
  incidentSteps,
  modelClarifications,
  requirements,
  team,
  workflows,
  type RequirementGroup,
} from './content'

const navItems = [
  { id: 'overview', label: 'Overview' },
  { id: 'workflows', label: 'Workflows' },
  { id: 'process', label: 'Process' },
  { id: 'requirements', label: 'Requirements' },
]

function Header() {
  const [active, setActive] = useState('overview')
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActive(entry.target.id)
      })
    }, { rootMargin: '-22% 0px -66% 0px', threshold: 0 })
    navItems.forEach(({ id }) => {
      const section = document.getElementById(id)
      if (section) observer.observe(section)
    })
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!menuOpen) return
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [menuOpen])

  return (
    <header className="site-header">
      <a className="brand" href="#top" aria-label="CSS project dossier home" onClick={() => setMenuOpen(false)}>
        <span className="brand__mark">G3</span>
        <span className="brand__text">CSS<span>PROJECT DOSSIER</span></span>
      </a>
      <nav className="desktop-nav" aria-label="Primary navigation">
        {navItems.map((item) => (
          <a key={item.id} href={`#${item.id}`} className={active === item.id ? 'is-active' : ''} aria-current={active === item.id ? 'location' : undefined}>
            {item.label}
          </a>
        ))}
      </nav>
      <a className="header-version" href="#team">V1.0 <span>04 DEC 2026</span></a>
      <button className="menu-toggle" type="button" aria-expanded={menuOpen} aria-controls="mobile-navigation" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} onClick={() => setMenuOpen((value) => !value)}>
        {menuOpen ? <X size={21} /> : <Menu size={21} />}
      </button>
      <nav id="mobile-navigation" className={`mobile-nav ${menuOpen ? 'is-open' : ''}`} aria-label="Mobile navigation" hidden={!menuOpen}>
        {navItems.map((item) => (
          <a key={item.id} href={`#${item.id}`} className={active === item.id ? 'is-active' : ''} onClick={() => setMenuOpen(false)}>
            <span>{item.label}</span><ArrowRight size={17} aria-hidden="true" />
          </a>
        ))}
      </nav>
    </header>
  )
}

function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="hero__grid page-shell">
        <div className="hero__copy">
          <p className="hero__eyebrow"><span className="status-dot" aria-hidden="true" /> GROUP 3 · ESTATE CLIENT · 2026</p>
          <h1 id="hero-title"><span>Community</span><span>Surveillance</span><span>System<span className="hero__full-stop">.</span></span></h1>
          <p className="hero__summary">An integrated operating model for community monitoring, estate response and controlled surveillance data.</p>
          <div className="hero__actions">
            <a className="button button--accent" href="#overview">Explore the dossier <ArrowDown size={18} aria-hidden="true" /></a>
            <a className="text-link text-link--light" href="#requirements">Jump to 25 requirements <ArrowRight size={17} aria-hidden="true" /></a>
          </div>
        </div>
        <SystemMap />
      </div>
      <div className="hero__stats page-shell" aria-label="Project at a glance">
        <div><strong>25</strong><span>Specified requirements</span></div>
        <div><strong>6</strong><span>Core workflows</span></div>
        <div><strong>7</strong><span>Actor groups</span></div>
        <div><strong>4</strong><span>Incident process lanes</span></div>
      </div>
    </section>
  )
}

function Overview() {
  return (
    <section className="section section--cream" id="overview" aria-labelledby="overview-title">
      <div className="page-shell">
        <div className="section-intro section-intro--split">
          <div><p className="mono-label">SYSTEM CONTEXT</p><h2 id="overview-title">One controlled operating picture for the estate.</h2></div>
          <div className="section-intro__body">
            <p>CSS connects community-area surveillance with the daily work of residents, patrol teams, property staff, security, maintenance and administrators.</p>
            <p>The design responds to ageing CCTV coverage, unreliable vehicle monitoring, fragmented surveillance data and unclear ownership of footage—without losing sight of privacy, retention and role-based access.</p>
          </div>
        </div>
        <div className="challenge-row" aria-label="Challenges addressed by CSS">
          <div><span>01 / COVERAGE</span><strong>Ageing or insufficient CCTV</strong></div>
          <div><span>02 / ACCESS</span><strong>Unreliable vehicle monitoring</strong></div>
          <div><span>03 / GOVERNANCE</span><strong>Unclear footage ownership</strong></div>
          <div><span>04 / RECORDS</span><strong>Fragmented operational data</strong></div>
        </div>
        <div className="objective-grid">
          <article>
            <p className="mono-label">SEE</p>
            <h3>Coverage where it matters.</h3>
            <p>Monitor community areas, parking lots, green belts, back alleys and designated vehicle access points through integrated CCTV and LPR.</p>
          </article>
          <article>
            <p className="mono-label">ACT</p>
            <h3>Operations that leave a record.</h3>
            <p>Digitise damage reports, QR patrol check-ins, inspection logs, resident communication and repair-order handling.</p>
          </article>
          <article>
            <p className="mono-label">GOVERN</p>
            <h3>Access with a clear purpose.</h3>
            <p>Centralise footage and records with authentication, role permissions, audit trails and approved retention and deletion arrangements.</p>
          </article>
        </div>
        <div className="scope-note">
          <span className="mono-label">SCOPE BOUNDARY</span>
          <p>Exact camera quantities and placement, storage capacity, retention duration, procurement costs and platform integrations remain subject to site survey and stakeholder approval.</p>
        </div>
      </div>
    </section>
  )
}

function Workflows() {
  const [activeId, setActiveId] = useState(workflows[0].id)
  const activeWorkflow = workflows.find((workflow) => workflow.id === activeId) ?? workflows[0]
  return (
    <section className="section section--white" id="workflows" aria-labelledby="workflows-title">
      <div className="page-shell">
        <div className="section-intro section-intro--split section-intro--compact">
          <div><p className="mono-label">SIX CORE WORKFLOWS</p><h2 id="workflows-title">From daily report to operational record.</h2></div>
          <p className="section-intro__body">Select a workflow to see how CSS moves information between residents, estate teams and the system.</p>
        </div>
        <div className="workflow-explorer">
          <div className="workflow-tabs" role="tablist" aria-label="Core workflows" aria-orientation="vertical">
            {workflows.map((workflow) => (
              <button key={workflow.id} type="button" role="tab" aria-selected={activeWorkflow.id === workflow.id} aria-controls="workflow-panel" className={activeWorkflow.id === workflow.id ? 'is-active' : ''} onClick={() => setActiveId(workflow.id)}>
                <span>{workflow.number}</span><strong>{workflow.shortTitle}</strong><ArrowRight size={17} aria-hidden="true" />
              </button>
            ))}
          </div>
          <div className="workflow-panel" id="workflow-panel" role="tabpanel" key={activeWorkflow.id}>
            <div className="workflow-panel__meta"><span>{activeWorkflow.req}</span><span>{activeWorkflow.actors}</span></div>
            <h3>{activeWorkflow.title}</h3>
            <p className="workflow-panel__summary">{activeWorkflow.summary}</p>
            <ol className="workflow-steps">
              {activeWorkflow.steps.map((step, index) => (
                <li key={step}><span>{String(index + 1).padStart(2, '0')}</span><p>{step}</p></li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  )
}

function IncidentProcess() {
  const [activeIndex, setActiveIndex] = useState(0)
  const activeStep = incidentSteps[activeIndex]
  return (
    <section className="section section--dark" id="process" aria-labelledby="process-title">
      <div className="page-shell">
        <div className="section-intro section-intro--split section-intro--compact">
          <div><p className="mono-label">ALARM & INCIDENT HANDLING</p><h2 id="process-title">A decision path across four lanes.</h2></div>
          <p className="section-intro__body">AI camera / CCTV, management, police and residents each own a distinct part of the response. Follow the valid-alarm path step by step.</p>
        </div>
        <div className="process-stepper" role="tablist" aria-label="Incident handling steps">
          {incidentSteps.map((step, index) => (
            <button key={step.id} type="button" role="tab" aria-selected={index === activeIndex} aria-controls="incident-panel" className={index === activeIndex ? 'is-active' : ''} onClick={() => setActiveIndex(index)}>
              <span>{String(index + 1).padStart(2, '0')}</span><strong>{step.title}</strong><small>{step.lane}</small>
            </button>
          ))}
        </div>
        <div className="incident-panel" id="incident-panel" role="tabpanel" key={activeStep.id}>
          <div className="incident-panel__index"><span>STEP</span><strong>{String(activeIndex + 1).padStart(2, '0')}</strong><small>/ {String(incidentSteps.length).padStart(2, '0')}</small></div>
          <div className="incident-panel__content">
            <p className="mono-label">{activeStep.lane} · {activeStep.req}</p>
            <h3>{activeStep.title}</h3>
            <p>{activeStep.description}</p>
            {activeStep.branch && <div className="branch-note"><span>DECISION</span>{activeStep.branch}</div>}
          </div>
          <div className="incident-panel__controls">
            <button type="button" onClick={() => setActiveIndex((index) => Math.max(0, index - 1))} disabled={activeIndex === 0} aria-label="Previous process step"><ArrowLeft size={20} /></button>
            <button type="button" onClick={() => setActiveIndex((index) => Math.min(incidentSteps.length - 1, index + 1))} disabled={activeIndex === incidentSteps.length - 1} aria-label="Next process step"><ArrowRight size={20} /></button>
          </div>
        </div>
      </div>
    </section>
  )
}

const requirementFilters: { id: 'all' | RequirementGroup; label: string }[] = [
  { id: 'all', label: 'All requirements' },
  { id: 'core', label: 'Core functions' },
  { id: 'quality', label: 'Quality attributes' },
  { id: 'alarm', label: 'Alarm & incident' },
]

function RequirementsBrowser() {
  const [filter, setFilter] = useState<'all' | RequirementGroup>('all')
  const [query, setQuery] = useState('')
  const [openId, setOpenId] = useState<string | null>(null)
  const normalizedQuery = query.trim().toLowerCase()
  const visibleRequirements = requirements.filter((requirement) => {
    const inGroup = filter === 'all' || requirement.group === filter
    const matchesQuery = !normalizedQuery || `${requirement.id} ${requirement.title} ${requirement.actor} ${requirement.description}`.toLowerCase().includes(normalizedQuery)
    return inGroup && matchesQuery
  })

  const clearFilters = () => {
    setFilter('all')
    setQuery('')
  }

  return (
    <section className="section section--cream" id="requirements" aria-labelledby="requirements-title">
      <div className="page-shell">
        <div className="section-intro section-intro--split section-intro--compact">
          <div><p className="mono-label">REQUIREMENTS BASELINE</p><h2 id="requirements-title">Twenty-five statements. One traceable scope.</h2></div>
          <p className="section-intro__body">Search by ID, role or topic, then expand a requirement to read its expected behaviour. Priorities for the supplementary alarm requirements remain subject to stakeholder review.</p>
        </div>
        <div className="requirements-toolbar">
          <div className="requirement-search">
            <Search size={19} aria-hidden="true" />
            <label className="sr-only" htmlFor="requirement-query">Search requirements</label>
            <input id="requirement-query" type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search ID, role or topic…" />
            {query && <button type="button" onClick={() => setQuery('')} aria-label="Clear requirement search"><X size={17} /></button>}
          </div>
          <div className="requirement-filters" aria-label="Filter requirements by group">
            {requirementFilters.map((item) => {
              const count = item.id === 'all' ? requirements.length : requirements.filter((requirement) => requirement.group === item.id).length
              return <button key={item.id} type="button" aria-pressed={filter === item.id} className={filter === item.id ? 'is-active' : ''} onClick={() => setFilter(item.id)}>{item.label}<span>{count}</span></button>
            })}
          </div>
        </div>
        <div className="requirements-count" aria-live="polite">Showing <strong>{visibleRequirements.length}</strong> of {requirements.length} requirements</div>
        <div className="requirements-list">
          {visibleRequirements.map((requirement) => {
            const isOpen = openId === requirement.id
            const badge = requirement.priority ?? (requirement.group === 'quality' ? 'QUALITY' : 'SUPPLEMENT')
            return (
              <article className={`requirement-row ${isOpen ? 'is-open' : ''}`} key={requirement.id}>
                <button type="button" className="requirement-row__trigger" aria-expanded={isOpen} aria-controls={`${requirement.id}-detail`} onClick={() => setOpenId(isOpen ? null : requirement.id)}>
                  <span className="requirement-row__id">{requirement.id}</span>
                  <strong>{requirement.title}</strong>
                  <span className={`requirement-badge requirement-badge--${badge.toLowerCase()}`}>{badge}</span>
                  <ChevronDown size={19} aria-hidden="true" />
                </button>
                <div className="requirement-row__detail" id={`${requirement.id}-detail`} hidden={!isOpen}>
                  <div><span className="mono-label">USER / OWNER</span><p>{requirement.actor}</p></div>
                  <div><span className="mono-label">EXPECTED SYSTEM BEHAVIOUR</span><p>{requirement.description}</p></div>
                </div>
              </article>
            )
          })}
          {visibleRequirements.length === 0 && (
            <div className="empty-state">
              <p className="mono-label">NO MATCHING REQUIREMENTS</p>
              <h3>Try a broader keyword or another category.</h3>
              <button className="button button--dark" type="button" onClick={clearFilters}>Clear filters</button>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

function Validation() {
  return (
    <section className="section section--dark validation" id="validation" aria-labelledby="validation-title">
      <div className="page-shell">
        <div className="section-intro section-intro--split section-intro--compact">
          <div><p className="mono-label">BEFORE IMPLEMENTATION</p><h2 id="validation-title">Decisions that still belong to stakeholders.</h2></div>
          <p className="section-intro__body">The specifications establish a coherent baseline while leaving site-specific, legal and operational choices visible for review.</p>
        </div>
        <div className="validation-grid">
          <div>
            <h3>Design decisions to confirm</h3>
            <ul>{designDecisions.map((decision) => <li key={decision}><span aria-hidden="true">→</span><p>{decision}</p></li>)}</ul>
          </div>
          <div>
            <h3>Model clarifications</h3>
            <ul>{modelClarifications.map((decision) => <li key={decision}><span aria-hidden="true">→</span><p>{decision}</p></li>)}</ul>
          </div>
        </div>
        <div className="privacy-principle">
          <span className="mono-label">NON-NEGOTIABLE PRINCIPLE</span>
          <p>CCTV belongs in approved public and common areas. Footage access, use, retention and deletion must follow documented policy.</p>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="site-footer" id="team">
      <div className="page-shell">
        <div className="footer-top">
          <div><p className="mono-label">ESTATE CLIENT · GROUP 3</p><h2>Community Surveillance System</h2><p>Requirements Specification<br />Version 1.0 · 04 December 2026</p></div>
          <a className="back-to-top" href="#top">Back to top <ArrowUp size={18} aria-hidden="true" /></a>
        </div>
        <div className="team-list" aria-label="Project team">
          {team.map((member) => <div key={member.name}><strong>{member.name}</strong><span>{member.role}</span></div>)}
        </div>
        <div className="footer-bottom"><span>CSS / PROJECT DOSSIER</span><span>Prepared for academic project presentation</span></div>
      </div>
    </footer>
  )
}

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Header />
      <main id="main-content">
        <Hero />
        <Overview />
        <Workflows />
        <IncidentProcess />
        <RequirementsBrowser />
        <Validation />
      </main>
      <Footer />
    </>
  )
}
