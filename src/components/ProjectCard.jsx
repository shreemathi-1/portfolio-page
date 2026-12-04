import { useEffect, useState } from 'react'
import { FiChevronLeft, FiChevronRight, FiExternalLink, FiFileText, FiMaximize2, FiX } from 'react-icons/fi'
import { FaGithub, FaYoutube } from 'react-icons/fa'
import { hasValue } from '../utils/hasValue'

// Pull the video id out of any common YouTube URL form
// (watch?v=, youtu.be/, /shorts/, /embed/, /live/) so it can be embedded.
const getYouTubeId = (url) => {
  if (!url) return null
  const m = url.match(/(?:youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/|v\/)|youtu\.be\/)([\w-]{11})/)
  return m ? m[1] : null
}

export default function ProjectCard({ project }) {
  const media = project.video ? [{ type: 'video', src: project.video }, ...project.screenshots.map((s) => ({ type: 'image', src: s }))] : project.screenshots.map((s) => ({ type: 'image', src: s }))
  const [idx, setIdx] = useState(0)
  const [zoom, setZoom] = useState(false)
  const [demoOpen, setDemoOpen] = useState(false)
  const demoId = getYouTubeId(project.demo)
  const current = media[idx] || media[0]

  const prev = () => setIdx((i) => (i - 1 + media.length) % media.length)
  const next = () => setIdx((i) => (i + 1) % media.length)

  // Keyboard controls while the lightbox is open.
  useEffect(() => {
    if (!zoom) return
    const onKey = (e) => {
      if (e.key === 'Escape') setZoom(false)
      else if (e.key === 'ArrowLeft') setIdx((i) => (i - 1 + media.length) % media.length)
      else if (e.key === 'ArrowRight') setIdx((i) => (i + 1) % media.length)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [zoom, media.length])

  // Close the demo player with Escape.
  useEffect(() => {
    if (!demoOpen) return
    const onKey = (e) => { if (e.key === 'Escape') setDemoOpen(false) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [demoOpen])

  return (
    <div className="card project-card">
      <div className="project-card-inner">
        <div className="project-gallery">
          {current?.type === 'video' ? (
            <>
              <video src={current.src} controls poster={project.screenshots[0]} />
              <button className="gallery-expand" onClick={() => setZoom(true)} aria-label="Expand video">
                <FiMaximize2 />
              </button>
            </>
          ) : (
            <button type="button" className="gallery-zoom" onClick={() => setZoom(true)} aria-label="View screenshot full size">
              <img src={current?.src} alt={`${project.name} screenshot ${idx + 1}`} loading="lazy" decoding="async" />
            </button>
          )}
          {media.length > 1 && (
            <>
              <button className="gallery-nav prev" onClick={prev} aria-label="Previous media"><FiChevronLeft /></button>
              <button className="gallery-nav next" onClick={next} aria-label="Next media"><FiChevronRight /></button>
              <div className="gallery-dots">
                {media.map((_, i) => (
                  <button key={i} className={i === idx ? 'active' : ''} onClick={() => setIdx(i)} aria-label={`Show media ${i + 1}`} />
                ))}
              </div>
            </>
          )}
        </div>

        <div className="project-body">
          
          <h3>{project.name}</h3>
          <p className="project-tagline">{project.tagline}</p>
          <p className="project-desc">{project.description}</p>
          <div className="project-tech">
            {project.tech.map((t) => (
              <span className="tech-pill" key={t}>{t}</span>
            ))}
          </div>
          <div className="project-links">
            {hasValue(project.live) && (
              <a href={project.live} target="_blank" rel="noreferrer" className="btn btn-primary btn-sm">
                <FiExternalLink /> Live
              </a>
            )}
            {hasValue(project.demo) && (
              demoId ? (
                <button type="button" onClick={() => setDemoOpen(true)} className="btn btn-primary btn-sm">
                  <FaYoutube /> Demo
                </button>
              ) : (
                <a href={project.demo} target="_blank" rel="noreferrer" className="btn btn-primary btn-sm">
                  <FaYoutube /> Demo
                </a>
              )
            )}
            {hasValue(project.documentation) && (
              <a href={project.documentation} target="_blank" rel="noreferrer" className="btn btn-outline btn-sm">
                <FiFileText /> Documentation
              </a>
            )}
            {hasValue(project.github) && (
              <a href={project.github} target="_blank" rel="noreferrer" className="btn btn-outline btn-sm">
                <FaGithub /> Source
              </a>
            )}
           
          </div>
        </div>
      </div>

      {zoom && current && (
        <div className="lightbox" role="dialog" aria-modal="true" onClick={() => setZoom(false)}>
          <div className="lightbox-inner" onClick={(e) => e.stopPropagation()}>
            <button className="lightbox-close" onClick={() => setZoom(false)} aria-label="Close">
              <FiX />
            </button>
            {media.length > 1 && (
              <>
                <button className="lightbox-nav prev" onClick={prev} aria-label="Previous media"><FiChevronLeft /></button>
                <button className="lightbox-nav next" onClick={next} aria-label="Next media"><FiChevronRight /></button>
              </>
            )}
            {current.type === 'video' ? (
              <video src={current.src} controls autoPlay playsInline />
            ) : (
              <img src={current.src} alt={`${project.name} screenshot ${idx + 1}`} />
            )}
          </div>
        </div>
      )}

      {demoOpen && demoId && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={`${project.name} demo video`} onClick={() => setDemoOpen(false)}>
          <div className="lightbox-inner demo-inner" onClick={(e) => e.stopPropagation()}>
            <button className="lightbox-close" onClick={() => setDemoOpen(false)} aria-label="Close">
              <FiX />
            </button>
            <div className="demo-frame">
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${demoId}?autoplay=1&rel=0`}
                title={`${project.name} demo`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>
            <div className="demo-actions">
              <a href={project.demo} target="_blank" rel="noreferrer" className="btn btn-outline btn-sm">
                <FiExternalLink /> Open in YouTube
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
