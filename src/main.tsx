import { Component, lazy, Suspense, useEffect, useRef, useState, type ReactNode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Link, NavLink, Route, Routes, useLocation } from 'react-router-dom'
import './base.css'
import Home from './Home'
import { About, GalleryPage, GuideDetail, GuidesList } from './Company'
import { business, categories, guides, products, workshopServices } from './data'
import { Arrow, Missing, PhoneIcon } from './ui'
import { useList } from './state'

const Catalogue = lazy(() => import('./Catalogue'))
const ProductDetail = lazy(() => import('./ProductDetail'))
const ServiceDetail = lazy(() =>
  import('./ProductDetail').then((mod) => ({ default: mod.ServiceDetail })),
)
const Compare = lazy(() => import('./Compare'))
const Quote = lazy(() => import('./Quote'))
const Contact = lazy(() => import('./Contact'))

function Brand() {
  return (
    <Link className="brand" to="/" aria-label="A. M. Automobiles Home">
      <img src="/mark.svg" width="60" height="29" alt="" />
      <span className="brand-meta">
        <span className="brand-text">{business.name}</span>
        <span className="brand-sub">Kolkata · Vehicle Fabrication</span>
      </span>
    </Link>
  )
}

function Header() {
  const [dropOpen, setDropOpen] = useState(false)
  const [quoteItems] = useList('quote')
  const [compareItems] = useList('compare')
  const mobileRef = useRef<HTMLDialogElement>(null)
  const dropRef = useRef<HTMLDivElement>(null)
  const location = useLocation()

  useEffect(() => {
    setDropOpen(false)
    mobileRef.current?.close()
  }, [location])

  useEffect(() => {
    function handleOutside(e: Event) {
      if (!dropRef.current?.contains(e.target as Node)) setDropOpen(false)
    }
    document.addEventListener('pointerdown', handleOutside)
    document.addEventListener('focusin', handleOutside)
    return () => {
      document.removeEventListener('pointerdown', handleOutside)
      document.removeEventListener('focusin', handleOutside)
    }
  }, [])

  return (
    <>
      <div className="utility-bar">
        <div className="wrap utility-inner">
          <div className="utility-items">
            <span className="utility-item">
              <span className="utility-dot" aria-hidden="true" />
              {business.locationFull}
            </span>
            <span className="utility-item utility-hide-sm">
              {business.yearsInBusiness} Years · {business.teamSize}
            </span>
            <span className="utility-item utility-hide-sm">GST: {business.gstNumber}</span>
          </div>
          <div className="utility-items">
            <a className="utility-link" href={business.phoneHref}>
              Call: {business.phoneDisplay}
            </a>
            <span className="utility-item utility-hide-sm">★ {business.rating}/5 Rated</span>
          </div>
        </div>
      </div>

      <header className="site-header">
        <div className="wrap nav-bar">
          <Brand />

          <nav className="main-nav" aria-label="Main navigation">
            <NavLink to="/" end>
              Home
            </NavLink>
            <NavLink to="/about">About Us</NavLink>
            <div
              className="nav-drop-wrap"
              ref={dropRef}
              onKeyDown={(e) => {
                if (e.key === 'Escape') {
                  setDropOpen(false)
                  dropRef.current?.querySelector('button')?.focus()
                }
              }}
            >
              <NavLink to="/catalogue">Products &amp; Services</NavLink>
              <button
                type="button"
                className="nav-drop-btn"
                aria-expanded={dropOpen}
                aria-label="Toggle product categories menu"
                onClick={() => setDropOpen((v) => !v)}
              >
                <svg width="13" height="9" viewBox="0 0 14 9" aria-hidden="true">
                  <path
                    d="m1 1 6 6 6-6"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
              </button>
              {dropOpen && (
                <div className="dropdown">
                  {categories.map((cat) => (
                    <Link key={cat} to={'/catalogue?category=' + encodeURIComponent(cat)}>
                      <span>{cat}</span>
                      <Arrow />
                    </Link>
                  ))}
                  <div className="dropdown-sep" />
                  <Link to="/catalogue#workshop-services">
                    <span>Car Repair, Painting &amp; AC</span>
                    <Arrow />
                  </Link>
                  <Link to="/compare">
                    <span>Compare Vehicles ({compareItems.length}/3)</span>
                    <Arrow />
                  </Link>
                </div>
              )}
            </div>
            <NavLink to="/gallery">Gallery</NavLink>
            <NavLink to="/guides">Guides</NavLink>
            <NavLink to="/contact">Contact</NavLink>
          </nav>

          <div className="header-cta">
            <Link className="compare-chip" to="/compare" aria-label="Compare selected vehicles">
              <span className="compare-label">Compare</span>
              <span className="compare-badge">{compareItems.length}</span>
            </Link>
            <Link className="btn compact" to="/request-quote">
              Get a Quote{quoteItems.length ? ` (${quoteItems.length})` : ''} <Arrow />
            </Link>
          </div>

          <button
            type="button"
            className="burger"
            aria-label="Open navigation menu"
            onClick={() => mobileRef.current?.showModal()}
          >
            <svg width="22" height="16" viewBox="0 0 22 16" aria-hidden="true">
              <path
                d="M1 2h20M1 8h20M1 14h20"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
            </svg>
          </button>

          <dialog ref={mobileRef} className="mobile-dialog" aria-label="Mobile menu">
            <div className="mobile-dialog-inner">
              <div className="viewbar">
                <Brand />
                <button
                  type="button"
                  className="icon-btn"
                  aria-label="Close menu"
                  onClick={() => mobileRef.current?.close()}
                >
                  ×
                </button>
              </div>
              <div className="mobile-links">
                <Link to="/">
                  Home <Arrow />
                </Link>
                <Link to="/about">
                  About Us <Arrow />
                </Link>
                <Link to="/catalogue">
                  Products &amp; Services <Arrow />
                </Link>
                <Link to="/compare">
                  Compare Vehicles ({compareItems.length}/3) <Arrow />
                </Link>
                <Link to="/gallery">
                  Gallery <Arrow />
                </Link>
                <Link to="/guides">
                  Practical Guides <Arrow />
                </Link>
                <Link to="/contact">
                  Contact Us <Arrow />
                </Link>
              </div>
              <div className="mobile-meta">
                <Link className="btn" to="/request-quote" style={{ width: '100%' }}>
                  Get a Quote{quoteItems.length ? ` (${quoteItems.length})` : ''} <Arrow />
                </Link>
                <p className="small muted">
                  {business.locationFull} · GST: {business.gstNumber}
                </p>
              </div>
            </div>
          </dialog>
        </div>
      </header>
    </>
  )
}

function Footer() {
  return (
    <>
      <footer className="site-footer">
        <div className="wrap">
          <div className="foot-grid">
            <div className="foot-col">
              <div className="foot-brand-name">{business.name}</div>
              <p>
                Trusted Kolkata manufacturer building school buses, ambulances, water tankers,
                mobile workshops, cash vans, and commercial bodies for over {business.yearsInBusiness}{' '}
                years, plus full car accident, painting, and AC repair services.
              </p>
              <div className="foot-badges">
                <span className="foot-badge">GST: {business.gstNumber}</span>
                <span className="foot-badge">★ {business.rating}/5 Rated</span>
              </div>
            </div>

            <div className="foot-col">
              <h3>Quick Links</h3>
              <Link to="/">Home</Link>
              <Link to="/about">About Our Workshop</Link>
              <Link to="/catalogue">Products &amp; Services</Link>
              <Link to="/compare">Compare Vehicles</Link>
              <Link to="/gallery">Photo Gallery</Link>
              <Link to="/guides">Practical Guides</Link>
              <Link to="/contact">Contact Us</Link>
            </div>

            <div className="foot-col">
              <h3>Popular Builds</h3>
              <Link to="/catalogue/school-bus">School Bus Body Fabrication</Link>
              <Link to="/catalogue/ambulance-interior">Ambulance Interior Fabrication</Link>
              <Link to="/catalogue/water-tanker">Water Tanker Van Body</Link>
              <Link to="/catalogue/mobile-workshop-van">Mobile Workshop Van</Link>
              <Link to="/catalogue/cash-van">Cash Van Body Fabrication</Link>
              <Link to="/services/accident-vehicle-repairs">Accident Vehicle Repairs</Link>
              <Link to="/services/car-ac-repairing">Car AC Repairing</Link>
            </div>

            <div className="foot-col">
              <h3>Workshop Details</h3>
              <p>
                <strong>Proprietor:</strong> {business.proprietor}
              </p>
              <p>
                <strong>Call Us:</strong>{' '}
                <a href={business.phoneHref} style={{ color: '#f6c478', fontWeight: 600 }}>
                  {business.phoneDisplay}
                </a>
              </p>
              <p>
                <strong>Location:</strong> {business.locationFull}
              </p>
              <p>
                <strong>Team Size:</strong> {business.teamSize}
              </p>
              <p>
                <strong>Response Rate:</strong> {business.responseRate} call response rate
              </p>
              <div style={{ marginTop: 8 }}>
                <Link className="btn compact" to="/request-quote">
                  Request a Quote <Arrow />
                </Link>
              </div>
            </div>
          </div>

          <div className="foot-bottom">
            <span>
              © {new Date().getFullYear()} {business.name}, {business.city}. All rights reserved.
              Designed by Kant Digital Solutions.
            </span>
            <a href={business.phoneHref}>Call {business.phoneDisplay}</a>
          </div>
        </div>
      </footer>

      <div className="mobile-sticky" aria-label="Quick actions">
        <a className="btn primary" href={business.phoneHref}>
          <PhoneIcon /> Call Now
        </a>
        <Link className="btn" to="/request-quote">
          Get a Quote
        </Link>
      </div>
    </>
  )
}

class ErrorBoundary extends Component<{ children: ReactNode }, { hasError: boolean }> {
  state = { hasError: false }
  static getDerivedStateFromError() {
    return { hasError: true }
  }
  render() {
    if (this.state.hasError) {
      return (
        <section className="wrap page-body stack" style={{ alignItems: 'start' }}>
          <h1>Something went wrong</h1>
          <p className="muted">Please reload the page to continue browsing.</p>
          <button type="button" className="btn" onClick={() => location.reload()}>
            Reload Page
          </button>
        </section>
      )
    }
    return this.props.children
  }
}

const staticTitles: Record<string, string> = {
  '/': 'Vehicle Body Fabrication & Workshop Repairs in Kolkata',
  '/about': 'About Us',
  '/catalogue': 'Products & Services',
  '/products': 'Products & Services',
  '/compare': 'Compare Vehicles',
  '/gallery': 'Workshop Photo Gallery',
  '/projects': 'Workshop Photo Gallery',
  '/guides': 'Practical Vehicle Guides',
  '/request-quote': 'Request a Quote',
  '/contact': 'Contact Us',
}

function App() {
  const { pathname } = useLocation()
  const matchedProduct = products.find((p) => '/catalogue/' + p.slug === pathname)
  const matchedService = workshopServices.find((s) => '/services/' + s.slug === pathname)
  const matchedGuide = guides.find((g) => '/guides/' + g.slug === pathname)

  const pageTitle =
    matchedProduct?.name ||
    matchedService?.name ||
    matchedGuide?.title ||
    staticTitles[pathname] ||
    'Page Not Found'

  const fullTitle = `${pageTitle} | ${business.name}`
  const description =
    matchedProduct?.summary ||
    matchedService?.shortSummary ||
    matchedGuide?.summary ||
    'A. M. Automobiles in Kolkata builds school buses, ambulances, water tankers, cash vans, mobile workshops, and provides accident repair, denting, painting, and car AC service.'

  useEffect(() => {
    window.scrollTo(0, 0)
    document.querySelector('main')?.focus({ preventScroll: true })
  }, [pathname])

  return (
    <>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <a href="#main" className="skip">
        Skip to main content
      </a>
      <Header />
      <main id="main" tabIndex={-1}>
        <ErrorBoundary key={pathname}>
          <Suspense
            fallback={
              <p className="wrap page-body" role="status">
                Loading page...
              </p>
            }
          >
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/catalogue" element={<Catalogue />} />
              <Route path="/products" element={<Catalogue />} />
              <Route path="/catalogue/:slug" element={<ProductDetail />} />
              <Route path="/services/:slug" element={<ServiceDetail />} />
              <Route path="/compare" element={<Compare />} />
              <Route path="/gallery" element={<GalleryPage />} />
              <Route path="/projects" element={<GalleryPage />} />
              <Route path="/guides" element={<GuidesList />} />
              <Route path="/guides/:slug" element={<GuideDetail />} />
              <Route path="/request-quote" element={<Quote />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="*" element={<Missing />} />
            </Routes>
          </Suspense>
        </ErrorBoundary>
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
