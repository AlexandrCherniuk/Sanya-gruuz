import { languages, type Lang } from './config'
import type { HubPage, LangContent, Meta, ServicePage } from '../content/types'
import { ua } from '../content/ua'
import { ru } from '../content/ru'
import { en } from '../content/en'
import { pl } from '../content/pl'
import { sl } from '../content/sl'
import { de } from '../content/de'
import { ro } from '../content/ro'
import { cs } from '../content/cs'
import { sk } from '../content/sk'
import { hu } from '../content/hu'
import { tr } from '../content/tr'
import { it } from '../content/it'
import { fr } from '../content/fr'
import { nl } from '../content/nl'
import { es } from '../content/es'
import { lt } from '../content/lt'
import { lv } from '../content/lv'
import { et } from '../content/et'
import { sv } from '../content/sv'
import { no } from '../content/no'
import { fi } from '../content/fi'
import { kk } from '../content/kk'
import { az } from '../content/az'
import { uz } from '../content/uz'
import { ka } from '../content/ka'

/** Контент по языкам. Новый язык: добавить файл src/content/<код>.ts и включить ready в config. */
export const content: Partial<Record<Lang, LangContent>> = { ua, ru, en, pl, sl, de, ro, cs, sk, hu, tr, it, fr, nl, es, lt, lv, et, sv, no, fi, kk, az, uz, ka }

type Base = { lang: Lang; path: string; meta: Meta; noindex?: boolean }

export type Route =
  | (Base & { kind: 'home' })
  | (Base & { kind: 'hub'; hub: HubPage })
  | (Base & { kind: 'service'; service: ServicePage })
  | (Base & { kind: 'prices' })
  | (Base & { kind: 'contacts' })
  | (Base & { kind: 'thanks' })

export const servicePath = (s: Pick<ServicePage, 'group' | 'slug'>) => `${s.group}/${s.slug}/`

export function buildRoutes(): Route[] {
  const routes: Route[] = []
  for (const l of languages) {
    const c = content[l.code]
    if (!l.ready || !c) continue
    const lang = l.code
    routes.push({ kind: 'home', lang, path: '', meta: c.home.meta })
    for (const hub of c.hubs) routes.push({ kind: 'hub', lang, path: `${hub.slug}/`, meta: hub.meta, hub })
    for (const s of c.services) routes.push({ kind: 'service', lang, path: servicePath(s), meta: s.meta, service: s })
    routes.push({ kind: 'prices', lang, path: 'prices/', meta: c.pricesPage.meta })
    routes.push({ kind: 'contacts', lang, path: 'contacts/', meta: c.contactsPage.meta })
    routes.push({ kind: 'thanks', lang, path: 'thanks/', meta: c.thanksPage.meta, noindex: true })
  }
  return routes
}

/** На каких языках существует тот же путь (для hreflang и переключателя). */
export function langsForPath(path: string, routes: Route[]) {
  return routes.filter((r) => r.path === path).map((r) => r.lang)
}
