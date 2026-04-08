import { useMemo, useState } from 'react'
import { categories } from './referenceData'
import { ComponentSample } from './samples/ComponentSample'
import './App.css'

function normalize(s: string) {
  return s.toLowerCase()
}

export default function App() {
  const [query, setQuery] = useState('')

  const filtered = useMemo(() => {
    const q = normalize(query.trim())
    if (!q) return categories
    return categories
      .map((cat) => ({
        ...cat,
        items: cat.items.filter(
          (item) =>
            normalize(item.name).includes(q) ||
            normalize(item.explanation).includes(q) ||
            (item.note && normalize(item.note).includes(q)),
        ),
      }))
      .filter((cat) => cat.items.length > 0)
  }, [query])

  const totalVisible = filtered.reduce((n, c) => n + c.items.length, 0)

  return (
    <div className="page">
      <header className="hero">
        <p className="hero-eyebrow">React UI vocabulary</p>
        <h1>Modern component names &amp; what they mean</h1>
        <p className="hero-lead">
          A compact reference for the words designers and developers use for
          interface pieces—so you can ask for the right building blocks when you
          plan a site or app.
        </p>
      </header>

      <div className="toolbar">
        <div className="search-wrap">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden>
            <circle cx="11" cy="11" r="7" strokeWidth="2" />
            <path d="M20 20l-3-3" strokeWidth="2" strokeLinecap="round" />
          </svg>
          <input
            className="search-input"
            type="search"
            placeholder="Filter by name or topic…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Filter components"
          />
        </div>
        <span className="jump-label">Jump to section</span>
        <nav className="jump-pills" aria-label="Section shortcuts">
          {categories.map((c) => (
            <a key={c.id} href={`#${c.id}`}>
              {c.title}
            </a>
          ))}
        </nav>
      </div>

      {totalVisible === 0 ? (
        <p className="empty-hint" role="status">
          No matches for &ldquo;{query}&rdquo;. Try another word—e.g.{' '}
          <button type="button" className="text-link" onClick={() => setQuery('modal')}>
            modal
          </button>
          ,{' '}
          <button type="button" className="text-link" onClick={() => setQuery('form')}>
            form
          </button>
          , or{' '}
          <button type="button" className="text-link" onClick={() => setQuery('')}>
            clear
          </button>
          .
        </p>
      ) : (
        filtered.map((cat) => (
          <section key={cat.id} id={cat.id} className="section-block">
            <div className="section-head">
              <h2>{cat.title}</h2>
              <p>{cat.blurb}</p>
            </div>
            <div className="card-grid">
              {cat.items.map((item) => (
                <article key={`${cat.id}-${item.sampleId}`} className="comp-card">
                  <h3 className="comp-name">
                    <code>{item.name}</code>
                    {item.note ? (
                      <span className="comp-note">{item.note}</span>
                    ) : null}
                  </h3>
                  <p className="comp-body">{item.explanation}</p>
                  <ComponentSample
                    sampleId={item.sampleId}
                    interactHint={item.interactHint}
                  />
                </article>
              ))}
            </div>
          </section>
        ))
      )}

      <footer className="site-footer">
        Typography matches{' '}
        <a
          href="https://www.raisin.com/en-gb/"
          target="_blank"
          rel="noreferrer"
        >
          raisin.com
        </a>
        : Lay Grotesk (display), Basier Square (UI labels), Open Sans (body)—loaded
        from the same public font assets.
      </footer>
    </div>
  )
}
