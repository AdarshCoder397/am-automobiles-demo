import { Link } from 'react-router-dom'
import { business } from './data'
import { Arrow, CheckIcon, CopyGstButton, CopyPhoneButton, PhoneIcon, StarRow } from './ui'
import './forms.css'

export default function Contact() {
  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link> / <span>Contact Us</span>
          </nav>
          <h1>Contact A. M. Automobiles</h1>
          <p className="lead">
            Call our Kolkata workshop team directly to discuss vehicle body fabrication, interior
            fit-outs, accident repairs, painting, or car AC service.
          </p>
        </div>
      </section>

      <div className="wrap page-body">
        <div className="contact-band">
          <div className="stack">
            <div className="info-panel">
              <span className="eyebrow">Verified Business Profile</span>
              <h2>Reach Our Workshop</h2>
              <dl className="info-list">
                <div className="info-row">
                  <dt>Company Name</dt>
                  <dd>{business.name}</dd>
                </div>
                <div className="info-row">
                  <dt>Proprietor</dt>
                  <dd>{business.proprietor}</dd>
                </div>
                <div className="info-row">
                  <dt>Contact Number</dt>
                  <dd>
                    <a className="text-link" href={business.phoneHref}>
                      {business.phoneDisplay}
                    </a>
                  </dd>
                </div>
                <div className="info-row">
                  <dt>Workshop Area</dt>
                  <dd>{business.locationFull}</dd>
                </div>
                <div className="info-row">
                  <dt>Business Type &amp; Team</dt>
                  <dd>
                    {business.natureOfBusiness} ({business.legalStatus}) · {business.teamSize}
                  </dd>
                </div>
                <div className="info-row">
                  <dt>GST Number (Registered {business.gstSince})</dt>
                  <dd style={{ marginTop: 4 }}>
                    <CopyGstButton />
                  </dd>
                </div>
                <div className="info-row">
                  <dt>Buyer Satisfaction</dt>
                  <dd className="actions" style={{ gap: 10 }}>
                    <StarRow count={5} />
                    <span className="small">
                      {business.rating}/5 ({business.responseRate} response rate)
                    </span>
                  </dd>
                </div>
              </dl>
            </div>
          </div>

          <div className="stack">
            <div
              className="form-card"
              style={{
                background: 'var(--brand)',
                color: '#ffffff',
                borderColor: 'var(--brand)',
              }}
            >
              <span className="eyebrow" style={{ color: '#f6c478' }}>
                Direct Contact Number
              </span>
              <h2 style={{ color: '#ffffff' }}>Call Us Directly</h2>
              <p style={{ color: '#d4e5e1' }}>
                Reach A. M. Automobiles in Kolkata on our direct business number for quick answers
                on body builds, custom interiors, and repair estimates.
              </p>

              <a
                href={business.phoneHref}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 12,
                  fontFamily: 'var(--display)',
                  fontSize: 'clamp(28px, 3.2vw, 42px)',
                  fontWeight: 700,
                  color: '#f6c478',
                  letterSpacing: '-0.02em',
                }}
              >
                <PhoneIcon />
                <span>{business.phoneDisplay}</span>
              </a>

              <div className="actions">
                <a className="btn" href={business.phoneHref}>
                  <PhoneIcon /> Call {business.phoneDisplay}
                </a>
                <CopyPhoneButton />
              </div>

              <div
                style={{
                  borderTop: '1px solid rgb(255 255 255 / 16%)',
                  paddingTop: 18,
                  display: 'grid',
                  gap: 10,
                }}
              >
                <strong style={{ color: '#f6c478', fontSize: 15 }}>
                  What helps us give you an accurate quote on the call:
                </strong>
                <ul className="check-list">
                  <li style={{ color: '#e4eeec' }}>
                    <CheckIcon />
                    <span>Chassis or vehicle model (for example Tata, Swaraj Mazda, Force, or Bolero)</span>
                  </li>
                  <li style={{ color: '#e4eeec' }}>
                    <CheckIcon />
                    <span>Type of build (school bus, ambulance, tanker, cash van, or cargo body)</span>
                  </li>
                  <li style={{ color: '#e4eeec' }}>
                    <CheckIcon />
                    <span>Repair scope if calling for accident work, denting, painting, or car AC</span>
                  </li>
                </ul>
              </div>

              <div className="actions" style={{ paddingTop: 6 }}>
                <Link className="btn outline-light compact" to="/request-quote">
                  Prepare Quote Checklist <Arrow />
                </Link>
              </div>
            </div>

            <div className="info-panel">
              <h3>Planning Multiple Vehicles?</h3>
              <p className="small muted">
                If you are ordering more than one bus, ambulance, tanker, or fleet repair job, use
                our step-by-step Quote Builder to create a clean printable summary before calling.
              </p>
              <Link
                className="btn outline compact"
                to="/request-quote"
                style={{ width: 'fit-content' }}
              >
                Open Quote Builder <Arrow />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
