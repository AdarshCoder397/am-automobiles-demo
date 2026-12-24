import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { categories, products, workshopServices, type Product } from './data'
import { useList } from './state'
import { Arrow, Photo } from './ui'
import './catalogue.css'

export const priceNote = 'Pricing is quoted based on chassis size, materials, and interior fittings.'
const applications = [...new Set(products.map((p) => p.application))].sort()

export function EnquireButton({ ids, children }: { ids: string[]; children?: string }) {
  const [draft, save] = useList('quote')
  const navigate = useNavigate()
  const alreadyAdded = ids.every((id) => draft.includes(id))
  return (
    <button
      type="button"
      className="btn compact primary"
      onClick={() => {
        save([...new Set([...draft, ...ids])])
        navigate('/request-quote')
      }}
    >
      {children || (alreadyAdded ? 'In Quote List' : 'Add to Quote')} <Arrow />
    </button>
  )
}

export function CompareControl({ p }: { p: Product }) {
  const [items, set] = useList('compare')
  const selected = items.includes(p.slug)
  const full = items.length >= 3 && !selected
  return (
    <label
      className="ct-compare-toggle"
      title={full ? 'Remove a vehicle from Compare to add another' : undefined}
    >
      <input
        type="checkbox"
        aria-label={'Compare ' + p.name}
        checked={selected}
        disabled={full}
        onChange={() => set(selected ? items.filter((id) => id !== p.slug) : [...items, p.slug])}
      />
      <span>{selected ? 'Comparing' : 'Compare'}</span>
    </label>
  )
}

export default function Catalogue() {
  const [params, update] = useSearchParams()
  const [compareItems] = useList('compare')
  const get = (key: string) => params.get(key) || ''

  function change(key: string, value: string) {
    const next = new URLSearchParams(params)
    if (value) next.set(key, value)
    else next.delete(key)
    update(next, { replace: true, preventScrollReset: true })
  }

  const q = get('q').trim().toLowerCase()
  const list = products.filter(
    (p) =>
      (!get('category') || p.category === get('category')) &&
      (!get('application') || p.application === get('application')) &&
      q
        .split(/\s+/)
        .every((word) =>
          [p.name, p.category, p.application, p.summary, p.description]
            .join(' ')
            .toLowerCase()
            .includes(word),
        ),
  )

  const sort = get('sort')
  if (sort) {
    list.sort((a, b) => a.name.localeCompare(b.name) * (sort === 'desc' ? -1 : 1))
  }

  const matchingServices = q
    ? workshopServices.filter((s) =>
        [s.name, s.shortSummary, s.description, s.bestFor].join(' ').toLowerCase().includes(q),
      )
    : workshopServices

  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link> / <span>Products &amp; Services</span>
          </nav>
          <h1>Products &amp; Services Catalogue</h1>
          <p className="lead">
            Explore all 13 vehicle body builds and 5 workshop repair services offered by A. M.
            Automobiles in Kolkata.
          </p>
        </div>
      </section>

      <div className="wrap page-body">
        <div className="ct-controls-bar" role="search" aria-label="Filter vehicle catalogue">
          <label>
            Search vehicles or repairs
            <input
              type="search"
              placeholder="e.g. ambulance, bus, tanker, AC"
              value={get('q')}
              onChange={(e) => change('q', e.target.value)}
            />
          </label>
          <label>
            Category
            <select value={get('category')} onChange={(e) => change('category', e.target.value)}>
              <option value="">All categories</option>
              {categories.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </label>
          <label>
            Daily Use
            <select
              value={get('application')}
              onChange={(e) => change('application', e.target.value)}
            >
              <option value="">All uses</option>
              {applications.map((a) => (
                <option key={a} value={a}>
                  {a}
                </option>
              ))}
            </select>
          </label>
          <label>
            Sort By
            <select value={sort} onChange={(e) => change('sort', e.target.value)}>
              <option value="">Featured</option>
              <option value="asc">Name A to Z</option>
              <option value="desc">Name Z to A</option>
            </select>
          </label>
        </div>

        <div className="ct-status-bar">
          <div className="actions">
            <strong role="status">
              Showing {list.length} {list.length === 1 ? 'vehicle build' : 'vehicle builds'}
            </strong>
            {params.size > 0 && (
              <button
                type="button"
                className="text-link"
                onClick={() => update({}, { replace: true })}
              >
                Reset filters
              </button>
            )}
          </div>
          <Link className="btn compact outline" to="/compare">
            Compare Selected ({compareItems.length}/3) <Arrow />
          </Link>
        </div>

        {!list.length ? (
          <div className="form-card" style={{ alignItems: 'start' }}>
            <h2>No vehicle builds matched your filter</h2>
            <p className="muted">
              Try a simpler search term or clear your filters to browse our complete fabrication
              range.
            </p>
            <button type="button" className="btn compact" onClick={() => update({}, { replace: true })}>
              Show All Vehicles
            </button>
          </div>
        ) : (
          <div className="cards-grid">
            {list.map((p, idx) => (
              <article key={p.slug} className="item-card">
                <Link className="item-media" to={'/catalogue/' + p.slug}>
                  <Photo id={p.image} priority={idx < 3} />
                  {p.tag && <span className="item-tag">{p.tag}</span>}
                </Link>
                <div className="item-body">
                  <span className="item-cat">{p.category}</span>
                  <h3>
                    <Link to={'/catalogue/' + p.slug}>{p.name}</Link>
                  </h3>
                  <p>{p.summary}</p>
                  <div className="item-foot">
                    <CompareControl p={p} />
                    <div className="actions" style={{ gap: 8 }}>
                      <Link className="btn compact subtle" to={'/catalogue/' + p.slug}>
                        Details
                      </Link>
                      <EnquireButton ids={[p.slug]}>Quote</EnquireButton>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        <section style={{ marginTop: 64 }} id="workshop-services">
          <div className="section-head">
            <div className="section-head-copy">
              <span className="eyebrow">Workshop &amp; Car Services</span>
              <h2>Accident Repair, Denting, Painting &amp; AC Care</h2>
              <p className="muted">
                Alongside new body building, our Kolkata workshop handles day-to-day repairs for
                private cars, vans, buses, and commercial fleets.
              </p>
            </div>
          </div>

          <div className="cards-grid">
            {matchingServices.map((s) => (
              <article key={s.slug} className="item-card">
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
                      View Service <Arrow />
                    </Link>
                    <EnquireButton ids={[s.name]}>Enquire</EnquireButton>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </>
  )
}
