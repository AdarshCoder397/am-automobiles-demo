import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { products } from './data'
export const disclosure = 'AI-enhanced visual reference for demonstration purposes.'
const alts: Record<string, string> = {
  bus: 'Yellow school bus with its passenger door open',
  tanker: 'Blue water tanker with a rear ladder and side rails',
  seats: 'View down the rows of seats inside a school bus',
  medical: 'Stretcher and bench viewed through the rear ambulance doors',
  van: 'Pale blue mobile workshop van with a side window, showing a diagonal watermark',
}
export function Arrow({ up = false }: { up?: boolean }) {
  return (
    <svg
      aria-hidden="true"
      width="21"
      height="21"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
    >
      <path transform={up ? 'rotate(-45 12 12)' : undefined} d="M2 12H21m-8-8 8 8-8 8" />
    </svg>
  )
}
export function Photo({ id, priority = false }: { id: string; priority?: boolean }) {
  const [failed, set] = useState('')
  return (
    <figure>
      {failed === id ? (
        <div className="unavailable">{alts[id]} · Image unavailable</div>
      ) : (
        <img
          width="1600"
          height={id === 'medical' ? 900 : 1200}
          alt={alts[id]}
          loading={priority ? 'eager' : 'lazy'}
          fetchPriority={priority ? 'high' : 'auto'}
          onError={() => set(id)}
          src={'/' + id + '-960.webp'}
          srcSet={[480, 768, 960, 1600, 2400]
            .map((w) => '/' + id + '-' + w + '.webp ' + w + 'w')
            .join(',')}
          sizes="(max-width:900px) 100vw, 56vw"
        />
      )}
      <figcaption>{disclosure}</figcaption>
    </figure>
  )
}
export function Gallery({ ids }: { ids: string[] }) {
  const ref = useRef<HTMLDialogElement>(null),
    start = useRef(0)
  const [i, select] = useState(0)
  const move = (d: number) => select((v) => (v + d + ids.length) % ids.length)
  const title = (id: string) => products.find((p) => p.image === id)?.name
  return (
    <div className="gallery">
      {ids.map((id, n) => (
        <div className={'shot shot-' + id} key={id}>
          <Photo id={id} />
          <button
            onClick={(e) => {
              e.currentTarget.focus({ preventScroll: true })
              select(n)
              ref.current?.showModal()
            }}
            aria-label={'Enlarge ' + title(id)}
          >
            {title(id)}
            <span aria-hidden>↗</span>
          </button>
        </div>
      ))}
      <dialog
        aria-label="Vehicle photographs"
        className="viewer"
        ref={ref}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') move(1)
          if (e.key === 'ArrowLeft') move(-1)
        }}
      >
        <div>
          <div className="viewbar">
            <span aria-live="polite">
              {i + 1} / {ids.length}　 {title(ids[i])}
            </span>
            <button className="icon" aria-label="Close viewer" onClick={() => ref.current?.close()}>
              ×
            </button>
          </div>
          <div
            onTouchStart={(e) => (start.current = e.touches[0].clientX)}
            onTouchEnd={(e) => {
              const dx = start.current - e.changedTouches[0].clientX
              if (Math.abs(dx) > 55) move(Math.sign(dx))
            }}
          >
            <Photo key={ids[i]} id={ids[i]} />
          </div>
          {ids.length > 1 && (
            <div className="actions">
              <button className="icon prev" aria-label="Previous image" onClick={() => move(-1)}>
                <Arrow />
              </button>
              <button className="icon" aria-label="Next image" onClick={() => move(1)}>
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
    <section className="wrap section stack">
      <span className="eyebrow">404</span>
      <h1>Off the route.</h1>
      <p>We couldn’t find that page. Browse the current vehicle range instead.</p>
      <Link className="btn" to="/catalogue">
        Explore Vehicles <Arrow />
      </Link>
    </section>
  )
}
