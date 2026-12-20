import { demo } from './integrations'
import { useState, useRef, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useList } from './state'
import { products, services } from './data'
import './forms.css'

type Values = Record<string, string>
type Field = [string, string?, string[]?]

const steps = ['Selection', 'Requirements', 'Contact details', 'Review', 'Confirmation']
const method = 'Preferred contact method'
const contact: Field[] = [
  ['Full name'],
  ['Business name', 'optional'],
  ['Phone number', 'tel'],
  ['Email address', 'email'],
  ['City'],
  [method, 'select', ['Phone', 'Email']],
]
function requirements(ids: string[]): Field[] {
  const vehicles = products.filter((p) => ids.includes(p.slug))
  const result: Field[] = [['Intended application'], ['Quantity', 'number']]
  if (vehicles.some((p) => !p.slug.includes('interior')))
    result.push(
      ['Existing chassis', 'select', ['Available', 'Needed', 'Unsure']],
      ['Preferred body configuration', 'optional'],
    )
  if (vehicles.some((p) => !['truck-body', 'mini-truck-body', 'water-tanker'].includes(p.slug)))
    result.push(['Interior requirements', 'optional'])
  if (vehicles.length) result.push(['Additional equipment', 'optional'])
  result.push(
    ['Timeframe', 'select', ['Within a month', '1 to 3 months', 'Later', 'Unsure']],
    ['Delivery location', 'optional'],
    ['Additional notes', 'textarea'],
  )
  return result
}

export function validate(fields: Field[], values: Values) {
  const errors: Values = {}
  for (const [key, type] of fields) {
    const value = values[key]?.trim()
    if (!value && type !== 'optional' && type !== 'textarea') errors[key] = 'Please complete this field.'
    else if (type === 'number' && !/^[1-9]\d*$/.test(value))
      errors[key] = 'Enter a whole number of at least 1.'
    else if (
      type === 'tel' &&
      (!/^\+?[\d ()-]+$/.test(value) || !/^\d{7,15}$/.test(value.replace(/\D/g, '')))
    )
      errors[key] = 'Use 7 to 15 digits, including any country code.'
    else if (type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value))
      errors[key] = 'Use an email such as alex@example.com.'
  }
  return errors
}
export function Fields({
  fields,
  values,
  change,
  errors,
}: {
  fields: Field[]
  values: Values
  change: (v: Values) => void
  errors: Values
}) {
  return (
    <div className="q-fields">
      {fields.map(([key, type, options], index) => {
        const props = {
          value: values[key] || '',
          onChange: (e: { target: { value: string } }) => change({ ...values, [key]: e.target.value }),
          'aria-invalid': !!errors[key],
          'aria-describedby': errors[key] ? 'error' + index : undefined,
          required: type !== 'optional' && type !== 'textarea',
        }
        return (
          <label key={key}>
            {key}
            {!props.required && ' (optional)'}
            {options ? (
              <select {...props}>
                <option value="">Choose</option>
                {options.map((o) => (
                  <option key={o}>{o}</option>
                ))}
              </select>
            ) : type === 'textarea' || type === 'message' ? (
              <textarea rows={4} maxLength={1500} {...props} />
            ) : (
              <input type={type === 'optional' ? 'text' : type} maxLength={180} {...props} />
            )}
            {errors[key] && (
              <span className="q-error" id={'error' + index}>
                {errors[key]}
              </span>
            )}
          </label>
        )
      })}
    </div>
  )
}
export function focusError() {
  requestAnimationFrame(() =>
    document.querySelector<HTMLElement>('.q-form [aria-invalid=true],.q-form [role=alert]')?.focus(),
  )
}
export default function Quote() {
  const [ids, setIds] = useList('quote')
  const [step, setStep] = useState(0)
  const [values, set] = useState<Values>({
    Quantity: '1',
    [method]: 'Phone',
    Timeframe: 'Unsure',
    'Existing chassis': 'Unsure',
  })
  const [errors, setErrors] = useState<Values>({})
  const [status, setStatus] = useState<'idle' | 'busy' | 'failed' | 'done'>('idle')
  const [fail, toggleFail] = useState(false)
  const heading = useRef<HTMLHeadingElement>(null)
  const timer = useRef<number | undefined>(undefined)
  useEffect(() => () => window.clearTimeout(timer.current), [])
  const details = requirements(ids)
  const fields = step === 1 ? details : step === 2 ? contact : []
  const selected = ids.map((id) => products.find((p) => p.slug === id)?.name || id)
  const busy = status === 'busy'
  function go(next: number) {
    setErrors({})
    setStep(next)
    requestAnimationFrame(() => {
      heading.current?.focus({ preventScroll: true })
      window.scrollTo(0, 0)
    })
  }
  function reset() {
    setIds([])
    set({ Quantity: '1', [method]: 'Phone', Timeframe: 'Unsure', 'Existing chassis': 'Unsure' })
    toggleFail(false)
    setStatus('idle')
    go(0)
  }
  function advance() {
    if (busy || step === 4) return
    const issues = validate(fields, values)
    if (!ids.length) issues.selection = 'Choose at least one vehicle or service.'
    if (Object.keys(issues).length) {
      setErrors(issues)
      focusError()
      return
    }
    if (step < 3) {
      go(step + 1)
      return
    }
    if (status === 'done') {
      go(4)
      return
    }
    setStatus('busy')
    timer.current = demo.simulate(fail, (success) => {
      if (!success) {
        setStatus('failed')
        toggleFail(false)
        focusError()
      } else {
        setStatus('done')
        go(4)
      }
    })
  }
  function option(id: string, label: string) {
    return (
      <label key={id}>
        <input
          type="checkbox"
          checked={ids.includes(id)}
          onChange={() => {
            setIds(ids.includes(id) ? ids.filter((i) => i !== id) : [...ids, id])
            setErrors({})
          }}
        />
        {label}
      </label>
    )
  }
  return (
    <div className="wrap page q-page">
      <p className="eyebrow">Private demo</p>
      <h1>Request a quote</h1>
      <div className="q-grid">
        <aside>
          <ol>
            {steps.map((s, i) => (
              <li key={s} aria-current={step === i ? 'step' : undefined}>
                0{i + 1}
                <span className="q-total"> / 05</span>　{s}
              </li>
            ))}
          </ol>
          <p className="small muted">
            Use sample details only. Selections are saved on this device. Form details stay on this page.
            Nothing is sent.
          </p>
        </aside>
        <form
          className="q-form"
          autoComplete="off"
          noValidate
          onSubmit={(e) => {
            e.preventDefault()
            advance()
          }}
        >
          <h2 tabIndex={-1} ref={heading}>
            {
              [
                'Select vehicles or services',
                'Describe the work',
                'Your contact details',
                'Review your enquiry',
                'Your demo enquiry is ready.',
              ][step]
            }
          </h2>
          {step === 0 && (
            <>
              <p role="status">{ids.length} selected</p>
              {errors.selection && (
                <p role="alert" tabIndex={-1} className="q-error">
                  {errors.selection}
                </p>
              )}
              <div className="q-options">{products.map((p) => option(p.slug, p.name))}</div>
              <h3>Services</h3>
              <div className="q-options">{services.map((s) => option(s, s))}</div>
            </>
          )}
          {step === 1 && (
            <p>
              {selected.join(', ')}. Enter “Unsure” for an undecided application. For multiple items,
              indicate the split in your notes.
            </p>
          )}
          {step === 2 && <p>Use sample details only, including a fictional phone number and email.</p>}
          {fields.length > 0 && (
            <Fields
              fields={fields}
              values={values}
              change={(v) => {
                set(v)
                if (Object.keys(errors).length) setErrors(validate(fields, v))
              }}
              errors={errors}
            />
          )}
          {step === 3 && (
            <>
              {[[], details, contact].map((group, i) => (
                <section key={i}>
                  <div className="q-row">
                    <h3>{steps[i]}</h3>
                    {status !== 'done' && (
                      <button
                        type="button"
                        className="inline"
                        disabled={busy}
                        onClick={() => {
                          setStatus('idle')
                          go(i)
                        }}
                      >
                        Edit {steps[i].toLowerCase()}
                      </button>
                    )}
                  </div>
                  {i === 0 ? (
                    <p>{selected.join(', ')}</p>
                  ) : (
                    <dl>
                      {group.map(
                        ([key]) =>
                          values[key]?.trim() && (
                            <div key={key}>
                              <dt>{key}</dt>
                              <dd>{values[key]}</dd>
                            </div>
                          ),
                      )}
                    </dl>
                  )}
                </section>
              ))}
              {status === 'idle' && (
                <label>
                  <input type="checkbox" checked={fail} onChange={() => toggleFail(!fail)} /> Simulate a
                  failure on the next attempt
                </label>
              )}
              {status === 'failed' && (
                <p className="q-error" role="alert" tabIndex={-1}>
                  Simulated failure. Your draft is intact. Retry to complete the demo.
                </p>
              )}
            </>
          )}
          {step === 4 && (
            <p>
              This demonstration has been completed locally. No enquiry has been sent to A. M.
              Automobiles.
            </p>
          )}
          <div className="actions" key={step}>
            {status === 'done' ? (
              <>
                <button type="button" className="btn" onClick={() => go(step === 4 ? 3 : 4)}>
                  {step === 4 ? 'Review enquiry' : 'Return to confirmation'}
                </button>
                <button className="btn outline" type="button" onClick={reset}>
                  Start a new enquiry
                </button>
                <Link className="inline" to="/catalogue">
                  Return to catalogue
                </Link>
              </>
            ) : (
              <>
                {step > 0 && (
                  <button
                    type="button"
                    disabled={busy}
                    className="btn outline"
                    onClick={() => {
                      setStatus('idle')
                      go(step - 1)
                    }}
                  >
                    Back
                  </button>
                )}
                <button type="submit" className="btn" disabled={busy}>
                  {busy
                    ? 'Preparing…'
                    : status === 'failed'
                      ? 'Retry'
                      : step === 3
                        ? 'Complete demo'
                        : 'Continue'}
                </button>
                {step === 0 && ids.length > 0 && (
                  <button className="inline" type="button" onClick={reset}>
                    Clear draft
                  </button>
                )}
              </>
            )}
          </div>
        </form>
      </div>
    </div>
  )
}
