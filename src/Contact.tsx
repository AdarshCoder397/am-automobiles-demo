import { content, demo } from './integrations'
import { useState } from 'react'
import { Fields, validate, focusError } from './Quote'
import { Link } from 'react-router-dom'
import './forms.css'

const fields: Parameters<typeof Fields>[0]['fields'] = [
  ['Full name'],
  ['Email address', 'email'],
  ['Enquiry', 'message'],
]
export default function Contact() {
  const [values, set] = useState<Record<string, string>>({})
  const [errors, report] = useState<Record<string, string>>({})
  const [done, finish] = useState(false)
  function check(v: typeof values) {
    const issues = validate(fields, v)
    if (!v.Enquiry?.trim()) issues.Enquiry = 'Describe your enquiry.'
    return issues
  }
  return (
    <div className="wrap page q-page">
      <p className="eyebrow">{content.business.name}</p>
      <h1>Contact</h1>
      <div className="q-grid q-contact">
        <div>
          <section className="q-map">
            <h2>{content.business.region}</h2>
            <p>West Bengal, India</p>
            <p className="small">{demo.map(content.business)}</p>
          </section>
          <dl>
            {Object.entries({
              Address: content.business.address,
              Telephone: content.business.telephone,
              Email: content.business.email,
              'Business hours': content.business.hours,
            }).map(([item, value]) => (
              <div key={item}>
                <dt>{item}</dt>
                <dd>{value || 'Awaiting verification'}</dd>
              </div>
            ))}
          </dl>
        </div>
        {done ? (
          <section className="q-form">
            <h2 role="status">Demo complete</h2>
            <p>Your message stayed on this device. Nothing was sent.</p>
            <button className="inline" onClick={() => finish(false)}>
              New enquiry
            </button>
          </section>
        ) : (
          <form
            className="q-form"
            noValidate
            autoComplete="off"
            onSubmit={(e) => {
              e.preventDefault()
              const issues = check(values)
              report(issues)
              if (Object.keys(issues).length) {
                focusError()
                return
              }
              finish(true)
              set({})
              window.scrollTo(0, 0)
            }}
          >
            <h2>General enquiries</h2>
            <p>This is a local demo. Use sample details only. No messages are sent.</p>
            <Fields
              fields={fields}
              values={values}
              errors={errors}
              change={(v) => {
                set(v)
                if (Object.keys(errors).length) report(check(v))
              }}
            />
            <div className="actions">
              <button className="btn">Complete demo</button>
              <Link className="inline" to="/request-quote">
                Request a quote
              </Link>
            </div>
          </form>
        )}
      </div>
    </div>
  )
}
