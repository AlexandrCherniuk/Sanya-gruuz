// Версия сайта: česky. Та же структура и факты, что в ua.ts, цены в EUR те же, что в sl.ts.
// Перевод сделан Claude, носитель языка его пока не читал. Ставки ориентировочные, Александр их поправит.
import type { LangContent } from './types'

export const cs: LangContent = {
  ui: {
    skip: 'K poptávkovému formuláři',
    menu: 'Menu',
    nav: { services: 'Služby', ukraine: 'Po Ukrajině', international: 'Mezinárodní', prices: 'Ceník', contacts: 'Kontakt' },
    menuGroups: { special: 'Speciální technika', cargo: 'Náklad a úkoly', europe: 'Evropa', overseas: 'Asie a USA' },
    cta: 'Spočítat cenu',
    ctaShort: 'Nabídka',
    call: 'Zavolat',
    write: 'Napsat',
    breadcrumbHome: 'Domů',
    city: 'Kyjev',
    location: 'Ukrajina · Polsko · Slovinsko',
    from: 'od',
    more: 'Více',
    allServices: 'Všechny služby',
    perKm: '€/km',
    orderVehicle: 'Poptat',
    footerAbout:
      'Nákladní přeprava po Ukrajině i do zahraničí: od dodávky po kamion, nadrozměrné náklady, autopřepravníky, jeřáby. Námořní a letecká přeprava z Asie a USA.',
    footerNote: 'Ceny na webu jsou orientační. Přesnou cenu vám logistik řekne po poptávce a zapíše ji do přepravní objednávky.',
    rights: 'Všechna práva vyhrazena.',
    notFound: {
      title: 'Stránka nenalezena',
      text: 'Možná byla přesunuta. Začněte na úvodní stránce nebo nám rovnou pošlete poptávku přepravy.',
    },
    routesHead: { route: 'Trasa', km: 'Vzdálenost', bus: 'Dodávka do 2 t', fura: 'Kamion 22 t' },
    langSwitch: 'Jazyk webu',
    langNote: 'Naši manažeři mluví anglicky, španělsky, ukrajinsky a rusky.',
    prev: 'Zpět',
    next: 'Dále',
    theme: 'Tmavý režim',
    units: { km: 'km', uah: '€' },
  },

  blocks: {
    truck: 'Rozjet kamion',
    trustStrip: [
      { title: 'Od dodávky po podvalník', text: 'Vozidlo podle hmotnosti a objemu' },
      { title: 'Ukrajina, Evropa, Asie, USA', text: 'Silnice, moře, letadlo' },
      { title: 'Cena v objednávce', text: 'Dohodnutá před nakládkou' },
      { title: 'Jeden logistik', text: 'Od poptávky po vykládku' },
    ],
    transport: {
      eyebrow: 'Vozidla',
      title: 'Správné vozidlo pro váš náklad',
      sub: 'Typické rozměry nástaveb. Pro každou zakázku vybereme vozidlo s potřebnou nosností, objemem a způsobem nakládky.',
    },
    steps: {
      eyebrow: 'Jak pracujeme',
      title: 'Čtyři kroky k doručení',
      sub: 'Vaši přepravu vede jeden logistik od prvního hovoru po vykládku.',
      items: [
        { title: 'Poptávka', text: 'Vyplňte formulář, zavolejte nebo napište: odkud, kam a co vezeme.' },
        { title: 'Nabídka a objednávka', text: 'Logistik vybere vozidlo a trasu a řekne cenu. Podmínky zapíšeme do přepravní objednávky.' },
        { title: 'Přistavení', text: 'Vozidlo přijede k nakládce v domluvený čas. Řidič zajistí spolehlivé upevnění nákladu.' },
        { title: 'Doručení', text: 'Pravidelně vás informujeme, kde náklad je. Jsme k zastižení kdykoli, abychom rychle řešili nečekané situace i jakýkoli problém.' },
      ],
      note: 'Celou částku je třeba uhradit před zahájením vykládky. Manažer může požádat o zálohu za rezervaci vozidla.',
    },
    why: {
      eyebrow: 'Proč s námi',
      title: 'Váš náklad pod kontrolou',
      sub: 'Žádné prázdné sliby: tohle skutečně děláme, aby přeprava proběhla hladce.',
      items: [
        { icon: 'check', title: 'Vyřešíme každý problém', text: 'Díky zkušenostem zvládneme většinu situací na cestě: doklady, povolení, zdržení na hranici a na celnici.' },
        { icon: 'contract', title: 'Cena se cestou nemění', text: 'Trasa, termíny a cena jsou v objednávce ještě před nakládkou.' },
        { icon: 'chat', title: 'Logistik je stále na příjmu', text: 'Telefon, Viber, Telegram, WhatsApp. Řekneme vám, kde vozidlo je a kdy dorazí.' },
        { icon: 'clock', title: 'Vozidlo hned', text: 'U 95 % zakázek na dokládku je vozidlo na místě nakládky do 2 hodin. Logistikovi můžete zavolat kdykoli: pracujeme nepřetržitě.' },
        { icon: 'shield', title: 'Pojištění nákladu', text: 'Náklad pojišťujeme proti poškození přes spolehlivé partnery, s krytím až 1 000 000 €.' },
        { icon: 'docs', title: 'Doklady pro mezinárodní přepravu', text: 'CMR, průvodní doklady a celní odbavení přes celního agenta na mezinárodních trasách.' },
      ],
    },
    routes: {
      eyebrow: 'Orientační ceny',
      title: 'Oblíbené trasy z Kyjeva',
      sub: 'Výpočet podle minimální sazby za samostatné vozidlo. Dokládka vyjde levněji.',
      note: 'Orientačně podle sazby „od“. Cenu ovlivňuje hmotnost, objem, nakládka a vytížení trasy. Přesnou částku vám řekne logistik.',
      list: [
        { from: 'Kyjev', to: 'Lvov', km: 540 },
        { from: 'Kyjev', to: 'Oděsa', km: 475 },
        { from: 'Kyjev', to: 'Dnipro', km: 480 },
        { from: 'Kyjev', to: 'Charkov', km: 480 },
        { from: 'Kyjev', to: 'Vinnycja', km: 270 },
        { from: 'Kyjev', to: 'Rivne', km: 330 },
        { from: 'Kyjev', to: 'Černovice', km: 530 },
        { from: 'Kyjev', to: 'Užhorod', km: 790 },
      ],
    },
    faq: { eyebrow: 'Otázky', title: 'Časté dotazy' },
    clients: {
      eyebrow: 'Pro koho jezdíme',
      title: 'Svěřují nám své náklady',
      sub: 'Vozíme pro velké firmy, malé podniky i soukromé zákazníky. Pro každý náklad najdeme správné vozidlo a nejlepší trasu.',
      logosTitle: 'Mezi našimi klienty',
      items: [
        { icon: 'business', title: 'Malé a střední firmy', text: 'Pravidelné dodávky, paletové zboží, rozvoz zákazníkům po celé Ukrajině.' },
        { icon: 'store', title: 'Živnostníci a e-shopy', text: 'Zásilky z Asie, USA a Evropy, doručení do skladu nebo přímo kupujícímu.' },
        { icon: 'factory', title: 'Výrobci', text: 'Suroviny do závodu, hotové výrobky distributorovi, zařízení.' },
        { icon: 'build', title: 'Stavební firmy', text: 'Stavební materiál, stroje na podvalníku, nákladní auto s hydraulickou rukou a autojeřáb na stavbu.' },
        { icon: 'agro', title: 'Zemědělství', text: 'Zemědělská technika, obilí, hnojiva, sypké náklady sklápěči.' },
        { icon: 'home', title: 'Soukromí zákazníci', text: 'Stěhování, nábytek a spotřebiče, auta z Evropy.' },
      ],
    },
    cta: {
      title: 'Spočítáme přepravu vašeho nákladu',
      text: 'Nechte nám telefon a trasu. Logistik vám zavolá, vybere vozidlo a řekne cenu.',
      button: 'Spočítat cenu',
      or: 'nebo nám napište',
      orMobile: 'Napište nám přes',
    },
    related: 'Další služby',
    cargoTitle: 'Co vozíme',
    pricesTitle: 'Ceník',
  },

  home: {
    meta: {
      title: 'Nákladní přeprava Česko – Ukrajina a Evropa | GR Logistics',
      description:
        'Nákladní přeprava mezi Českem, Evropou a Ukrajinou i po celé Ukrajině: dodávka, kamion, nadrozměrný náklad, autopřepravník. Námořní a letecká přeprava.',
    },
    eyebrow: 'Silnice · Letadlo · Moře',
    h1: 'Nákladní přeprava',
    h1Accent: 'po Ukrajině i do zahraničí',
    lead: 'Najdeme vozidlo pro váš náklad a do 2 hodin ho přistavíme na jakékoli místo. Jezdíme po celé Ukrajině a Evropě, po moři i letecky vozíme z Asie a USA a zařídíme celní odbavení.',
    bullets: ['Dodávka od 1,2 €/km, kamion od 1,5 €/km v Evropě', 'Samostatné vozidlo nebo dokládka vaším směrem', 'Logistik k dispozici 24 hodin denně', 'Podmínky zapsané v objednávce'],
    faq: [
      {
        q: 'Jak zjistím cenu přepravy?',
        a: 'Vyplňte formulář nebo zavolejte. Logistik ověří trasu, hmotnost a objem, vybere vozidlo a řekne cenu. Po vašem souhlasu podepíšeme přepravní objednávku a rezervujeme vozidlo na váš termín.',
      },
      {
        q: 'Z čeho se cena skládá?',
        a: 'Základem je vzdálenost a typ vozidla. Vliv má i hmotnost a objem, zvláštnosti nákladu (křehký, nadrozměrný), počet míst nakládky, nakladači a vytížení trasy: jízda bez zpětného nákladu stojí víc.',
      },
      {
        q: 'Jak přepravit levněji?',
        a: 'Pokud náklad zabere jen část vozidla, vyplatí se dokládka: platíte jen za své místo. Musíte se ale přizpůsobit termínu hlavní jízdy.',
      },
      {
        q: 'Kdo odpovídá za náklad na cestě?',
        a: 'Za náklad odpovídá dopravce podle objednávky. Řidič při nakládce kontroluje jeho stav a upevnění. U mezinárodních jízd platí pojištění CMR, rozšířené pojištění je možné na přání.',
      },
      {
        q: 'Jak se platí?',
        a: 'Způsob platby uvádíme v přepravní objednávce. Celou částku je třeba uhradit před zahájením vykládky. Manažer může požádat o zálohu za rezervaci vozidla.',
      },
      {
        q: 'Můžu si objednat i nakladače?',
        a: 'Ano. Zajistíme lidi na nakládku i vykládku, u stěhování také demontáž nábytku a balení.',
      },
      {
        q: 'Můžu jet s nákladem?',
        a: 'Ano, v dodávkách i nákladních autech bývá místo pro spolujezdce. Uveďte to v poptávce, ať vybereme vhodné vozidlo.',
      },
      {
        q: 'Jezdíte i mimo Ukrajinu?',
        a: 'Ano. Vozíme z Ukrajiny do evropských zemí a zpět, po Evropě a po moři i letecky dovážíme náklady z Asie a USA.',
      },
    ],
  },

  vehicles: [
    {
      id: 'bus',
      name: 'Dodávka',
      use: 'Stěhování, nábytek, spotřebiče, malé zásilky',
      specs: [
        { label: 'Nosnost', value: '1–2 t' },
        { label: 'Objem', value: 'do 20 m³' },
        { label: 'Ložný prostor, D×Š×V', value: 'do 4,8×2,2×2,2 m' },
        { label: 'Palety', value: 'do 8–10' },
      ],
      price: 'od 1,3 €/km',
    },
    {
      id: 't5',
      name: 'Nákladní auto 5 t',
      use: 'Komerční náklad, palety, stěhování kanceláří',
      specs: [
        { label: 'Nosnost', value: 'do 5 t' },
        { label: 'Objem', value: 'do 36–45 m³' },
        { label: 'Ložný prostor, D×Š×V', value: 'do 7,2×2,45×2,5 m' },
        { label: 'Palety', value: 'do 15–18' },
      ],
      price: 'od 1,7 €/km',
    },
    {
      id: 't10',
      name: 'Nákladní auto 10 t',
      use: 'Stavební materiál, zařízení, větší zásilky',
      specs: [
        { label: 'Nosnost', value: 'do 10 t' },
        { label: 'Objem', value: 'do 50 m³' },
        { label: 'Ložný prostor, D×Š×V', value: 'do 9×2,45×2,7 m' },
        { label: 'Palety', value: 'do 22' },
      ],
      price: 'od 2,1 €/km',
    },
    {
      id: 'fura',
      name: 'Kamion s návěsem (plachta)',
      use: 'Celovozové náklady po Ukrajině a do Evropy',
      specs: [
        { label: 'Nosnost', value: 'do 22 t' },
        { label: 'Objem', value: '86–92 m³' },
        { label: 'Ložný prostor, D×Š×V', value: '13,6×2,45×2,7 m' },
        { label: 'Palety', value: 'do 33–34' },
      ],
      price: 'od 1,5 €/km',
    },
    {
      id: 'coupler',
      name: 'Souprava s přívěsem (tandem)',
      use: 'Lehký objemný náklad, kde rozhodují kubíky',
      specs: [
        { label: 'Nosnost', value: 'do 22 t' },
        { label: 'Objem', value: '110–120 m³' },
        { label: 'Ložný prostor', value: '2 × 7,7 m' },
        { label: 'Palety', value: 'do 36–38' },
      ],
      price: 'od 1,7 €/km',
    },
    {
      id: 'carrier',
      name: 'Autopřepravník',
      use: 'Nová i ojetá auta, více vozů na jednu jízdu',
      specs: [
        { label: 'Kapacita', value: 'do 8 osobních aut' },
        { label: 'Varianty', value: 'odtahové vozidlo, otevřený, uzavřený' },
        { label: 'Také', value: 'motocykly, havarovaná auta' },
      ],
      price: 'od 0,9 €/km',
    },
    {
      id: 'lowbed',
      name: 'Podvalník',
      use: 'Stavební a zemědělské stroje, nadrozměrný náklad',
      specs: [
        { label: 'Nosnost', value: 'do 400 t' },
        { label: 'Plošina', value: 'nízká, roztahovací' },
        { label: 'Povolení', value: 'zařídíme pro trasu' },
      ],
      price: 'od 2,1 €/km',
    },
    {
      id: 'manipulator',
      name: 'Nákladní auto s hydraulickou rukou',
      use: 'Nakládka bez autojeřábu: tvárnice, kiosky, zařízení',
      specs: [
        { label: 'Plošina', value: '6–8 m' },
        { label: 'Jeřáb', value: 'od 3 do 7 t' },
        { label: 'Přeprava', value: 'do 10 t' },
      ],
      price: 'od 2,1 €/km',
    },
    {
      id: 'reefer',
      name: 'Chladírenské vozidlo',
      use: 'Potraviny, léky, květiny při správné teplotě',
      specs: [
        { label: 'Nosnost', value: 'od 1,5 do 22 t' },
        { label: 'Teplota', value: 'od −20 do +20 °C' },
        { label: 'Palety', value: 'do 33' },
      ],
      price: 'od 1,7 €/km',
    },
    {
      id: 'tipper',
      name: 'Sklápěč / vozidlo na obilí',
      use: 'Písek, štěrk, zemina, obilí, hnojiva',
      specs: [
        { label: 'Objem', value: '20–60 m³' },
        { label: 'Nosnost', value: 'do 25–40 t' },
        { label: 'Vykládka', value: 'sklápěním' },
      ],
      price: 'od 2,1 €/km',
    },
    {
      id: 'tanker',
      name: 'Cisterna',
      use: 'Potravinářské a technické kapaliny, olej, palivo',
      specs: [
        { label: 'Objem', value: '20–40 m³' },
        { label: 'Typy', value: 'potravinářská, chemická, na palivo' },
      ],
      price: 'od 2,1 €/km',
    },
    {
      id: 'crane',
      name: 'Autojeřáb',
      use: 'Zvedání a montáž těžkých břemen na místě',
      specs: [
        { label: 'Nosnost jeřábu', value: '25–50 t' },
        { label: 'Účtování', value: 'po hodinách, minimální doba' },
      ],
      price: 'na dotaz',
    },
  ],

  hubs: [
    {
      slug: 'ukraine',
      meta: {
        title: 'Nákladní přeprava po Ukrajině',
        description:
          'Přeprava mezi městy na Ukrajině: dodávka do 2 t, nákladní auta 5–10 t, kamion 22 t, nadrozměrné náklady. Od 1,3 €/km, samostatné vozidlo nebo dokládka.',
      },
      h1: 'Nákladní přeprava po Ukrajině',
      lead: 'Jezdíme mezi všemi městy a vesnicemi Ukrajiny: od pár krabic v dokládce po plný kamion nebo nadrozměrný náklad na podvalníku.',
      bullets: ['Dodávka, nákladní auta 5–10 t, kamion 22 t', 'Samostatné vozidlo nebo dokládka', 'Nakladači podle potřeby'],
      sections: [
        {
          title: 'Co děláme',
          items: [
            'Přepravy mezi městy: Kyjev, Lvov, Oděsa, Dnipro, Charkov, Vinnycja, Užhorod a jakékoli jiné místo',
            'Kompletní stěhování bytů a kanceláří',
            'Komerční náklad: palety, zařízení, stavební materiál',
            'Dokládka pro malé zásilky',
            'Nadrozměrné náklady, stroje, autopřepravníky, auta s hydraulickou rukou, autojeřáby',
            'Chladírenská vozidla, sklápěče a vozidla na obilí, cisterny',
          ],
        },
        {
          title: 'Jak počítáme cenu',
          text: 'Sazba závisí na typu vozidla a vzdálenosti. Na částku má vliv i hmotnost a objem, počet míst nakládky, potřeba nakladačů a vytížení trasy. Sazby „od“ na webu jsou orientační, přesnou cenu vám logistik řekne po poptávce.',
        },
      ],
      faq: [
        {
          q: 'Kolik stojí přeprava po Ukrajině?',
          a: 'Samostatná dodávka do 2 t stojí od 1,3 €/km, nákladní auto 5 t od 1,7, auto 10 t od 2,1, kamion 22 t od 1,5 €/km. Přesná cena závisí na nákladu a trase.',
        },
        {
          q: 'Jak rychle může vozidlo přijet?',
          a: 'Záleží na volných vozidlech v regionu. Často ho najdeme na týž nebo další den; na pevný termín je lepší rezervovat předem.',
        },
        {
          q: 'Jezdíte i do malých obcí a vesnic?',
          a: 'Ano, adresa nakládky i vykládky může být kdekoli kromě oblastí aktivních bojů.',
        },
        {
          q: 'Může s nákladem jet doprovod?',
          a: 'Ano, v dodávkách a nákladních autech bývá místo pro doprovod. Uveďte to v poptávce.',
        },
      ],
    },
    {
      slug: 'international',
      meta: {
        title: 'Mezinárodní přeprava: Ukrajina – Evropa, Asie, USA',
        description:
          'Přeprava z Česka a Evropy na Ukrajinu a zpět, jízdy po Evropě, dovoz z Asie a USA po moři i letecky. Samostatné vozidlo, dokládka, kontejnery.',
      },
      h1: 'Mezinárodní nákladní přeprava',
      lead: 'Vozíme náklady z Ukrajiny do Evropy a zpět, po Evropě a zajišťujeme dovoz zboží z Asie a USA po moři nebo letecky.',
      bullets: ['Ukrajina ↔ Evropa, jízdy v rámci EU', 'Dovoz z Asie a USA: moře, letadlo', 'Doklady a celní odbavení'],
      sections: [
        {
          title: 'Země',
          text: 'Česko, Polsko, Německo, Slovensko, Maďarsko, Rumunsko, Bulharsko, Rakousko, Slovinsko, Chorvatsko, Itálie, Francie, Španělsko, Nizozemsko, Belgie, Pobaltí a další. Pro každou trasu vybereme vozidlo a způsob dopravy.',
        },
        {
          title: 'Od dveří ke dveřím',
          items: [
            'Vozidlo podle hmotnosti, objemu a druhu nákladu',
            'Nakládka na adrese odesílatele',
            'CMR a průvodní doklady, celní odbavení přes celního agenta',
            'Doručení až ke dveřím příjemce',
          ],
        },
      ],
      faq: [
        {
          q: 'Jak se počítá cena mezinárodní přepravy?',
          a: 'Po silnici za kilometr nebo pevnou cenou za trasu: dodávka do 2 t asi 1,2 €/km, kamion 22 t 1,5 €/km, paleta v dokládce od 0,4 €/km. Moře a letadlo za metr krychlový nebo kilogram.',
        },
        {
          q: 'Kdo vyřídí clo?',
          a: 'Celní odbavení probíhá přes partnerského celního agenta. Od vás potřebujeme fakturu, packing list a další doklady ke zboží.',
        },
        {
          q: 'Můžu poslat malou zásilku?',
          a: 'Ano, jakákoli hmotnost v dokládce. Z Číny ve sběrném kontejneru nebo letecky.',
        },
      ],
    },
  ],

  services: [
    // ——— In der Ukraine ———
    {
      slug: 'bus',
      group: 'ukraine',
      meta: {
        title: 'Dodávka do 2 t po Ukrajině od 1,3 €/km',
        description:
          'Dodávka do 2 t a 20 m³ na stěhování, nábytek a malé zásilky. Samostatné vozidlo nebo dokládka, možnost jet s nákladem, nakladači.',
      },
      card: { icon: 'bus', title: 'Dodávka do 2 t', text: 'Stěhování, nábytek, spotřebiče, malé zásilky', price: 'od 1,3 €/km' },
      h1: 'Přeprava dodávkou do 2 tun',
      lead: 'Dodávka typu Sprinter, Crafter nebo Master: prostorná, rychlá a výhodná pro malé náklady po celé Ukrajině.',
      bullets: ['Do 2 t a do 20 m³', 'Můžete jet s nákladem', 'Nakladači podle potřeby'],
      priceFrom: 'od 1,3 €/km',
      intro: {
        title: 'Dodávka pro malé náklady',
        paragraphs: [
          'Dodávka je nejčastější volba pro náklad do 2 tun. Na silnici je rychlá, snadno zajede do dvora i ke vchodu a 20 m³ stačí na stěhování bytu nebo zásilku zboží pro obchod.',
          'Vozidlo přijede na vaši adresu, řidič náklad upevní popruhy a jede rovnou do cíle bez překládky. V případě potřeby jede v kabině doprovod a na nakládku přijdou nakladači.',
        ],
      },
      cargo: {
        title: 'Co vozíme dodávkou',
        items: ['Věci a nábytek při stěhování', 'Domácí spotřebiče', 'Krabice, balíky', 'Zboží na 1–8 paletách', 'Náhradní díly', 'Vybavení obchodu nebo kanceláře'],
      },
      sections: [
        {
          title: 'Kdy stačí dodávka',
          text: 'Dodávka se hodí na jedno- až dvoupokojový byt, malou kancelář nebo zásilku zboží do 2 tun. Pokud náklad zabere méně než polovinu prostoru, nabídneme dokládku, která je levnější.',
        },
        {
          title: 'Co je v ceně',
          items: ['Příjezd na vaši adresu', 'Popruhy k upevnění nákladu', 'Místo pro doprovod', 'Další místo nakládky po domluvě'],
        },
      ],
      prices: {
        title: 'Ceny dodávky',
        rows: [
          { label: 'Samostatná dodávka do 2 t', value: 'od 1,3 €/km' },
          { label: 'Věci a nábytek (stěhování)', value: 'od 1,3 €/km' },
          { label: 'Dokládka', value: 'od 0,4 €/km' },
          { label: 'Nakladač', value: 'od 6 €/h', note: 'minimálně 2 hodiny' },
        ],
        note: 'Sazby jsou orientační. Přesnou cenu vám logistik řekne po poptávce.',
      },
      vehicles: ['bus', 't5'],
      faq: [
        {
          q: 'Kolik se vejde do dodávky?',
          a: 'Prostor do 20 m³ je přibližně obsah garsonky: skříň, pohovka, postel, lednice, pračka a 15–20 krabic.',
        },
        {
          q: 'Můžu jet s nákladem?',
          a: 'Ano, v kabině bývá jedno nebo dvě místa pro spolujezdce. Uveďte to v poptávce.',
        },
        {
          q: 'Pomůže řidič s nakládkou?',
          a: 'Řidič náklad upevní v ložném prostoru. Na nošení je lepší objednat nakladače: zajistíme je na nakládku i vykládku.',
        },
      ],
    },
    {
      slug: 'trucks',
      group: 'ukraine',
      meta: {
        title: 'Přeprava nákladním autem 5 a 10 t po Ukrajině od 1,7 €/km',
        description:
          'Nákladní auta 5 t a 10 t na komerční náklad, palety, zařízení a stavební materiál. Plachta, izotermická nástavba, hydraulické čelo. Od 1,7 €/km.',
      },
      card: { icon: 'truck', title: 'Nákladní auta 5–10 t', text: 'Komerční náklad, palety, zařízení', price: 'od 1,7 €/km' },
      h1: 'Přeprava nákladním autem 5 a 10 tun',
      lead: 'Středně velká nákladní auta pro firmy: zásilky zboží, palety, zařízení, stavební materiál. Nástavbu vybereme podle nákladu a způsobu nakládky.',
      bullets: ['Do 10 t a do 50 m³', 'Plachta, izoterma, hydraulické čelo', 'Nakládka shora, z boku, zezadu'],
      priceFrom: 'od 1,7 €/km',
      intro: {
        title: 'Nákladní auta pro firmy',
        paragraphs: [
          'Auta na 5 a 10 tun pokryjí většinu potřeb firem: zásobování skladu, rozvoz zákazníkům, přepravu zařízení a stavebního materiálu. Cenou i kapacitou jsou mezi dodávkou a kamionem.',
          'Nástavbu volíme podle nákladu: plachtu, když se nakládá z boku nebo shora, skříň pro zboží, kterému vadí prach, izotermu nebo chladírnu na potraviny a hydraulické čelo, když na místě není vysokozdvižný vozík.',
        ],
      },
      cargo: {
        title: 'Co vozíme',
        items: ['Zboží na paletách', 'Stavební materiál', 'Zařízení a obráběcí stroje', 'Generátory', 'Kabely a hutní materiál', 'Nábytek a spotřebiče ve větším množství', 'Zboží v krabicích, pytlích, big bagech', 'Zemědělské produkty'],
      },
      sections: [
        {
          title: 'Nástavby',
          items: ['Plachta: univerzální, úplně otevíratelná', 'Uzavřená kovová skříň', 'Izoterma a chladírna na potraviny', 'Hydraulické čelo pro nakládku bez vysokozdvižného vozíku'],
        },
        {
          title: 'Pro firmy',
          text: 'Převezmeme pravidelné dodávky do skladů a obchodů, dopravu od výrobce k zákazníkovi i stěhování kanceláří a skladů. Podmínky a způsob platby jsou ve smlouvě.',
        },
      ],
      prices: {
        title: 'Ceny nákladních aut',
        rows: [
          { label: 'Nákladní auto do 5 t', value: 'od 1,7 €/km' },
          { label: 'Nákladní auto do 10 t', value: 'od 2,1 €/km' },
          { label: 'Dokládka', value: 'po domluvě' },
        ],
        note: 'Sazby jsou orientační. Cena závisí na hmotnosti, objemu, nástavbě a trase.',
      },
      vehicles: ['t5', 't10'],
      faq: [
        {
          q: 'Jaké auto potřebuji: 5, nebo 10 tun?',
          a: 'Řiďte se hmotností a počtem palet: do 15–18 palet a 5 t pětitunové, do 22 palet a 10 t desetitunové. Logistik vám poradí podle údajů o nákladu.',
        },
        {
          q: 'Máte vozidla s hydraulickým čelem?',
          a: 'Ano, když na místě není vysokozdvižný vozík, najdeme auto s hydraulickým čelem. Uveďte to v poptávce.',
        },
        {
          q: 'Můžete vozit potraviny?',
          a: 'Ano, na potraviny vybereme izotermické nebo chladírenské vozidlo se správnou teplotou.',
        },
      ],
    },
    {
      slug: 'fura',
      group: 'ukraine',
      meta: {
        title: 'Kamion 22 t: celovozové náklady po Ukrajině od 1,5 €/km',
        description:
          'Kamion 22 t, 86–92 m³, 33 palet, také tandemy do 120 m³. Celovozové náklady po Ukrajině a do Evropy. Od 1,5 €/km.',
      },
      card: { icon: 'trailer', title: 'Kamion 22 t a tandem', text: 'Celovozové náklady, do 34 palet', price: 'od 1,5 €/km' },
      h1: 'Celovozová přeprava kamionem, 22 tun',
      lead: 'Plachtové návěsy a tandemy na velké zásilky: do 22 tun, do 34 palet nebo do 120 m³ lehkého objemného nákladu.',
      bullets: ['Do 22 t, 86–120 m³', 'Do 33–38 palet', 'Plachta se otevře celá'],
      priceFrom: 'od 1,5 €/km',
      intro: {
        title: 'Celý náklad v jednom vozidle',
        paragraphs: [
          'Kamion je nejlevnější způsob, jak převézt velkou zásilku: v přepočtu na tunu nebo paletu zaplatíte méně než u menšího auta.',
          'S kamiony jezdíme po celé Ukrajině i do evropských zemí. Na lehký, ale objemný náklad nabízíme tandemy do 120 m³, na potraviny chladírenská vozidla.',
        ],
      },
      cargo: {
        title: 'Co vozíme kamionem',
        items: ['Zboží na paletách', 'Stavební materiál', 'Ocelové konstrukce', 'Obaly', 'Nábytek', 'Obilí v big bagech', 'Potraviny (chlazené)', 'Lehký objemný náklad (tandem)'],
      },
      sections: [
        {
          title: 'Návěs, nebo tandem',
          text: 'Standardní návěs je dlouhý 13,6 m a pojme 86–92 m³. Pokud je náklad lehký, ale objemný, vyplatí se tandem: dva prostory po 7,7 m dají až 120 m³.',
        },
        {
          title: 'Způsoby nakládky',
          items: ['Zezadu z rampy', 'Z boku při odkryté plachtě', 'Shora, bez sloupků a příček', 'Více míst nakládky nebo vykládky'],
        },
      ],
      prices: {
        title: 'Ceny kamionu',
        rows: [
          { label: 'Kamion 22 t (plachta)', value: 'od 1,5 €/km' },
          { label: 'Tandem do 120 m³', value: 'od 1,7 €/km' },
          { label: 'Kamion po Evropě', value: 'od 1,5 €/km' },
        ],
        note: 'Sazby jsou orientační. Cena závisí na trase, sezóně a zpětném nákladu.',
      },
      vehicles: ['fura', 'coupler'],
      faq: [
        {
          q: 'Kolik palet se vejde do kamionu?',
          a: 'Do standardního návěsu 13,6 m se vejde 33–34 europalet, do tandemu až 36–38.',
        },
        {
          q: 'Můžu naložit na jednom místě a vyložit na několika?',
          a: 'Ano, trasu s více zastávkami domluvíme předem a započítáme ji do ceny.',
        },
        {
          q: 'Jezdíte s kamiony do zahraničí?',
          a: 'Ano, jezdíme do evropských zemí a zpět. Orientační sazba je 1,5 €/km.',
        },
      ],
    },
    {
      slug: 'negabaryt',
      group: 'ukraine',
      meta: {
        title: 'Nadrozměrná přeprava podvalníkem od 2,1 €/km',
        description:
          'Nadrozměrné a těžké náklady do 400 t: stavební a zemědělské stroje, zařízení, modulární stavby. Podvalníky, plošiny, povolení a plán trasy.',
      },
      card: { icon: 'oversized', title: 'Nadrozměrné náklady', text: 'Stroje a zařízení do 400 t', price: 'od 2,1 €/km' },
      h1: 'Přeprava nadrozměrných nákladů',
      lead: 'Na podvalnících a plošinách vozíme to, co se nevejde do běžného vozidla: stroje, zařízení, konstrukce, listy větrných turbín a transformátory. Po Ukrajině i do zahraničí. Zařídíme povolení a naplánujeme trasu.',
      bullets: ['Do 400 t', 'Podvalníky a roztahovací návěsy', 'Povolení a trasa pro váš náklad', 'Po Ukrajině i do zahraničí'],
      priceFrom: 'od 2,1 €/km',
      cargo: {
        title: 'Co vozíme',
        items: ['Bagry, nakladače, buldozery', 'Traktory a kombajny', 'Silniční stroje', 'Průmyslová zařízení a výrobní linky', 'Ocelové konstrukce, nádrže', 'Kiosky, buňky, modulární stavby', 'Betonové dílce, desky', 'Listy větrných turbín', 'Transformátory a energetická zařízení'],
      },
      sections: [
        {
          title: 'Jak to probíhá',
          items: [
            'Pošlete nám rozměry, hmotnost a fotografie nákladu',
            'Vybereme podvalník nebo plošinu',
            'Naplánujeme trasu podle mostů, elektrického vedení a omezení',
            'Zařídíme povolení k přepravě',
            'V případě potřeby zajistíme doprovod a jeřáb na nakládku',
          ],
        },
      ],
      prices: {
        title: 'Ceny nadrozměrné přepravy',
        rows: [
          { label: 'Podvalník po Ukrajině', value: 'od 2,1 €/km' },
          { label: 'Povolení a doprovod', value: 'účtujeme zvlášť' },
        ],
        note: 'Každou přepravu počítáme zvlášť: cena závisí na rozměrech, hmotnosti a trase.',
      },
      vehicles: ['lowbed', 'manipulator', 'crane'],
      faq: [
        {
          q: 'Co je nadrozměrný náklad?',
          a: 'Náklad širší než 2,6 m, vyšší než 4 m i s vozidlem, delší než 22 m nebo těžší, než dovoluje zatížení nápravy. Vyžaduje povolení a schválenou trasu.',
        },
        {
          q: 'Jak dlouho trvají povolení?',
          a: 'Záleží na rozměrech a trase. S nadrozměrným nákladem se proto ozvěte raději s předstihem.',
        },
        {
          q: 'Dovezete stroje z Evropy?',
          a: 'Ano, s podvalníky jezdíme z Česka, Polska, Německa a dalších zemí EU na Ukrajinu.',
        },
      ],
    },
    {
      slug: 'avtovoz',
      group: 'ukraine',
      meta: {
        title: 'Přeprava aut na Ukrajinu a po Ukrajině',
        description:
          'Přeprava aut autopřepravníkem a odtahovým vozidlem po Ukrajině a z Evropy: osobní auta, motocykly, elektromobily, havarovaná auta. Otevřené i uzavřené.',
      },
      card: { icon: 'car', title: 'Autopřepravník', text: 'Auta po Ukrajině a z Evropy', price: 'od 0,9 €/km' },
      h1: 'Přeprava aut',
      lead: 'Jedno auto přivezeme na odtahovém vozidle, více aut na autopřepravníku: po Ukrajině, z Evropy na Ukrajinu a zpět.',
      bullets: ['Odtahové vozidlo na 1–2 auta, přepravník až na 8', 'Otevřené i uzavřené přepravníky', 'Havarovaná a nepojízdná auta'],
      priceFrom: 'od 0,9 €/km',
      cargo: {
        title: 'Co vozíme',
        items: ['Osobní auta', 'SUV a minivany', 'Elektromobily', 'Motocykly a čtyřkolky', 'Havarovaná auta', 'Nová auta od prodejců'],
      },
      sections: [
        {
          title: 'Varianty',
          items: ['Odtahové vozidlo na jedno nebo dvě auta: rychle, bez čekání na plné naložení', 'Přepravník až na 8 aut: levnější na jedno auto', 'Uzavřený přepravník na drahá auta a veterány'],
        },
        {
          title: 'Z Evropy',
          text: 'Dovezeme auta z Česka, Litvy, Polska, Německa a dalších zemí: z aukce, od prodejce nebo od soukromého majitele. Pomůžeme s doklady pro přejezd hranice.',
        },
      ],
      prices: {
        title: 'Ceny přepravy aut',
        rows: [
          { label: 'Po Ukrajině', value: 'od 0,9 €/km' },
          { label: 'Z Litvy na Ukrajinu', value: 'od 850 €' },
        ],
        note: 'Cena závisí na modelu, hmotnosti, trase a počtu aut.',
      },
      vehicles: ['carrier'],
      faq: [
        {
          q: 'Přepravíte auto, které nejezdí?',
          a: 'Ano, naložíme ho navijákem. Stav auta popište v poptávce.',
        },
        {
          q: 'Je auto na cestě pojištěné?',
          a: 'Za auto odpovídá dopravce podle smlouvy. Další pojištění je možné na přání.',
        },
      ],
    },
    {
      slug: 'manipulator',
      group: 'ukraine',
      meta: {
        title: 'Auto s hydraulickou rukou v Kyjevě a po Ukrajině',
        description:
          'Nákladní auto s plošinou 6–8 m a jeřábem do 7 t: nakládka a doprava tvárnic, kiosků, zařízení a stavebního materiálu bez zvláštního autojeřábu.',
      },
      card: { icon: 'manipulator', title: 'Nákladní auto s hydraulickou rukou', text: 'Samo naloží a doveze', price: 'od 2,1 €/km' },
      h1: 'Nákladní auto s hydraulickou rukou',
      lead: 'Nákladní auto s vlastním jeřábem náklad samo naloží, doveze a vyloží i tam, kde není vysokozdvižný vozík ani autojeřáb.',
      bullets: ['Plošina 6–8 m', 'Jeřáb od 3 do 7 t', 'Kyjev, okolí a celá Ukrajina'],
      priceFrom: 'od 2,1 €/km',
      cargo: {
        title: 'Co vozíme',
        items: ['Stavební materiál na paletách', 'Betonové skruže, tvárnice, desky', 'Kiosky, stavební buňky', 'Generátory, zařízení', 'Kontejnery', 'Trezory a těžké předměty'],
      },
      sections: [
        {
          title: 'Proč auto s hydraulickou rukou',
          text: 'Nemusíte objednávat jeřáb a nákladní auto zvlášť: jedno vozidlo zvládne všechno. Na malých stavbách to šetří čas i peníze.',
        },
      ],
      prices: {
        title: 'Ceník',
        rows: [
          { label: 'Auto s hydraulickou rukou (přeprava)', value: 'od 2,1 €/km' },
          { label: 'Práce ve městě', value: 'po hodinách, na dotaz' },
        ],
        note: 'Cena závisí na nosnosti jeřábu, době práce a vzdálenosti.',
      },
      vehicles: ['manipulator', 'crane'],
      faq: [
        {
          q: 'Kolik jeřáb uzvedne?',
          a: 'Záleží na jeřábu a vyložení ramene: těsně u auta až 7 t, při plném vyložení mnohem méně. Řekněte nám hmotnost a vzdálenost od auta k místu uložení a vybereme správné vozidlo.',
        },
      ],
    },
    {
      slug: 'avtokran',
      group: 'ukraine',
      meta: {
        title: 'Pronájem autojeřábu 25–50 t v Kyjevě a okolí',
        description:
          'Autojeřáb na montáž, nakládku a zvedání těžkých břemen. Nosnost 25–50 t, účtování po hodinách, lze spojit s podvalníkem.',
      },
      card: { icon: 'crane', title: 'Autojeřáb', text: 'Zvedání a montáž do 50 t', price: 'na dotaz' },
      h1: 'Pronájem autojeřábu',
      lead: 'Autojeřáb s nosností 25–50 tun na nakládku, vykládku a montáž. Lze ho spojit s podvalníkem nebo kamionem na přepravu.',
      bullets: ['25–50 t', 'Účtování po hodinách', 'Společně s přepravou'],
      cargo: {
        title: 'K čemu se používá',
        items: ['Nakládka strojů na podvalník', 'Montáž ocelových konstrukcí', 'Usazení zařízení', 'Vykládka stavebního materiálu', 'Montáž modulárních staveb'],
      },
      sections: [
        {
          title: 'Co potřebujeme pro nabídku',
          items: ['Hmotnost a rozměry břemene', 'Vzdálenost od jeřábu k místu montáže', 'Adresa a příjezd', 'Odhad doby práce'],
        },
      ],
      vehicles: ['crane', 'lowbed'],
      faq: [
        {
          q: 'Jak se autojeřáb účtuje?',
          a: 'Po hodinách, s minimální dobou. Cestu na místo mimo město počítáme zvlášť.',
        },
      ],
    },
    {
      slug: 'pereizd',
      group: 'ukraine',
      meta: {
        title: 'Stěhování po Ukrajině a do Evropy',
        description:
          'Kompletní stěhování: dodávka 15–20 m³, nakladači od 6 €/h, balení, stěhování do jiného města nebo do zahraničí. Samostatné vozidlo od 1,3 €/km.',
      },
      card: { icon: 'moving', title: 'Stěhování', text: 'Byt, kancelář, jiné město nebo zahraničí', price: 'od 1,3 €/km' },
      h1: 'Stěhování bytů a kanceláří',
      lead: 'Převezeme věci, nábytek a spotřebiče do jiného města nebo země. Na přání nakladači, balení a demontáž nábytku.',
      bullets: ['Samostatné vozidlo od 1,3 €/km', 'Nakladači od 6 €/h', 'Po Ukrajině a do Evropy'],
      priceFrom: 'od 1,3 €/km',
      intro: {
        title: 'Stěhování bez starostí',
        paragraphs: [
          'Stěhování do jiného města je víc než jen vozidlo. Nábytek je třeba rozebrat, věci zabalit, všechno vynést a na novém místě stejně pečlivě zanést dovnitř. Převezmeme tolik, kolik chcete: od samotného vozidla po kompletní stěhování.',
          'Vozidlo vybereme podle množství věcí: na garsonku stačí dodávka 15–20 m³, na víc je potřeba nákladní auto. Můžete jet s věcmi, nebo nechat vše na nás.',
        ],
      },
      cargo: {
        title: 'Co stěhujeme',
        items: ['Nábytek', 'Domácí spotřebiče', 'Osobní věci v krabicích', 'Kancelářský nábytek a technika', 'Dokumenty a archivy', 'Pokojové rostliny'],
      },
      sections: [
        {
          title: 'Kompletní stěhování',
          items: ['Vozidlo podle množství věcí', 'Lidé na nakládku a vykládku', 'Demontáž a montáž nábytku', 'Balicí materiál', 'Vynesení do patra'],
        },
        {
          title: 'Stěhování do zahraničí',
          text: 'Vozíme věci do Česka, Polska, Německa, Slovinska a dalších evropských zemí a pomůžeme s doklady pro hranici. Cenu počítáme individuálně: podle země, objemu a způsobu, samostatné vozidlo nebo dokládka.',
        },
      ],
      prices: {
        title: 'Ceny stěhování',
        rows: [
          { label: 'Samostatné vozidlo 15–20 m³', value: 'od 1,3 €/km' },
          { label: 'Dokládka', value: 'od 0,4 €/km' },
          { label: 'Nakladač', value: 'od 6 €/h', note: 'minimálně 2 hodiny' },
          { label: 'Stěhování do Evropy', value: 'od 0,3 €/km' },
        ],
        note: 'Sazby jsou orientační. Přesnou cenu řekneme, až budeme znát objem.',
      },
      vehicles: ['bus', 't5'],
      faq: [
        {
          q: 'Jak poznám, jaké vozidlo potřebuji?',
          a: 'Vypište velké kusy (skříně, pohovka, spotřebiče) a přibližný počet krabic, nebo pošlete fotky přes messenger. Logistik vybere vhodné vozidlo.',
        },
        {
          q: 'Jde se stěhovat levněji?',
          a: 'Ano, dokládkou: platíte jen za místo, které věci zaberou. Termín pak závisí na hlavní jízdě.',
        },
        {
          q: 'Může jet i domácí mazlíček?',
          a: 'Domluvte se s logistikem: v některých vozidlech to jde s doprovodem.',
        },
      ],
    },
    {
      slug: 'zbirni',
      group: 'ukraine',
      meta: {
        title: 'Dokládka a kusové zásilky po Ukrajině a do Evropy',
        description:
          'Dokládka pro malé zásilky: platíte jen za své místo. Po Ukrajině od 0,4 €/km, do Evropy od 0,4 €/km za paletu.',
      },
      card: { icon: 'groupage', title: 'Dokládka', text: 'Platíte jen za své místo', price: 'od 0,4 €/km' },
      h1: 'Dokládka a kusové zásilky',
      lead: 'Malá zásilka nepotřebuje vlastní vozidlo. Přidáme váš náklad k jízdě stejným směrem a zaplatíte jen za místo, které zabere.',
      bullets: ['Bez minimální hmotnosti', 'Po Ukrajině a do Evropy', 'Levnější než samostatné vozidlo'],
      priceFrom: 'od 0,4 €/km',
      sections: [
        {
          title: 'Komu se hodí',
          items: ['Několik palet nebo krabic', 'Malé stěhování', 'Pravidelné malé dodávky', 'Když termín nespěchá'],
        },
        {
          title: 'S čím počítat',
          text: 'Dokládka je levnější, ale datum nakládky závisí na hlavní jízdě. Pokud musí náklad dorazit v přesný den, je lepší samostatné vozidlo.',
        },
      ],
      prices: {
        title: 'Ceny dokládky',
        rows: [
          { label: 'Dokládka po Ukrajině', value: 'od 0,4 €/km' },
          { label: 'Paleta do 300 kg do Evropy', value: 'od 0,4 €/km' },
        ],
        note: 'Sazby jsou orientační a závisí na trase a objemu.',
      },
      vehicles: ['bus', 'fura'],
      faq: [
        {
          q: 'O kolik je dokládka levnější?',
          a: 'Záleží na objemu a trase. Čím méně místa náklad zabere, tím víc ušetříte oproti samostatnému vozidlu.',
        },
      ],
    },
    {
      slug: 'palety',
      group: 'ukraine',
      meta: {
        title: 'Přeprava palet po Ukrajině: 1 až 34 palet',
        description:
          'Přeprava zboží na paletách: dodávka do 8–10 palet, nákladní auta do 22, kamion do 34. Plachta, izoterma, hydraulické čelo, boční nakládka.',
      },
      card: { icon: 'pallet', title: 'Palety', text: '1 až 34 palet v jedné jízdě', price: 'od 1,3 €/km' },
      h1: 'Přeprava palet',
      lead: 'Od jedné palety v dokládce po plný kamion s 34 paletami. Vozidlo vybereme podle počtu palet, hmotnosti a způsobu nakládky.',
      bullets: ['1–34 palet', 'Hydraulické čelo a otevřená plachta', 'Izoterma na potraviny'],
      priceFrom: 'od 1,3 €/km',
      cargo: {
        title: 'Co vozíme na paletách',
        items: ['Potraviny a nápoje', 'Stavební materiál', 'Domácí spotřebiče', 'Zboží pro obchodní řetězce', 'Elektromateriál, kabely', 'Suroviny a hotové výrobky'],
      },
      sections: [
        {
          title: 'Kolik palet se vejde',
          items: ['Dodávka: do 8–10 palet', 'Nákladní auto 5 t: do 15–18 palet', 'Nákladní auto 10 t: do 22 palet', 'Kamion: do 33–34 palet'],
        },
      ],
      vehicles: ['bus', 't5', 't10', 'fura'],
      faq: [
        {
          q: 'Můžu poslat jednu paletu?',
          a: 'Ano, v dokládce s vozidlem, které jede vaším směrem.',
        },
      ],
    },

    {
      slug: 'kyiv',
      group: 'ukraine',
      meta: {
        title: 'Nákladní přeprava v Kyjevě: město, okolí, Ukrajina',
        description:
          'Přeprava v Kyjevě a okolí: dodávka od 8 €/h, nakladači, stěhování. Z Kyjeva po celé Ukrajině od 1,3 €/km. Vyzvednutí v každé čtvrti.',
      },
      card: { icon: 'city', title: 'Přeprava v Kyjevě', text: 'Město, okolí a jízdy z Kyjeva', price: 'od 8 €/h' },
      h1: 'Nákladní přeprava v Kyjevě',
      lead: 'Vozíme po Kyjevě, do okolí nebo z Kyjeva do kteréhokoli města Ukrajiny. Dodávka, nákladní auto, nakladači: podle úkolu.',
      bullets: ['Ve městě účtujeme po hodinách', 'Kyjevská oblast a celá Ukrajina', 'Nakladači a stěhování'],
      priceFrom: 'od 8 €/h',
      intro: {
        title: 'Dodávka v Kyjevě',
        paragraphs: [
          'Ve městě účtujeme po hodinách: minimálně 2 hodiny, dál platíte skutečný čas. Mimo město platí kilometrová sazba.',
          'Jezdíme na obou březích Dněpru i do Brovar, Irpině, Buči, Vyšneve, Boryspilu a dalších míst oblasti. Na jízdy z Kyjeva do jiných měst platí naše běžné sazby pro Ukrajinu.',
        ],
      },
      cargo: {
        title: 'Co vozíme v Kyjevě',
        items: ['Stěhování bytů a kanceláří', 'Nábytek a spotřebiče z obchodů', 'Stavební materiál', 'Zboží do skladů a obchodů', 'Odvoz starého nábytku', 'Zařízení'],
      },
      sections: [
        {
          title: 'Jak ušetřit',
          items: [
            'Rezervujte předem, hlavně na konec měsíce a víkendy',
            'Uveďte přesné rozměry a hmotnost, ať neplatíte za zbytečně velký prostor',
            'Připravte vše před příjezdem vozidla: platí se i čekání',
            'Spotřebiče a sanitu nechte v originálním obalu',
          ],
        },
      ],
      prices: {
        title: 'Ceny v Kyjevě',
        rows: [
          { label: 'Dodávka ve městě', value: 'od 8 €/h', note: 'minimálně 2 hodiny' },
          { label: 'Nákladní auto 3–5 t ve městě', value: 'od 13 €/h', note: 'minimálně 2 hodiny' },
          { label: 'Mimo město', value: 'od 0,4 €/km' },
          { label: 'Nakladač', value: 'od 6 €/h' },
          { label: 'Z Kyjeva po celé Ukrajině', value: 'od 1,3 €/km' },
        ],
        note: 'Sazby jsou orientační. Přesnou cenu vám logistik řekne po poptávce.',
      },
      vehicles: ['bus', 't5', 'manipulator'],
      faq: [
        {
          q: 'Jak se počítá jízda ve městě?',
          a: 'Po hodinách: minimálně 2 hodiny, dál skutečný čas. Když vozidlo vyjede z města, připočítá se kilometrová sazba.',
        },
        {
          q: 'Můžu objednat vozidlo na dnešek?',
          a: 'Často ano, pokud je nějaké volné. Abyste měli jistotu správného času, rezervujte předem.',
        },
        {
          q: 'Jezdíte i po Kyjevské oblasti?',
          a: 'Ano: Brovary, Boryspil, Irpiň, Buča, Vyšneve, Obuchiv, Bila Cerkva a další místa.',
        },
      ],
    },
    {
      slug: 'refrigerator',
      group: 'ukraine',
      meta: {
        title: 'Chladírenská přeprava po Ukrajině a do Evropy',
        description:
          'Chladírenská vozidla od 1,5 do 22 t na potraviny a náklad citlivý na teplotu. Od −20 do +20 °C. Po Ukrajině od 1,7 €/km.',
      },
      card: { icon: 'reefer', title: 'Chladírenská přeprava', text: 'Potraviny a náklad citlivý na teplotu', price: 'od 1,7 €/km' },
      h1: 'Chladírenská přeprava',
      lead: 'Vozíme potraviny, léky, květiny a další náklad, který potřebuje stálou teplotu: po Ukrajině i do evropských zemí.',
      bullets: ['od 1,5 do 22 t', 'od −20 do +20 °C', 'Vychlazeno před nakládkou'],
      priceFrom: 'od 1,7 €/km',
      cargo: {
        title: 'Co vozíme',
        items: ['Maso a ryby', 'Mléčné výrobky', 'Ovoce a zelenina', 'Mražené potraviny', 'Cukrovinky', 'Léky', 'Květiny a rostliny', 'Nápoje'],
      },
      sections: [
        {
          title: 'Jak držíme teplotu',
          items: [
            'Teplotu domluvíme před nakládkou a zapíšeme do přepravní objednávky',
            'Vozidlo přijede už vychlazené na potřebnou teplotu',
            'Teplota se udržuje až do vykládky',
          ],
        },
        {
          title: 'Izoterma, nebo chladírna',
          text: 'Izoterma teplotu jen udržuje, hodí se tedy na krátké jízdy a náklad bez přísných požadavků. Chladírenské vozidlo má chladicí agregát a drží nastavenou teplotu i na dlouhých trasách.',
        },
      ],
      prices: {
        title: 'Ceny chladírenské přepravy',
        rows: [
          { label: 'Chladírenské vozidlo do 5 t', value: 'od 2,1 €/km' },
          { label: 'Chladírenský návěs 22 t', value: 'od 1,7 €/km' },
        ],
        note: 'Sazby jsou orientační a závisí na teplotě a trase.',
      },
      vehicles: ['reefer', 't5'],
      faq: [
        {
          q: 'Dají se vozit různé potraviny společně?',
          a: 'Jen když potřebují stejnou teplotu a nepředávají si pachy. V poptávce napište, o jaké zboží jde.',
        },
        {
          q: 'Jsou pro potraviny potřeba doklady?',
          a: 'Ano, k potravinám jsou potřeba průvodní doklady od odesílatele. U mezinárodních jízd jich je víc, logistik vám řekne které.',
        },
      ],
    },
    {
      slug: 'bulk',
      group: 'ukraine',
      meta: {
        title: 'Přeprava sypkých materiálů sklápěči',
        description:
          'Písek, štěrk, zemina, obilí, hnojiva: sklápěče a vozidla na obilí 20–60 m³ po celé Ukrajině. Od 2,1 €/km, celé náklady.',
      },
      card: { icon: 'bulk', title: 'Sypké náklady', text: 'Sklápěče a vozidla na obilí 20–60 m³', price: 'od 2,1 €/km' },
      h1: 'Přeprava sypkých nákladů',
      lead: 'Sklápěče a vozidla na obilí pro sypké stavební materiály, obilí a hnojiva. Celé náklady na stavbu, do sila nebo do skladu.',
      bullets: ['Korba 20–60 m³', 'Sklápěče a vozidla na obilí', 'Po celé Ukrajině'],
      priceFrom: 'od 2,1 €/km',
      cargo: {
        title: 'Co vozíme',
        items: ['Písek, drcené kamenivo, drť, štěrk', 'Zemina a černozem', 'Keramzit', 'Pšenice, kukuřice, ječmen', 'Slunečnice, řepka, sója', 'Minerální hnojiva', 'Cement, sůl', 'Rašelina, uhlí'],
      },
      sections: [
        {
          title: 'Vozidla',
          items: ['Sklápěč: na stavební materiál a zeminu', 'Vozidlo na obilí: na obilí, olejniny a hnojiva', 'Sklápěcí návěs: na velké objemy'],
        },
      ],
      prices: {
        title: 'Ceník',
        rows: [{ label: 'Sklápěč / vozidlo na obilí', value: 'od 2,1 €/km' }],
        note: 'Cena závisí na objemu, vzdálenosti a počtu jízd.',
      },
      vehicles: ['tipper'],
      faq: [
        {
          q: 'Můžu objednat více vozidel najednou?',
          a: 'Ano, na velké objemy pošleme více vozidel na jedno místo nakládky. Objem uveďte v poptávce.',
        },
      ],
    },
    {
      slug: 'liquid',
      group: 'ukraine',
      meta: {
        title: 'Přeprava kapalin cisternou',
        description:
          'Potravinářské a technické kapaliny, olej, voda, palivo: cisterny 20–40 m³ po Ukrajině a do Evropy. Cisterna podle nákladu.',
      },
      card: { icon: 'liquid', title: 'Kapaliny', text: 'Cisterny 20–40 m³', price: 'od 2,1 €/km' },
      h1: 'Přeprava kapalin',
      lead: 'Cisternu vybereme podle druhu kapaliny, vlastností a objemu: potravinářskou, chemickou nebo na palivo. Celé náklady po Ukrajině a do EU.',
      bullets: ['Cisterny 20–40 m³', 'potravinářská, chemická, na palivo', 'Po Ukrajině a do Evropy'],
      priceFrom: 'od 2,1 €/km',
      cargo: {
        title: 'Co vozíme',
        items: ['Rostlinný olej', 'Mléko a mléčné suroviny', 'Melasa', 'Pitná a užitková voda', 'Technické kapaliny', 'Kapalná hnojiva', 'Palivo a ropné produkty', 'Asfalt'],
      },
      sections: [
        {
          title: 'Typy cisteren',
          items: ['Potravinářská: nerezová, na potraviny', 'Chemická: na technické kapaliny a hnojiva', 'Na palivo: na ropné produkty', 'Na asfalt: vyhřívaná'],
        },
      ],
      prices: {
        title: 'Ceník',
        rows: [{ label: 'Cisterna', value: 'od 2,1 €/km' }],
        note: 'Cena závisí na typu cisterny, objemu a trase.',
      },
      vehicles: ['tanker'],
      faq: [
        {
          q: 'Musí se cisterna mýt?',
          a: 'Na potraviny musí být cisterna čistá a připravená pro daný produkt. Požadavky na mytí domluvíme předem.',
        },
      ],
    },

    // ——— International ———
    {
      slug: 'europe',
      group: 'international',
      meta: {
        title: 'Přeprava mezi Ukrajinou a Evropou',
        description:
          'Přeprava mezi Ukrajinou a Českem, Polskem, Německem, Slovinskem a dalšími zeměmi EU. Dodávka od 1,2 €/km, kamion od 1,5 €/km, dokládka.',
      },
      card: { icon: 'europe', title: 'Evropa', text: 'Ukrajina ↔ EU a jízdy po Evropě', price: 'od 1,2 €/km' },
      h1: 'Nákladní přeprava Ukrajina – Evropa',
      lead: 'Vozíme náklady z Ukrajiny do zemí EU a zpět i mezi evropskými zeměmi. Samostatným vozidlem nebo dokládkou s jakoukoli hmotností.',
      bullets: ['Dodávka, kamion, podvalník, autopřepravník', 'Dokládka s jakoukoli hmotností', 'CMR a celní odbavení'],
      priceFrom: 'od 1,2 €/km',
      intro: {
        title: 'Přeprava mezi Ukrajinou a EU',
        paragraphs: [
          'Vozíme komerční náklady, osobní věci, stroje a auta z Ukrajiny do evropských zemí a zpět. Samostatné vozidlo se hodí, když záleží na termínu; dokládka, když je zásilka malá a chcete ušetřit.',
          'O hraniční doklady a celní odbavení přes celního agenta se postaráme. Náklad předáte na místě nakládky a příjemce ho dostane ke dveřím.',
        ],
      },
      cargo: {
        title: 'Co vozíme',
        items: ['Komerční náklad', 'Palety a dokládka', 'Zařízení a stroje', 'Osobní věci při stěhování', 'Auta', 'Nadrozměrný náklad'],
      },
      sections: [
        {
          title: 'Země',
          text: 'Česko, Německo, Rakousko, Polsko, Slovensko, Maďarsko, Slovinsko, Chorvatsko, Itálie, Francie, Španělsko, Nizozemsko, Belgie, Litva, Lotyšsko, Estonsko, Rumunsko, Bulharsko a další.',
        },
        {
          title: 'Od dveří ke dveřím',
          items: ['Vozidlo podle nákladu', 'Nakládka na vaší adrese', 'CMR a průvodní doklady', 'Celní odbavení přes celního agenta', 'Doručení až ke dveřím příjemce'],
        },
      ],
      prices: {
        title: 'Orientační ceny',
        rows: [
          { label: 'Dodávka do 2 t', value: 'od 1,2 €/km' },
          { label: 'Kamion 22 t', value: 'od 1,5 €/km' },
          { label: 'Paleta do 300 kg (dokládka)', value: 'od 0,4 €/km' },
          { label: 'Ukrajina – Polsko, kamion', value: 'od 1 000 €' },
          { label: 'Ukrajina – Německo, kamion', value: 'od 2 000 €' },
        ],
        note: 'Ceny jsou orientační: závisí na objemu, trase, sezóně a zpětném nákladu.',
      },
      vehicles: ['bus', 'fura', 'carrier', 'lowbed'],
      faq: [
        {
          q: 'Jaké doklady potřebuji?',
          a: 'Na komerční náklad: fakturu, packing list a doklady ke zboží, CMR vystavíme my. Na osobní věci je seznam kratší, logistik vám poradí.',
        },
        {
          q: 'Jak dlouho trvá doručení do Evropy?',
          a: 'Záleží na zemi a čekání na hranici. Logistik vám řekne předpokládanou dobu pro vaši trasu.',
        },
        {
          q: 'Vozíte i po Evropě bez průjezdu Ukrajinou?',
          a: 'Ano, zajišťujeme přepravu mezi zeměmi EU.',
        },
      ],
    },
    {
      slug: 'china',
      group: 'international',
      meta: {
        title: 'Doprava zboží z Číny na Ukrajinu po moři i letecky',
        description:
          'Doprava z Číny od dveří ke dveřím: po moři od 55 dnů, letecky od 14 dnů. Sběrné i celé kontejnery, celní odbavení, doručení ke dveřím.',
      },
      card: { icon: 'china', title: 'Doprava z Číny', text: 'Moře i letadlo, od dveří ke dveřím', price: 'na dotaz' },
      h1: 'Doprava z Číny',
      lead: 'Zboží vyzvedneme u dodavatele v Číně, přivezeme po moři nebo letecky přes Evropu, vyřídíme clo a doručíme do vašeho skladu.',
      bullets: ['Jakákoli hmotnost', 'Moře od 55 dnů, letadlo od 14', 'Celní odbavení a doručení ke dveřím'],
      priceFrom: 'na dotaz',
      intro: {
        title: 'Dovoz z Číny od dveří ke dveřím',
        paragraphs: [
          'Čína je hlavním zdrojem zboží pro tržiště, obchody a výrobce. Zajistíme celý řetězec: od skladu dodavatele v Číně po váš sklad na Ukrajině.',
          'Volba závisí na spěchu a rozpočtu. Moře je levnější, ale pomalejší, letadlo rychlé, ale dražší. Spočítáme obě varianty a řekneme, která se pro vaše zboží vyplatí.',
        ],
      },
      cargo: {
        title: 'Co se vozí z Číny',
        items: ['Zařízení a obráběcí stroje', 'Elektronika', 'Stavební materiál', 'Autodoplňky a náhradní díly', 'Nábytek a kování', 'Domácí spotřebiče', 'Zboží pro tržiště'],
      },
      sections: [
        {
          title: 'Způsoby dopravy',
          items: [
            'Moře: nejlevnější, od 55–60 dnů přes evropské přístavy (Gdaňsk, Gdyně, Constanța), pak po silnici na Ukrajinu',
            'Letadlo: od 14 dnů do Kyjeva, pro spěšný a cenný náklad, několikrát dražší než moře',
            'Celý kontejner (FCL) 20’ nebo 40’: platíte za celý kontejner',
            'Sběrný kontejner (LCL): vaše zboží jede s jiným, platíte za své metry krychlové',
          ],
        },
        {
          title: 'Jak to probíhá',
          items: [
            'Pošlete nám hmotnost, objem, druh zboží, hodnotu faktury a požadovaný způsob dopravy',
            'Domluvíme trasu, termín a cenu',
            'Zboží vyzvedneme u dodavatele, zkontrolujeme a případně sloučíme ve skladu v Číně',
            'Odešleme po moři nebo letecky',
            'Celní odbavení na Ukrajině: prohlášení, celní kódy, platba poplatků',
            'Doručíme do vašeho skladu nebo na adresu, celá platba před zahájením vykládky',
          ],
        },
      ],
      prices: {
        title: 'Na čem závisí cena',
        rows: [
          { label: 'Hmotnost a objem', value: 'kg nebo m³' },
          { label: 'Způsob dopravy', value: 'moře / letadlo' },
          { label: 'Druh zboží a clo', value: 'podle celního kódu' },
          { label: 'Pojištění a balení', value: 'na přání' },
        ],
        note: 'Cenu stanovíme po výpočtu trasy pro vaše zboží.',
      },
      vehicles: ['fura', 'bus'],
      faq: [
        {
          q: 'Jaká je minimální zásilka?',
          a: 'Jakákoli hmotnost, ve sběrné zásilce. Pro velké množství se vyplatí celý kontejner.',
        },
        {
          q: 'Moře, nebo letadlo?',
          a: 'Moře je na plánované nákupy a těžký náklad: levné, ale od 55 dnů. Letadlo, když zboží potřebujete rychle nebo je drahé a lehké.',
        },
        {
          q: 'Pomůžete s celním odbavením?',
          a: 'Ano, odbavení probíhá přes celního agenta: prohlášení, zařazení zboží, výpočet a platba poplatků.',
        },
        {
          q: 'Vozíte po železnici?',
          a: 'Ne, železniční přepravu nenabízíme. Jen moře, letadlo a silnici.',
        },
      ],
    },
    {
      slug: 'sea',
      group: 'international',
      meta: {
        title: 'Námořní kontejnerová přeprava: FCL a LCL',
        description:
          'Námořní přeprava v kontejnerech 20’ a 40’ i ve sběrných zásilkách přes evropské přístavy s dopravou na Ukrajinu. Celní odbavení od dveří ke dveřím.',
      },
      card: { icon: 'sea', title: 'Námořní přeprava', text: 'Kontejnery FCL a LCL', price: 'za m³' },
      h1: 'Námořní kontejnerová přeprava',
      lead: 'Velké zásilky po moři v kontejnerech nebo sběrně přes evropské přístavy, pak po silnici do vašeho skladu.',
      bullets: ['Kontejnery 20’, 40’, 40’ HC', 'Sběrné zásilky od 1 m³', 'Z přístavu do skladu, od dveří ke dveřím'],
      cargo: {
        title: 'Co se vozí po moři',
        items: ['Velké zásilky zboží', 'Suroviny', 'Zařízení a obráběcí stroje', 'Nadrozměrný náklad v kontejnerech open top', 'Potraviny v chladicích kontejnerech'],
      },
      sections: [
        {
          title: 'FCL, nebo LCL',
          items: [
            'FCL (full container load): celý kontejner je váš, vyplatí se od 15–20 m³',
            'LCL (less than container load): platíte za své metry krychlové nebo tuny, zbytek zaplní náklad jiných klientů',
          ],
        },
        {
          title: 'Typy kontejnerů',
          items: ['20’: do ~28 t, ~33 m³', '40’: do ~27 t, ~67 m³', '40’ High Cube: ~76 m³', 'Open Top na nadrozměrný náklad, chladicí kontejnery na potraviny'],
        },
      ],
      vehicles: ['fura'],
      faq: [
        {
          q: 'Jak dlouho trvá námořní přeprava?',
          a: 'Z Číny od 55–60 dnů na Ukrajinu včetně dopravy z evropského přístavu. Přesná doba závisí na přístavu nakládky a jízdním řádu lodí.',
        },
        {
          q: 'Které přístavy využíváte?',
          a: 'Nejčastěji Gdaňsk, Gdyni a Constanțu, pak náklad jede po silnici na Ukrajinu.',
        },
      ],
    },
    {
      slug: 'air',
      group: 'international',
      meta: {
        title: 'Letecká přeprava na Ukrajinu',
        description:
          'Letecká přeprava přes evropská letiště s dopravou po silnici na Ukrajinu. Od 14 dnů z Číny, pro spěšný a cenný náklad. Cena za kg.',
      },
      card: { icon: 'air', title: 'Letecká přeprava', text: 'Spěšný a cenný náklad', price: 'za kg' },
      h1: 'Letecká přeprava',
      lead: 'Když zboží potřebujete rychle. Letadlem na evropská letiště, pak po silnici na hranici, přes celnici a až k vašim dveřím.',
      bullets: ['Od 14 dnů z Číny', 'Cena za kilogram', 'Celní odbavení'],
      cargo: {
        title: 'Co se vozí letecky',
        items: ['Elektronika', 'Náhradní díly', 'Vzorky zboží', 'Zdravotnické výrobky', 'Oblečení a doplňky', 'Spěšné součástky'],
      },
      sections: [
        {
          title: 'Kdy zvolit letadlo',
          text: 'Letecká přeprava je několikrát dražší než námořní, ale mnohem rychlejší. Hodí se na lehký, cenný a spěšný náklad, kdy by prostoj stál víc než doprava.',
        },
        {
          title: 'Jak se počítá hmotnost',
          text: 'Počítá se vyšší ze dvou hmotností: skutečná, nebo objemová (objem přepočtený na kilogramy). Proto lehké, ale velké krabice stojí víc.',
        },
      ],
      vehicles: ['bus'],
      faq: [
        {
          q: 'Co se letecky poslat nedá?',
          a: 'Pro nebezpečné látky, některé baterie a kapaliny platí zvláštní pravidla, nebo se nepřijímají. V poptávce napište, o jaké zboží jde.',
        },
      ],
    },
    {
      slug: 'poland',
      group: 'international',
      meta: {
        title: 'Přeprava Ukrajina – Polsko a Polsko – Ukrajina',
        description:
          'Přeprava do Polska a z Polska: Varšava, Vratislav, Poznaň, Gdaňsk, Lublin. Kamion od 1 000 €, dodávka od 400 €, dokládka s jakoukoli hmotností.',
      },
      card: { icon: 'flag', title: 'Polsko', text: 'Naše nejoblíbenější trasa', price: 'od 400 €' },
      h1: 'Nákladní přeprava Ukrajina – Polsko',
      lead: 'Do Polska a z Polska jezdíme každý týden: dodávkou, kamionem nebo dokládkou. Varšava, Vratislav, Poznaň, Krakov, Gdaňsk, Lublin a další města.',
      bullets: ['Dodávka od 400 €, kamion od 1 000 €', 'Dokládka s jakoukoli hmotností', 'CMR a clo'],
      priceFrom: 'od 400 €',
      cargo: {
        title: 'Co vozíme',
        items: ['Zboží na paletách', 'Zařízení', 'Nábytek', 'Stavební materiál', 'Osobní věci', 'Auta a stroje'],
      },
      sections: [
        {
          title: 'Města',
          text: 'Varšava, Krakov, Vratislav, Poznaň, Lodž, Gdaňsk, Gdyně, Štětín, Lublin, Řešov, Chełm, Katovice a jakákoli jiná adresa v Polsku.',
        },
        {
          title: 'Přes polské přístavy',
          text: 'Gdaňsk a Gdyně jsou hlavní brány pro námořní kontejnery z Číny. Kontejner vyzvedneme v přístavu a náklad dovezeme po silnici na Ukrajinu.',
        },
      ],
      prices: {
        title: 'Orientační ceny',
        rows: [
          { label: 'Dodávka do 2 t', value: 'od 400 €' },
          { label: 'Kamion 22 t', value: 'od 1 000 €' },
          { label: 'Dokládka', value: 'od 0,4 €/km za paletu' },
        ],
        note: 'Cena závisí na městě, objemu a zpětném nákladu.',
      },
      vehicles: ['bus', 'fura'],
      faq: [
        {
          q: 'Jak dlouho trvá doručení do Polska?',
          a: 'Záleží na městě a čekání na hranici. Logistik vám řekne předpokládanou dobu pro vaši trasu.',
        },
      ],
    },
    {
      slug: 'customs',
      group: 'international',
      meta: {
        title: 'Celní odbavení a sklad na polské hranici',
        description: 'Dovozní a vývozní celní odbavení, T1, EUR.1, TIR, skladování a překládka na hranici Ukrajiny a Polska.',
      },
      card: { icon: 'docs', title: 'Clo a sklad', text: 'Celní odbavení, skladování, překládka', price: 'na dotaz' },
      h1: 'Celní odbavení a sklad na polské hranici',
      lead: 'Společně s partnery na polské hranici vyřídíme doklady a náklad uskladníme, aby jel dál bez zdržení.',
      bullets: ['Dovoz, vývoz, tranzit', 'T1, EUR.1, EX, TIR', 'Skladování, překládka, konsolidace'],
      sections: [
        {
          title: 'Celní odbavení',
          items: [
            'Doklad T1: vystavení a doprovod tranzitu',
            'Dovoz: celní odbavení zboží při vstupu do EU',
            'Doklad EX: vývoz zboží z EU',
            'Osvědčení o původu EUR.1',
            'Tranzitní prohlášení pro náklad ze zemí mimo EU (Čína, USA, Jižní Korea a další)',
            'Karnet TIR: vystavení a doprovod',
          ],
        },
        {
          title: 'Sklad a logistika',
          items: ['Skladování', 'Překládka', 'Slučování a rozdělování zásilek', 'Hledání dopravy', 'Vyzvednutí nákladu na letištích a v přístavech', 'Prodej zboží v tranzitu'],
        },
        {
          title: 'Doklady a poradenství',
          items: ['Kompletní zajištění celních a přepravních dokladů', 'Poradenství k celním postupům a zahraničnímu obchodu'],
        },
      ],
      vehicles: ['fura'],
      faq: [
        { q: 'Kolik stojí celní odbavení?', a: 'Záleží na postupu a nákladu. Napište nám, co a kam vezete, a řekneme cenu.' },
        { q: 'Můžu objednat jen clo nebo sklad bez dopravy?', a: 'Ano, celní odbavení i skladování lze objednat samostatně.' },
      ],
    },
    {
      slug: 'asia',
      group: 'international',
      meta: {
        title: 'Přeprava zboží z Asie na Ukrajinu',
        description: 'Náklad z Asie: Čína, Turecko, Indie, Vietnam. Námořní kontejnery a letecká přeprava s celním odbavením.',
      },
      card: { icon: 'china', title: 'Asie', text: 'Čína, Turecko, Indie a další', price: 'na dotaz' },
      h1: 'Přeprava zboží z Asie na Ukrajinu',
      lead: 'Vozíme zboží z asijských zemí po moři nebo letecky: od vyzvednutí u dodavatele po váš sklad na Ukrajině.',
      bullets: ['Čína, Turecko, Indie, Vietnam', 'Moře FCL/LCL nebo letadlo', 'Celní odbavení přes celního agenta'],
      cargo: { title: 'Co vozíme', items: ['Komerční náklad', 'Palety', 'Zařízení', 'Kontejnery'] },
      sections: [{ title: 'Jak dopravujeme', text: 'Po moři v celých nebo sběrných kontejnerech, letecky u spěšného nákladu, pak po silnici po Ukrajině.' }],
      vehicles: ['fura'],
      faq: [
        { q: 'Kolik stojí doprava z Asie?', a: 'Každou zásilku počítáme zvlášť: podle země, objemu, hmotnosti a způsobu dopravy.' },
        { q: 'Jaké doklady jsou potřeba?', a: 'Faktura a doklady ke zboží; celní odbavení vyřídí celní agent.' },
      ],
    },
    {
      slug: 'usa',
      group: 'international',
      meta: {
        title: 'Nákladní přeprava USA – Ukrajina',
        description: 'Náklad z USA na Ukrajinu i do USA: námořní kontejnery a letecká přeprava s celním odbavením.',
      },
      card: { icon: 'air', title: 'USA', text: 'Moře i letadlo, oběma směry', price: 'na dotaz' },
      h1: 'Nákladní přeprava USA – Ukrajina',
      lead: 'Zajistíme dopravu mezi USA a Ukrajinou po moři nebo letecky, od dveří ke dveřím.',
      bullets: ['Moře: kontejnery FCL a sběrně LCL', 'Letadlo pro spěšný náklad', 'Celní odbavení přes celního agenta'],
      cargo: { title: 'Co vozíme', items: ['Komerční náklad', 'Palety', 'Zařízení', 'Kontejnery'] },
      sections: [{ title: 'Jak dopravujeme', text: 'Po moři přes evropské přístavy nebo letecky, pak po silnici na vaši adresu.' }],
      vehicles: ['fura'],
      faq: [
        { q: 'Kolik stojí doprava z USA?', a: 'Každou zásilku počítáme zvlášť: podle objemu, hmotnosti, města a způsobu dopravy.' },
        { q: 'Jaké doklady jsou potřeba?', a: 'Faktura a doklady ke zboží; celní odbavení vyřídí celní agent.' },
      ],
    },
    {
      slug: 'uae',
      group: 'international',
      meta: {
        title: 'Náklad ze SAE na Ukrajinu a zpět',
        description:
          'Přeprava SAE – Ukrajina: Dubaj, Šardžá, Abú Zabí. Námořní kontejnery FCL a LCL přes přístav Jebel Ali, letecky spěšný náklad, celní odbavení.',
      },
      card: { icon: 'sea', title: 'SAE', text: 'Dubaj, moře i letadlo', price: 'na dotaz' },
      h1: 'Nákladní přeprava SAE – Ukrajina',
      lead: 'Zboží vyzvedneme u dodavatele v Dubaji, Šardžá nebo Abú Zabí, přivezeme po moři nebo letecky, vyřídíme clo a doručíme do vašeho skladu. Vozíme i opačně: z Ukrajiny do Emirátů.',
      bullets: ['Dubaj, Šardžá, Abú Zabí', 'Moře FCL/LCL nebo letadlo', 'Celní odbavení a doručení ke dveřím'],
      priceFrom: 'na dotaz',
      intro: {
        title: 'Dovoz z Emirátů na klíč',
        paragraphs: [
          'SAE patří k největším obchodním uzlům světa. Přes Dubaj jde zboží z Asie, Blízkého východu a Afriky, sídlí tam tisíce velkoobchodníků a svobodné ekonomické zóny.',
          'Převezmeme celý řetězec: vyzvednutí u dodavatele, dopravu po moři nebo letecky, celní odbavení a doručení po Ukrajině. Spočítáme obě varianty a řekneme, která se pro vaše zboží vyplatí.',
        ],
      },
      cargo: {
        title: 'Co se vozí ze SAE',
        items: ['Elektronika a spotřebiče', 'Autodíly a pneumatiky', 'Zařízení', 'Stavební materiál', 'Zboží pro tržiště', 'Potraviny a nápoje', 'Náklad ze svobodných zón'],
      },
      sections: [
        {
          title: 'Způsoby dopravy',
          items: [
            'Moře: hlavní varianta pro velké zásilky, kontejnery z přístavu Jebel Ali (Dubaj) přes evropské přístavy, pak po silnici na Ukrajinu',
            'Celý kontejner (FCL) 20’ nebo 40’: platíte za celý kontejner',
            'Sběrná zásilka (LCL): platíte jen za své metry krychlové',
            'Letadlo: pro spěšný, cenný a lehký náklad přes letiště v Dubaji',
          ],
        },
        {
          title: 'Jak to probíhá',
          items: [
            'Pošlete nám hmotnost, objem, druh zboží, hodnotu faktury a adresu dodavatele',
            'Domluvíme trasu, termín a cenu',
            'Zboží vyzvedneme u dodavatele nebo ve svobodné zóně a připravíme k odeslání',
            'Odešleme po moři nebo letecky',
            'Celní odbavení na Ukrajině přes celního agenta: prohlášení, celní kódy, poplatky',
            'Doručíme do vašeho skladu nebo na adresu',
          ],
        },
      ],
      prices: {
        title: 'Na čem závisí cena',
        rows: [
          { label: 'Hmotnost a objem', value: 'kg nebo m³' },
          { label: 'Způsob dopravy', value: 'moře / letadlo' },
          { label: 'Druh zboží a clo', value: 'podle celního kódu' },
          { label: 'Pojištění a balení', value: 'na přání' },
        ],
        note: 'Cenu stanovíme po výpočtu trasy pro vaše zboží.',
      },
      vehicles: ['fura', 'bus'],
      faq: [
        { q: 'Kolik stojí doprava ze SAE?', a: 'Každou zásilku počítáme zvlášť: podle hmotnosti, objemu, způsobu dopravy a cla. Napište nám, co vezete, a spočítáme to.' },
        { q: 'Moře, nebo letadlo?', a: 'Moře je na velké a těžké zásilky: levnější, ale pomalejší. Letadlo, když zboží potřebujete rychle nebo je cenné a lehké.' },
        { q: 'Pomůžete s celním odbavením?', a: 'Ano, odbavení probíhá přes celního agenta: prohlášení, zařazení zboží, výpočet a platba poplatků.' },
        { q: 'Dopravíte náklad i z Ukrajiny do SAE?', a: 'Ano, zajistíme i opačný směr po moři nebo letecky, s vývozním odbavením.' },
        { q: 'Jaké doklady jsou potřeba?', a: 'Faktura, packing list a doklady ke zboží. Ostatní přepravní a celní doklady připravíme sami.' },
      ],
    },
    {
      slug: 'slovenia',
      group: 'international',
      meta: {
        title: 'Přeprava Ukrajina – Slovinsko',
        description: 'Přeprava do Slovinska a ze Slovinska: Lublaň, Maribor, Koper. Samostatné vozidlo, dokládka, náklad přes přístav Koper.',
      },
      card: { icon: 'flag', title: 'Slovinsko', text: 'Lublaň, Maribor, přístav Koper', price: 'na dotaz' },
      h1: 'Nákladní přeprava Ukrajina – Slovinsko',
      lead: 'Ve Slovinsku máme zastoupení, takže tuto trasu dobře známe. Vozíme mezi Ukrajinou a Slovinskem a přes Slovinsko dál do Evropy.',
      bullets: ['Lublaň, Maribor, Celje, Koper', 'Samostatné vozidlo nebo dokládka', 'Náklad přes přístav Koper'],
      cargo: {
        title: 'Co vozíme',
        items: ['Komerční náklad', 'Palety', 'Zařízení', 'Osobní věci při stěhování', 'Námořní kontejnery z Koperu'],
      },
      sections: [
        {
          title: 'Přístav Koper',
          text: 'Koper je slovinský námořní přístav na Jadranu a prochází jím část nákladu z Asie do střední Evropy. Zajistíme dopravu z přístavu na Ukrajinu nebo do jiných zemí EU.',
        },
        {
          title: 'Přes Slovinsko',
          text: 'Slovinsko je výhodný bod pro jízdy do Rakouska, Itálie, Chorvatska a na Balkán. Trasu spočítáme pro vaši adresu.',
        },
      ],
      vehicles: ['bus', 't5', 't10', 'fura', 'coupler', 'reefer', 'carrier', 'lowbed'],
      faq: [
        {
          q: 'Kolik stojí přeprava do Slovinska?',
          a: 'Počítáme ji podle trasy: záleží na objemu, městě a způsobu (samostatné vozidlo nebo dokládka). Orientačně kamion po Evropě stojí 1,5 €/km.',
        },
      ],
    },
  ],

  pricesPage: {
    meta: {
      title: 'Ceník přepravy za km po Ukrajině a Evropě',
      description:
        'Orientační sazby po Ukrajině: dodávka od 1,3 €/km, 5 t od 1,7, 10 t od 2,1, kamion od 1,5. Ceny pro Evropu, nakladače a stěhování.',
    },
    h1: 'Ceník nákladní přepravy',
    lead: 'Orientační sazby pro plánování rozpočtu. Přesnou cenu vám logistik řekne po poptávce a zapíše ji do přepravní objednávky.',
    ukraineTitle: 'Po Ukrajině, samostatné vozidlo',
    ukraineRows: [
      { label: 'Dodávka do 2 t, do 20 m³', value: 'od 1,3 €/km' },
      { label: 'Nákladní auto do 5 t', value: 'od 1,7 €/km' },
      { label: 'Nákladní auto do 10 t', value: 'od 2,1 €/km' },
      { label: 'Kamion do 22 t', value: 'od 1,5 €/km' },
      { label: 'Tandem do 120 m³', value: 'od 1,7 €/km' },
      { label: 'Chladírenský návěs 22 t', value: 'od 1,7 €/km' },
      { label: 'Sklápěč / vozidlo na obilí', value: 'od 2,1 €/km' },
      { label: 'Cisterna', value: 'od 2,1 €/km' },
      { label: 'Autopřepravník', value: 'od 0,9 €/km' },
      { label: 'Nákladní auto s hydraulickou rukou', value: 'od 2,1 €/km' },
      { label: 'Podvalník (nadrozměrný náklad)', value: 'od 2,1 €/km' },
      { label: 'Autojeřáb', value: 'na dotaz' },
    ],
    extraTitle: 'Stěhování a další služby',
    extraRows: [
      { label: 'Stěhování, samostatné vozidlo 15–20 m³', value: 'od 1,3 €/km' },
      { label: 'Dokládka po Ukrajině', value: 'od 0,4 €/km' },
      { label: 'Nakladač', value: 'od 6 €/h', note: 'minimálně 2 hodiny' },
    ],
    europeTitle: 'Evropa',
    europeRows: [
      { label: 'Dodávka do 2 t', value: 'od 1,2 €/km' },
      { label: 'Kamion 22 t', value: 'od 1,5 €/km' },
      { label: 'Paleta do 300 kg (dokládka)', value: 'od 0,4 €/km' },
      { label: 'Ukrajina – Polsko, kamion', value: 'od 1 000 €' },
      { label: 'Ukrajina – Německo, kamion', value: 'od 2 000 €' },
    ],
    note: 'Ceny jsou orientační a mohou se změnit. Konečná částka závisí na nákladu, trase a datu.',
    factorsTitle: 'Co ovlivňuje cenu',
    factors: [
      'Vzdálenost a typ vozidla',
      'Hmotnost, objem a zvláštnosti nákladu',
      'Počet míst nakládky a vykládky',
      'Nakladači, hydraulické čelo, čekání',
      'Volná vozidla v regionu a zpětné náklady',
      'Naléhavost',
    ],
    faq: [
      {
        q: 'Proč jsou ceny uvedené s „od“?',
        a: 'Sazba „od“ je minimum za samostatné vozidlo na žádané trase. Bez zpětného nákladu, s více zastávkami nebo nakladači to bude dražší.',
      },
      {
        q: 'Může se cena po domluvě změnit?',
        a: 'Ne, pokud údaje o nákladu a trasa zůstanou stejné: cenu zapíšeme do přepravní objednávky.',
      },
    ],
  },

  contactsPage: {
    meta: {
      title: 'Kontakt: telefon, Viber, Telegram, WhatsApp',
      description: 'Telefon, Viber, Telegram, WhatsApp a e-mail GR Logistics. Kyjev, Ukrajina, a Slovinsko.',
    },
    h1: 'Kontakt',
    lead: 'Zavolejte nebo nám napište do oblíbeného messengeru. Pro nabídku uveďte trasu, hmotnost a objem nákladu.',
    aboutTitle: 'O nás',
    about: [
      'GR Logistics zajišťuje nákladní přepravu po Ukrajině i do zahraničí: po silnici, po moři a letecky. Vozidlo vybíráme podle nákladu: od dodávky po kamion, podvalník, autopřepravník nebo auto s hydraulickou rukou. Zařídíme i celní odbavení na Ukrajině a v Evropě.',
      'Působíme na Ukrajině, v Polsku a ve Slovinsku. Pracujeme s firmami i soukromými zákazníky.',
    ],
    hours: 'Poptávky z webu k nám okamžitě dorazí na Telegram',
  },

  thanksPage: {
    meta: { title: 'Děkujeme za poptávku', description: 'Poptávka přijata.' },
    h1: 'Děkujeme, vaši poptávku máme',
    lead: 'Logistik vám zavolá, upřesní detaily a řekne cenu. Pokud to spěchá, zavolejte nebo napište.',
    next: 'Co bude dál',
  },
}
