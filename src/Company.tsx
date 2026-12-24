import { Link, useParams, useSearchParams } from 'react-router-dom'
import { business, guides, processSteps, products, workshopServices } from './data'
import { Arrow, CheckIcon, CopyGstButton, Gallery, Missing, Photo } from './ui'
import './catalogue.css'

export function About() {
  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link> / <span>About Us</span>
          </nav>
          <h1>About A. M. Automobiles</h1>
          <p className="lead">
            A Kolkata vehicle body manufacturer and repair workshop with {business.yearsInBusiness}{' '}
            years of hands-on experience.
          </p>
        </div>
      </section>

      <section className="section wrap">
        <div className="about-grid">
          <div className="stack">
            <span className="eyebrow">Who We Are</span>
            <h2>Built by a skilled 26 to 50 person workshop team in Kolkata.</h2>
            <p className="lead">
              A. M. Automobiles is a proprietorship led by <strong>{business.proprietor}</strong> in{' '}
              {business.locationFull}. We fabricate strong vehicle bodies and custom interiors for
              schools, hospitals, civic water teams, banks, field crews, and goods operators.
            </p>
            <p className="muted">
              Alongside new fabrication, our workshop also handles accident vehicle repairs, car
              denting and painting, rust restoration, and car AC servicing. Customers work directly
              with our workshop team from layout planning to handover.
            </p>
            <div className="actions">
              <Link className="btn" to="/catalogue">
                Explore Our Vehicles <Arrow />
              </Link>
              <Link className="btn outline" to="/contact">
                Contact Our Team
              </Link>
            </div>
          </div>
          <Photo id="bus" priority />
        </div>
      </section>

      <section className="section section-alt">
        <div className="wrap">
          <div className="section-head">
            <div className="section-head-copy">
              <span className="eyebrow">Verified Company Facts</span>
              <h2>Business Registration &amp; Key Details</h2>
              <p className="muted">
                Clear details for school committees, hospital procurement teams, fleet managers, and
                corporate accounts.
              </p>
            </div>
            <CopyGstButton />
          </div>

          <dl className="fact-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))' }}>
            <div className="fact-card">
              <dt>Company Name</dt>
              <dd>{business.name}</dd>
            </div>
            <div className="fact-card">
              <dt>Proprietor</dt>
              <dd>{business.proprietor}</dd>
            </div>
            <div className="fact-card">
              <dt>Nature of Business</dt>
              <dd>{business.natureOfBusiness}</dd>
            </div>
            <div className="fact-card">
              <dt>Legal Status</dt>
              <dd>{business.legalStatus}</dd>
            </div>
            <div className="fact-card">
              <dt>Team Strength</dt>
              <dd>{business.teamSize}</dd>
            </div>
            <div className="fact-card">
              <dt>Years in Business</dt>
              <dd>{business.yearsInBusiness} Years</dd>
            </div>
            <div className="fact-card">
              <dt>GST Number</dt>
              <dd>{business.gstNumber}</dd>
            </div>
            <div className="fact-card">
              <dt>GST Registration Year</dt>
              <dd>{business.gstSince}</dd>
            </div>
          </dl>

          <div className="detail-card" style={{ marginTop: 28 }}>
            <h3>Registered HSN Codes</h3>
            <p className="small muted">
              Helpful for B2B purchase orders and institutional vendor onboarding:
            </p>
            <div className="fact-grid">
              {business.hsnCodes.map((h) => (
                <div className="fact-card" key={h.code} style={{ background: 'var(--bg)' }}>
                  <dt>HSN {h.code}</dt>
                  <dd style={{ fontSize: 16 }}>{h.label}</dd>
                  <p className="small muted" style={{ marginTop: 6 }}>
                    {h.note}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section wrap">
        <div className="section-head">
          <div className="section-head-copy">
            <span className="eyebrow">Workshop Process</span>
            <h2>How Every Order Moves Through Our Shop</h2>
          </div>
          <Link className="btn primary" to="/request-quote">
            Request a Quote <Arrow />
          </Link>
        </div>
        <div className="cards-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))' }}>
          {processSteps.map((s) => (
            <div className="detail-card" key={s.step}>
              <span className="pill">{s.step}</span>
              <h3>{s.title}</h3>
              <p className="small muted">{s.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section section-alt">
        <div className="wrap about-grid">
          <Photo id="seats" />
          <div className="stack">
            <span className="eyebrow">Full Support Under One Roof</span>
            <h2>From First Build to Ongoing Repairs</h2>
            <p className="muted">
              Buying a body is only the start. Our Kolkata shop stays available for accident repairs,
              denting and painting, rust work, seat re-upholstery, and AC servicing throughout the
              life of your vehicle.
            </p>
            <ul className="check-list">
              {workshopServices.map((s) => (
                <li key={s.slug}>
                  <CheckIcon />
                  <Link className="text-link" to={'/services/' + s.slug}>
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  )
}

export function GalleryPage() {
  const [query, setQuery] = useSearchParams()
  const filter = query.get('view') || 'All'

  const exteriorIds = products
    .filter((p) => !['school-bus-interior', 'ambulance-interior', 'mobile-hospital', 'hearse-van-with-freezer', 'bus-and-coach-body'].includes(p.slug))
    .map((p) => p.image)
  const interiorIds = ['seats', 'medical', 'mobile-hospital', 'hearse', 'coach']
  const repairIds = workshopServices.map((s) => s.image)
  const allIds = [...new Set([...products.map((p) => p.image), ...repairIds])]

  const filteredIds =
    filter === 'Interiors'
      ? interiorIds
      : filter === 'Exteriors'
        ? exteriorIds
        : filter === 'Workshop Repairs'
          ? repairIds
          : allIds

  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link> / <span>Gallery</span>
          </nav>
          <h1>Workshop &amp; Vehicle Gallery</h1>
          <p className="lead">
            Browse all {allIds.length} enhanced photographs of our school buses, ambulances, cash
            vans, tankers, commercial bodies, and workshop repairs. Click any image to zoom in.
          </p>
        </div>
      </section>

      <div className="wrap page-body">
        <div className="filter-tabs" role="group" aria-label="Filter gallery photos">
          {['All', 'Exteriors', 'Interiors', 'Workshop Repairs'].map((tab) => (
            <button
              key={tab}
              type="button"
              className="filter-tab"
              aria-pressed={filter === tab}
              onClick={() => setQuery(tab === 'All' ? {} : { view: tab })}
            >
              {tab}
            </button>
          ))}
        </div>

        <Gallery key={filter} ids={filteredIds} />

        <div className="detail-card" style={{ marginTop: 40, flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between' }}>
          <div className="stack" style={{ gap: 6 }}>
            <h3>Want a similar build on your chassis?</h3>
            <p className="small muted">
              Tell us your vehicle model and seating or storage needs for a clear Kolkata workshop
              quote.
            </p>
          </div>
          <Link className="btn" to="/request-quote">
            Request a Quote <Arrow />
          </Link>
        </div>
      </div>
    </>
  )
}

export function GuidesList() {
  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link> / <span>Practical Guides</span>
          </nav>
          <h1>Practical Vehicle Guides</h1>
          <p className="lead">
            Clear, no-nonsense notes from our Kolkata workshop to help you plan school buses,
            ambulances, and vehicle maintenance.
          </p>
        </div>
      </section>

      <div className="wrap page-body">
        <div className="guides-grid">
          {guides.map((g) => (
            <article className="guide-card" key={g.slug}>
              <Link to={'/guides/' + g.slug}>
                <Photo id={g.image} />
              </Link>
              <div className="guide-body">
                <div className="guide-meta">
                  <span>{g.category}</span>
                  <span className="muted">{g.readTime}</span>
                </div>
                <h3>
                  <Link to={'/guides/' + g.slug}>{g.title}</Link>
                </h3>
                <p className="small muted">{g.summary}</p>
                <div style={{ marginTop: 'auto', paddingTop: 10 }}>
                  <Link className="text-link" to={'/guides/' + g.slug}>
                    Read Full Guide <Arrow />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </>
  )
}

export function GuideDetail() {
  const { slug } = useParams()
  const guide = guides.find((g) => g.slug === slug)
  if (!guide) return <Missing />

  const others = guides.filter((g) => g.slug !== guide.slug)

  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link> / <Link to="/guides">Practical Guides</Link> /{' '}
            <span>{guide.category}</span>
          </nav>
          <h1>{guide.title}</h1>
          <p className="lead">
            {guide.category} · {guide.readTime}
          </p>
        </div>
      </section>

      <div className="wrap page-body">
        <article className="guide-article">
          <Photo id={guide.image} priority />
          <p className="lead">{guide.summary}</p>

          {guide.sections.map((sec) => (
            <section className="guide-section" key={sec.heading}>
              <h2>{sec.heading}</h2>
              <p className="muted">{sec.body}</p>
              {sec.points && (
                <ul className="check-list">
                  {sec.points.map((pt) => (
                    <li key={pt}>
                      <CheckIcon />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}

          <div className="checklist-box">
            <h3>Quick Checklist Before Asking for a Quote</h3>
            <ul className="check-list">
              {guide.checklist.map((item) => (
                <li key={item}>
                  <CheckIcon />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="actions" style={{ marginTop: 8 }}>
              <Link className="btn compact" to="/request-quote">
                Start Your Quote <Arrow />
              </Link>
              <Link className="btn compact outline" to="/catalogue">
                Browse Vehicles
              </Link>
            </div>
          </div>
        </article>

        <section style={{ marginTop: 56 }}>
          <h2>More Practical Guides</h2>
          <div className="guides-grid" style={{ marginTop: 18 }}>
            {others.map((g) => (
              <article className="guide-card" key={g.slug}>
                <div className="guide-body">
                  <div className="guide-meta">
                    <span>{g.category}</span>
                    <span className="muted">{g.readTime}</span>
                  </div>
                  <h3>
                    <Link to={'/guides/' + g.slug}>{g.title}</Link>
                  </h3>
                  <p className="small muted">{g.summary}</p>
                  <Link className="text-link" to={'/guides/' + g.slug}>
                    Read Guide <Arrow />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </>
  )
}
