import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  business,
  buyerReviews,
  categories,
  faqs,
  guides,
  industries,
  processSteps,
  products,
  workshopServices,
  type Product,
} from './data'
import { useList } from './state'
import { Arrow, CheckIcon, CopyGstButton, CopyPhoneButton, Gallery, PhoneIcon, Photo, StarRow } from './ui'
import './home.css'

const showcaseProducts = ['bus', 'tanker', 'medical', 'seats', 'van'].map(
  (img) => products.find((p) => p.image === img)!,
)

type FilterTab = 'Featured' | (typeof categories)[number] | 'Workshop Repairs'

function Hero() {
  const [activeIdx, setActiveIdx] = useState(0)
  const current = showcaseProducts[activeIdx]

  return (
    <section className="hero" aria-label="Introduction">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <span className="eyebrow">Kolkata Manufacturer · Est. 16+ Years</span>
          <h1>
            Strong vehicle bodies built for <span>real daily work.</span>
          </h1>
          <p className="hero-lead">
            A. M. Automobiles builds school buses, ambulances, water tankers, cash vans, mobile
            workshops, and commercial load bodies in Kolkata. We also run a full workshop for
            accident repairs, car denting, painting, and AC service.
          </p>
          <div className="hero-pillars">
            <div className="hero-pillar">
              <CheckIcon />
              <span>School &amp; Staff Buses</span>
            </div>
            <div className="hero-pillar">
              <CheckIcon />
              <span>Ambulances &amp; Clinics</span>
            </div>
            <div className="hero-pillar">
              <CheckIcon />
              <span>Tankers &amp; Cash Vans</span>
            </div>
            <div className="hero-pillar">
              <CheckIcon />
              <span>Accident, Paint &amp; AC</span>
            </div>
          </div>
          <div className="actions" style={{ marginTop: 6 }}>
            <Link className="btn" to="/request-quote">
              Get a Free Quote <Arrow />
            </Link>
            <Link className="btn outline" to="/catalogue">
              Explore All Vehicles
            </Link>
          </div>
        </div>

        <div className="hero-showcase">
          <div className="hero-stage">
            <Photo key={current.slug} id={current.image!} priority />
            <span className="hero-stage-badge">{current.category}</span>
          </div>
          <div className="hero-panel">
            <div className="hero-panel-top">
              <div>
                <div className="hero-panel-title">{current.name}</div>
                <p className="hero-panel-desc">{current.summary}</p>
              </div>
              <Link className="btn compact" to={'/catalogue/' + current.slug}>
                View Details <Arrow />
              </Link>
            </div>
            <div className="hero-thumbs" role="group" aria-label="Switch featured vehicle photo">
              {showcaseProducts.map((p, idx) => (
                <button
                  key={p.slug}
                  type="button"
                  className="hero-tab"
                  aria-pressed={idx === activeIdx}
                  onClick={() => setActiveIdx(idx)}
                >
                  {p.shortName}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function TrustStats() {
  return (
    <section className="stats-band" aria-label="Company highlights">
      <div className="wrap stats-grid">
        <div className="stat-box">
          <div className="stat-value">{business.yearsInBusiness} Years</div>
          <div className="stat-label">Serving Kolkata &amp; West Bengal</div>
        </div>
        <div className="stat-box">
          <div className="stat-value">{business.teamSize}</div>
          <div className="stat-label">Skilled workshop team</div>
        </div>
        <div className="stat-box">
          <div className="stat-value">{business.rating} / 5 Rating</div>
          <div className="stat-label">100% Quality, Delivery &amp; Response</div>
        </div>
        <div className="stat-box">
          <div className="stat-value">GST Since {business.gstSince}</div>
          <div className="stat-label">{business.responseRate} call response rate</div>
        </div>
      </div>
    </section>
  )
}

function ProductsShowcase() {
  const [tab, setTab] = useState<FilterTab>('Featured')
  const [compareIds, setCompareIds] = useList('compare')
  const [quoteIds, setQuoteIds] = useList('quote')
  const navigate = useNavigate()

  const tabs: FilterTab[] = ['Featured', ...categories, 'Workshop Repairs']

  const visibleProducts: Product[] =
    tab === 'Featured'
      ? products.slice(0, 6)
      : tab === 'Workshop Repairs'
        ? []
        : products.filter((p) => p.category === tab)

  function addQuote(id: string) {
    setQuoteIds([...new Set([...quoteIds, id])])
    navigate('/request-quote')
  }

  function toggleCompare(slug: string) {
    if (compareIds.includes(slug)) {
      setCompareIds(compareIds.filter((s) => s !== slug))
    } else if (compareIds.length < 3) {
      setCompareIds([...compareIds, slug])
    }
  }

  return (
    <section className="section wrap" id="products">
      <div className="section-head">
        <div className="section-head-copy">
          <span className="eyebrow">Products &amp; Services</span>
          <h2>Vehicle Fabrication &amp; Workshop Care</h2>
          <p className="muted">
            Pick a category below to see what we build and repair. You can compare up to 3 vehicles
            side by side or add any item directly to your quote list.
          </p>
        </div>
        <Link className="text-link" to="/catalogue">
          See all 13 vehicles &amp; 5 services <Arrow />
        </Link>
      </div>

      <div className="filter-tabs" role="group" aria-label="Filter by product category">
        {tabs.map((t) => (
          <button
            key={t}
            type="button"
            className="filter-tab"
            aria-pressed={tab === t}
            onClick={() => setTab(t)}
          >
            {t}
          </button>
        ))}
      </div>

      {tab === 'Workshop Repairs' ? (
        <div className="cards-grid">
          {workshopServices.map((s) => (
            <article className="item-card" key={s.slug}>
              <Link className="item-media" to={'/services/' + s.slug}>
                <Photo id={s.image} />
              </Link>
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
                  <button
                    type="button"
                    className="btn compact primary"
                    onClick={() => addQuote(s.name)}
                  >
                    Book Enquiry
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="cards-grid">
          {visibleProducts.map((p) => {
            const inCompare = compareIds.includes(p.slug)
            const compareFull = compareIds.length >= 3 && !inCompare
            return (
              <article className="item-card" key={p.slug}>
                <Link className="item-media" to={'/catalogue/' + p.slug}>
                  <Photo id={p.image} />
                  {p.tag && <span className="item-tag">{p.tag}</span>}
                </Link>
                <div className="item-body">
                  <span className="item-cat">{p.category}</span>
                  <h3>
                    <Link to={'/catalogue/' + p.slug}>{p.name}</Link>
                  </h3>
                  <p>{p.summary}</p>
                  <div className="item-foot">
                    <label
                      className="ct-compare-toggle"
                      title={compareFull ? 'You can compare up to 3 vehicles at once' : undefined}
                    >
                      <input
                        type="checkbox"
                        checked={inCompare}
                        disabled={compareFull}
                        onChange={() => toggleCompare(p.slug)}
                      />
                      <span>Compare</span>
                    </label>
                    <div className="actions" style={{ gap: 8 }}>
                      <Link className="btn compact subtle" to={'/catalogue/' + p.slug}>
                        Details
                      </Link>
                      <button
                        type="button"
                        className="btn compact primary"
                        onClick={() => addQuote(p.slug)}
                      >
                        Quote
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      )}
    </section>
  )
}

function AboutBand() {
  return (
    <section className="section section-alt">
      <div className="wrap about-grid">
        <div className="stack">
          <span className="eyebrow">About A. M. Automobiles</span>
          <h2>Practical metalwork and honest vehicle care in Kolkata.</h2>
          <p className="lead">
            Led by proprietor <strong>{business.proprietor}</strong>, A. M. Automobiles has spent
            more than {business.yearsInBusiness} years building reliable commercial vehicle bodies
            and repairing cars and fleets across Kolkata and West Bengal.
          </p>
          <p className="muted">
            We keep our work straightforward: listen to how the vehicle is actually used every day,
            build strong framing and tidy interiors that hold up in local weather, and deliver with
            clear GST billing.
          </p>
          <dl className="fact-grid">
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
              <dt>GST Registered</dt>
              <dd>{business.gstNumber}</dd>
            </div>
          </dl>
          <div className="actions" style={{ marginTop: 6 }}>
            <Link className="btn primary" to="/about">
              More About Our Workshop <Arrow />
            </Link>
            <CopyGstButton />
          </div>
        </div>
        <div className="stack">
          <Photo id="tanker" />
          <div className="fact-grid">
            <div className="fact-card">
              <dt>Verified Location</dt>
              <dd>{business.city}, {business.state}</dd>
            </div>
            <div className="fact-card">
              <dt>Proprietor</dt>
              <dd>{business.proprietor}</dd>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function IndustriesExplorer() {
  const [selectedId, setSelectedId] = useState(industries[0].id)
  const current = industries.find((ind) => ind.id === selectedId) || industries[0]

  return (
    <section className="section wrap">
      <div className="section-head">
        <div className="section-head-copy">
          <span className="eyebrow">Who We Build For</span>
          <h2>Choose Your Sector to See Matching Vehicles</h2>
          <p className="muted">
            Not sure which body type fits your job? Select your industry below to see what we build
            and maintain for teams like yours.
          </p>
        </div>
      </div>

      <div className="industry-layout">
        <div className="industry-list" role="group" aria-label="Select industry">
          {industries.map((ind) => (
            <button
              key={ind.id}
              type="button"
              className="industry-btn"
              aria-pressed={ind.id === selectedId}
              onClick={() => setSelectedId(ind.id)}
            >
              <span>{ind.name}</span>
              <Arrow />
            </button>
          ))}
        </div>

        <div className="industry-detail" aria-live="polite">
          <div className="stack" style={{ gap: 16 }}>
            <span className="pill pine">{current.name}</span>
            <h3>{current.headline}</h3>
            <p className="muted">{current.description}</p>
            <ul className="check-list">
              {current.needs.map((n) => (
                <li key={n}>
                  <CheckIcon />
                  <span>{n}</span>
                </li>
              ))}
            </ul>
            <div>
              <p className="small" style={{ fontWeight: 700, color: 'var(--brand)' }}>
                Recommended builds &amp; services:
              </p>
              <div className="rec-links">
                {current.recommendedSlugs.map((slug) => {
                  const p = products.find((item) => item.slug === slug)
                  if (!p) return null
                  return (
                    <Link key={slug} className="rec-chip" to={'/catalogue/' + slug}>
                      {p.shortName}
                    </Link>
                  )
                })}
                {current.recommendedServices?.map((srvName) => {
                  const s = workshopServices.find((item) => item.name === srvName)
                  if (!s) return null
                  return (
                    <Link key={s.slug} className="rec-chip" to={'/services/' + s.slug}>
                      {s.name}
                    </Link>
                  )
                })}
              </div>
            </div>
            <div className="actions">
              <Link className="btn compact" to="/request-quote">
                Discuss Your Project <Arrow />
              </Link>
            </div>
          </div>
          <Photo key={current.id} id={current.image} />
        </div>
      </div>
    </section>
  )
}

function ProcessBand() {
  return (
    <section className="section section-dark">
      <div className="wrap">
        <div className="section-head">
          <div className="section-head-copy">
            <span className="eyebrow">How We Work</span>
            <h2>Four Clear Steps From Chassis to Handover</h2>
            <p className="muted">
              No confusing paperwork or guesswork. You stay in the loop from the first drawing to
              final inspection.
            </p>
          </div>
          <Link className="btn" to="/request-quote">
            Start Your Enquiry <Arrow />
          </Link>
        </div>
        <div className="process-grid">
          {processSteps.map((s) => (
            <div className="process-card" key={s.step}>
              <div className="process-num">{s.step}</div>
              <h3>{s.title}</h3>
              <p>{s.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function GalleryPreview() {
  return (
    <section className="section wrap">
      <div className="section-head">
        <div className="section-head-copy">
          <span className="eyebrow">Workshop Gallery</span>
          <h2>Recent Vehicle Bodies &amp; Interiors</h2>
          <p className="muted">
            Click any photograph to open a larger view. Use arrow keys or swipe on mobile to step
            through our work.
          </p>
        </div>
        <Link className="text-link" to="/gallery">
          Open full gallery <Arrow />
        </Link>
      </div>
      <Gallery ids={['bus', 'seats', 'medical']} />
    </section>
  )
}

function RatingsBand() {
  return (
    <section className="section section-alt">
      <div className="wrap">
        <div className="section-head">
          <div className="section-head-copy">
            <span className="eyebrow">Verified Buyer Feedback</span>
            <h2>Rated 5.0 out of 5 by Buyers</h2>
            <p className="muted">
              Real customer satisfaction scores across quality, timely delivery, and response.
            </p>
          </div>
          <Link className="text-link" to="/contact">
            Contact Our Workshop <Arrow />
          </Link>
        </div>

        <div className="reviews-layout">
          <div className="rating-summary">
            <div className="rating-big">
              <strong>{business.rating}</strong>
              <span>/ 5.0</span>
            </div>
            <StarRow count={5} />
            <p className="small" style={{ color: '#cde0dc' }}>
              Based on {business.ratingCount} verified buyer ratings with an{' '}
              {business.responseRate} call response rate.
            </p>
            <div className="meter-list">
              {[
                ['Quality', business.qualityScore],
                ['Delivery', business.deliveryScore],
                ['Response', business.responseScore],
              ].map(([label, score]) => (
                <div className="meter-row" key={label}>
                  <div className="meter-label">
                    <span>{label}</span>
                    <strong>{score}</strong>
                  </div>
                  <div className="meter-track">
                    <div className="meter-fill" style={{ width: score }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="review-cards">
            {buyerReviews.map((r) => (
              <article className="review-card" key={r.name}>
                <div className="review-head">
                  <div className="review-avatar" aria-hidden="true">
                    {r.name.charAt(0)}
                  </div>
                  <div>
                    <strong>{r.name}</strong>
                    <div className="small muted">
                      {r.location} · {r.date}
                    </div>
                  </div>
                </div>
                <StarRow count={r.rating} />
                <p style={{ fontSize: 15.5, fontWeight: 600, color: 'var(--brand-dark)' }}>
                  {r.service}
                </p>
                <p className="small muted">{r.note}</p>
                <div className="review-tags">
                  {r.tags.map((t) => (
                    <span className="pill pine" key={t}>
                      {t}
                    </span>
                  ))}
                </div>
                {r.sellerReply && (
                  <div className="review-reply">
                    <strong>Reply from A. M. Automobiles:</strong> {r.sellerReply}
                  </div>
                )}
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function FaqSection() {
  const [topic, setTopic] = useState<'All' | 'Fabrication' | 'Repairs' | 'Orders & Billing'>('All')
  const visible = topic === 'All' ? faqs : faqs.filter((f) => f.topic === topic)

  return (
    <section className="section wrap" id="faq">
      <div className="faq-layout">
        <div className="stack">
          <span className="eyebrow">Common Questions</span>
          <h2>Quick Answers Before You Call</h2>
          <p className="muted">
            Straight answers about supplying a chassis, custom interiors, car repairs, and GST
            billing.
          </p>
          <div className="filter-tabs" style={{ marginBottom: 4 }}>
            {(['All', 'Fabrication', 'Repairs', 'Orders & Billing'] as const).map((t) => (
              <button
                key={t}
                type="button"
                className="filter-tab"
                style={{ minHeight: 36, padding: '6px 12px', fontSize: 13.5 }}
                aria-pressed={topic === t}
                onClick={() => setTopic(t)}
              >
                {t}
              </button>
            ))}
          </div>
          <Link className="btn outline compact" to="/contact" style={{ width: 'fit-content' }}>
            Still have a question? Contact us <Arrow />
          </Link>
        </div>

        <div className="faq-list">
          {visible.map((item, idx) => (
            <details className="faq-item" key={item.question} open={idx === 0}>
              <summary>
                <span>{item.question}</span>
                <span className="faq-plus" aria-hidden="true">
                  +
                </span>
              </summary>
              <div className="faq-answer">{item.answer}</div>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

function GuidesPreview() {
  return (
    <section className="section section-alt">
      <div className="wrap">
        <div className="section-head">
          <div className="section-head-copy">
            <span className="eyebrow">Practical Guides</span>
            <h2>Helpful Notes for Vehicle Buyers &amp; Fleet Owners</h2>
            <p className="muted">
              Short, plain checklists from our workshop to help you plan bus layouts, ambulance
              interiors, and monsoon paint care.
            </p>
          </div>
          <Link className="text-link" to="/guides">
            Read all guides <Arrow />
          </Link>
        </div>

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
                <div style={{ marginTop: 'auto', paddingTop: 8 }}>
                  <Link className="text-link" to={'/guides/' + g.slug}>
                    Read Guide <Arrow />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function QuickEnquiryBand() {
  return (
    <section className="section wrap" id="quick-contact">
      <div className="section-head">
        <div className="section-head-copy">
          <span className="eyebrow">Get In Touch</span>
          <h2>Call Us About Your Vehicle Build or Repair</h2>
          <p className="muted">
            Speak directly with our Kolkata workshop team to discuss chassis fitment, seating
            layouts, custom body fabrication, or car repair work.
          </p>
        </div>
      </div>

      <div className="contact-band">
        <div className="info-panel">
          <h3>Company Details</h3>
          <dl className="info-list">
            <div className="info-row">
              <dt>Company Name</dt>
              <dd>{business.name}</dd>
            </div>
            <div className="info-row">
              <dt>Contact Person</dt>
              <dd>
                {business.proprietor} ({business.role})
              </dd>
            </div>
            <div className="info-row">
              <dt>Call Us</dt>
              <dd>
                <a className="text-link" href={business.phoneHref}>
                  {business.phoneDisplay}
                </a>
              </dd>
            </div>
            <div className="info-row">
              <dt>Location</dt>
              <dd>{business.locationFull}</dd>
            </div>
            <div className="info-row">
              <dt>Experience &amp; Team</dt>
              <dd>
                {business.yearsInBusiness} years · {business.teamSize}
              </dd>
            </div>
            <div className="info-row">
              <dt>GST Number (Since {business.gstSince})</dt>
              <dd style={{ marginTop: 4 }}>
                <CopyGstButton />
              </dd>
            </div>
          </dl>
        </div>

        <div className="info-panel" style={{ background: 'var(--brand)', color: '#ffffff', borderColor: 'var(--brand)' }}>
          <span className="eyebrow" style={{ color: '#f6c478' }}>Direct Workshop Call</span>
          <h3 style={{ color: '#ffffff', fontSize: 'clamp(24px, 2.4vw, 32px)' }}>
            Call {business.name}
          </h3>
          <p style={{ color: '#d4e5e1', fontSize: 16 }}>
            Reach our Kolkata workshop directly on our business phone number ({business.responseRate}{' '}
            call response rate).
          </p>

          <a
            href={business.phoneHref}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 12,
              fontFamily: 'var(--display)',
              fontSize: 'clamp(26px, 3vw, 38px)',
              fontWeight: 700,
              color: '#f6c478',
              letterSpacing: '-0.02em',
              marginBlock: 4,
            }}
          >
            <PhoneIcon />
            <span>{business.phoneDisplay}</span>
          </a>

          <div className="actions">
            <a className="btn" href={business.phoneHref}>
              <PhoneIcon /> Call Now
            </a>
            <CopyPhoneButton />
            <Link className="btn outline-light compact" to="/catalogue">
              Browse Vehicles <Arrow />
            </Link>
          </div>

          <div style={{ borderTop: '1px solid rgb(255 255 255 / 16%)', paddingTop: 16, marginTop: 4 }}>
            <p className="small" style={{ color: '#f6c478', fontWeight: 700, marginBottom: 8 }}>
              Helpful details to keep handy when calling:
            </p>
            <ul className="check-list">
              <li style={{ color: '#e4eeec' }}>
                <CheckIcon />
                <span>Vehicle or chassis model (or car make for denting, painting, and AC)</span>
              </li>
              <li style={{ color: '#e4eeec' }}>
                <CheckIcon />
                <span>Number of seats, tank volume, or equipment to fit inside</span>
              </li>
              <li style={{ color: '#e4eeec' }}>
                <CheckIcon />
                <span>Your delivery city and preferred timeline</span>
              </li>
            </ul>
          </div>

          <div style={{ paddingTop: 4 }}>
            <Link className="text-link" to="/request-quote" style={{ color: '#f6c478', borderBottomColor: 'rgb(246 196 120 / 45%)' }}>
              Want to prepare a written spec list first? Open Quote Builder <Arrow />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <>
      <Hero />
      <TrustStats />
      <ProductsShowcase />
      <AboutBand />
      <IndustriesExplorer />
      <ProcessBand />
      <GalleryPreview />
      <RatingsBand />
      <FaqSection />
      <GuidesPreview />
      <QuickEnquiryBand />
    </>
  )
}
