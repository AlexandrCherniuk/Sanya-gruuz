import { useEffect, useState, type FormEvent } from 'react'
import './QuoteForm.css'
import { formCopy, type FormCopy, type FormLang } from './formCopy'
import { site } from './seo'
import { links } from './site/config'
import { initAnalytics, trackLead, trackPhoneError } from './analytics'
import { sendLead } from './lead'
import { countryFromNumber, digitsOnly, emptyDraft, normalizePhone, phoneCountry, phoneDoubt, phoneProblem, type QuoteDraft } from './quote'
import { countries, DEFAULT_COUNTRY, intlExample, PHONE_RULES } from './countries'
import { CountryPicker } from './CountryPicker'

type Status = 'idle' | 'sending' | 'sent' | 'failed'
type Field = 'phone' | 'from' | 'to'

type Props = {
  /** Якорь формы. На странице с двумя формами второй даём другой id. */
  id?: string
  /** Если задан, после успешной отправки переходим на страницу благодарности (например /ua/thanks/). */
  successUrl?: string
  /** Язык формы, по умолчанию украинский. */
  lang?: FormLang
}

/** Текст ошибки телефона: что не так и пример номера той страны, по которой проверяли. */
function phoneError(draft: QuoteDraft, t: FormCopy, lang: string): string | undefined {
  const problem = phoneProblem(draft.phone, lang, draft.country)
  if (!problem) return undefined
  const iso = phoneCountry(draft.phone, lang, draft.country)
  // Вписали с «+»: пример тоже с кодом. Иначе в местной записи, как под флагом.
  const ex = countryFromNumber(draft.phone) ? intlExample(iso) : PHONE_RULES[iso]?.example
  const text = problem === 'short' ? t.errorPhoneShort : problem === 'long' ? t.errorPhoneLong : t.errorPhone
  return ex ? `${text} ${t.phoneExample.replace('{ex}', ex)}` : text
}

function validate(draft: QuoteDraft, t: FormCopy, lang: string): Partial<Record<Field, string>> {
  const errors: Partial<Record<Field, string>> = {}
  const phone = phoneError(draft, t, lang)
  if (phone) errors.phone = phone
  if (!draft.from.trim()) errors.from = t.errorFrom
  if (!draft.to.trim()) errors.to = t.errorTo
  return errors
}

export function QuoteForm({ id = 'zapyt', successUrl, lang = 'ua' }: Props) {
  const t = formCopy[lang] ?? formCopy.ua
  // Префикс id полей берём из id формы, а не из useId: форма гидрируется отдельным корнем,
  // и useId на клиенте давал другие id, чем в пререндере (фокус на ошибку не работал).
  const uid = `${id}-f`
  const [draft, setDraft] = useState<QuoteDraft>(emptyDraft)
  const [honeypot, setHoneypot] = useState('')
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({})
  const [status, setStatus] = useState<Status>('idle')
  // Номер похож на украинский, а флаг другой: показали подсказку, повторное нажатие отправляет как есть.
  const [doubtShown, setDoubtShown] = useState(false)
  // Ошибку длины номера уже показали. Повторное нажатие без правок отправляет как есть (от 8 до 15 цифр),
  // чтобы не потерять заявку, если у человека редкий, но настоящий номер.
  const [phoneWarned, setPhoneWarned] = useState(false)
  useEffect(() => {
    initAnalytics()
  }, [])

  const iso = draft.country || DEFAULT_COUNTRY[lang] || 'UA'
  const shown = countryFromNumber(draft.phone) ?? countries.find((c) => c.iso === iso)!

  function update<K extends keyof QuoteDraft>(key: K, value: QuoteDraft[K]) {
    setDraft((prev) => ({ ...prev, [key]: value }))
    if (key in errors) setErrors((prev) => ({ ...prev, [key]: undefined }))
    if (key === 'phone' || key === 'country') {
      setDoubtShown(false)
      setPhoneWarned(false)
    }
    if (status === 'failed') setStatus('idle')
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (status === 'sending') return
    const found = validate(draft, t, lang)
    const total = digitsOnly(normalizePhone(draft.phone, lang, draft.country)).length
    const phoneAsIs = Boolean(found.phone) && phoneWarned && total >= 8 && total <= 15
    if (phoneAsIs) delete found.phone
    setErrors(found)
    const first = (['phone', 'from', 'to'] as Field[]).find((f) => found[f])
    if (found.phone) {
      // «Отправить как есть» разрешаем, только когда человек видел ошибку телефона одну, без других.
      setPhoneWarned(!found.from && !found.to)
      trackPhoneError(phoneProblem(draft.phone, lang, draft.country) ?? 'format', phoneCountry(draft.phone, lang, draft.country), lang)
    }
    if (first) {
      document.getElementById(`${uid}-${first}`)?.focus()
      return
    }
    const doubt = phoneDoubt(draft.phone, lang, draft.country)
    if (doubt && !doubtShown) {
      setDoubtShown(true)
      trackPhoneError('doubt', iso, lang)
      document.getElementById(`${uid}-phone`)?.focus()
      return
    }
    // Прячем клавиатуру до перехода на «спасибо»: иначе во встроенных браузерах iOS (Telegram и др.)
    // новая страница открывается с высотой экрана «как с клавиатурой», и нижняя панель висит посреди экрана.
    if (document.activeElement instanceof HTMLElement) document.activeElement.blur()
    setStatus('sending')
    // Сомнительный номер ушёл как есть: менеджеру в заявке видно, что человек вписал и какой код стоял.
    const sent = doubt || phoneAsIs
      ? { ...draft, cargo: `⚠ Телефон як ввели: ${draft.phone.trim()}, код у формі: +${shown.dial} (${shown.iso}). ${draft.cargo}`.trim() }
      : draft
    const result = await sendLead(sent, honeypot, lang)
    if (result.ok) {
      if (successUrl) {
        trackLead(() => window.location.assign(successUrl))
        return
      }
      trackLead()
      setStatus('sent')
      setDraft(emptyDraft)
      setDoubtShown(false)
      setPhoneWarned(false)
    } else {
      setStatus('failed')
    }
  }

  if (status === 'sent') {
    return (
      <div id={id} className="quote-card quote-card--success" role="status">
        <h2>{t.successTitle}</h2>
        <p className="lead">{t.successText}</p>
        <div className="quote-success-actions">
          <a className="btn btn--ghost" href={`tel:${site.phone}`}>
            {t.call}
          </a>
          <button className="btn btn--acc" type="button" onClick={() => setStatus('idle')}>
            {t.again}
          </button>
        </div>
      </div>
    )
  }

  const errId = (f: Field) => (errors[f] ? `${uid}-${f}-error` : undefined)

  return (
    <form
      id={id}
      className="quote-card"
      onSubmit={onSubmit}
      noValidate
      aria-labelledby={`${uid}-title`}
      aria-busy={status === 'sending'}
    >
      <h2 id={`${uid}-title`}>{t.title}</h2>
      <p className="lead">{t.lead}</p>

      <div className="quote-phone-field">
        <label htmlFor={`${uid}-phone`}>{t.phone}</label>
        <div className="quote-phone">
          <CountryPicker
            id={`${uid}-cc`}
            lang={lang}
            t={t}
            value={iso}
            shown={shown}
            onChange={(v) => update('country', v)}
          />
          <input
            id={`${uid}-phone`}
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            required
            placeholder={PHONE_RULES[shown.iso]?.example ?? t.phonePlaceholder}
            value={draft.phone}
            onChange={(e) => update('phone', e.target.value)}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errId('phone')}
          />
        </div>
        {errors.phone ? (
          <span id={errId('phone')} className="quote-error">
            {errors.phone}
          </span>
        ) : doubtShown ? (
          <span className="quote-doubt" role="alert">
            {t.phoneDoubt.replace('{code}', `+${shown.dial}`)}{' '}
            <button type="button" className="quote-doubt-ua" onClick={() => update('country', 'UA')}>
              {t.phoneUseUa}
            </button>
          </span>
        ) : null}
      </div>

      <div className="quote-grid">
        <label htmlFor={`${uid}-from`}>
          {t.from}
          <input
            id={`${uid}-from`}
            name="from"
            type="text"
            autoComplete="address-level2"
            required
            placeholder={t.fromPlaceholder}
            value={draft.from}
            onChange={(e) => update('from', e.target.value)}
            aria-invalid={Boolean(errors.from)}
            aria-describedby={errId('from')}
          />
          {errors.from ? (
            <span id={errId('from')} className="quote-error">
              {errors.from}
            </span>
          ) : null}
        </label>
        <label htmlFor={`${uid}-to`}>
          {t.to}
          <input
            id={`${uid}-to`}
            name="to"
            type="text"
            required
            placeholder={t.toPlaceholder}
            value={draft.to}
            onChange={(e) => update('to', e.target.value)}
            aria-invalid={Boolean(errors.to)}
            aria-describedby={errId('to')}
          />
          {errors.to ? (
            <span id={errId('to')} className="quote-error">
              {errors.to}
            </span>
          ) : null}
        </label>
      </div>

      <details className="quote-details">
        <summary>{t.detailsToggle}</summary>
        <div className="quote-details-body">
          <label htmlFor={`${uid}-cargo`}>
            {t.cargo}
            <input
              id={`${uid}-cargo`}
              name="cargo"
              type="text"
              placeholder={t.cargoPlaceholder}
              value={draft.cargo}
              onChange={(e) => update('cargo', e.target.value)}
            />
          </label>
          <div className="quote-grid">
            <label htmlFor={`${uid}-name`}>
              {t.name}
              <input
                id={`${uid}-name`}
                name="name"
                type="text"
                autoComplete="given-name"
                placeholder={t.namePlaceholder}
                value={draft.name}
                onChange={(e) => update('name', e.target.value)}
              />
            </label>
            <label htmlFor={`${uid}-date`}>
              {t.date}
              <input
                id={`${uid}-date`}
                name="date"
                type="date"
                value={draft.date}
                onChange={(e) => update('date', e.target.value)}
              />
            </label>
          </div>
        </div>
      </details>

      {/* Ловушка для ботов: человек это поле не видит и не заполняет. */}
      <div className="quote-hp" aria-hidden="true">
        <label>
          Website
          <input
            tabIndex={-1}
            autoComplete="off"
            name="website"
            value={honeypot}
            onChange={(e) => setHoneypot(e.target.value)}
          />
        </label>
      </div>

      {status === 'failed' ? (
        <p className="quote-error quote-error--send" role="alert">
          {t.errorSend}{' '}
          <a href={`tel:${site.phone}`}>{site.phoneDisplay}</a>
          {' · '}
          <a href={links.telegram} target="_blank" rel="noopener">
            Telegram
          </a>
          {' · '}
          <a href={links.viber}>Viber</a>
          {' · '}
          <a href={links.whatsapp} target="_blank" rel="noopener">
            WhatsApp
          </a>
        </p>
      ) : null}

      <button className="btn btn--acc btn--block" type="submit" disabled={status === 'sending'}>
        {status === 'sending' ? t.sending : t.submit}
      </button>
      <p className="quote-privacy">{t.privacy}</p>
    </form>
  )
}
