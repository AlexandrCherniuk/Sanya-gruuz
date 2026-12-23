// Согласие на cookie для аналитики (Google Consent Mode v2, базовый режим).
// Пока человек не нажал «Прийняти», теги Google (и позже Clarity) не грузятся вообще.
// Выбор хранится в localStorage; кнопка «Cookie» в футере снова открывает баннер.

type Choice = 'granted' | 'denied'
const KEY = 'gr-consent'

const copy: Record<string, { text: string; accept: string; reject: string }> = {
  uk: {
    text: 'Ми використовуємо cookie для аналітики, щоб розуміти, що на сайті зручно, а що ні. Без вашої згоди аналітика не вмикається.',
    accept: 'Прийняти',
    reject: 'Відхилити',
  },
  ru: {
    text: 'Мы используем cookie для аналитики, чтобы понимать, что на сайте удобно, а что нет. Без вашего согласия аналитика не включается.',
    accept: 'Принять',
    reject: 'Отклонить',
  },
  en: {
    text: 'We use analytics cookies to understand what works on this site. Analytics stays off until you agree.',
    accept: 'Accept',
    reject: 'Decline',
  },
  pl: {
    text: 'Używamy plików cookie do analityki, aby wiedzieć, co na stronie działa dobrze. Bez Twojej zgody analityka jest wyłączona.',
    accept: 'Akceptuję',
    reject: 'Odrzucam',
  },
  sl: {
    text: 'Piškotke uporabljamo za analitiko, da vemo, kaj na strani deluje dobro. Brez vašega soglasja je analitika izklopljena.',
    accept: 'Sprejmem',
    reject: 'Zavrnem',
  },
  de: {
    text: 'Wir verwenden Cookies zur Analyse, um zu verstehen, was auf der Website gut funktioniert. Ohne Ihre Zustimmung bleibt die Analyse ausgeschaltet.',
    accept: 'Akzeptieren',
    reject: 'Ablehnen',
  },
  ro: {
    text: 'Folosim cookie-uri de analiză ca să înțelegem ce funcționează bine pe site. Fără acordul dvs., analiza rămâne dezactivată.',
    accept: 'Accept',
    reject: 'Refuz',
  },
  cs: {
    text: 'Používáme analytické cookies, abychom věděli, co na webu funguje dobře. Bez vašeho souhlasu zůstává analytika vypnutá.',
    accept: 'Přijmout',
    reject: 'Odmítnout',
  },
  sk: {
    text: 'Používame analytické cookies, aby sme vedeli, čo na webe funguje dobre. Bez vášho súhlasu zostáva analytika vypnutá.',
    accept: 'Prijať',
    reject: 'Odmietnuť',
  },
  hu: {
    text: 'Elemzési sütiket használunk, hogy lássuk, mi működik jól az oldalon. Az Ön hozzájárulása nélkül az elemzés kikapcsolva marad.',
    accept: 'Elfogadom',
    reject: 'Elutasítom',
  },
  tr: {
    text: 'Sitede neyin iyi çalıştığını anlamak için analiz çerezleri kullanıyoruz. Onayınız olmadan analiz kapalı kalır.',
    accept: 'Kabul et',
    reject: 'Reddet',
  },
  it: {
    text: 'Usiamo cookie di analisi per capire cosa funziona bene sul sito. Senza il tuo consenso l’analisi resta disattivata.',
    accept: 'Accetto',
    reject: 'Rifiuto',
  },
  fr: {
    text: 'Nous utilisons des cookies d’analyse pour comprendre ce qui fonctionne bien sur le site. Sans votre accord, l’analyse reste désactivée.',
    accept: 'Accepter',
    reject: 'Refuser',
  },
  nl: {
    text: 'We gebruiken analytische cookies om te begrijpen wat goed werkt op de website. Zonder uw toestemming blijft de analyse uitgeschakeld.',
    accept: 'Accepteren',
    reject: 'Weigeren',
  },
  es: {
    text: 'Usamos cookies de análisis para entender qué funciona bien en el sitio. Sin su consentimiento, el análisis permanece desactivado.',
    accept: 'Aceptar',
    reject: 'Rechazar',
  },
  lt: {
    text: 'Naudojame analitinius slapukus, kad suprastume, kas svetainėje veikia gerai. Be jūsų sutikimo analitika lieka išjungta.',
    accept: 'Sutinku',
    reject: 'Nesutinku',
  },
  lv: {
    text: 'Izmantojam analītiskās sīkdatnes, lai saprastu, kas vietnē darbojas labi. Bez jūsu piekrišanas analītika paliek izslēgta.',
    accept: 'Piekrītu',
    reject: 'Noraidu',
  },
  et: {
    text: 'Kasutame analüütikaküpsiseid, et mõista, mis veebilehel hästi toimib. Ilma teie nõusolekuta jääb analüütika väljalülitatuks.',
    accept: 'Nõustun',
    reject: 'Keeldun',
  },
  sv: {
    text: 'Vi använder analyscookies för att förstå vad som fungerar bra på webbplatsen. Utan ditt samtycke förblir analysen avstängd.',
    accept: 'Godkänn',
    reject: 'Avböj',
  },
  no: {
    text: 'Vi bruker analysecookies for å forstå hva som fungerer bra på nettstedet. Uten ditt samtykke forblir analysen avslått.',
    accept: 'Godta',
    reject: 'Avslå',
  },
  fi: {
    text: 'Käytämme analytiikkaevästeitä ymmärtääksemme, mikä sivustolla toimii hyvin. Ilman suostumustasi analytiikka pysyy pois päältä.',
    accept: 'Hyväksy',
    reject: 'Hylkää',
  },
  ka: {
    text: 'ანალიტიკისთვის ვიყენებთ cookie-ფაილებს, რომ გავიგოთ, რა მუშაობს საიტზე კარგად. თქვენი თანხმობის გარეშე ანალიტიკა გამორთულია.',
    accept: 'თანხმობა',
    reject: 'უარი',
  },
  az: {
    text: 'Saytda nəyin yaxşı işlədiyini anlamaq üçün analitik cookie fayllarından istifadə edirik. Razılığınız olmadan analitika söndürülüdür.',
    accept: 'Qəbul et',
    reject: 'İmtina et',
  },
  kk: {
    text: 'Сайтта не ыңғайлы екенін түсіну үшін аналитикаға арналған cookie файлдарын қолданамыз. Сіздің келісіміңізсіз аналитика қосылмайды.',
    accept: 'Қабылдау',
    reject: 'Бас тарту',
  },
  uz: {
    text: 'Saytda nima qulay ishlashini tushunish uchun analitik cookie fayllaridan foydalanamiz. Roziligingizsiz analitika yoqilmaydi.',
    accept: 'Qabul qilish',
    reject: 'Rad etish',
  },
}

const listeners: Array<() => void> = []

export function getConsent(): Choice | null {
  try {
    const v = localStorage.getItem(KEY)
    return v === 'granted' || v === 'denied' ? v : null
  } catch {
    return null
  }
}

/** fn вызывается один раз, когда (и если) человек согласился. */
export function onConsentGranted(fn: () => void) {
  if (getConsent() === 'granted') fn()
  else listeners.push(fn)
}

function save(choice: Choice) {
  try {
    localStorage.setItem(KEY, choice)
  } catch {
    /* приватный режим: спросим снова на следующей странице */
  }
  const state = choice === 'granted' ? 'granted' : 'denied'
  // Если теги уже загружены (передумал через кнопку в футере), сообщаем Google новое решение.
  window.gtag?.('consent', 'update', {
    ad_storage: state,
    ad_user_data: state,
    ad_personalization: state,
    analytics_storage: state,
  })
  if (choice === 'granted') listeners.splice(0).forEach((fn) => fn())
}

function showBanner() {
  if (document.querySelector('.ck')) return
  const lang = (document.documentElement.lang || 'uk').slice(0, 2)
  const t = copy[lang] ?? copy.uk
  const box = document.createElement('div')
  box.className = 'ck'
  box.setAttribute('role', 'region')
  box.setAttribute('aria-label', 'Cookie')
  const p = document.createElement('p')
  p.textContent = t.text
  const actions = document.createElement('div')
  actions.className = 'ck-actions'
  const make = (label: string, cls: string, choice: Choice) => {
    const b = document.createElement('button')
    b.type = 'button'
    b.className = `btn btn--sm ${cls}`
    b.textContent = label
    b.addEventListener('click', () => {
      save(choice)
      box.remove()
    })
    return b
  }
  actions.append(make(t.reject, 'btn--ghost', 'denied'), make(t.accept, 'btn--acc', 'granted'))
  box.append(p, actions)
  document.body.appendChild(box)
}

export function initConsent() {
  if (!getConsent()) showBanner()
  document.querySelectorAll<HTMLElement>('[data-cookie-settings]').forEach((b) => b.addEventListener('click', showBanner))
}
