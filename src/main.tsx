import { Component, lazy, Suspense, useEffect, useRef, useState, type ReactNode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Link, NavLink, Routes, Route, useLocation } from 'react-router-dom'
import './base.css'
import Home from './Home'
import { About, Capabilities, Projects } from './Company'
import { categories, products } from './data'
import { Arrow, Missing, disclosure } from './ui'
import { useList } from './state'
const Catalogue = lazy(() => import('./Catalogue')),
  Product = lazy(() => import('./ProductDetail')),
  Compare = lazy(() => import('./Compare')),
  Quote = lazy(() => import('./Quote')),
  Contact = lazy(() => import('./Contact'))
const nav = ['About', 'Capabilities', 'Catalogue', 'Projects', 'Contact', 'Compare']
const labels: Record<string, string> = {
  '/': 'Specialised vehicles & body fabrication',
  '/request-quote': 'Request a Quote',
  ...Object.fromEntries(nav.map((v) => ['/' + v.toLowerCase(), v])),
}
function Brand() {
  return (
    <Link className="brand" to="/" aria-label="A. M. Automobiles home">
      <img src="/mark.svg" width="66" height="30" alt="" />
      A. M. Automobiles
    </Link>
  )
}
function Categories() {
  return categories.map((c) => (
    <Link key={c} to={'/catalogue?category=' + encodeURIComponent(c)}>
      {c}
    </Link>
  ))
}
function Header() {
  const [open, toggle] = useState(false)
  const [draft] = useList('quote')
  const mobile = useRef<HTMLDialogElement>(null),
    catalogue = useRef<HTMLDivElement>(null)
  const location = useLocation()
  useEffect(() => {
    toggle(false)
    mobile.current?.close()
  }, [location])
  useEffect(() => {
    function outside(e: Event) {
      if (!catalogue.current?.contains(e.target as Node)) toggle(false)
    }
    document.addEventListener('pointerdown', outside)
    document.addEventListener('focusin', outside)
    return () => {
      document.removeEventListener('pointerdown', outside)
      document.removeEventListener('focusin', outside)
    }
  }, [])
  return (
    <header>
      <div className="top wrap">
        <Brand />
        <span className="demo">Demo</span>
        <nav aria-label="Main">
          {nav.slice(0, 5).map((v) =>
            v === 'Catalogue' ? (
              <div
                key={v}
                ref={catalogue}
                onKeyDown={(e) => {
                  if (e.key === 'Escape') {
                    toggle(false)
                    catalogue.current?.querySelector('button')?.focus()
                  }
                }}
              >
                <NavLink to="/catalogue">Catalogue</NavLink>
                <button aria-expanded={open} aria-label="Catalogue menu" onClick={() => toggle(!open)}>
                  <svg width="13" height="9" viewBox="0 0 14 9">
                    <path d="m1 1 6 6 6-6" fill="none" stroke="currentColor" strokeWidth="1.6" />
                  </svg>
                </button>
                {open && (
                  <div className="dropdown">
                    <Categories />
                    <Link to="/compare">
                      Compare vehicles <Arrow />
                    </Link>
                  </div>
                )}
              </div>
            ) : (
              <NavLink key={v} to={'/' + v.toLowerCase()}>
                {v}
              </NavLink>
            ),
          )}
        </nav>
        <Link className="btn dark" to="/request-quote">
          Request a Quote{draft.length ? ' (' + draft.length + ')' : ''} <Arrow up />
        </Link>
        <button
          className="burger"
          aria-label="Open menu"
          onClick={(e) => {
            e.currentTarget.focus()
            mobile.current?.showModal()
          }}
        >
          <svg width="28" height="20" aria-hidden>
            <path stroke="currentColor" strokeWidth="2" d="M0 5H28M0 15H28" />
          </svg>
        </button>
        <dialog ref={mobile} className="mobile">
          <div className="viewbar">
            <Brand />
            <button className="icon" onClick={() => mobile.current?.close()} aria-label="Close menu">
              ×
            </button>
          </div>
          {nav.map((v) => (
            <Link key={v} to={'/' + v.toLowerCase()}>
              {v}
              <Arrow />
            </Link>
          ))}
          <Link className="btn" to="/request-quote">
            Request a Quote <Arrow up />
          </Link>
        </dialog>
      </div>
    </header>
  )
}
function Footer() {
  return (
    <footer className="wrap">
      <div className="footgrid">
        <div>
          <Brand />
          <p>Kolkata area, West Bengal, India</p>
          <p>Telephone and email pending verification</p>
        </div>
        <div>
          {nav.map((v) => (
            <Link key={v} to={'/' + v.toLowerCase()}>
              {v}
            </Link>
          ))}
        </div>
        <div>
          <Categories />
        </div>
        <Link className="btn" to="/request-quote">
          Request a Quote <Arrow up />
        </Link>
      </div>
      <div className="fine">
        Private demo · Business information and imagery await client approval. No enquiries are sent.
        <br />
        {disclosure}
      </div>
    </footer>
  )
}
class Boundary extends Component<{ children: ReactNode }, { error: boolean }> {
  state = { error: false }
  static getDerivedStateFromError() {
    return { error: true }
  }
  render() {
    return this.state.error ? (
      <section className="section wrap stack">
        <h1>Page unavailable</h1>
        <button className="btn" onClick={() => location.reload()}>
          Try again
        </button>
      </section>
    ) : (
      this.props.children
    )
  }
}
function App() {
  const { pathname } = useLocation()
  const product = products.find((p) => '/catalogue/' + p.slug === pathname)
  const title = (product?.name || labels[pathname] || 'Page unavailable') + ' | A. M. Automobiles'
  const description =
    product?.description ||
    title + '. Explore vehicle bodies and interiors in this private Kolkata catalogue demonstration.'
  useEffect(() => {
    window.scrollTo(0, 0)
    document.querySelector('main')?.focus({ preventScroll: true })
  }, [pathname])
  return (
    <>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <a href="#main" className="skip">
        Skip to content
      </a>
      <Header />
      <main id="main" tabIndex={-1}>
        <Boundary key={pathname}>
          <Suspense
            fallback={
              <p className="wrap section" role="status">
                Loading…
              </p>
            }
          >
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/capabilities" element={<Capabilities />} />
              <Route path="/projects" element={<Projects />} />
              <Route path="/catalogue" element={<Catalogue />} />
              <Route path="/catalogue/:slug" element={<Product />} />
              <Route path="/compare" element={<Compare />} />
              <Route path="/request-quote" element={<Quote />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="*" element={<Missing />} />
            </Routes>
          </Suspense>
        </Boundary>
      </main>
      <Footer />
    </>
  )
}
createRoot(document.getElementById('root')!).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>,
)
