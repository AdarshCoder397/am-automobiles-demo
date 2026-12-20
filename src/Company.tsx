import { useSearchParams, Link } from 'react-router-dom'
import { Arrow, Photo, Gallery } from './ui'
import { content } from './integrations'
import { categories } from './data'
const groups = [
  [
    'Vehicle body fabrication',
    'Truck and mini-truck bodies, van bodies, buses and coaches. Start with the chassis and how people or goods will enter and leave.',
    4,
  ],
  [
    'Specialised vehicles',
    'Water tankers, mobile workshop vans, cash vans, mobile hospitals and hearse vans with freezers. Outline the job at each stop and what needs to travel on board.',
    -1,
  ],
  [
    'Interior work',
    'School buses, ambulances and other special-purpose interiors. Share your seating needs, equipment list and preferred layout.',
    0,
  ],
  [
    'Repair and maintenance',
    'Accident repairs, denting, painting and automotive AC repair are listed for review. Describe the vehicle and the area that needs attention.',
    -2,
  ],
] as const
export function Services() {
  return (
    <div className="services">
      {groups.map(([name, description, index], i) => (
        <details key={name}>
          <summary>
            <small>0{i + 1}</small>
            {name}
          </summary>
          <p>{description}</p>
          <Link
            className="inline"
            to={
              index === -2
                ? '/request-quote'
                : '/catalogue' + (index >= 0 ? '?category=' + encodeURIComponent(categories[index]) : '')
            }
          >
            {index === -2 ? 'Describe a repair' : 'Browse catalogue'} <Arrow />
          </Link>
        </details>
      ))}
    </div>
  )
}
export function About() {
  return (
    <>
      <div className="wrap page company">
        <div className="stack">
          <span className="eyebrow">About A. M. Automobiles</span>
          <h1>Vehicle bodywork in the Kolkata area.</h1>
          <p className="lead">
            A. M. Automobiles works on vehicle bodies and interiors for passenger transport, goods
            movement and specialist services.
          </p>
          <p className="small muted">Company profile and service range await client confirmation.</p>
        </div>
        <Photo priority id="tanker" />
      </div>
      <div className="wrap section company inverse">
        <Photo id="seats" />
        <div className="stack">
          <h2>From the chassis to the last row.</h2>
          <p className="lead">
            A school needs space for pupils and their bags. A field crew needs room to work when the van
            stops. The catalogue brings together body types and interior layouts by application.
          </p>
          <Link to="/catalogue" className="btn">
            Explore Vehicles <Arrow />
          </Link>
        </div>
      </div>
    </>
  )
}
export function Capabilities() {
  return (
    <div className="wrap page stack">
      <span className="eyebrow">Scope of work</span>
      <h1>Capabilities</h1>
      <p className="muted">
        Proposed services for client review. Confirm availability for your vehicle.
      </p>
      <div className="company">
        <Photo priority id="medical" />
        <Services />
      </div>
      <aside className="other">
        <h2 style={{ fontSize: 28 }}>Other directory listings</h2>
        <p>
          Aluminium packaging appears separately in the supplied research. Its connection to the vehicle
          business needs confirmation.
        </p>
      </aside>
    </div>
  )
}
export function Projects() {
  const [query, set] = useSearchParams()
  const choice = query.get('view') || 'All images'
  const ids = content.catalogue
    .filter(
      (p) =>
        p.image &&
        content.gallery.includes(p.image) &&
        (choice === 'All images' ||
          (choice === 'Interiors' ? p.name.includes('interior') : !p.name.includes('interior'))),
    )
    .map((p) => p.image!)
  return (
    <div className="wrap page stack">
      <span className="eyebrow">Projects</span>
      <h1>Vehicle gallery</h1>
      <p className="lead">Enhanced views of bodywork and interiors, awaiting client verification.</p>
      <div className="actions">
        {['All images', 'Exteriors', 'Interiors'].map((v) => (
          <button
            key={v}
            aria-pressed={choice === v}
            className={'btn compact ' + (choice === v ? 'dark' : 'outline')}
            onClick={() => set(v === 'All images' ? {} : { view: v })}
          >
            {v}
          </button>
        ))}
      </div>
      <Gallery key={choice} ids={ids} />
    </div>
  )
}
