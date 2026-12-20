import { useState } from 'react'
import { Link } from 'react-router-dom'
import { products } from './data'
import { Services } from './Company'
import { Arrow, Photo, Gallery } from './ui'
import './home.css'

const byImage = (image: string) => products.find((p) => p.image === image)!
const portraits = ['bus', 'tanker', 'seats'].map(byImage)
const range = ['bus', 'tanker', 'van', 'medical'].map(byImage)
const number = (n: number) => String(n).padStart(2, '0')

function Cover() {
  const [index, setIndex] = useState(0)
  const vehicle = portraits[index]
  const move = (n: number) => setIndex((i) => (i + n + portraits.length) % portraits.length)
  return (
    <section className="am-cover" aria-label="Featured vehicles">
      <div className="am-title">
        <div className="eyebrow">Kolkata, India</div>
        <h1>
          Built around
          <br />
          the work
          <br />
          you do<span>.</span>
        </h1>
        <p className="muted">
          Vehicle body fabrication and specialised vehicles for passenger transport, field service and
          healthcare.
        </p>
        <div className="actions">
          <Link className="btn" to="/catalogue">
            Explore Vehicles <Arrow />
          </Link>
          <Link className="inline" to="/request-quote">
            Request a Quote <Arrow up />
          </Link>
        </div>
      </div>
      <div className="am-show">
        <div className="am-print" key={vehicle.slug}>
          <Photo id={vehicle.image!} priority />
        </div>
        <div className="am-rail">
          <div className="am-counter" aria-live="polite" aria-atomic="true">
            <span>{number(index + 1)}</span>
            <span className="am-scale">
              <i style={{ width: ((index + 1) * 100) / portraits.length + '%' }} />
            </span>
            <span>{number(portraits.length)}</span>
            <Link to={'/catalogue/' + vehicle.slug}>{vehicle.name}</Link>
          </div>
          <button type="button" aria-label="Previous vehicle" className="icon" onClick={() => move(-1)}>
            <Arrow />
          </button>
          <button type="button" aria-label="Next vehicle" className="icon" onClick={() => move(1)}>
            <Arrow />
          </button>
        </div>
      </div>
    </section>
  )
}

function VehicleIndex() {
  const [item, setItem] = useState(range[0])
  return (
    <section className="am-range">
      <div className="wrap section">
        <div className="am-heading">
          <h2>Featured vehicles</h2>
          <Link className="inline" to="/catalogue">
            Full catalogue <Arrow />
          </Link>
        </div>
        <div className="am-split">
          <div className="am-show">
            <div className="am-print" key={item.slug}>
              <Photo id={item.image!} />
            </div>
          </div>
          <div>
            {range.map((p, i) => (
              <button
                type="button"
                key={p.slug}
                aria-pressed={p === item}
                onClick={() => setItem(p)}
                className="am-choice"
              >
                <span>{number(i + 1)}</span>
                {p.name}
                <Arrow />
              </button>
            ))}
            <div aria-live="polite" className="am-details">
              <p>{item.description}</p>
              <Link className="inline" to={'/catalogue/' + item.slug}>
                Explore {item.name.toLowerCase()} <Arrow up />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <>
      <Cover />
      <section className="wrap section am-intro">
        <div>
          <h2>A body shaped by its purpose.</h2>
          <p className="lead">
            A school bus starts with the passenger count. A mobile workshop starts with the tools a crew
            needs on site.
          </p>
          <p className="muted">
            At A. M. Automobiles in Kolkata, the proposed range covers commercial vehicle bodies,
            specialised conversions and interior layouts.
          </p>
          <Link className="inline" to="/about">
            About A. M. Automobiles <Arrow />
          </Link>
        </div>
        <Photo id="tanker" />
      </section>
      <VehicleIndex />
      <section className="wrap section am-cap">
        <div>
          <h2>Capabilities</h2>
          <Link className="inline" to="/capabilities">
            Explore capabilities <Arrow />
          </Link>
        </div>
        <Services />
      </section>
      <section className="am-interiors">
        <div className="wrap section am-split">
          <Photo id="seats" />
          <div>
            <h2>Designed from the inside out.</h2>
            <p>
              Where do passengers put their bags? Can an attendant reach equipment from their seat? The
              answers help determine how much room to leave between seats, storage and doors.
            </p>
            <Photo id="medical" />
          </div>
        </div>
      </section>
      <section className="wrap section am-preview">
        <div className="am-heading">
          <h2>Project gallery</h2>
          <Link className="inline" to="/projects">
            All projects <Arrow />
          </Link>
        </div>
        <Gallery ids={['van', 'bus', 'tanker']} />
      </section>
      <section className="wrap section am-end">
        <h2>
          What are you
          <br />
          looking to build?
        </h2>
        <div>
          <p className="lead">
            Choose a vehicle or service and tell us how you plan to use it. You can leave technical
            details open.
          </p>
          <Link className="btn" to="/request-quote">
            Request a Quote <Arrow up />
          </Link>
        </div>
      </section>
    </>
  )
}
