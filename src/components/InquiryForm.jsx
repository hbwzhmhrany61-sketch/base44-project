import { useState } from 'react'
import { Check } from './icons.jsx'

const EMPTY = { name: '', email: '', phone: '', message: '', date: '', time: '' }

const TIME_SLOTS = ['09:00', '11:00', '13:00', '15:00', '17:00']

export default function InquiryForm({ mode = 'contact', subject, compact = false }) {
  const [values, setValues] = useState(EMPTY)
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)

  const update = (field) => (event) => {
    const { value } = event.target
    setValues((current) => ({ ...current, [field]: value }))
    setErrors((current) => ({ ...current, [field]: undefined }))
  }

  const validate = () => {
    const next = {}
    if (!values.name.trim()) next.name = 'Please enter your name.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim())) {
      next.email = 'Please enter a valid email address.'
    }
    if (mode === 'viewing') {
      if (!values.date) next.date = 'Choose a preferred date.'
      if (!values.time) next.time = 'Choose a preferred time.'
    }
    return next
  }

  const onSubmit = (event) => {
    event.preventDefault()
    const next = validate()
    setErrors(next)
    if (Object.keys(next).length > 0) return
    setSent(true)
  }

  if (sent) {
    return (
      <div className="form-success" role="status">
        <Check size={22} />
        <h4>{mode === 'viewing' ? 'Viewing requested' : 'Thank you — message received'}</h4>
        <p>
          {mode === 'viewing'
            ? `We will confirm your viewing of ${subject ?? 'this property'} within one business day.`
            : 'One of our advisors will be in touch within one business day.'}
        </p>
        <button
          type="button"
          className="btn btn--outline btn--sm"
          onClick={() => {
            setValues(EMPTY)
            setSent(false)
          }}
        >
          Send another {mode === 'viewing' ? 'request' : 'message'}
        </button>
      </div>
    )
  }

  return (
    <form className="form" onSubmit={onSubmit} noValidate>
      <div className="form__row">
        <div className="form__field">
          <label htmlFor={`${mode}-name`}>Full name</label>
          <input
            id={`${mode}-name`}
            type="text"
            autoComplete="name"
            value={values.name}
            onChange={update('name')}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? `${mode}-name-error` : undefined}
          />
          {errors.name && (
            <p className="form__error" id={`${mode}-name-error`}>
              {errors.name}
            </p>
          )}
        </div>

        <div className="form__field">
          <label htmlFor={`${mode}-email`}>Email</label>
          <input
            id={`${mode}-email`}
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={update('email')}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? `${mode}-email-error` : undefined}
          />
          {errors.email && (
            <p className="form__error" id={`${mode}-email-error`}>
              {errors.email}
            </p>
          )}
        </div>
      </div>

      <div className="form__field">
        <label htmlFor={`${mode}-phone`}>Phone (optional)</label>
        <input
          id={`${mode}-phone`}
          type="tel"
          autoComplete="tel"
          value={values.phone}
          onChange={update('phone')}
        />
      </div>

      {mode === 'viewing' && (
        <div className="form__row">
          <div className="form__field">
            <label htmlFor="viewing-date">Preferred date</label>
            <input
              id="viewing-date"
              type="date"
              value={values.date}
              onChange={update('date')}
              aria-invalid={Boolean(errors.date)}
              aria-describedby={errors.date ? 'viewing-date-error' : undefined}
            />
            {errors.date && (
              <p className="form__error" id="viewing-date-error">
                {errors.date}
              </p>
            )}
          </div>

          <div className="form__field">
            <label htmlFor="viewing-time">Preferred time</label>
            <select
              id="viewing-time"
              value={values.time}
              onChange={update('time')}
              aria-invalid={Boolean(errors.time)}
              aria-describedby={errors.time ? 'viewing-time-error' : undefined}
            >
              <option value="">Select a time</option>
              {TIME_SLOTS.map((slot) => (
                <option key={slot} value={slot}>
                  {slot}
                </option>
              ))}
            </select>
            {errors.time && (
              <p className="form__error" id="viewing-time-error">
                {errors.time}
              </p>
            )}
          </div>
        </div>
      )}

      <div className="form__field">
        <label htmlFor={`${mode}-message`}>
          {mode === 'viewing' ? 'Anything we should know?' : 'Message'}
        </label>
        <textarea
          id={`${mode}-message`}
          value={values.message}
          onChange={update('message')}
          placeholder={
            mode === 'viewing'
              ? 'Access notes, questions about the property…'
              : 'Tell us what you are looking for.'
          }
        />
      </div>

      <button type="submit" className="btn btn--dark btn--block">
        {mode === 'viewing' ? 'Request viewing' : 'Send message'}
      </button>

      {!compact && (
        <p className="form__note">
          By sending this enquiry you agree to be contacted about this request. We never share
          your details.
        </p>
      )}
    </form>
  )
}
