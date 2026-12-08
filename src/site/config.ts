// Общие настройки сайта. Всё, что помечено TODO, ждёт реальных данных от Александра.

export type Lang = 'ua' | 'ru' | 'en' | 'pl' | 'sl'

export type LangInfo = {
  code: Lang
  /** Код для html lang и hreflang (стандарт ISO 639-1: украинский = uk). */
  hreflang: string
  label: string
  name: string
  /** Язык собирается в отдельную папку /<code>/ только когда готовы тексты. */
  ready: boolean
  /** Локаль для чисел (1 200 км) в таблицах. */
  locale: string
}

export const languages: LangInfo[] = [
  { code: 'ua', hreflang: 'uk', label: 'UA', name: 'Українська', ready: true, locale: 'uk-UA' },
  { code: 'ru', hreflang: 'ru', label: 'RU', name: 'Русский', ready: true, locale: 'ru-RU' },
  { code: 'en', hreflang: 'en', label: 'EN', name: 'English', ready: true, locale: 'en-GB' },
  { code: 'pl', hreflang: 'pl', label: 'PL', name: 'Polski', ready: true, locale: 'pl-PL' },
  { code: 'sl', hreflang: 'sl', label: 'SL', name: 'Slovenščina', ready: true, locale: 'sl-SI' },
]

export const defaultLang: Lang = 'ua'

export const brand = {
  name: 'GR Logistics',
  city: 'Київ',
  secondLocation: 'Словенія',
}

export const contacts = {
  // Контакты Александра (номер обновлён 2026-11-18). Меняются только здесь.
  phone: '380931168548',
  phoneDisplay: '+38 093 116 85 48',
  viber: '380931168548',
  whatsapp: '380931168548',
  /** Telegram по номеру телефона; можно заменить на ник без @. */
  telegram: '+380931168548',
  email: 'cherniukolexandr@gmail.com',
}

/**
 * Валюта цен по языку: сколько гривен в единице валюты (курс НБУ на 08.12.2026).
 * ua/ru — гривна, en — доллар, pl — злотый, sl — евро (для pl и sl округляем вверх). Нужна для таблицы маршрутов, где суммы считаются.
 */
export const fx: Record<Lang, number> = { ua: 1, ru: 1, en: 45.035, pl: 11.0231, sl: 48.9118 }

/**
 * Логотипы клиентов для блока «Нам доверяют». Пусто, пока Александр не пришлёт реальные
 * (файл кладём в public/clients/). Пример: { name: 'Назва компанії', file: 'clients/name.svg' }.
 * Пока список пустой, блок показывает только типы клиентов.
 */
/** Название клиента: name — украинское, ru — русское, en — латиницей (en, pl, sl). Если нет, берётся name. */
export type ClientLogo = { name: string; ru?: string; en?: string; file: string }

export const clientLogos: ClientLogo[] = [
  { name: 'Kärcher', file: 'clients/karcher.svg' },
  { name: 'Метінвест', ru: 'Метинвест', en: 'Metinvest', file: 'clients/metinvest.svg' },
  { name: 'Хміль України', ru: 'Хмель Украины', en: 'Hop of Ukraine', file: 'clients/hop.svg' },
  { name: 'Hub Sky Line', file: 'clients/hubskyline.png' },
  { name: 'Hawk FPV', file: 'clients/hawk.png' },
  { name: 'Grinpoint', file: 'clients/grinpoint.png' },
  { name: 'Укртелеком', ru: 'Укртелеком', en: 'Ukrtelecom', file: 'clients/ukrtelecom.svg' },
  { name: 'Varus', file: 'clients/varus.svg' },
  { name: 'Elmotech', file: 'clients/elmotech.svg' },
  { name: 'Dr.Tolstikova', file: 'clients/drtolstikova.svg' },
  { name: 'Смарт Телеком Сервіс', ru: 'Смарт Телеком Сервис', en: 'Smart Telecom Service', file: 'clients/smart-telecom.jpg' },
  { name: 'Бітрейд Вест', ru: 'Битрейд Вест', en: 'Bitrade West', file: 'clients/bitrade-west.svg' },
]

export const links = {
  tel: `tel:+${contacts.phone}`,
  viber: `viber://chat?number=%2B${contacts.viber}`,
  whatsapp: `https://wa.me/${contacts.whatsapp}`,
  telegram: `https://t.me/${contacts.telegram}`,
  email: `mailto:${contacts.email}`,
}

/** Базовый путь сайта: /Sanya-gruuz/ на GitHub Pages, / на Cloudflare Pages и своём домене. */
export const BASE: string = import.meta.env.BASE_URL

/**
 * Главный адрес сайта: на него ведут canonical, hreflang, og и sitemap, где бы ни лежала копия
 * (GitHub Pages, Cloudflare Pages, временный *.pages.dev).
 * Переменная VITE_SITE_URL при сборке его перекрывает.
 */
const DEFAULT_SITE_URL = 'https://grlogistics.com.ua'

export const SITE_URL: string = (import.meta.env.VITE_SITE_URL || DEFAULT_SITE_URL).replace(/\/$/, '')

/** Ссылка внутри сайта: url('ua', 'ukraine/bus/') → /Sanya-gruuz/ua/ukraine/bus/ */
export function url(lang: Lang, path = '') {
  return `${BASE}${lang}/${path}`
}

export function absUrl(lang: Lang, path = '') {
  return `${SITE_URL}/${lang}/${path}`
}

export function asset(path: string) {
  return `${BASE}${path}`
}
