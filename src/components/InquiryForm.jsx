import { useState } from 'react'
import { Check } from './icons.jsx'

const EMPTY = { name: '', email: '', phone: '', message: '', date: '', time: '' }

const TIME_SLOTS = ['۰۹:۰۰', '۱۱:۰۰', '۱۳:۰۰', '۱۵:۰۰', '۱۷:۰۰']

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
    if (!values.name.trim()) next.name = 'لطفاً نام خود را وارد کنید.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim())) {
      next.email = 'لطفاً یک ایمیل معتبر وارد کنید.'
    }
    if (mode === 'viewing') {
      if (!values.date) next.date = 'تاریخ موردنظر را انتخاب کنید.'
      if (!values.time) next.time = 'ساعت موردنظر را انتخاب کنید.'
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
        <h4>{mode === 'viewing' ? 'درخواست بازدید ثبت شد' : 'سپاسگزاریم — پیام شما رسید'}</h4>
        <p>
          {mode === 'viewing'
            ? `بازدید شما از ${subject ?? 'این ملک'} را ظرف یک روز کاری تأیید می‌کنیم.`
            : 'یکی از مشاوران ما ظرف یک روز کاری با شما تماس می‌گیرد.'}
        </p>
        <button
          type="button"
          className="btn btn--outline btn--sm"
          onClick={() => {
            setValues(EMPTY)
            setSent(false)
          }}
        >
          ارسال {mode === 'viewing' ? 'درخواست' : 'پیام'} دیگر
        </button>
      </div>
    )
  }

  return (
    <form className="form" onSubmit={onSubmit} noValidate>
      <div className="form__row">
        <div className="form__field">
          <label htmlFor={`${mode}-name`}>نام و نام خانوادگی</label>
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
          <label htmlFor={`${mode}-email`}>ایمیل</label>
          <input
            id={`${mode}-email`}
            type="email"
            dir="ltr"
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
        <label htmlFor={`${mode}-phone`}>تلفن (اختیاری)</label>
        <input
          id={`${mode}-phone`}
          type="tel"
          dir="ltr"
          autoComplete="tel"
          value={values.phone}
          onChange={update('phone')}
        />
      </div>

      {mode === 'viewing' && (
        <div className="form__row">
          <div className="form__field">
            <label htmlFor="viewing-date">تاریخ موردنظر</label>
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
            <label htmlFor="viewing-time">ساعت موردنظر</label>
            <select
              id="viewing-time"
              value={values.time}
              onChange={update('time')}
              aria-invalid={Boolean(errors.time)}
              aria-describedby={errors.time ? 'viewing-time-error' : undefined}
            >
              <option value="">انتخاب ساعت</option>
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
          {mode === 'viewing' ? 'نکته‌ای هست که باید بدانیم؟' : 'پیام'}
        </label>
        <textarea
          id={`${mode}-message`}
          value={values.message}
          onChange={update('message')}
          placeholder={
            mode === 'viewing'
              ? 'توضیح دسترسی، پرسش درباره ملک…'
              : 'بگویید به دنبال چه هستید.'
          }
        />
      </div>

      <button type="submit" className="btn btn--dark btn--block">
        {mode === 'viewing' ? 'درخواست بازدید' : 'ارسال پیام'}
      </button>

      {!compact && (
        <p className="form__note">
          با ارسال این درخواست موافقت می‌کنید درباره آن با شما تماس گرفته شود. اطلاعات شما هرگز
          با کسی به اشتراک گذاشته نمی‌شود.
        </p>
      )}
    </form>
  )
}
