import { Link } from 'react-router-dom'
import { products, type Product } from './data'
import { Arrow, Photo } from './ui'
import { useList } from './state'
import { EnquireButton, priceNote } from './Catalogue'
import './catalogue.css'

export default function Compare() {
  const [ids, set] = useList('compare')
  const list = ids
    .map((id) => products.find((p) => p.slug === id))
    .filter((p): p is Product => Boolean(p))
  const available = products.filter((p) => !ids.includes(p.slug))

  function picker(replaceItem?: Product) {
    return (
      <select
        aria-label={replaceItem ? 'Replace ' + replaceItem.name : 'Add vehicle to compare'}
        value=""
        onChange={(e) => {
          const val = e.target.value
          if (!val) return
          set(replaceItem ? ids.map((id) => (id === replaceItem.slug ? val : id)) : [...ids, val])
        }}
      >
        <option value="">{replaceItem ? 'Swap vehicle...' : '+ Add a vehicle to compare'}</option>
        {available.map((p) => (
          <option key={p.slug} value={p.slug}>
            {p.name}
          </option>
        ))}
      </select>
    )
  }

  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link> / <Link to="/catalogue">Products &amp; Services</Link> /{' '}
            <span>Compare Vehicles</span>
          </nav>
          <h1>Compare Vehicles Side by Side</h1>
          <p className="lead">
            Pick up to 3 vehicle builds to compare daily uses, key features, and what details to
            share for a quote.
          </p>
        </div>
      </section>

      <div className="wrap page-body">
        <div className="compare-tools">
          <strong role="status">{list.length} of 3 selected</strong>
          {list.length < 3 && picker()}
          {list.length > 0 && (
            <button type="button" className="text-link" onClick={() => set([])}>
              Clear all
            </button>
          )}
          <Link className="text-link" to="/catalogue" style={{ marginLeft: 'auto' }}>
            Browse Full Catalogue <Arrow />
          </Link>
        </div>

        {!list.length ? (
          <div className="form-card" style={{ alignItems: 'start' }}>
            <h2>No vehicles selected yet</h2>
            <p className="muted">
              Choose a vehicle from the dropdown above, or tick the Compare box on any vehicle card
              in our catalogue.
            </p>
            <div className="actions">
              <button
                type="button"
                className="btn compact primary"
                onClick={() => set(['school-bus', 'water-tanker', 'ambulance-interior'])}
              >
                Load Popular 3-Vehicle Comparison
              </button>
              <Link className="btn compact outline" to="/catalogue">
                Browse Catalogue
              </Link>
            </div>
          </div>
        ) : (
          <>
            <div className="compare-scroll" role="region" tabIndex={0} aria-label="Vehicle comparison table">
              <table className="compare-table">
                <thead>
                  <tr>
                    <th className="row-label" scope="col">
                      Vehicle
                    </th>
                    {list.map((p) => (
                      <th key={p.slug} scope="col">
                        <div style={{ display: 'grid', gap: 6 }}>
                          <Link
                            to={'/catalogue/' + p.slug}
                            style={{ fontFamily: 'var(--display)', fontSize: 19, color: 'var(--brand)' }}
                          >
                            {p.name}
                          </Link>
                          <button
                            type="button"
                            className="text-link small"
                            style={{ width: 'fit-content' }}
                            onClick={() => set(ids.filter((id) => id !== p.slug))}
                          >
                            Remove
                          </button>
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <th className="row-label" scope="row">
                      Visual
                    </th>
                    {list.map((p) => (
                      <td key={p.slug}>
                        <Photo id={p.image} />
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <th className="row-label" scope="row">
                      Category
                    </th>
                    {list.map((p) => (
                      <td key={p.slug}>
                        <span className="pill pine">{p.category}</span>
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <th className="row-label" scope="row">
                      Daily Use
                    </th>
                    {list.map((p) => (
                      <td key={p.slug}>{p.application}</td>
                    ))}
                  </tr>
                  <tr>
                    <th className="row-label" scope="row">
                      Key Highlights
                    </th>
                    {list.map((p) => (
                      <td key={p.slug}>
                        <ul className="check-list" style={{ gap: 6 }}>
                          {p.highlights.slice(0, 3).map((h) => (
                            <li key={h} style={{ fontSize: 14 }}>
                              <span>• {h}</span>
                            </li>
                          ))}
                        </ul>
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <th className="row-label" scope="row">
                      Quote Details Needed
                    </th>
                    {list.map((p) => (
                      <td key={p.slug} className="small">
                        {p.requirements}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <th className="row-label" scope="row">
                      Pricing
                    </th>
                    {list.map((p) => (
                      <td key={p.slug} className="small muted">
                        {priceNote}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <th className="row-label" scope="row">
                      Swap Vehicle
                    </th>
                    {list.map((p) => (
                      <td key={p.slug}>{picker(p)}</td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="actions" style={{ marginTop: 24 }}>
              <EnquireButton ids={ids}>{`Transfer All ${list.length} to Quote Builder`}</EnquireButton>
              <Link className="btn compact outline" to="/catalogue">
                Add Another Vehicle
              </Link>
            </div>
          </>
        )}
      </div>
    </>
  )
}
