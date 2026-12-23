import { DEFAULT_COUNTRY, dialOf } from './countries'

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
  // Венгрия: внутренний префикс 06, а не 0.
  if (iso === 'HU' && digits.startsWith('06')) return digits.slice(2)
  // Литва: старый префикс 8 (8 6XX XXXXX), новый 0.
  if (iso === 'LT' && digits.length === 9 && digits.startsWith('8')) return digits.slice(1)
  // Казахстан: внутренний префикс 8 (8 7XX XXX XX XX).
  if (iso === 'KZ' && digits.length === 11 && digits.startsWith('8')) return digits.slice(1)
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
  // Номер уже с кодом выбранной страны, только без «+» (380961234567).
  // В Норвегии и Эстонии свои номера до 8 цифр, поэтому 10 цифр с кодом это уже международный.
  if ((iso === 'NO' || iso === 'EE') && digits.startsWith(dial) && digits.length >= 10) return `+${digits}`
  if (digits.startsWith(dial) && digits.length >= 11 && digits.length - dial.length >= 8) return `+${digits}`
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

/**
 * Мягкая проверка по E.164: от 8 до 15 цифр вместе с кодом, любые страны.
 * Только украинские номера проверяем строго (+380 и 9 цифр): это основной поток, ловим опечатки.
 */
export function isValidPhone(value: string, lang = 'ua', country = '') {
  const digits = digitsOnly(normalizePhone(value, lang, country))
  if (digits.startsWith('380')) return digits.length === 12
  return digits.length >= 8 && digits.length <= 15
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
