import { useEffect, useRef, useState } from 'react'
import { categories, projects } from './portfolio'
import './App.css'

function Icon({ name, size = 20 }) {
  const paths = {
    arrow: <><path d="M5 19 19 5"/><path d="M7 5h12v12"/></>,
    down: <><path d="M12 4v15"/><path d="m5 12 7 7 7-7"/></>,
    close: <><path d="m6 6 12 12M18 6 6 18"/></>,
    prev: <path d="m15 5-7 7 7 7"/>,
    next: <path d="m9 5 7 7-7 7"/>,
    expand: <path d="M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5"/>,
    play: <path d="m9 5 12 7-12 7Z" fill="currentColor" stroke="none"/>,
    film: <><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M7 5v14M17 5v14m-14-7h4m10 0h4"/><path d="m10 9 5 3-5 3Z"/></>,
  }
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>
}

function ProjectCard({ project, onOpen }) {
  const isVideo = project.type === 'video'
  return (
    <article className="project">
      <button type="button" className={'project-button ' + (isVideo ? 'video-button' : '')} onClick={onOpen} aria-label={'Open ' + project.title}>
        <div className={'media ' + project.category}>
          {isVideo ? (
            <>
              {project.poster ? <img src={project.poster} alt="" loading="lazy" decoding="async" /> : <video src={project.src + '#t=0.5'} muted playsInline preload="metadata" tabIndex={-1} aria-hidden="true" />}
              <span className="play"><Icon name="play" size={24} /></span>
            </>
          ) : <img src={project.src} alt={project.title} loading="lazy" decoding="async" />}
          <span className="media-action"><Icon name={isVideo ? 'play' : 'expand'} size={19} /></span>
        </div>
        <div className="project-info">
          <div><h3>{project.title}</h3><p>{project.description}</p></div>
          <span className="project-arrow"><Icon name="arrow" size={20} /></span>
        </div>
      </button>
    </article>
  )
}

function Preview({ list, index, setIndex, close }) {
  const project = list[index]
  const panel = useRef(null)
  const closeRef = useRef(null)
  const [failedProject, setFailedProject] = useState(null)
  const error = failedProject === project.id

  useEffect(() => {
    const previous = document.activeElement
    const oldOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    return () => { document.body.style.overflow = oldOverflow; previous?.focus?.() }
  }, [])

  useEffect(() => {
    function keyHandler(e) {
      if (e.key === 'Escape') close()
      if (e.target?.tagName !== 'VIDEO' && e.key === 'ArrowLeft') setIndex(i => (i + list.length - 1) % list.length)
      if (e.target?.tagName !== 'VIDEO' && e.key === 'ArrowRight') setIndex(i => (i + 1) % list.length)
      if (e.key === 'Tab') {
        const nodes = [...panel.current.querySelectorAll('button:not([disabled]), video[controls], a[href]')]
        const first = nodes[0], last = nodes[nodes.length - 1]
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last?.focus() }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first?.focus() }
      }
    }
    document.addEventListener('keydown', keyHandler)
    return () => document.removeEventListener('keydown', keyHandler)
  }, [close, setIndex, list.length])

  const change = step => setIndex(i => (i + step + list.length) % list.length)
  const fullscreen = () => {
    const target = panel.current
    if (document.fullscreenElement) document.exitFullscreen?.()
    else target?.requestFullscreen?.().catch(() => {})
  }

  return (
    <div className="preview-backdrop" onClick={close}>
      <section className="preview" role="dialog" aria-modal="true" aria-label={project.title} onClick={e => e.stopPropagation()} ref={panel}>
        <div className="preview-header">
          <div><span className="preview-count">{index + 1} / {list.length}</span><h2>{project.title}</h2><p>{project.description}</p></div>
          <div className="preview-tools">
            <button className="round-button" onClick={fullscreen} aria-label="Toggle full screen"><Icon name="expand" /></button>
            <button className="round-button close-button" ref={closeRef} onClick={close} aria-label="Close preview"><Icon name="close" size={24} /></button>
          </div>
        </div>
        <div className={'preview-stage ' + (project.category === 'branding' ? 'preview-branding' : '')} key={project.id}>
          {project.type === 'video'
            ? <video src={project.src} poster={project.poster} controls autoPlay playsInline preload="auto" onError={() => setFailedProject(project.id)} />
            : <img src={project.src} alt={project.title} onError={() => setFailedProject(project.id)} />}
          {error && <p className="media-error">This media could not load. <a href={project.src} target="_blank" rel="noreferrer">Open original file</a>.</p>}
        </div>
        {list.length > 1 && <div className="preview-nav">
          <button className="round-button" onClick={() => change(-1)} aria-label="Previous project"><Icon name="prev" /></button>
          <button className="round-button" onClick={() => change(1)} aria-label="Next project"><Icon name="next" /></button>
        </div>}
      </section>
    </div>
  )
}

const copyrightYear = new Date().getFullYear()

function App() {
  const [active, setActive] = useState('posters')
  const [previewIndex, setPreviewIndex] = useState(null)
  const tabRefs = useRef([])
  const selected = categories.find(category => category.id === active)
  const visible = projects.filter(project => project.category === active)
  const changeCategory = id => { setActive(id); setPreviewIndex(null) }
  const handleTabs = (e, i) => {
    let next
    if (e.key === 'ArrowRight') next = (i + 1) % categories.length
    else if (e.key === 'ArrowLeft') next = (i - 1 + categories.length) % categories.length
    else if (e.key === 'Home') next = 0
    else if (e.key === 'End') next = categories.length - 1
    else return
    e.preventDefault()
    changeCategory(categories[next].id)
    tabRefs.current[next]?.focus()
  }

  return (
    <div className="site">
      <header className="header">
        <div className="shell header-inner">
          <a className="brand" href="https://brandlumeo.com/" aria-label="BrandLumeo home"><img src="/work/brandlumeo.png" alt="BrandLumeo" /></a>
          <a className="contact-link" href="mailto:info@brandlumeo.com">Let's work together <Icon name="arrow" size={19} /></a>
        </div>
      </header>

      <main className="shell">
        <section className="hero" aria-labelledby="hero-heading">
          <div className="hero-main">
            <div className="eyebrow"><span className="orange-dot"/> Selected creative work</div>
            <h1 id="hero-heading">Our creative<br/>portfolio<span>.</span></h1>
          </div>
          <div className="hero-aside">
            <p>Design, identity and visual storytelling. Explore creative work from BrandLumeo.</p>
            <a href="#portfolio" className="explore-link"><span>Explore our work</span><span className="explore-icon"><Icon name="down" size={21}/></span></a>
          </div>
        </section>

        <section id="portfolio" className="portfolio" aria-label="Portfolio galleries">
          <div className="tabs" role="tablist" aria-label="Creative work categories">
            {categories.map((category, index) => <button key={category.id} type="button" role="tab" id={'tab-' + category.id} aria-controls="category-panel" aria-selected={active === category.id} tabIndex={active === category.id ? 0 : -1} ref={el => tabRefs.current[index] = el} onKeyDown={e => handleTabs(e, index)} onClick={() => changeCategory(category.id)} className={'tab ' + (active === category.id ? 'active' : '')}>
              <span className="tab-label">{category.label}</span><span className="tab-count">{projects.filter(p => p.category === category.id).length}</span>
            </button>)}
          </div>

          <div role="tabpanel" id="category-panel" aria-labelledby={'tab-' + active} className="category-panel" key={active}>
            <div className="gallery-heading">
              <div><h2>{selected.label}</h2><p>{selected.description}</p></div>
              <p className="count">{visible.length} {visible.length === 1 ? 'project' : 'projects'}</p>
            </div>
            {visible.length > 0 ? <div className={'gallery gallery-' + active}>
              {visible.map((project, index) => <ProjectCard key={project.id} project={project} onOpen={() => setPreviewIndex(index)} />)}
            </div> : <div className="gallery-empty">
              <span className="empty-icon"><Icon name="film" size={30} /></span>
              <h3>New work coming soon</h3>
              <p>New {active === 'motion' ? 'motion graphics and AI reels' : 'reels and anchor videos'} will appear here when available.</p>
            </div>}
            {active === 'branding' && <p className="asset-note">Existing logo assets are included for reference. Design credits for individual client logos should be confirmed before public portfolio use.</p>}
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="shell footer-inner">
          <div><p>Have a project in mind?</p><h2>Let's create<span>.</span></h2></div>
          <a className="footer-cta" href="mailto:info@brandlumeo.com">Get in touch <Icon name="arrow" size={22} /></a>
          <div className="footer-bottom"><img src="/work/brandlumeo.png" alt="BrandLumeo" /><span>© {copyrightYear} BrandLumeo</span></div>
        </div>
      </footer>
      {previewIndex !== null && <Preview key={active} list={visible} index={previewIndex} setIndex={setPreviewIndex} close={() => setPreviewIndex(null)} />}
    </div>
  )
}
export default App

