import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { products, categories, type Product } from './data'
import { useList } from './state'
import { Arrow, Photo } from './ui'
import './catalogue.css'

export const price = 'Price/specifications on request, subject to confirmation.'
const applications = [...new Set(products.map((p) => p.application))].sort()

export function Enquire({ slugs, children }: { slugs: string[]; children?: string }) {
  const [draft, save] = useList('quote')
  const navigate = useNavigate()
  return (
    <button
      className="btn compact"
      onClick={() => {
        save([...new Set([...draft, ...slugs])])
        navigate('/request-quote')
      }}
    >
      {children || (slugs.every((s) => draft.includes(s)) ? 'View enquiry' : 'Add to enquiry')} <Arrow />
    </button>
  )
}

export function SelectProduct({ p, detail = false }: { p: Product; detail?: boolean }) {
  const [items, set] = useList('compare')
  const selected = items.includes(p.slug)
  const full = items.length >= 3 && !selected
  return (
    <div className="ct-controls">
      <label title={full ? 'Remove a vehicle to compare another' : undefined}>
        <input
          type="checkbox"
          aria-label={'Compare ' + p.name}
          checked={selected}
          disabled={full}
          onChange={() => set(selected ? items.filter((id) => id !== p.slug) : [...items, p.slug])}
        />
        Compare
      </label>
      <Enquire slugs={[p.slug]} />
      {detail && (
        <Link className="inline" to="/compare">
          View comparison ({items.length}/3)
        </Link>
      )}
    </div>
  )
}

export function ProductLink({ p }: { p: Product }) {
  return (
    <Link className="ct-link" to={'/catalogue/' + p.slug}>
      {p.name}
      <Arrow up />
    </Link>
  )
}

export default function Catalogue() {
  const [params, update] = useSearchParams()
  const [items] = useList('compare')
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
          [p.name, p.category, p.application, p.description].join(' ').toLowerCase().includes(word),
        ),
  )
  const sort = get('sort')
  if (sort) list.sort((a, b) => a.name.localeCompare(b.name) * (sort === 'desc' ? -1 : 1))
  return (
    <div className="wrap page ct">
      <h1>Vehicle catalogue</h1>
      <div className="ct-filters">
        <label>
          Search
          <input
            type="search"
            placeholder="Vehicle or use"
            value={get('q')}
            onChange={(e) => change('q', e.target.value)}
          />
        </label>
        <label>
          Category
          <select value={get('category')} onChange={(e) => change('category', e.target.value)}>
            <option value="">All vehicles</option>
            {categories.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </label>
        <label>
          Application
          <select value={get('application')} onChange={(e) => change('application', e.target.value)}>
            <option value="">All applications</option>
            {applications.map((a) => (
              <option key={a}>{a}</option>
            ))}
          </select>
        </label>
        <label>
          Sort by
          <select value={sort} onChange={(e) => change('sort', e.target.value)}>
            <option value="">Featured</option>
            <option value="asc">Name A–Z</option>
            <option value="desc">Name Z–A</option>
          </select>
        </label>
      </div>
      <div className="ct-bar">
        <span role="status">
          {list.length} {list.length === 1 ? 'result' : 'results'}
        </span>
        {params.size > 0 && (
          <button className="inline" onClick={() => update({}, { replace: true })}>
            Clear filters
          </button>
        )}
        <Link className="inline" to="/compare">
          Compare ({items.length}/3) <Arrow />
        </Link>
      </div>
      {items.length === 3 && <p role="status">Comparison full. Remove a vehicle to add another.</p>}
      {!list.length ? (
        <div className="section">
          <h2>No vehicles found</h2>
          <p className="lead">Try a shorter search or clear the filters to see the full range.</p>
        </div>
      ) : (
        <>
          <p className="small muted ct-note">Proposed range for client review. {price}</p>
          <div className="ct-list">
            {list.map((p, i) => {
              const large = !sort && !!p.image
              return (
                <article key={p.slug} className={large ? 'ct-card' : 'ct-row'}>
                  {p.image && (
                    <Link to={'/catalogue/' + p.slug}>
                      <Photo id={p.image} priority={i < 2} />
                    </Link>
                  )}
                  <div>
                    <p className="small muted">{p.category}</p>
                    <h2>
                      <ProductLink p={p} />
                    </h2>
                  </div>
                  <SelectProduct p={p} />
                </article>
              )
            })}
          </div>
        </>
      )}
    </div>
  )
}
