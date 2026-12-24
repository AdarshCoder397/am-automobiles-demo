import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { business, products, services } from './data'
import { localEnquiry } from './integrations'
import { useList } from './state'
import { Arrow, CheckIcon, PhoneIcon } from './ui'
import './forms.css'

type Values = Record<string, string>

const steps = ['Choose Vehicles or Repairs', 'Project Details', 'Contact Info', 'Review & Ready']

function validateStep(step: number, ids: string[], values: Values): Values {
  const errors: Values = {}
  if (step === 0 && ids.length === 0) {
    errors.selection = 'Please select at least one vehicle build or workshop service.'
  }
  if (step === 1) {
    if (!values.usage?.trim()) {
      errors.usage = 'Tell us briefly how the vehicle will be used.'
    }
    if (!values.quantity || !/^[1-9]\d*$/.test(values.quantity.trim())) {
      errors.quantity = 'Enter a whole number of at least 1.'
    }
  }
  if (step === 2) {
    if (!values.name?.trim()) errors.name = 'Please enter your name.'
    const digits = (values.phone || '').replace(/\D/g, '')
    if (digits.length < 7 || digits.length > 15) {
      errors.phone = 'Enter a valid phone number (7 to 15 digits).'
    }
    if (values.email?.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      errors.email = 'Enter a valid email address or leave this blank.'
    }
    if (!values.city?.trim()) errors.city = 'Please enter your city or area.'
  }
  return errors
}

export default function Quote() {
  const [ids, setIds] = useList('quote')
  const [step, setStep] = useState(0)
  const [values, setValues] = useState<Values>({
    quantity: '1',
    chassis: 'Already have chassis or van',
    timeframe: 'Within 1 month',
    city: 'Kolkata',
    contactMode: 'Phone Call',
  })
  const [errors, setErrors] = useState<Values>({})
  const [busy, setBusy] = useState(false)
  const [done, setDone] = useState(false)
  const [copiedSummary, setCopiedSummary] = useState(false)
  const headingRef = useRef<HTMLHeadingElement>(null)
  const timerRef = useRef<number | undefined>(undefined)

  useEffect(() => () => window.clearTimeout(timerRef.current), [])

  const selectedLabels = ids.map((id) => products.find((p) => p.slug === id)?.name || id)

  function toggleItem(id: string) {
    const next = ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id]
    setIds(next)
    if (errors.selection) setErrors({})
  }

  function goTo(next: number) {
    setErrors({})
    setStep(next)
    requestAnimationFrame(() => {
      headingRef.current?.focus({ preventScroll: true })
      window.scrollTo({ top: 0, behavior: 'smooth' })
    })
  }

  function handleNext(e: React.FormEvent) {
    e.preventDefault()
    if (busy) return
    const issues = validateStep(step, ids, values)
    if (Object.keys(issues).length > 0) {
      setErrors(issues)
      return
    }
    if (step < 3) {
      goTo(step + 1)
      return
    }
    setBusy(true)
    timerRef.current = localEnquiry.submit(() => {
      setBusy(false)
      setDone(true)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    })
  }

  function buildSummaryText() {
    return [
      `Enquiry for ${business.name} (${business.locationFull})`,
      `Selected Items: ${selectedLabels.join(', ')}`,
      `Quantity: ${values.quantity || '1'}`,
      `Chassis / Base Vehicle: ${values.chassis || 'Not specified'}`,
      `Vehicle Model (if known): ${values.model || 'Not specified'}`,
      `Daily Use / Requirement: ${values.usage || 'Not specified'}`,
      `Preferred Timeline: ${values.timeframe || 'Flexible'}`,
      `Additional Notes: ${values.notes || 'None'}`,
      `Contact: ${values.name} (${values.org || 'Individual'}), Phone: ${values.phone}, City: ${values.city}, Preferred: ${values.contactMode}`,
    ].join('\n')
  }

  async function copySummary() {
    try {
      await navigator.clipboard.writeText(buildSummaryText())
      setCopiedSummary(true)
      window.setTimeout(() => setCopiedSummary(false), 2400)
    } catch {
      setCopiedSummary(false)
    }
  }

  function resetAll() {
    setIds([])
    setValues({
      quantity: '1',
      chassis: 'Already have chassis or van',
      timeframe: 'Within 1 month',
      city: 'Kolkata',
      contactMode: 'Phone Call',
    })
    setDone(false)
    setErrors({})
    goTo(0)
  }

  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link> / <span>Request a Quote</span>
          </nav>
          <h1>Vehicle &amp; Service Quote Builder</h1>
          <p className="lead">
            Pick one or more builds or repair jobs, add a few practical notes, and get a clean
            summary ready for our Kolkata workshop team.
          </p>
        </div>
      </section>

      <div className="wrap page-body">
        <div className="form-layout">
          <aside className="form-sidebar">
            <ol className="step-list" aria-label="Quote steps">
              {steps.map((label, idx) => (
                <li
                  key={label}
                  className={idx < step || done ? 'done' : undefined}
                  aria-current={!done && step === idx ? 'step' : undefined}
                >
                  <span className="step-badge">{idx < step || done ? '✓' : idx + 1}</span>
                  <span>{label}</span>
                </li>
              ))}
            </ol>

            <div className="live-summary">
              <h3>Your Quote List ({ids.length})</h3>
              {ids.length === 0 ? (
                <p className="small" style={{ color: '#c4dad6' }}>
                  Tick any vehicle body or workshop service on the right to build your enquiry list.
                </p>
              ) : (
                <div className="summary-tags">
                  {ids.map((id) => {
                    const label = products.find((p) => p.slug === id)?.shortName || id
                    return (
                      <span className="summary-tag" key={id}>
                        {label}
                        {!done && (
                          <button
                            type="button"
                            aria-label={'Remove ' + label}
                            onClick={() => toggleItem(id)}
                          >
                            ×
                          </button>
                        )}
                      </span>
                    )
                  })}
                </div>
              )}
              <p className="small" style={{ color: '#a8c6c0', borderTop: '1px solid rgb(255 255 255 / 12%)', paddingTop: 10 }}>
                GST Registered Manufacturer ({business.gstNumber}) · {business.locationFull}
              </p>
            </div>
          </aside>

          <form className="form-card" onSubmit={handleNext} noValidate>
            {done ? (
              <div className="stack">
                <div className="success-banner" role="status">
                  <div className="actions" style={{ gap: 8 }}>
                    <CheckIcon />
                    <h2 style={{ fontSize: 24 }}>Your Quote Enquiry Is Ready</h2>
                  </div>
                  <p>
                    Thank you, <strong>{values.name}</strong>. We have prepared your complete
                    requirement summary for <strong>{selectedLabels.join(', ')}</strong>.
                  </p>
                  <p className="small muted">
                    You can copy this summary to send over WhatsApp or email, print a copy for your
                    team, or call us directly to discuss it.
                  </p>
                </div>

                <pre
                  style={{
                    background: 'var(--bg)',
                    border: '1px solid var(--border)',
                    borderRadius: 8,
                    padding: 16,
                    whiteSpace: 'pre-wrap',
                    fontFamily: 'var(--body)',
                    fontSize: 14.5,
                    lineHeight: 1.6,
                    margin: 0,
                  }}
                >
                  {buildSummaryText()}
                </pre>

                <div className="actions">
                  <button type="button" className="btn primary" onClick={copySummary}>
                    {copiedSummary ? 'Copied Summary!' : 'Copy Summary Text'}
                  </button>
                  <button
                    type="button"
                    className="btn outline"
                    onClick={() => window.print()}
                  >
                    Print Summary
                  </button>
                  <a className="btn" href={business.phoneHref}>
                    <PhoneIcon /> Call {business.phoneDisplay}
                  </a>
                  <button type="button" className="text-link" onClick={resetAll}>
                    Start New Quote
                  </button>
                </div>
              </div>
            ) : (
              <>
                <div>
                  <span className="eyebrow">
                    Step {step + 1} of {steps.length}
                  </span>
                  <h2 ref={headingRef} tabIndex={-1} style={{ marginTop: 6 }}>
                    {steps[step]}
                  </h2>
                </div>

                {step === 0 && (
                  <div className="stack">
                    {errors.selection && (
                      <p className="field-error" role="alert">
                        {errors.selection}
                      </p>
                    )}
                    <div>
                      <h3 style={{ marginBottom: 10 }}>Vehicle Body Fabrication</h3>
                      <div className="option-grid">
                        {products.map((p) => {
                          const checked = ids.includes(p.slug)
                          return (
                            <label
                              key={p.slug}
                              className={'option-tile ' + (checked ? 'selected' : '')}
                            >
                              <input
                                type="checkbox"
                                checked={checked}
                                onChange={() => toggleItem(p.slug)}
                              />
                              <span>
                                <span className="option-tile-title">{p.name}</span>
                                <span className="option-tile-sub">{p.category}</span>
                              </span>
                            </label>
                          )
                        })}
                      </div>
                    </div>

                    <div>
                      <h3 style={{ marginBottom: 10 }}>Workshop Repair &amp; AC Services</h3>
                      <div className="option-grid">
                        {services.map((srv) => {
                          const checked = ids.includes(srv)
                          return (
                            <label
                              key={srv}
                              className={'option-tile ' + (checked ? 'selected' : '')}
                            >
                              <input
                                type="checkbox"
                                checked={checked}
                                onChange={() => toggleItem(srv)}
                              />
                              <span>
                                <span className="option-tile-title">{srv}</span>
                                <span className="option-tile-sub">Kolkata Workshop</span>
                              </span>
                            </label>
                          )
                        })}
                      </div>
                    </div>
                  </div>
                )}

                {step === 1 && (
                  <div className="fields-grid">
                    <label className="field-group full">
                      How will the vehicle be used? *
                      <input
                        type="text"
                        placeholder="e.g. 32-seat school bus route, hospital patient van, car front bumper dent"
                        value={values.usage || ''}
                        onChange={(e) => setValues({ ...values, usage: e.target.value })}
                      />
                      {errors.usage && <span className="field-error">{errors.usage}</span>}
                    </label>
                    <label className="field-group">
                      Number of Vehicles *
                      <input
                        type="number"
                        min={1}
                        value={values.quantity || '1'}
                        onChange={(e) => setValues({ ...values, quantity: e.target.value })}
                      />
                      {errors.quantity && <span className="field-error">{errors.quantity}</span>}
                    </label>
                    <label className="field-group">
                      Chassis or Base Vehicle Status
                      <select
                        value={values.chassis}
                        onChange={(e) => setValues({ ...values, chassis: e.target.value })}
                      >
                        <option>Already have chassis or van</option>
                        <option>Planning to buy chassis soon</option>
                        <option>Need guidance on choosing chassis</option>
                        <option>Existing vehicle for repair or upgrade</option>
                      </select>
                    </label>
                    <label className="field-group">
                      Vehicle / Chassis Make (Optional)
                      <input
                        type="text"
                        placeholder="e.g. Tata, Force Traveller, Swaraj Mazda, Maruti"
                        value={values.model || ''}
                        onChange={(e) => setValues({ ...values, model: e.target.value })}
                      />
                    </label>
                    <label className="field-group">
                      Preferred Timeframe
                      <select
                        value={values.timeframe}
                        onChange={(e) => setValues({ ...values, timeframe: e.target.value })}
                      >
                        <option>Urgent (this week)</option>
                        <option>Within 1 month</option>
                        <option>1 to 3 months</option>
                        <option>Just comparing options</option>
                      </select>
                    </label>
                    <label className="field-group full">
                      Seating, Equipment, or Special Notes (Optional)
                      <textarea
                        rows={3}
                        placeholder="Mention seat count, tank litres, stretcher or freezer box size, AC work, or paint color..."
                        value={values.notes || ''}
                        onChange={(e) => setValues({ ...values, notes: e.target.value })}
                      />
                    </label>
                  </div>
                )}

                {step === 2 && (
                  <div className="fields-grid">
                    <label className="field-group">
                      Full Name *
                      <input
                        type="text"
                        placeholder="Your name"
                        value={values.name || ''}
                        onChange={(e) => setValues({ ...values, name: e.target.value })}
                      />
                      {errors.name && <span className="field-error">{errors.name}</span>}
                    </label>
                    <label className="field-group">
                      School, Hospital, or Company Name (Optional)
                      <input
                        type="text"
                        placeholder="Organization name if applicable"
                        value={values.org || ''}
                        onChange={(e) => setValues({ ...values, org: e.target.value })}
                      />
                    </label>
                    <label className="field-group">
                      Phone Number *
                      <input
                        type="tel"
                        placeholder="10-digit mobile number"
                        value={values.phone || ''}
                        onChange={(e) => setValues({ ...values, phone: e.target.value })}
                      />
                      {errors.phone && <span className="field-error">{errors.phone}</span>}
                    </label>
                    <label className="field-group">
                      Email Address (Optional)
                      <input
                        type="email"
                        placeholder="name@company.com"
                        value={values.email || ''}
                        onChange={(e) => setValues({ ...values, email: e.target.value })}
                      />
                      {errors.email && <span className="field-error">{errors.email}</span>}
                    </label>
                    <label className="field-group">
                      City / District *
                      <input
                        type="text"
                        value={values.city || ''}
                        onChange={(e) => setValues({ ...values, city: e.target.value })}
                      />
                      {errors.city && <span className="field-error">{errors.city}</span>}
                    </label>
                    <label className="field-group">
                      Preferred Way to Reach You
                      <select
                        value={values.contactMode}
                        onChange={(e) => setValues({ ...values, contactMode: e.target.value })}
                      >
                        <option>Phone Call</option>
                        <option>WhatsApp Message</option>
                        <option>Email</option>
                      </select>
                    </label>
                  </div>
                )}

                {step === 3 && (
                  <div className="stack">
                    <div className="review-box">
                      <div className="review-box-head">
                        <h3>Selected Items</h3>
                        <button type="button" className="text-link small" onClick={() => goTo(0)}>
                          Edit
                        </button>
                      </div>
                      <p>{selectedLabels.join(', ')}</p>
                    </div>

                    <div className="review-box">
                      <div className="review-box-head">
                        <h3>Project Details</h3>
                        <button type="button" className="text-link small" onClick={() => goTo(1)}>
                          Edit
                        </button>
                      </div>
                      <p className="small">
                        <strong>Use:</strong> {values.usage} <br />
                        <strong>Quantity:</strong> {values.quantity} | <strong>Chassis:</strong>{' '}
                        {values.chassis}
                        {values.model ? ` (${values.model})` : ''} <br />
                        <strong>Timeframe:</strong> {values.timeframe}
                        {values.notes ? (
                          <>
                            <br />
                            <strong>Notes:</strong> {values.notes}
                          </>
                        ) : null}
                      </p>
                    </div>

                    <div className="review-box">
                      <div className="review-box-head">
                        <h3>Contact Details</h3>
                        <button type="button" className="text-link small" onClick={() => goTo(2)}>
                          Edit
                        </button>
                      </div>
                      <p className="small">
                        <strong>Name:</strong> {values.name}
                        {values.org ? ` (${values.org})` : ''} <br />
                        <strong>Phone:</strong> {values.phone} | <strong>City:</strong>{' '}
                        {values.city} | <strong>Preferred:</strong> {values.contactMode}
                      </p>
                    </div>
                  </div>
                )}

                <div className="actions" style={{ justifyContent: 'space-between', paddingTop: 8 }}>
                  <div className="actions">
                    {step > 0 && (
                      <button
                        type="button"
                        className="btn outline"
                        onClick={() => goTo(step - 1)}
                        disabled={busy}
                      >
                        Back
                      </button>
                    )}
                    {step === 0 && ids.length > 0 && (
                      <button type="button" className="text-link" onClick={() => setIds([])}>
                        Clear Selection
                      </button>
                    )}
                  </div>
                  <button type="submit" className="btn" disabled={busy}>
                    {busy
                      ? 'Preparing Summary...'
                      : step === 3
                        ? 'Finish Quote Enquiry'
                        : 'Next Step'}{' '}
                    <Arrow />
                  </button>
                </div>
              </>
            )}
          </form>
        </div>
      </div>
    </>
  )
}
