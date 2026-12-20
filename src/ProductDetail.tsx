import { Link, useParams } from 'react-router-dom'
import { content } from './integrations'
const products = content.catalogue
import { Gallery, Missing } from './ui'
import { ProductLink, SelectProduct, price } from './Catalogue'

export default function ProductDetail() {
  const { slug } = useParams()
  const p = products.find((item) => item.slug === slug)
  if (!p) return <Missing />
  const related = products
    .filter((item) => item !== p)
    .sort((a, b) => Number(b.category === p.category) - Number(a.category === p.category))
    .slice(0, 3)
  const images = p.image === 'bus' ? ['bus', 'seats'] : p.image ? [p.image] : []
  return (
    <article className="wrap page ct">
      <nav className="ct-crumb small" aria-label="Breadcrumb">
        <Link to="/">Home</Link> / <Link to="/catalogue">Catalogue</Link> / {p.name}
      </nav>
      <div className="ct-detail">
        <div>
          <p className="eyebrow">{p.category}</p>
          <h1>{p.name}</h1>
          <p className="lead">{p.description}</p>
          <SelectProduct p={p} detail />
        </div>
        {!!images.length && (
          <div className="ct-gallery">
            <Gallery key={slug} ids={images} />
          </div>
        )}
        <div className="ct-spec">
          <dl>
            <dt>Intended use</dt>
            <dd>{p.application}</dd>
            <dt>What to include in your enquiry</dt>
            <dd>{p.requirements}</dd>
            {Object.entries(content.specifications[p.slug] || {}).map(([key, value]) => (
              <div key={key}>
                <dt>{key}</dt>
                <dd>{value}</dd>
              </div>
            ))}
            <dt>Availability</dt>
            <dd>{price} Dimensions, compatibility and equipment need individual confirmation.</dd>
            {!images.length && (
              <>
                <dt>Photography</dt>
                <dd>No visual reference available for this entry.</dd>
              </>
            )}
          </dl>
          <p className="muted small">Demo listing pending client verification.</p>
        </div>
      </div>
      <section className="ct-related">
        <h2>Related vehicles</h2>
        {related.map((item) => (
          <ProductLink p={item} key={item.slug} />
        ))}
      </section>
    </article>
  )
}
