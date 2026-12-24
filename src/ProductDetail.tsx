import { Link, useParams } from 'react-router-dom'
import { business, products, workshopServices } from './data'
import { Arrow, CheckIcon, Gallery, Missing, Photo } from './ui'
import { CompareControl, EnquireButton, priceNote } from './Catalogue'
import './catalogue.css'

export function ServiceDetail() {
  const { slug } = useParams()
  const service = workshopServices.find((item) => item.slug === slug)
  if (!service) return <Missing />

  const others = workshopServices.filter((s) => s.slug !== service.slug).slice(0, 3)

  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link> / <Link to="/catalogue">Products &amp; Services</Link> /{' '}
            <span>{service.name}</span>
          </nav>
          <h1>{service.name}</h1>
          <p className="lead">{service.shortSummary}</p>
        </div>
      </section>

      <article className="wrap page-body">
        <div className="detail-grid">
          <div className="stack">
            <Photo id={service.image} priority />
            <div className="detail-card">
              <h2>What Is Included</h2>
              <p className="muted">{service.description}</p>
              <ul className="check-list">
                {service.included.map((item) => (
                  <li key={item}>
                    <CheckIcon />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <aside className="detail-card">
            <span className="pill pine">Workshop Service</span>
            <h3>Request a Workshop Estimate</h3>
            <dl className="spec-table">
              <div className="spec-row">
                <dt>Best Suited For</dt>
                <dd>{service.bestFor}</dd>
              </div>
              <div className="spec-row">
                <dt>Helpful Details to Share</dt>
                <dd>{service.whatToShare}</dd>
              </div>
              <div className="spec-row">
                <dt>Workshop Location</dt>
                <dd>{business.locationFull}</dd>
              </div>
              <div className="spec-row">
                <dt>GST Billing</dt>
                <dd>Available (GST: {business.gstNumber})</dd>
              </div>
            </dl>
            <div className="actions">
              <EnquireButton ids={[service.name]}>Request Quote for This Service</EnquireButton>
              <Link className="btn compact outline" to="/contact">
                Contact Workshop
              </Link>
            </div>
          </aside>
        </div>

        <section style={{ marginTop: 56 }}>
          <h2>Other Workshop Services</h2>
          <div className="related-grid">
            {others.map((s) => (
              <article className="item-card" key={s.slug}>
                <div className="item-body">
                  <span className="item-cat">Workshop Service</span>
                  <h3>
                    <Link to={'/services/' + s.slug}>{s.name}</Link>
                  </h3>
                  <p>{s.shortSummary}</p>
                  <div className="item-foot">
                    <Link className="text-link" to={'/services/' + s.slug}>
                      View Details <Arrow />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      </article>
    </>
  )
}

export default function ProductDetail() {
  const { slug } = useParams()
  const p = products.find((item) => item.slug === slug)
  if (!p) return <Missing />

  const related = products
    .filter((item) => item.slug !== p.slug)
    .sort((a, b) => Number(b.category === p.category) - Number(a.category === p.category))
    .slice(0, 3)

  const images =
    p.image === 'bus'
      ? ['bus', 'seats']
      : p.image === 'ambulance'
        ? ['ambulance', 'medical']
        : [p.image]

  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link> / <Link to="/catalogue">Products &amp; Services</Link> /{' '}
            <span>{p.name}</span>
          </nav>
          <h1>{p.name}</h1>
          <p className="lead">{p.summary}</p>
        </div>
      </section>

      <article className="wrap page-body">
        <div className="detail-grid">
          <div className="stack">
            <Gallery key={p.slug} ids={images} />

            <div className="detail-card">
              <h2>About This Build</h2>
              <p className="muted">{p.description}</p>
              <h3 style={{ marginTop: 8 }}>Key Practical Features</h3>
              <ul className="check-list">
                {p.highlights.map((h) => (
                  <li key={h}>
                    <CheckIcon />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <aside className="detail-card">
            <span className="pill">{p.category}</span>
            <h3>Plan Your Quote</h3>
            <dl className="spec-table">
              <div className="spec-row">
                <dt>Main Daily Use</dt>
                <dd>{p.application}</dd>
              </div>
              <div className="spec-row">
                <dt>What Helps Us Quote Faster</dt>
                <dd>{p.requirements}</dd>
              </div>
              <div className="spec-row">
                <dt>Pricing &amp; Custom Fit-Out</dt>
                <dd>{priceNote}</dd>
              </div>
              <div className="spec-row">
                <dt>Built In</dt>
                <dd>
                  {business.locationFull} by {business.name} ({business.yearsInBusiness} years)
                </dd>
              </div>
            </dl>
            <div className="actions" style={{ justifyContent: 'space-between' }}>
              <CompareControl p={p} />
              <Link className="text-link" to="/compare">
                Open Compare
              </Link>
            </div>
            <div className="actions">
              <EnquireButton ids={[p.slug]}>Add to Quote List</EnquireButton>
              <Link className="btn compact outline" to="/contact">
                Ask a Question
              </Link>
            </div>
          </aside>
        </div>

        <section style={{ marginTop: 56 }}>
          <div className="section-head" style={{ marginBottom: 16 }}>
            <h2>Related Vehicle Builds</h2>
            <Link className="text-link" to="/catalogue">
              View Full Catalogue <Arrow />
            </Link>
          </div>
          <div className="related-grid">
            {related.map((item) => (
              <article className="item-card" key={item.slug}>
                <div className="item-body">
                  <span className="item-cat">{item.category}</span>
                  <h3>
                    <Link to={'/catalogue/' + item.slug}>{item.name}</Link>
                  </h3>
                  <p>{item.summary}</p>
                  <div className="item-foot">
                    <Link className="text-link" to={'/catalogue/' + item.slug}>
                      View Details <Arrow />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      </article>
    </>
  )
}
