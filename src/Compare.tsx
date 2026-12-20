import { Link } from 'react-router-dom'
import { products, type Product } from './data'
import { Photo, Arrow } from './ui'
import { useList } from './state'
import { Enquire, ProductLink, price } from './Catalogue'

export default function Compare() {
  const [ids, set] = useList('compare')
  const list = ids.map((id) => products.find((p) => p.slug === id)).filter((p): p is Product => !!p)
  const options = products.filter((p) => !ids.includes(p.slug))
  function picker(item?: Product) {
    const label = item ? 'Replace ' + item.name : 'Add vehicle'
    return (
      <select
        aria-label={label}
        value=""
        onChange={(e) => {
          const value = e.target.value
          if (value) set(item ? ids.map((id) => (id === item.slug ? value : id)) : [...ids, value])
        }}
      >
        <option value="">{item ? 'Replace vehicle' : 'Add vehicle'}</option>
        {options.map((p) => (
          <option key={p.slug} value={p.slug}>
            {p.name}
          </option>
        ))}
      </select>
    )
  }
  return (
    <div className="wrap page ct">
      <h1>Compare vehicles</h1>
      <p className="lead" role="status">
        {list.length} of 3 selected
      </p>
      <div className="ct-tools">
        {list.length < 3 && picker()}
        {!!list.length && (
          <button className="inline" onClick={() => set([])}>
            Clear comparison
          </button>
        )}
        <Link to="/catalogue" className="inline">
          Browse catalogue <Arrow />
        </Link>
      </div>
      {!list.length ? (
        <p className="lead">
          Choose a vehicle above or use Compare in the catalogue to review applications and enquiry
          requirements side by side.
        </p>
      ) : (
        <>
          {list.length > 1 && (
            <p className="small ct-hint">Scroll across to see all selected vehicles.</p>
          )}
          <div role="region" tabIndex={0} aria-label="Vehicle comparison" className="ct-scroll">
            <table style={{ minWidth: list.length * 252 }}>
              <thead>
                <tr>
                  {list.map((p) => (
                    <th scope="col" key={p.slug}>
                      <ProductLink p={p} />
                      <button
                        className="inline small"
                        aria-label={'Remove ' + p.name}
                        onClick={() => set(ids.filter((id) => id !== p.slug))}
                      >
                        Remove
                      </button>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                <tr>
                  {list.map((p) => (
                    <td key={p.slug}>
                      {p.image ? (
                        <Photo id={p.image} />
                      ) : (
                        <span className="muted">No visual reference available</span>
                      )}
                    </td>
                  ))}
                </tr>
                {(
                  [
                    ['Category', 'category'],
                    ['Application', 'application'],
                    ['Enquiry requirements', 'requirements'],
                    ['Price and specifications', null],
                  ] as const
                ).map(([label, field]) => (
                  <tr key={label}>
                    {list.map((p) => (
                      <td key={p.slug}>
                        <strong>{label}</strong>
                        {field ? p[field] : price}
                      </td>
                    ))}
                  </tr>
                ))}
                <tr>
                  {list.map((p) => (
                    <td key={p.slug}>{picker(p)}</td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
          <div className="ct-tools">
            <Enquire slugs={ids}>Add selection to enquiry</Enquire>
            <p className="small muted">Demo listings pending client verification.</p>
          </div>
        </>
      )}
    </div>
  )
}
