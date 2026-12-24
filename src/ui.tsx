import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { business, products, workshopServices } from './data'

const alts: Record<string, string> = {
  bus: 'Yellow school bus body built by A. M. Automobiles with passenger door open',
  tanker: 'Blue water tanker body with rear climbing ladder, side rails, and valve bay',
  seats: 'School bus interior showing cushioned seat rows, window safety bars, and overhead bag racks',
  medical: 'Ambulance interior showing stretcher platform, attendant side bench, and storage cabinet',
  van: 'Pale blue mobile workshop van body with enclosed steel sides and side windows',
  ambulance: 'White ambulance van body fabricated with roof beacon and wide passenger windows',
  'mobile-hospital': 'Orange and white mobile hospital van interior with stretcher, cabinets, and attendant bench',
  'cash-van': 'White Bolero cash van body with mesh-protected guard windows and secure rear compartment',
  hearse: 'Hearse van interior fitted with stainless-steel freezer box, green curtains, and side bench',
  'mini-truck': 'Compact white enclosed mini-truck delivery body with rear double doors and side roller shutter',
  truck: 'Blue and orange multi-axle commercial truck cargo body with heavy steel frame',
  'van-body': 'Enclosed commercial box van body fitted on an Eicher truck chassis',
  coach: 'Wide passenger bus and coach interior aisle with brown cushioned seating and chequered floor',
  accident: 'Collision-damaged utility vehicle inside the A. M. Automobiles workshop for accident repair',
  denting: 'Freshly dented and painted white utility SUV inside the Kolkata workshop',
  'body-repair': 'Before and after view of white SUV rust repair and full-body repainting by A. M. Automobiles',
  'car-ac': 'Workshop technician checking car AC pressure with dual manifold gauges and hoses',
  alterations: 'Refurbished white Force Trax Cruiser with clean paint finish and rear entry step',
}

export function Arrow({ up = false }: { up?: boolean }) {
  return (
    <svg
      aria-hidden="true"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path transform={up ? 'rotate(-45 12 12)' : undefined} d="M4 12h16m-6-6 6 6-6 6" />
    </svg>
  )
}

export function CheckIcon() {
  return (
    <svg
      aria-hidden="true"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M20 6 9 17l-5-5" />
    </svg>
  )
}

export function StarRow({ count = 5 }: { count?: number }) {
  return (
    <span className="stars" aria-label={count + ' out of 5 stars'}>
      {Array.from({ length: count }).map((_, idx) => (
        <svg key={idx} aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
          <path d="m12 2.5 2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4 6.1 20.5l1.2-6.5-4.8-4.6 6.6-.9L12 2.5Z" />
        </svg>
      ))}
    </span>
  )
}

export function PhoneIcon() {
  return (
    <svg
      aria-hidden="true"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  )
}

export function CopyPhoneButton() {
  const [copied, setCopied] = useState(false)
  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(business.phoneDisplay)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2200)
    } catch {
      setCopied(false)
    }
  }
  return (
    <button type="button" className="gst-copy-btn" onClick={handleCopy}>
      <span>{copied ? 'Number Copied!' : 'Copy Number'}</span>
    </button>
  )
}

export function CopyGstButton() {
  const [copied, setCopied] = useState(false)
  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(business.gstNumber)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2200)
    } catch {
      setCopied(false)
    }
  }
  return (
    <button type="button" className="gst-copy-btn" onClick={handleCopy}>
      <span>{business.gstNumber}</span>
      <span>{copied ? 'Copied!' : 'Copy GST'}</span>
    </button>
  )
}

export function VehicleSketch({ category, label }: { category: string; label: string }) {
  const isMedical = category.includes('Medical')
  const isRepair = category.includes('Repair') || category.includes('Service')
  const isPassenger = category.includes('Passenger')
  return (
    <div className="sketch-card" aria-hidden="true">
      <div className="sketch-grid" />
      <svg className="sketch-svg" viewBox="0 0 240 120" fill="none">
        {isMedical ? (
          <>
            <rect x="28" y="28" width="144" height="58" rx="8" stroke="currentColor" strokeWidth="2.5" />
            <path d="M172 44h28l14 18v24h-42V44Z" stroke="currentColor" strokeWidth="2.5" />
            <path d="M96 42v28M82 56h28" stroke="#C97A18" strokeWidth="4" strokeLinecap="round" />
            <circle cx="68" cy="88" r="13" fill="#F7F4EE" stroke="currentColor" strokeWidth="2.5" />
            <circle cx="182" cy="88" r="13" fill="#F7F4EE" stroke="currentColor" strokeWidth="2.5" />
          </>
        ) : isRepair ? (
          <>
            <path
              d="M44 74h152v14H44V74Zm16 0 18-26h74l22 26"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
            <circle cx="76" cy="90" r="12" fill="#F7F4EE" stroke="currentColor" strokeWidth="2.5" />
            <circle cx="166" cy="90" r="12" fill="#F7F4EE" stroke="currentColor" strokeWidth="2.5" />
            <path d="M108 32h24m-12-12v24" stroke="#C97A18" strokeWidth="3.5" strokeLinecap="round" />
          </>
        ) : isPassenger ? (
          <>
            <rect x="24" y="26" width="192" height="60" rx="8" stroke="currentColor" strokeWidth="2.5" />
            <rect x="38" y="38" width="32" height="20" rx="3" stroke="#C97A18" strokeWidth="2" />
            <rect x="78" y="38" width="32" height="20" rx="3" stroke="#C97A18" strokeWidth="2" />
            <rect x="118" y="38" width="32" height="20" rx="3" stroke="#C97A18" strokeWidth="2" />
            <rect x="158" y="38" width="44" height="20" rx="3" stroke="#C97A18" strokeWidth="2" />
            <circle cx="68" cy="88" r="13" fill="#F7F4EE" stroke="currentColor" strokeWidth="2.5" />
            <circle cx="176" cy="88" r="13" fill="#F7F4EE" stroke="currentColor" strokeWidth="2.5" />
          </>
        ) : (
          <>
            <rect x="24" y="30" width="136" height="54" rx="5" stroke="currentColor" strokeWidth="2.5" />
            <path d="M160 44h36l18 18v22h-54V44Z" stroke="currentColor" strokeWidth="2.5" />
            <path d="M40 46h104M40 60h104" stroke="#C97A18" strokeWidth="2" strokeLinecap="round" />
            <circle cx="64" cy="88" r="13" fill="#F7F4EE" stroke="currentColor" strokeWidth="2.5" />
            <circle cx="182" cy="88" r="13" fill="#F7F4EE" stroke="currentColor" strokeWidth="2.5" />
          </>
        )}
      </svg>
      <span className="sketch-label">{label}</span>
    </div>
  )
}

export function Photo({
  id,
  priority = false,
  className = '',
}: {
  id: string
  priority?: boolean
  className?: string
}) {
  const [failed, setFailed] = useState('')
  return (
    <figure className={'photo-frame ' + className}>
      {failed === id ? (
        <div className="unavailable">{alts[id] || 'Vehicle photo'}</div>
      ) : (
        <img
          width="1600"
          height={id === 'medical' ? 900 : 1200}
          alt={alts[id] || 'Vehicle body built by A. M. Automobiles'}
          loading={priority ? 'eager' : 'lazy'}
          fetchPriority={priority ? 'high' : 'auto'}
          onError={() => setFailed(id)}
          src={'/' + id + '-960.webp'}
          srcSet={[480, 768, 960, 1600]
            .map((w) => '/' + id + '-' + w + '.webp ' + w + 'w')
            .join(',')}
          sizes="(max-width:900px) 100vw, 50vw"
        />
      )}
    </figure>
  )
}

export function Gallery({ ids }: { ids: string[] }) {
  const ref = useRef<HTMLDialogElement>(null)
  const startX = useRef(0)
  const [active, setActive] = useState(0)
  const move = (delta: number) => setActive((v) => (v + delta + ids.length) % ids.length)
  const title = (id: string) =>
    products.find((p) => p.image === id)?.name ||
    workshopServices.find((s) => s.image === id)?.name ||
    'Workshop Build'

  return (
    <div className="gallery-grid">
      {ids.map((id, n) => (
        <article className="gallery-card" key={id}>
          <Photo id={id} />
          <button
            type="button"
            className="gallery-btn"
            onClick={(e) => {
              e.currentTarget.focus({ preventScroll: true })
              setActive(n)
              ref.current?.showModal()
            }}
            aria-label={'View full photo of ' + title(id)}
          >
            <span>{title(id)}</span>
            <Arrow up />
          </button>
        </article>
      ))}
      <dialog
        aria-label="Workshop vehicle photo viewer"
        className="viewer"
        ref={ref}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') move(1)
          if (e.key === 'ArrowLeft') move(-1)
        }}
      >
        <div className="viewer-inner">
          <div className="viewbar">
            <span aria-live="polite" style={{ fontWeight: 600 }}>
              {active + 1} / {ids.length} &nbsp; {title(ids[active])}
            </span>
            <button
              type="button"
              className="icon-btn"
              aria-label="Close photo viewer"
              onClick={() => ref.current?.close()}
            >
              ×
            </button>
          </div>
          <div
            className="viewer-stage"
            onTouchStart={(e) => (startX.current = e.touches[0].clientX)}
            onTouchEnd={(e) => {
              const dx = startX.current - e.changedTouches[0].clientX
              if (Math.abs(dx) > 50) move(Math.sign(dx))
            }}
          >
            <Photo key={ids[active]} id={ids[active]} />
          </div>
          {ids.length > 1 && (
            <div className="actions" style={{ justifyContent: 'center' }}>
              <button type="button" className="icon-btn prev" aria-label="Previous photo" onClick={() => move(-1)}>
                <Arrow />
              </button>
              <button type="button" className="icon-btn" aria-label="Next photo" onClick={() => move(1)}>
                <Arrow />
              </button>
            </div>
          )}
        </div>
      </dialog>
    </div>
  )
}

export function Missing() {
  return (
    <section className="wrap page-body stack" style={{ alignItems: 'start' }}>
      <span className="eyebrow">Page not found</span>
      <h1>We could not find that page.</h1>
      <p className="lead muted">
        Try browsing our full list of vehicle bodies and workshop services instead.
      </p>
      <div className="actions">
        <Link className="btn" to="/catalogue">
          Browse Products & Services <Arrow />
        </Link>
        <Link className="btn outline" to="/">
          Back to Home
        </Link>
      </div>
    </section>
  )
}
