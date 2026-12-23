import { countries, DEFAULT_COUNTRY, dialOf, EXACT_LENGTH, PHONE_RULES } from './countries'

export type QuoteDraft = {
  name: string
  phone: string
  from: string
  to: string
  cargo: string
  date: string
  /** ISO-код страны из списка у поля телефона. Пусто: человек не трогал список, стоит страна по языку. */
  country: string
}

export const emptyDraft: QuoteDraft = {
  name: '',
  phone: '',
  from: '',
  to: '',
  cargo: '',
  date: '',
  country: '',
}

export function digitsOnly(value: string) {
  return value.replace(/\D/g, '')
}

/** Национальный номер без внутреннего префикса страны (обычно ведущий 0). */
function stripTrunk(digits: string, iso: string) {
  // Италия: ведущий 0 городских номеров набирают и из-за границы.
  if (iso === 'IT') return digits
  // Украина: старая привычка писать 8 перед номером (8 050 123 45 67).
  if (iso === 'UA' && digits.length >= 10 && digits.startsWith('80')) return digits.slice(2)
  // Венгрия: внутренний префикс 06, а не 0.
  if (iso === 'HU' && digits.startsWith('06')) return digits.slice(2)
  // Литва: старый префикс 8 (8 6XX XXXXX), новый 0. Свои номера с 8 не начинаются,
  // поэтому 8 срезаем при любой длине: иначе номер без одной цифры прошёл бы проверку и ушёл неверным.
  if (iso === 'LT' && digits.startsWith('8')) return digits.slice(1)
  // Казахстан: внутренний префикс 8 (8 7XX XXX XX XX), свои номера начинаются с 7.
  if (iso === 'KZ' && digits.startsWith('8')) return digits.slice(1)
  return digits.replace(/^0+/, '')
}

/**
 * Приводим номер к виду +<код><номер>.
 * - Начинается с «+» или «00»: номер уже международный, берём как есть.
 * - Иначе страну решает флаг у поля (по умолчанию страна по языку страницы): на всех языках одинаково,
 *   чужие форматы не угадываем. Внутренний префикс отбрасываем (096… → +38096…).
 */
export function normalizePhone(value: string, lang = 'ua', country = '') {
  const v = value.trim()
  const digits = digitsOnly(v)
  if (!digits) return ''
  if (v.startsWith('+')) return `+${digits}`
  if (v.startsWith('00')) return `+${digits.slice(2)}`

  const iso = country || DEFAULT_COUNTRY[lang] || 'UA'
  const dial = dialOf(iso)
  // Номер уже с кодом выбранной страны, только без «+» (380961234567, 36 1 234 5678).
  // Свой номер страны без префикса не бывает длиннее её самой длинной длины, значит, это уже с кодом.
  if (digits.startsWith(dial)) {
    const rest = digits.length - dial.length
    const lengths = PHONE_RULES[iso]?.lengths
    if (lengths && digits.length > Math.max(...lengths) && rest >= Math.min(...lengths)) return `+${digits}`
    if (digits.length >= 11 && rest >= 8) return `+${digits}`
  }
  return `+${dial}${stripTrunk(digits, iso)}`
}

/** Украинский мобильный без кода: 0, код оператора, 7 цифр (096 123 45 67). */
const UA_MOBILE = /^0(39|50|63|66|67|68|73|89|9[1-9])\d{7}$/

/** Страны, где свои мобильные тоже пишут «0 и 9 цифр» (06 12 34 56 78, 073…, 050…): там не переспрашиваем. */
const LOCAL_LIKE_UA = ['UA', 'FR', 'SE', 'RO', 'AZ', 'FI', 'SK', 'NL', 'BE', 'CH']

/**
 * Номер похож на украинский мобильный, а у поля флаг другой страны. Не запрещаем, а один раз
 * переспрашиваем перед отправкой: второе нажатие отправляет как есть.
 */
export function phoneDoubt(value: string, lang = 'ua', country = '') {
  const v = value.trim()
  if (v.startsWith('+') || v.startsWith('00')) return false
  const iso = country || DEFAULT_COUNTRY[lang] || 'UA'
  return !LOCAL_LIKE_UA.includes(iso) && UA_MOBILE.test(digitsOnly(v))
}

/** Страна номера, вписанного с «+» или «00» (самое длинное совпадение кода). Иначе null. */
export function countryFromNumber(value: string) {
  const v = value.trim()
  if (!v.startsWith('+') && !v.startsWith('00')) return null
  const digits = v.startsWith('00') ? digitsOnly(v).slice(2) : digitsOnly(v)
  let best: (typeof countries)[number] | null = null
  for (const c of countries) if (digits.startsWith(c.dial) && (!best || c.dial.length > best.dial.length)) best = c
  return best
}

export type PhoneProblem = 'short' | 'long' | 'format'

/**
 * Что не так с номером, или null, если номер можно набрать.
 * Для стран из PHONE_RULES сверяем длину номера без кода с данными libphonenumber,
 * для остальных мягко по E.164: от 8 до 15 цифр вместе с кодом.
 */
export function phoneProblem(value: string, lang = 'ua', country = ''): PhoneProblem | null {
  const digits = digitsOnly(normalizePhone(value, lang, country))
  if (!digits) return 'short'
  const iso = phoneCountry(value, lang, country)
  const dial = dialOf(iso)
  const rule = PHONE_RULES[iso]
  if (rule && digits.startsWith(dial)) {
    const n = digits.length - dial.length
    const exact = EXACT_LENGTH[iso]
    if (exact && exact[0].test(digits.slice(dial.length)) && n !== exact[1]) return n < exact[1] ? 'short' : 'long'
    if (rule.lengths.includes(n)) return null
    if (n < Math.min(...rule.lengths)) return 'short'
    if (n > Math.max(...rule.lengths)) return 'long'
    return 'format'
  }
  if (digits.length < 8) return 'short'
  if (digits.length > 15) return 'long'
  return null
}

/** Страна, по правилам которой проверяем номер: по коду после «+», иначе по флагу. */
export function phoneCountry(value: string, lang = 'ua', country = '') {
  const iso = country || DEFAULT_COUNTRY[lang] || 'UA'
  const typed = countryFromNumber(value)
  if (!typed || typed.dial === dialOf(iso)) return iso
  return typed.iso
}

export function isValidPhone(value: string, lang = 'ua', country = '') {
  return phoneProblem(value, lang, country) === null
}

export function cleanDraft(draft: QuoteDraft, lang = 'ua'): QuoteDraft {
  return {
    name: draft.name.trim().slice(0, 100),
    phone: normalizePhone(draft.phone, lang, draft.country),
    from: draft.from.trim().slice(0, 200),
    to: draft.to.trim().slice(0, 200),
    cargo: draft.cargo.trim().slice(0, 500),
    date: draft.date.trim().slice(0, 20),
    country: draft.country,
  }
}
