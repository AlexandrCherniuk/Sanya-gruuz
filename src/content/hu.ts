// Версия сайта: magyar. Та же структура и факты, что в ua.ts, цены в EUR те же, что в sl.ts.
// Перевод сделан Claude, носитель языка его пока не читал. Ставки ориентировочные, Александр их поправит.
import type { LangContent } from './types'

export const hu: LangContent = {
  ui: {
    skip: 'Ugrás az ajánlatkérő űrlaphoz',
    menu: 'Menü',
    nav: { services: 'Szolgáltatások', ukraine: 'Ukrajnán belül', international: 'Nemzetközi', prices: 'Árak', contacts: 'Kapcsolat' },
    menuGroups: { special: 'Speciális járművek', cargo: 'Áru és feladatok', europe: 'Európa', overseas: 'Ázsia és USA' },
    cta: 'Ajánlatkérés',
    ctaShort: 'Ajánlat',
    call: 'Hívás',
    write: 'Írjon nekünk',
    breadcrumbHome: 'Kezdőlap',
    city: 'Kijev',
    location: 'Ukrajna · Lengyelország · Szlovénia',
    from: 'min.',
    more: 'Tovább',
    allServices: 'Minden szolgáltatás',
    perKm: '€/km',
    orderVehicle: 'Megrendelés',
    footerAbout:
      'Árufuvarozás Ukrajnán belül és külföldre: a furgontól a kamionig, túlméretes szállítás, autószállítók, daruk. Tengeri és légi szállítás Ázsiából és az USA-ból.',
    footerNote: 'A honlapon szereplő árak tájékoztató jellegűek. A pontos árat logisztikusunk az ajánlatkérés után mondja meg, és a fuvarmegbízásban rögzíti.',
    rights: 'Minden jog fenntartva.',
    notFound: {
      title: 'Az oldal nem található',
      text: 'Lehet, hogy áthelyeztük. Induljon a kezdőlapról, vagy küldjön rögtön fuvarkérést.',
    },
    routesHead: { route: 'Útvonal', km: 'Távolság', bus: 'Furgon 2 t-ig', fura: 'Kamion 22 t' },
    langSwitch: 'A honlap nyelve',
    langNote: 'Menedzsereink angolul, spanyolul, ukránul és oroszul beszélnek.',
    prev: 'Vissza',
    next: 'Tovább',
    theme: 'Sötét téma',
    units: { km: 'km', uah: '€' },
  },

  blocks: {
    truck: 'Indítsa el a kamiont',
    trustStrip: [
      { title: 'A furgontól a mélyágyasig', text: 'Jármű a súlyhoz és a térfogathoz' },
      { title: 'Ukrajna, Európa, Ázsia, USA', text: 'Közúton, tengeren, légi úton' },
      { title: 'Ár a megbízásban', text: 'Rakodás előtt egyeztetve' },
      { title: 'Egy logisztikus', text: 'Az ajánlatkéréstől a lerakodásig' },
    ],
    transport: {
      eyebrow: 'Járművek',
      title: 'Megfelelő jármű az Ön árujához',
      sub: 'A felépítmények jellemző méretei. Minden megbízáshoz a szükséges teherbírású, térfogatú és rakodási módú járművet választjuk ki.',
    },
    steps: {
      eyebrow: 'Így dolgozunk',
      title: 'Négy lépés a kézbesítésig',
      sub: 'Az első hívástól a lerakodásig egy logisztikus intézi a fuvart.',
      items: [
        { title: 'Ajánlatkérés', text: 'Töltse ki az űrlapot, hívjon vagy írjon: honnan, hová és mit szállítunk.' },
        { title: 'Ajánlat és megbízás', text: 'A logisztikus kiválasztja a járművet és az útvonalat, és megmondja az árat. A feltételeket fuvarmegbízásban rögzítjük.' },
        { title: 'Felrakodás', text: 'A jármű a megbeszélt időben érkezik a rakodásra. A sofőr gondoskodik az áru biztonságos rögzítéséről.' },
        { title: 'Kézbesítés', text: 'Rendszeresen tájékoztatjuk, hol jár az áru. Bármikor elérhetők vagyunk, hogy gyorsan megoldjunk minden vis maior helyzetet és problémát.' },
      ],
      note: 'A teljes összeget a lerakodás megkezdése előtt kell kifizetni. A menedzser előleget kérhet a jármű lefoglalásáért.',
    },
    why: {
      eyebrow: 'Miért velünk',
      title: 'Az Ön áruja felügyelet alatt',
      sub: 'Nincsenek üres ígéretek: ezt tesszük ténylegesen, hogy a fuvar rendben menjen.',
      items: [
        { icon: 'check', title: 'Minden problémát megoldunk', text: 'Tapasztalatunkkal megoldjuk az úton felmerülő kérdések többségét: okmányok, engedélyek, várakozás a határon és a vámnál.' },
        { icon: 'contract', title: 'Az ár útközben nem változik', text: 'Az útvonal, a határidők és az ár még a rakodás előtt bekerül a megbízásba.' },
        { icon: 'chat', title: 'A logisztikus mindig elérhető', text: 'Telefon, Viber, Telegram, WhatsApp. Megmondjuk, hol jár a jármű és mikor érkezik.' },
        { icon: 'clock', title: 'Jármű azonnal', text: 'A részrakományos megbízások 95%-ánál a jármű 2 órán belül a felrakodás helyén van. Logisztikust bármikor hívhat: éjjel-nappal dolgozunk.' },
        { icon: 'shield', title: 'Áru biztosítása', text: 'Az árut megbízható partnereken keresztül biztosítjuk sérülés ellen, akár 1 000 000 € fedezettel.' },
        { icon: 'docs', title: 'Okmányok nemzetközi fuvarhoz', text: 'CMR, kísérő okmányok és vámkezelés vámügynökön keresztül a nemzetközi útvonalakon.' },
      ],
    },
    routes: {
      eyebrow: 'Tájékoztató árak',
      title: 'Népszerű útvonalak Kijevből',
      sub: 'Az önálló jármű minimális díjával számolva. A részrakomány olcsóbb.',
      note: 'Tájékoztató számítás a minimális díj alapján. Az ár függ a súlytól, a térfogattól, a rakodástól és az útvonal telítettségétől. A pontos összeget a logisztikus mondja meg.',
      list: [
        { from: 'Kijev', to: 'Lviv', km: 540 },
        { from: 'Kijev', to: 'Odessza', km: 475 },
        { from: 'Kijev', to: 'Dnyipro', km: 480 },
        { from: 'Kijev', to: 'Harkiv', km: 480 },
        { from: 'Kijev', to: 'Vinnicja', km: 270 },
        { from: 'Kijev', to: 'Rivne', km: 330 },
        { from: 'Kijev', to: 'Csernyivci', km: 530 },
        { from: 'Kijev', to: 'Ungvár', km: 790 },
      ],
    },
    faq: { eyebrow: 'Kérdések', title: 'Gyakori kérdések' },
    clients: {
      eyebrow: 'Kinek fuvarozunk',
      title: 'Ránk bízzák az árujukat',
      sub: 'Nagyvállalatoknak, kisebb cégeknek és magánszemélyeknek is fuvarozunk. Minden áruhoz megtaláljuk a megfelelő járművet és a legjobb útvonalat.',
      logosTitle: 'Ügyfeleink között',
      items: [
        { icon: 'business', title: 'Kis- és középvállalkozások', text: 'Rendszeres szállítások, raklapos áru, kiszállítás az ügyfeleknek egész Ukrajnában.' },
        { icon: 'store', title: 'Egyéni vállalkozók és webáruházak', text: 'Küldemények Ázsiából, az USA-ból és Európából, szállítás raktárba vagy közvetlenül a vevőnek.' },
        { icon: 'factory', title: 'Gyártók', text: 'Alapanyag az üzembe, késztermék a forgalmazóhoz, berendezések.' },
        { icon: 'build', title: 'Építőipari cégek', text: 'Építőanyag, gépek mélyágyason, darus teherautó és autódaru az építkezésre.' },
        { icon: 'agro', title: 'Mezőgazdaság', text: 'Mezőgazdasági gépek, gabona, műtrágya, ömlesztett áru billencsekkel.' },
        { icon: 'home', title: 'Magánszemélyek', text: 'Költöztetés, bútor és háztartási gépek, autók Európából.' },
      ],
    },
    cta: {
      title: 'Kiszámoljuk az Ön árujának fuvardíját',
      text: 'Hagyja meg a telefonszámát és az útvonalat. A logisztikus visszahívja, járművet választ és megmondja az árat.',
      button: 'Ajánlatkérés',
      or: 'vagy írjon nekünk',
      orMobile: 'Írjon nekünk itt',
    },
    related: 'További szolgáltatások',
    cargoTitle: 'Mit szállítunk',
    pricesTitle: 'Árak',
  },

  home: {
    meta: {
      title: 'Fuvarozás Magyarország – Ukrajna és Európa | GR Logistics',
      description:
        'Árufuvarozás Magyarország, Európa és Ukrajna között, valamint Ukrajnán belül: furgon, kamion, túlméretes áru, autószállító. Tengeri és légi szállítás.',
    },
    eyebrow: 'Közút · Légi · Tengeri',
    h1: 'Árufuvarozás',
    h1Accent: 'Ukrajnán belül és külföldre',
    lead: 'Megtaláljuk az árujához illő járművet, és 2 órán belül a felrakodás helyére küldjük, bárhol is legyen. Egész Ukrajnában és Európában fuvarozunk, tengeren és légi úton szállítunk Ázsiából és az USA-ból, és intézzük a vámkezelést.',
    bullets: ['Európában furgon 1,2 €/km-től, kamion 1,5 €/km-től', 'Önálló jármű vagy részrakomány az Ön irányába', 'Logisztikus a nap 24 órájában', 'A feltételek a megbízásban rögzítve'],
    faq: [
      {
        q: 'Hogyan tudom meg az árat?',
        a: 'Töltse ki az űrlapot, vagy hívjon minket. A logisztikus ellenőrzi az útvonalat, a súlyt és a térfogatot, járművet választ, és megmondja az árat. Ha megegyeztünk, aláírjuk a fuvarmegbízást, és lefoglaljuk a járművet a kívánt napra.',
      },
      {
        q: 'Miből áll össze az ár?',
        a: 'Az alap a távolság és a jármű típusa. Számít még a súly és a térfogat, az áru jellege (törékeny, túlméretes), a felrakodóhelyek száma, a rakodók és az útvonal telítettsége: visszfuvar nélkül drágább az út.',
      },
      {
        q: 'Hogyan szállíthatok olcsóbban?',
        a: 'Ha az áru a járműnek csak egy részét foglalja el, a részrakomány kedvezőbb: csak a saját helyéért fizet. Cserébe a fő fuvar időpontjához kell igazodnia.',
      },
      {
        q: 'Ki felel az áruért útközben?',
        a: 'A megbízás szerint a fuvarozó felel az áruért. Rakodáskor a sofőr ellenőrzi az állapotát és a rögzítését. Nemzetközi fuvarnál CMR-biztosítás érvényes, kiterjesztett biztosítás kérésre köthető.',
      },
      {
        q: 'Hogyan kell fizetni?',
        a: 'A fizetés módját a fuvarmegbízásban rögzítjük. A teljes összeget a lerakodás megkezdése előtt kell kifizetni. A menedzser előleget kérhet a jármű lefoglalásáért.',
      },
      {
        q: 'Rendelhetek rakodókat is?',
        a: 'Igen. Biztosítunk embereket a fel- és lerakodáshoz, költöztetésnél a bútorok szétszerelését és a csomagolást is vállaljuk.',
      },
      {
        q: 'Utazhatok az áruval együtt?',
        a: 'Igen, a furgonokban és a teherautókban általában van utasülés. Jelezze az ajánlatkérésben, hogy megfelelő járművet válasszunk.',
      },
      {
        q: 'Ukrajnán kívül is fuvaroznak?',
        a: 'Igen. Ukrajnából európai országokba és vissza, Európán belül is fuvarozunk, Ázsiából és az USA-ból pedig tengeren és légi úton hozunk árut.',
      },
    ],
  },

  vehicles: [
    {
      id: 'bus',
      name: 'Furgon',
      use: 'Költöztetés, bútor, háztartási gépek, kis tételek',
      specs: [
        { label: 'Teherbírás', value: '1–2 t' },
        { label: 'Térfogat', value: 'max. 20 m³' },
        { label: 'Raktér, H×SZ×M', value: 'max. 4,8×2,2×2,2 m' },
        { label: 'Raklap', value: 'max. 8–10' },
      ],
      price: '1,3 €/km-től',
    },
    {
      id: 't5',
      name: 'Teherautó 5 t',
      use: 'Kereskedelmi áru, raklapok, irodaköltöztetés',
      specs: [
        { label: 'Teherbírás', value: 'max. 5 t' },
        { label: 'Térfogat', value: 'max. 36–45 m³' },
        { label: 'Raktér, H×SZ×M', value: 'max. 7,2×2,45×2,5 m' },
        { label: 'Raklap', value: 'max. 15–18' },
      ],
      price: '1,7 €/km-től',
    },
    {
      id: 't10',
      name: 'Teherautó 10 t',
      use: 'Építőanyag, berendezések, nagyobb tételek',
      specs: [
        { label: 'Teherbírás', value: 'max. 10 t' },
        { label: 'Térfogat', value: 'max. 50 m³' },
        { label: 'Raktér, H×SZ×M', value: 'max. 9×2,45×2,7 m' },
        { label: 'Raklap', value: 'max. 22' },
      ],
      price: '2,1 €/km-től',
    },
    {
      id: 'fura',
      name: 'Nyerges kamion (ponyvás)',
      use: 'Komplett rakományok Ukrajnában és Európába',
      specs: [
        { label: 'Teherbírás', value: 'max. 22 t' },
        { label: 'Térfogat', value: '86–92 m³' },
        { label: 'Raktér, H×SZ×M', value: '13,6×2,45×2,7 m' },
        { label: 'Raklap', value: 'max. 33–34' },
      ],
      price: '1,5 €/km-től',
    },
    {
      id: 'coupler',
      name: 'Pótkocsis szerelvény (tandem)',
      use: 'Könnyű, terjedelmes áru, ahol a köbméter számít',
      specs: [
        { label: 'Teherbírás', value: 'max. 22 t' },
        { label: 'Térfogat', value: '110–120 m³' },
        { label: 'Raktér', value: '2 × 7,7 m' },
        { label: 'Raklap', value: 'max. 36–38' },
      ],
      price: '1,7 €/km-től',
    },
    {
      id: 'carrier',
      name: 'Autószállító',
      use: 'Új és használt autók, egy fuvarral több is',
      specs: [
        { label: 'Kapacitás', value: 'max. 8 személyautó' },
        { label: 'Változatok', value: 'autómentő, nyitott, zárt' },
        { label: 'Továbbá', value: 'motorok, sérült autók' },
      ],
      price: '0,9 €/km-től',
    },
    {
      id: 'lowbed',
      name: 'Mélyágyas',
      use: 'Építőipari és mezőgazdasági gépek, túlméretes áru',
      specs: [
        { label: 'Teherbírás', value: 'max. 400 t' },
        { label: 'Platform', value: 'alacsony, kihúzható' },
        { label: 'Engedélyek', value: 'az útvonalra beszerezzük' },
      ],
      price: '2,1 €/km-től',
    },
    {
      id: 'manipulator',
      name: 'Darus teherautó',
      use: 'Rakodás autódaru nélkül: falazóelemek, pavilonok, berendezések',
      specs: [
        { label: 'Platform', value: '6–8 m' },
        { label: 'Daru', value: '3–7 t' },
        { label: 'Szállítás', value: 'max. 10 t' },
      ],
      price: '2,1 €/km-től',
    },
    {
      id: 'reefer',
      name: 'Hűtőkocsi',
      use: 'Élelmiszer, gyógyszer, virág a megfelelő hőmérsékleten',
      specs: [
        { label: 'Teherbírás', value: '1,5–22 t' },
        { label: 'Hőmérséklet', value: '−20 és +20 °C között' },
        { label: 'Raklap', value: 'max. 33' },
      ],
      price: '1,7 €/km-től',
    },
    {
      id: 'tipper',
      name: 'Billencs / gabonaszállító',
      use: 'Homok, zúzottkő, föld, gabona, műtrágya',
      specs: [
        { label: 'Térfogat', value: '20–60 m³' },
        { label: 'Teherbírás', value: 'max. 25–40 t' },
        { label: 'Lerakodás', value: 'billentéssel' },
      ],
      price: '2,1 €/km-től',
    },
    {
      id: 'tanker',
      name: 'Tartálykocsi',
      use: 'Élelmiszeripari és műszaki folyadékok, olaj, üzemanyag',
      specs: [
        { label: 'Térfogat', value: '20–40 m³' },
        { label: 'Típusok', value: 'élelmiszer, vegyi, üzemanyag' },
      ],
      price: '2,1 €/km-től',
    },
    {
      id: 'crane',
      name: 'Autódaru',
      use: 'Nehéz terhek emelése és szerelése a helyszínen',
      specs: [
        { label: 'Emelőképesség', value: '25–50 t' },
        { label: 'Elszámolás', value: 'óradíj, minimális időtartam' },
      ],
      price: 'egyeztetés szerint',
    },
  ],

  hubs: [
    {
      slug: 'ukraine',
      meta: {
        title: 'Árufuvarozás Ukrajnán belül',
        description:
          'Fuvarozás Ukrajna városai között: furgon 2 t-ig, teherautó 5–10 t, kamion 22 t, túlméretes áru. 1,3 €/km-től, önálló jármű vagy részrakomány.',
      },
      h1: 'Árufuvarozás Ukrajnán belül',
      lead: 'Ukrajna bármely városa és faluja között fuvarozunk: néhány doboz részrakománytól a teljes kamionig vagy a mélyágyason szállított túlméretes áruig.',
      bullets: ['Furgon, teherautó 5–10 t, kamion 22 t', 'Önálló jármű vagy részrakomány', 'Rakodók igény szerint'],
      sections: [
        {
          title: 'Mit vállalunk',
          items: [
            'Fuvarozás városok között: Kijev, Lviv, Odessza, Dnyipro, Harkiv, Vinnicja, Ungvár és bármely más település',
            'Lakás- és irodaköltöztetés teljes körűen',
            'Kereskedelmi áru: raklapok, berendezések, építőanyag',
            'Részrakomány kis tételekhez',
            'Túlméretes áru, gépek, autószállítók, darus teherautók, autódaruk',
            'Hűtőkocsik, billencsek és gabonaszállítók, tartálykocsik',
          ],
        },
        {
          title: 'Hogyan számoljuk az árat',
          text: 'A díj a jármű típusától és a távolságtól függ. Az összeget befolyásolja a súly és a térfogat, a felrakodóhelyek száma, a rakodók iránti igény és az útvonal telítettsége is. A honlapon szereplő minimális díjak tájékoztató jellegűek, a pontos árat a logisztikus az ajánlatkérés után mondja meg.',
        },
      ],
      faq: [
        {
          q: 'Mennyibe kerül a fuvar Ukrajnán belül?',
          a: 'Önálló furgon 2 t-ig 1,3 €/km-től, 5 t-s teherautó 1,7-től, 10 t-s 2,1-től, 22 t-s kamion 1,5 €/km-től. A pontos ár az árutól és az útvonaltól függ.',
        },
        {
          q: 'Milyen gyorsan érkezhet jármű?',
          a: 'A környéken szabad járművektől függ. Gyakran még aznapra vagy másnapra találunk; fix napra jobb előre foglalni.',
        },
        {
          q: 'Kis településekre és falvakba is mennek?',
          a: 'Igen, a fel- és lerakodás címe bárhol lehet, kivéve az aktív harcok területét.',
        },
        {
          q: 'Utazhat kísérő az áruval?',
          a: 'Igen, a furgonokban és a teherautókban általában van hely egy kísérőnek. Jelezze az ajánlatkérésben.',
        },
      ],
    },
    {
      slug: 'international',
      meta: {
        title: 'Nemzetközi fuvarozás: Ukrajna – Európa, Ázsia, USA',
        description:
          'Fuvarozás Magyarországról és Európából Ukrajnába és vissza, Európán belül, import Ázsiából és az USA-ból tengeren és légi úton. Önálló jármű, részrakomány, konténer.',
      },
      h1: 'Nemzetközi árufuvarozás',
      lead: 'Árut szállítunk Ukrajnából Európába és vissza, Európán belül, és megszervezzük az áru szállítását Ázsiából és az USA-ból tengeren vagy légi úton.',
      bullets: ['Ukrajna ↔ Európa, fuvarok az EU-n belül', 'Import Ázsiából és az USA-ból: tengeri, légi', 'Okmányok és vámkezelés'],
      sections: [
        {
          title: 'Országok',
          text: 'Magyarország, Lengyelország, Németország, Csehország, Szlovákia, Románia, Bulgária, Ausztria, Szlovénia, Horvátország, Olaszország, Franciaország, Spanyolország, Hollandia, Belgium, a balti államok és mások. Minden útvonalhoz járművet és szállítási módot választunk.',
        },
        {
          title: 'Háztól házig',
          items: [
            'Jármű a súly, a térfogat és az áru típusa szerint',
            'Felrakodás a feladó címén',
            'CMR és kísérő okmányok, vámkezelés vámügynökön keresztül',
            'Kézbesítés a címzett ajtajáig',
          ],
        },
      ],
      faq: [
        {
          q: 'Hogyan számolják a nemzetközi fuvar árát?',
          a: 'Közúton kilométerenként vagy fix áron az útvonalra: furgon 2 t-ig kb. 1,2 €/km, kamion 22 t 1,5 €/km, egy raklap részrakományként 0,4 €/km-től. Tengeren és légi úton köbméterenként vagy kilogrammonként.',
        },
        {
          q: 'Ki intézi a vámot?',
          a: 'A vámkezelést partnerünk, egy vámügynök végzi. Öntől a számlára, a csomagolási listára és az áru egyéb okmányaira van szükség.',
        },
        {
          q: 'Küldhetek kis tételt?',
          a: 'Igen, bármilyen súlyt részrakományként. Kínából gyűjtőkonténerben vagy légi úton.',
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
        title: 'Furgon 2 t-ig Ukrajnán belül 1,3 €/km-től',
        description:
          'Furgon 2 t-ig és 20 m³-ig költöztetéshez, bútorhoz és kis tételekhez. Önálló jármű vagy részrakomány, utazhat az áruval, rakodók.',
      },
      card: { icon: 'bus', title: 'Furgon 2 t-ig', text: 'Költöztetés, bútor, gépek, kis tételek', price: '1,3 €/km-től' },
      h1: 'Fuvarozás furgonnal 2 tonnáig',
      lead: 'Sprinter, Crafter vagy Master típusú furgon: tágas, gyors és kedvező árú kis rakományokhoz egész Ukrajnában.',
      bullets: ['Max. 2 t és max. 20 m³', 'Ön is utazhat az áruval', 'Rakodók igény szerint'],
      priceFrom: '1,3 €/km-től',
      intro: {
        title: 'Furgon kis rakományokhoz',
        paragraphs: [
          '2 tonnáig a furgon a leggyakoribb választás. Országúton gyors, könnyen bejut az udvarokba és a bejáratig, a 20 m³-es raktér pedig elég egy lakásköltöztetéshez vagy egy bolti áruszállításhoz.',
          'A jármű az Ön címére érkezik, a sofőr hevederekkel rögzíti az árut, és átrakodás nélkül egyenesen a célhoz viszi. Igény szerint kísérő is utazhat a fülkében, a rakodáshoz pedig rakodók érkeznek.',
        ],
      },
      cargo: {
        title: 'Mit szállítunk furgonnal',
        items: ['Holmik és bútorok költözéskor', 'Háztartási gépek', 'Dobozok, csomagok', 'Áru 1–8 raklapon', 'Alkatrészek', 'Bolti vagy irodai felszerelés'],
      },
      sections: [
        {
          title: 'Mikor elég a furgon',
          text: 'A furgon egy- vagy kétszobás lakáshoz, kis irodához vagy legfeljebb 2 tonna áruhoz megfelelő. Ha az áru a raktér felénél kevesebbet foglal el, részrakományt ajánlunk, az olcsóbb.',
        },
        {
          title: 'Mit tartalmaz az ár',
          items: ['Kiállás az Ön címére', 'Hevederek az áru rögzítéséhez', 'Ülőhely a kísérőnek', 'További felrakodóhely egyeztetés szerint'],
        },
      ],
      prices: {
        title: 'Furgon árak',
        rows: [
          { label: 'Önálló furgon 2 t-ig', value: '1,3 €/km-től' },
          { label: 'Holmik és bútorok (költöztetés)', value: '1,3 €/km-től' },
          { label: 'Részrakomány', value: '0,4 €/km-től' },
          { label: 'Rakodó', value: '6 €/órától', note: 'legalább 2 óra' },
        ],
        note: 'A díjak tájékoztató jellegűek. A pontos árat a logisztikus az ajánlatkérés után mondja meg.',
      },
      vehicles: ['bus', 't5'],
      faq: [
        {
          q: 'Mennyi fér egy furgonba?',
          a: 'A legfeljebb 20 m³-es raktér nagyjából egy garzon berendezése: szekrény, kanapé, ágy, hűtő, mosógép és 15–20 doboz.',
        },
        {
          q: 'Utazhatok az áruval együtt?',
          a: 'Igen, a fülkében általában egy vagy két utasülés van. Jelezze az ajánlatkérésben.',
        },
        {
          q: 'Segít a sofőr a rakodásban?',
          a: 'A sofőr rögzíti az árut a raktérben. A cipeléshez jobb rakodókat rendelni: a fel- és lerakodáshoz is biztosítjuk őket.',
        },
      ],
    },
    {
      slug: 'trucks',
      group: 'ukraine',
      meta: {
        title: 'Fuvarozás 5 és 10 t-s teherautóval Ukrajnában 1,7 €/km-től',
        description:
          '5 t-s és 10 t-s teherautók kereskedelmi áruhoz, raklapokhoz, berendezésekhez és építőanyaghoz. Ponyva, hőszigetelt felépítmény, emelőhátfal. 1,7 €/km-től.',
      },
      card: { icon: 'truck', title: 'Teherautók 5–10 t', text: 'Kereskedelmi áru, raklapok, berendezések', price: '1,7 €/km-től' },
      h1: 'Fuvarozás 5 és 10 tonnás teherautóval',
      lead: 'Közepes teherautók cégeknek: árutételek, raklapok, berendezések, építőanyag. A felépítményt az áruhoz és a rakodási módhoz választjuk.',
      bullets: ['Max. 10 t és max. 50 m³', 'Ponyva, hőszigetelt felépítmény, emelőhátfal', 'Rakodás felülről, oldalról, hátulról'],
      priceFrom: '1,7 €/km-től',
      intro: {
        title: 'Teherautók cégeknek',
        paragraphs: [
          'Az 5 és 10 tonnás teherautók a cégek legtöbb igényét lefedik: raktári beszállítás, kiszállítás az ügyfeleknek, berendezések és építőanyag szállítása. Árban és kapacitásban a furgon és a kamion között vannak.',
          'A felépítményt az áruhoz választjuk: ponyvásat, ha oldalról vagy felülről rakodnak; zárt dobozost a porra érzékeny áruhoz; hőszigeteltet vagy hűtöttet élelmiszerhez; emelőhátfalasat, ha a helyszínen nincs targonca.',
        ],
      },
      cargo: {
        title: 'Mit szállítunk',
        items: ['Raklapos áru', 'Építőanyag', 'Berendezések és szerszámgépek', 'Áramfejlesztők', 'Kábel és hengerelt acél', 'Bútor és háztartási gépek nagyobb tételben', 'Áru dobozban, zsákban, big bagben', 'Mezőgazdasági termékek'],
      },
      sections: [
        {
          title: 'Felépítmények',
          items: ['Ponyvás: sokoldalú, teljesen nyitható', 'Zárt fém doboz', 'Hőszigetelt és hűtött felépítmény élelmiszerhez', 'Emelőhátfal targonca nélküli rakodáshoz'],
        },
        {
          title: 'Cégeknek',
          text: 'Vállalunk rendszeres szállítást raktárakba és üzletekbe, kiszállítást a gyártótól a vevőig, valamint iroda- és raktárköltöztetést. A feltételek és a fizetés módja a szerződésben szerepel.',
        },
      ],
      prices: {
        title: 'Teherautó árak',
        rows: [
          { label: 'Teherautó 5 t-ig', value: '1,7 €/km-től' },
          { label: 'Teherautó 10 t-ig', value: '2,1 €/km-től' },
          { label: 'Részrakomány', value: 'megbeszélés szerint' },
        ],
        note: 'A díjak tájékoztató jellegűek. Az ár a súlytól, a térfogattól, a felépítménytől és az útvonaltól függ.',
      },
      vehicles: ['t5', 't10'],
      faq: [
        {
          q: 'Melyik teherautó kell: 5 vagy 10 tonnás?',
          a: 'Induljon ki a súlyból és a raklapok számából: 15–18 raklapig és 5 t-ig az öttonnás, 22 raklapig és 10 t-ig a tíztonnás. A logisztikus az áru adatai alapján tanácsot ad.',
        },
        {
          q: 'Van emelőhátfalas járművük?',
          a: 'Igen, ha a helyszínen nincs targonca, emelőhátfalas teherautót keresünk. Jelezze az ajánlatkérésben.',
        },
        {
          q: 'Tudnak élelmiszert szállítani?',
          a: 'Igen, élelmiszerhez hőszigetelt vagy hűtött járművet választunk a megfelelő hőmérséklettel.',
        },
      ],
    },
    {
      slug: 'fura',
      group: 'ukraine',
      meta: {
        title: 'Kamion 22 t: komplett rakományok Ukrajnában 1,5 €/km-től',
        description:
          'Kamion 22 t, 86–92 m³, 33 raklap, valamint tandem szerelvények 120 m³-ig. Komplett rakományok Ukrajnában és Európába. 1,5 €/km-től.',
      },
      card: { icon: 'trailer', title: 'Kamion 22 t és tandem', text: 'Komplett rakományok, max. 34 raklap', price: '1,5 €/km-től' },
      h1: 'Komplett rakományok kamionnal, 22 tonna',
      lead: 'Ponyvás félpótkocsik és tandem szerelvények nagy tételekhez: max. 22 tonna, max. 34 raklap vagy max. 120 m³ könnyű, terjedelmes áru.',
      bullets: ['Max. 22 t, 86–120 m³', 'Max. 33–38 raklap', 'A ponyva teljesen nyitható'],
      priceFrom: '1,5 €/km-től',
      intro: {
        title: 'Teljes rakomány egy járműben',
        paragraphs: [
          'A kamion a legolcsóbb módja egy nagy tétel elszállításának: tonnára vagy raklapra vetítve kevesebbet fizet, mint egy kisebb teherautónál.',
          'Kamionjaink egész Ukrajnában és az európai országokba is járnak. Könnyű, de terjedelmes áruhoz 120 m³-ig tandem szerelvényt, élelmiszerhez hűtőkocsit kínálunk.',
        ],
      },
      cargo: {
        title: 'Mit szállítunk kamionnal',
        items: ['Raklapos áru', 'Építőanyag', 'Acélszerkezetek', 'Csomagolóanyag', 'Bútor', 'Gabona big bagben', 'Élelmiszer (hűtött)', 'Könnyű, terjedelmes áru (tandem)'],
      },
      sections: [
        {
          title: 'Félpótkocsi vagy tandem',
          text: 'Egy szabványos félpótkocsi 13,6 m hosszú és 86–92 m³-es. Ha az áru könnyű, de terjedelmes, a tandem jobban megéri: két, egyenként 7,7 m-es raktér akár 120 m³-t ad.',
        },
        {
          title: 'Rakodási módok',
          items: ['Hátulról, rámpáról', 'Oldalról, nyitott ponyvával', 'Felülről, oszlopok és kereszttartók nélkül', 'Több fel- vagy lerakodóhely'],
        },
      ],
      prices: {
        title: 'Kamion árak',
        rows: [
          { label: 'Kamion 22 t (ponyvás)', value: '1,5 €/km-től' },
          { label: 'Tandem 120 m³-ig', value: '1,7 €/km-től' },
          { label: 'Kamion Európában', value: '1,5 €/km-től' },
        ],
        note: 'A díjak tájékoztató jellegűek. Az ár az útvonaltól, a szezontól és a visszfuvartól függ.',
      },
      vehicles: ['fura', 'coupler'],
      faq: [
        {
          q: 'Hány raklap fér egy kamionba?',
          a: 'Egy szabványos 13,6 m-es félpótkocsiba 33–34 euroraklap fér, egy tandembe akár 36–38.',
        },
        {
          q: 'Rakodhatok egy helyen fel és több helyen le?',
          a: 'Igen, a több megállós útvonalat előre egyeztetjük, és beleszámoljuk az árba.',
        },
        {
          q: 'Kamionnal külföldre is mennek?',
          a: 'Igen, európai országokba és vissza is járunk. A tájékoztató díj 1,5 €/km.',
        },
      ],
    },
    {
      slug: 'negabaryt',
      group: 'ukraine',
      meta: {
        title: 'Túlméretes szállítás mélyágyassal 2,1 €/km-től',
        description:
          'Túlméretes és nehéz áru 400 t-ig: építőipari és mezőgazdasági gépek, berendezések, moduláris épületek. Mélyágyasok, platformok, engedélyek, útvonalterv.',
      },
      card: { icon: 'oversized', title: 'Túlméretes szállítás', text: 'Gépek és berendezések 400 t-ig', price: '2,1 €/km-től' },
      h1: 'Túlméretes áruk szállítása',
      lead: 'Mélyágyason és platformon szállítjuk, ami egy szokásos járműbe nem fér be: gépeket, berendezéseket, szerkezeteket, szélturbina-lapátokat és transzformátorokat. Ukrajnán belül és külföldre. Beszerezzük az engedélyeket és megtervezzük az útvonalat.',
      bullets: ['Max. 400 t', 'Mélyágyas és kihúzható pótkocsik', 'Engedélyek és útvonal az Ön árujához', 'Ukrajnán belül és külföldre'],
      priceFrom: '2,1 €/km-től',
      cargo: {
        title: 'Mit szállítunk',
        items: ['Kotrógépek, rakodógépek, buldózerek', 'Traktorok és kombájnok', 'Útépítő gépek', 'Ipari berendezések és gyártósorok', 'Acélszerkezetek, tartályok', 'Pavilonok, konténerek, moduláris épületek', 'Betonelemek, födémek', 'Szélturbina-lapátok', 'Transzformátorok és energetikai berendezések'],
      },
      sections: [
        {
          title: 'A folyamat',
          items: [
            'Elküldi az áru méreteit, súlyát és fotóit',
            'Kiválasztjuk a mélyágyast vagy a platformot',
            'Megtervezzük az útvonalat a hidak, vezetékek és korlátozások figyelembevételével',
            'Beszerezzük a túlméretes szállítás engedélyeit',
            'Szükség esetén kíséretet és darut szervezünk a rakodáshoz',
          ],
        },
      ],
      prices: {
        title: 'Túlméretes szállítás árai',
        rows: [
          { label: 'Mélyágyas Ukrajnán belül', value: '2,1 €/km-től' },
          { label: 'Engedélyek és kíséret', value: 'külön számoljuk' },
        ],
        note: 'Minden szállítást egyedileg számolunk: az ár a méretektől, a súlytól és az útvonaltól függ.',
      },
      vehicles: ['lowbed', 'manipulator', 'crane'],
      faq: [
        {
          q: 'Mi számít túlméretes árunak?',
          a: 'A 2,6 m-nél szélesebb, a járművel együtt 4 m-nél magasabb, 22 m-nél hosszabb vagy a megengedett tengelyterhelésnél nehezebb áru. Ehhez engedély és jóváhagyott útvonal kell.',
        },
        {
          q: 'Mennyi időbe telnek az engedélyek?',
          a: 'A méretektől és az útvonaltól függ. Túlméretes áruval ezért érdemes időben jelentkezni.',
        },
        {
          q: 'Tudnak gépet hozni Európából?',
          a: 'Igen, mélyágyassal Magyarországról, Lengyelországból, Németországból és más EU-országokból járunk Ukrajnába.',
        },
      ],
    },
    {
      slug: 'avtovoz',
      group: 'ukraine',
      meta: {
        title: 'Autószállítás Ukrajnába és Ukrajnán belül',
        description:
          'Autószállítás autószállítóval és autómentővel Ukrajnában és Európából: személyautók, motorok, elektromos autók, sérült járművek. Nyitott és zárt szállítók.',
      },
      card: { icon: 'car', title: 'Autószállító', text: 'Autók Ukrajnában és Európából', price: '0,9 €/km-től' },
      h1: 'Autószállítás',
      lead: 'Egy autót autómentőn, többet autószállítón viszünk: Ukrajnán belül, Európából Ukrajnába és vissza.',
      bullets: ['Autómentő 1–2 autóhoz, szállító max. 8 autóhoz', 'Nyitott és zárt szállítók', 'Sérült és nem mozgóképes autók'],
      priceFrom: '0,9 €/km-től',
      cargo: {
        title: 'Mit szállítunk',
        items: ['Személyautók', 'Terepjárók és egyterűek', 'Elektromos autók', 'Motorok és quadok', 'Sérült autók', 'Új autók kereskedőktől'],
      },
      sections: [
        {
          title: 'Változatok',
          items: ['Autómentő egy vagy két autóhoz: gyors, nem kell megvárni a teljes rakományt', 'Szállító max. 8 autóhoz: autónként olcsóbb', 'Zárt szállító drága és veterán autókhoz'],
        },
        {
          title: 'Európából',
          text: 'Autókat hozunk Magyarországról, Litvániából, Lengyelországból, Németországból és más országokból: aukcióról, kereskedőtől vagy magáneladótól. Segítünk a határátlépés okmányaiban.',
        },
      ],
      prices: {
        title: 'Autószállítás árai',
        rows: [
          { label: 'Ukrajnán belül', value: '0,9 €/km-től' },
          { label: 'Litvániából Ukrajnába', value: '850 €-tól' },
        ],
        note: 'Az ár a modelltől, a súlytól, az útvonaltól és az autók számától függ.',
      },
      vehicles: ['carrier'],
      faq: [
        {
          q: 'Elszállítanak egy nem működő autót?',
          a: 'Igen, csörlővel felrakjuk. Az autó állapotát írja le az ajánlatkérésben.',
        },
        {
          q: 'Biztosítva van az autó útközben?',
          a: 'A szerződés szerint a fuvarozó felel az autóért. Kiegészítő biztosítás kérésre köthető.',
        },
      ],
    },
    {
      slug: 'manipulator',
      group: 'ukraine',
      meta: {
        title: 'Darus teherautó Kijevben és egész Ukrajnában',
        description:
          'Teherautó 6–8 m-es platóval és daruval 7 t-ig: falazóelemek, pavilonok, berendezések és építőanyag rakodása és szállítása külön autódaru nélkül.',
      },
      card: { icon: 'manipulator', title: 'Darus teherautó', text: 'Maga rakodik és szállít', price: '2,1 €/km-től' },
      h1: 'Darus teherautó',
      lead: 'A saját daruval felszerelt teherautó maga rakja fel, viszi el és rakja le az árut ott is, ahol nincs targonca vagy autódaru.',
      bullets: ['Plató 6–8 m', 'Daru 3–7 t', 'Kijev, környéke és egész Ukrajna'],
      priceFrom: '2,1 €/km-től',
      cargo: {
        title: 'Mit szállítunk',
        items: ['Építőanyag raklapon', 'Betongyűrűk, falazóelemek, födémek', 'Pavilonok, felvonulási konténerek', 'Áramfejlesztők, berendezések', 'Konténerek', 'Széfek és nehéz tárgyak'],
      },
      sections: [
        {
          title: 'Miért darus teherautó',
          text: 'Nem kell külön darut és teherautót rendelni: egy jármű mindent elvégez. Kis építkezéseken ez időt és pénzt takarít meg.',
        },
      ],
      prices: {
        title: 'Árak',
        rows: [
          { label: 'Darus teherautó (szállítás)', value: '2,1 €/km-től' },
          { label: 'Munka a városban', value: 'óradíj, egyeztetés szerint' },
        ],
        note: 'Az ár a daru teherbírásától, a munkaidőtől és a távolságtól függ.',
      },
      vehicles: ['manipulator', 'crane'],
      faq: [
        {
          q: 'Mennyit emel a daru?',
          a: 'A darutól és a gémkinyúlástól függ: közvetlenül a teherautó mellett akár 7 t, teljes kinyúlásnál jóval kevesebb. Mondja meg a súlyt és a teherautó és a lerakás helye közötti távolságot, és kiválasztjuk a megfelelő járművet.',
        },
      ],
    },
    {
      slug: 'avtokran',
      group: 'ukraine',
      meta: {
        title: 'Autódaru bérlés 25–50 t Kijevben és környékén',
        description:
          'Autódaru szereléshez, rakodáshoz és nehéz terhek emeléséhez. 25–50 t emelőképesség, óradíjas elszámolás, mélyágyassal is kombinálható.',
      },
      card: { icon: 'crane', title: 'Autódaru', text: 'Emelés és szerelés 50 t-ig', price: 'egyeztetés szerint' },
      h1: 'Autódaru bérlés',
      lead: '25–50 tonnás autódaru fel- és lerakodáshoz, szereléshez. A szállításhoz mélyágyassal vagy kamionnal kombinálható.',
      bullets: ['25–50 t', 'Óradíjas elszámolás', 'Szállítással együtt'],
      cargo: {
        title: 'Mire használják',
        items: ['Gépek felrakása mélyágyasra', 'Acélszerkezetek szerelése', 'Berendezések elhelyezése', 'Építőanyag lerakodása', 'Moduláris épületek szerelése'],
      },
      sections: [
        {
          title: 'Mi kell az ajánlathoz',
          items: ['A teher súlya és méretei', 'A daru és a szerelés helye közötti távolság', 'Cím és megközelíthetőség', 'Becsült munkaidő'],
        },
      ],
      vehicles: ['crane', 'lowbed'],
      faq: [
        {
          q: 'Hogyan számolják el az autódarut?',
          a: 'Óradíjjal, minimális időtartammal. A városon kívüli helyszínre való kiállást külön számoljuk.',
        },
      ],
    },
    {
      slug: 'pereizd',
      group: 'ukraine',
      meta: {
        title: 'Költöztetés Ukrajnában és Európába',
        description:
          'Teljes körű költöztetés: furgon 15–20 m³, rakodók 6 €/órától, csomagolás, költözés másik városba vagy külföldre. Önálló jármű 1,3 €/km-től.',
      },
      card: { icon: 'moving', title: 'Költöztetés', text: 'Lakás, iroda, másik város vagy külföld', price: '1,3 €/km-től' },
      h1: 'Lakás- és irodaköltöztetés',
      lead: 'Holmiját, bútorait és háztartási gépeit másik városba vagy országba visszük. Kérésre rakodók, csomagolás és bútor-szétszerelés.',
      bullets: ['Önálló jármű 1,3 €/km-től', 'Rakodók 6 €/órától', 'Ukrajnában és Európába'],
      priceFrom: '1,3 €/km-től',
      intro: {
        title: 'Költözés gondok nélkül',
        paragraphs: [
          'Egy másik városba költözni több, mint egy jármű. A bútort szét kell szerelni, a holmikat becsomagolni, mindent kivinni, és az új helyen ugyanolyan gondosan bevinni. Annyit vállalunk, amennyit szeretne: egyetlen járműtől a teljes költöztetésig.',
          'A járművet a holmik mennyiségéhez választjuk: egy garzonhoz elég egy 15–20 m³-es furgon, többhöz teherautó kell. Utazhat a holmikkal, vagy ránk bízhat mindent.',
        ],
      },
      cargo: {
        title: 'Mit költöztetünk',
        items: ['Bútor', 'Háztartási gépek', 'Személyes holmik dobozban', 'Irodabútor és technika', 'Iratok és archívumok', 'Szobanövények'],
      },
      sections: [
        {
          title: 'Teljes körű költöztetés',
          items: ['Jármű a mennyiséghez', 'Rakodók a fel- és lerakodáshoz', 'Bútorok szét- és összeszerelése', 'Csomagolóanyagok', 'Felvitel az emeletre'],
        },
        {
          title: 'Költözés külföldre',
          text: 'Holmikat viszünk Magyarországra, Lengyelországba, Németországba, Csehországba, Szlovéniába és más európai országokba, és segítünk a határon szükséges okmányokban. Az árat egyedileg számoljuk: az országtól, a térfogattól és a módtól függ, önálló jármű vagy részrakomány.',
        },
      ],
      prices: {
        title: 'Költöztetés árai',
        rows: [
          { label: 'Önálló jármű 15–20 m³', value: '1,3 €/km-től' },
          { label: 'Részrakomány', value: '0,4 €/km-től' },
          { label: 'Rakodó', value: '6 €/órától', note: 'legalább 2 óra' },
          { label: 'Költözés Európába', value: '0,3 €/km-től' },
        ],
        note: 'A díjak tájékoztató jellegűek. A pontos árat akkor mondjuk meg, ha ismerjük a térfogatot.',
      },
      vehicles: ['bus', 't5'],
      faq: [
        {
          q: 'Honnan tudom, milyen jármű kell?',
          a: 'Sorolja fel a nagy tárgyakat (szekrények, kanapé, gépek) és a dobozok hozzávetőleges számát, vagy küldjön fotókat üzenetben. A logisztikus kiválasztja a megfelelő járművet.',
        },
        {
          q: 'Lehet olcsóbban költözni?',
          a: 'Igen, részrakományként: csak a holmik által elfoglalt helyért fizet. Az időpont ilyenkor a fő fuvartól függ.',
        },
        {
          q: 'Utazhat háziállat is?',
          a: 'Egyeztesse a logisztikussal: egyes járművekben kísérővel lehetséges.',
        },
      ],
    },
    {
      slug: 'zbirni',
      group: 'ukraine',
      meta: {
        title: 'Részrakomány Ukrajnában és Európába',
        description:
          'Részrakomány kis tételekhez: csak a saját helyéért fizet. Ukrajnában 0,4 €/km-től, Európába raklaponként 0,4 €/km-től.',
      },
      card: { icon: 'groupage', title: 'Részrakomány', text: 'Csak a saját helyéért fizet', price: '0,4 €/km-től' },
      h1: 'Részrakományok szállítása',
      lead: 'Egy kis tételhez nem kell külön jármű. Áruját egy azonos irányú fuvarhoz csatoljuk, és csak az elfoglalt helyért fizet.',
      bullets: ['Nincs minimális súly', 'Ukrajnában és Európába', 'Olcsóbb az önálló járműnél'],
      priceFrom: '0,4 €/km-től',
      sections: [
        {
          title: 'Kinek ajánljuk',
          items: ['Néhány raklap vagy doboz', 'Kisebb költözés', 'Rendszeres kis szállítások', 'Ha az időpont rugalmas'],
        },
        {
          title: 'Mire figyeljen',
          text: 'A részrakomány olcsóbb, de a rakodás napja a fő fuvartól függ. Ha az árunak pontos napra kell megérkeznie, jobb az önálló jármű.',
        },
      ],
      prices: {
        title: 'Részrakomány árak',
        rows: [
          { label: 'Részrakomány Ukrajnában', value: '0,4 €/km-től' },
          { label: 'Raklap 300 kg-ig Európába', value: '0,4 €/km-től' },
        ],
        note: 'A díjak tájékoztató jellegűek, az útvonaltól és a térfogattól függnek.',
      },
      vehicles: ['bus', 'fura'],
      faq: [
        {
          q: 'Mennyivel olcsóbb a részrakomány?',
          a: 'A térfogattól és az útvonaltól függ. Minél kevesebb helyet foglal az áru, annál többet takarít meg az önálló járműhöz képest.',
        },
      ],
    },
    {
      slug: 'palety',
      group: 'ukraine',
      meta: {
        title: 'Raklapszállítás Ukrajnában: 1–34 raklap',
        description:
          'Raklapos áru szállítása: furgon 8–10 raklapig, teherautó 22-ig, kamion 34-ig. Ponyva, hőszigetelt felépítmény, emelőhátfal, oldalsó rakodás.',
      },
      card: { icon: 'pallet', title: 'Raklap', text: '1–34 raklap egy fuvarban', price: '1,3 €/km-től' },
      h1: 'Raklapszállítás',
      lead: 'Egyetlen raklaptól részrakományként a 34 raklapos teljes kamionig. A járművet a raklapok száma, a súly és a rakodási mód szerint választjuk.',
      bullets: ['1–34 raklap', 'Emelőhátfal és nyitott ponyva', 'Hőszigetelt felépítmény élelmiszerhez'],
      priceFrom: '1,3 €/km-től',
      cargo: {
        title: 'Mit szállítunk raklapon',
        items: ['Élelmiszer és ital', 'Építőanyag', 'Háztartási gépek', 'Áru üzletláncoknak', 'Villanyszerelési anyag, kábel', 'Alapanyag és késztermék'],
      },
      sections: [
        {
          title: 'Hány raklap fér el',
          items: ['Furgon: max. 8–10 raklap', 'Teherautó 5 t: max. 15–18 raklap', 'Teherautó 10 t: max. 22 raklap', 'Kamion: max. 33–34 raklap'],
        },
      ],
      vehicles: ['bus', 't5', 't10', 'fura'],
      faq: [
        {
          q: 'Küldhetek egyetlen raklapot?',
          a: 'Igen, részrakományként egy Önnel azonos irányba tartó járművel.',
        },
      ],
    },

    {
      slug: 'kyiv',
      group: 'ukraine',
      meta: {
        title: 'Fuvarozás Kijevben: város, környék, egész Ukrajna',
        description:
          'Fuvarozás Kijevben és környékén: furgon 8 €/órától, rakodók, költöztetés. Kijevből egész Ukrajnába 1,3 €/km-től. Felvétel minden kerületben.',
      },
      card: { icon: 'city', title: 'Fuvarozás Kijevben', text: 'Város, környék és fuvarok Kijevből', price: '8 €/órától' },
      h1: 'Árufuvarozás Kijevben',
      lead: 'Kijevben, a környékére vagy Kijevből Ukrajna bármely városába szállítunk. Furgon, teherautó, rakodók: a feladattól függően.',
      bullets: ['A városban óradíj', 'Kijevi terület és egész Ukrajna', 'Rakodók és költöztetés'],
      priceFrom: '8 €/órától',
      intro: {
        title: 'Furgon Kijevben',
        paragraphs: [
          'A városban óradíjjal számolunk: legalább 2 óra, utána a tényleges időért fizet. A városon kívül kilométerdíj érvényes.',
          'A Dnyeper mindkét partjára, valamint Brovari, Irpiny, Bucsa, Visneve, Boriszpil és a terület más településeire is megyünk. A Kijevből más városokba tartó fuvarokra a szokásos ukrajnai díjaink érvényesek.',
        ],
      },
      cargo: {
        title: 'Mit szállítunk Kijevben',
        items: ['Lakás- és irodaköltöztetés', 'Bútor és gépek üzletekből', 'Építőanyag', 'Áru raktárakba és üzletekbe', 'Régi bútor elszállítása', 'Berendezések'],
      },
      sections: [
        {
          title: 'Hogyan spórolhat',
          items: [
            'Foglaljon előre, főleg hónap végére és hétvégére',
            'Adjon meg pontos méreteket és súlyt, hogy ne fizessen feleslegesen nagy raktérért',
            'Készítsen elő mindent a jármű érkezése előtt: a várakozás is fizetős',
            'A gépeket és szanitereket hagyja eredeti csomagolásban',
          ],
        },
      ],
      prices: {
        title: 'Árak Kijevben',
        rows: [
          { label: 'Furgon a városban', value: '8 €/órától', note: 'legalább 2 óra' },
          { label: 'Teherautó 3–5 t a városban', value: '13 €/órától', note: 'legalább 2 óra' },
          { label: 'A városon kívül', value: '0,4 €/km-től' },
          { label: 'Rakodó', value: '6 €/órától' },
          { label: 'Kijevből egész Ukrajnába', value: '1,3 €/km-től' },
        ],
        note: 'A díjak tájékoztató jellegűek. A pontos árat a logisztikus az ajánlatkérés után mondja meg.',
      },
      vehicles: ['bus', 't5', 'manipulator'],
      faq: [
        {
          q: 'Hogyan számolják a városi fuvart?',
          a: 'Óradíjjal: legalább 2 óra, utána a tényleges idő. Ha a jármű elhagyja a várost, kilométerdíj is jár hozzá.',
        },
        {
          q: 'Kaphatok járművet még mára?',
          a: 'Gyakran igen, ha van szabad. Hogy biztosan a kívánt időben érkezzen, foglaljon előre.',
        },
        {
          q: 'A kijevi területen is dolgoznak?',
          a: 'Igen: Brovari, Boriszpil, Irpiny, Bucsa, Visneve, Obuhiv, Bila Cerkva és más települések.',
        },
      ],
    },
    {
      slug: 'refrigerator',
      group: 'ukraine',
      meta: {
        title: 'Hűtött szállítás Ukrajnában és Európába',
        description:
          'Hűtőkocsik 1,5–22 t között élelmiszerhez és hőérzékeny áruhoz. −20 és +20 °C között. Ukrajnában 1,7 €/km-től.',
      },
      card: { icon: 'reefer', title: 'Hűtött szállítás', text: 'Élelmiszer és hőérzékeny áru', price: '1,7 €/km-től' },
      h1: 'Hűtött szállítás',
      lead: 'Élelmiszert, gyógyszert, virágot és más, állandó hőmérsékletet igénylő árut szállítunk: Ukrajnán belül és európai országokba.',
      bullets: ['1,5–22 t', '−20 és +20 °C között', 'Rakodás előtt lehűtve'],
      priceFrom: '1,7 €/km-től',
      cargo: {
        title: 'Mit szállítunk',
        items: ['Hús és hal', 'Tejtermékek', 'Gyümölcs és zöldség', 'Fagyasztott áru', 'Édességek', 'Gyógyszerek', 'Virágok és növények', 'Italok'],
      },
      sections: [
        {
          title: 'Hogyan tartjuk a hőmérsékletet',
          items: [
            'A hőmérsékletet rakodás előtt egyeztetjük, és beírjuk a fuvarmegbízásba',
            'A jármű már a szükséges hőmérsékletre hűtve érkezik',
            'A hőmérsékletet a lerakodásig tartjuk',
          ],
        },
        {
          title: 'Hőszigetelt vagy hűtött',
          text: 'A hőszigetelt felépítmény csak megőrzi a hőmérsékletet, ezért rövid utakhoz és szigorú előírások nélküli áruhoz való. A hűtőkocsinak hűtőegysége van, és hosszú úton is tartja a beállított hőmérsékletet.',
        },
      ],
      prices: {
        title: 'Hűtött szállítás árai',
        rows: [
          { label: 'Hűtőkocsi 5 t-ig', value: '2,1 €/km-től' },
          { label: 'Hűtőkamion 22 t', value: '1,7 €/km-től' },
        ],
        note: 'A díjak tájékoztató jellegűek, a hőmérséklettől és az útvonaltól függnek.',
      },
      vehicles: ['reefer', 't5'],
      faq: [
        {
          q: 'Szállíthatók együtt különböző élelmiszerek?',
          a: 'Csak ha azonos hőmérsékletet igényelnek, és nem adják át egymásnak a szagukat. Írja meg az ajánlatkérésben, milyen áruról van szó.',
        },
        {
          q: 'Kellenek okmányok az élelmiszerhez?',
          a: 'Igen, az élelmiszerhez a feladó kísérő okmányai szükségesek. Nemzetközi fuvarnál több kell, a logisztikus megmondja, melyek.',
        },
      ],
    },
    {
      slug: 'bulk',
      group: 'ukraine',
      meta: {
        title: 'Ömlesztett áru szállítása billenccsel',
        description:
          'Homok, zúzottkő, föld, gabona, műtrágya: 20–60 m³-es billencsek és gabonaszállítók egész Ukrajnában. 2,1 €/km-től, teljes rakományok.',
      },
      card: { icon: 'bulk', title: 'Ömlesztett áru', text: 'Billencsek és gabonaszállítók 20–60 m³', price: '2,1 €/km-től' },
      h1: 'Ömlesztett áru szállítása',
      lead: 'Billencsek és gabonaszállítók ömlesztett építőanyaghoz, gabonához és műtrágyához. Teljes rakományok építkezésre, silóba vagy raktárba.',
      bullets: ['Raktér 20–60 m³', 'Billencsek és gabonaszállítók', 'Egész Ukrajnában'],
      priceFrom: '2,1 €/km-től',
      cargo: {
        title: 'Mit szállítunk',
        items: ['Homok, zúzottkő, murva, kavics', 'Föld és termőföld', 'Duzzasztott agyagkavics', 'Búza, kukorica, árpa', 'Napraforgó, repce, szója', 'Műtrágya', 'Cement, só', 'Tőzeg, szén'],
      },
      sections: [
        {
          title: 'Járművek',
          items: ['Billencs: építőanyaghoz és földhöz', 'Gabonaszállító: gabonához, olajos magvakhoz és műtrágyához', 'Billenős félpótkocsi: nagy mennyiséghez'],
        },
      ],
      prices: {
        title: 'Árak',
        rows: [{ label: 'Billencs / gabonaszállító', value: '2,1 €/km-től' }],
        note: 'Az ár a térfogattól, a távolságtól és a fordulók számától függ.',
      },
      vehicles: ['tipper'],
      faq: [
        {
          q: 'Rendelhetek egyszerre több járművet?',
          a: 'Igen, nagy mennyiséghez több járművet küldünk egy felrakodóhelyre. A mennyiséget adja meg az ajánlatkérésben.',
        },
      ],
    },
    {
      slug: 'liquid',
      group: 'ukraine',
      meta: {
        title: 'Folyadékszállítás tartálykocsival',
        description:
          'Élelmiszeripari és műszaki folyadékok, olaj, víz, üzemanyag: 20–40 m³-es tartálykocsik Ukrajnában és Európába. Tartály az áruhoz.',
      },
      card: { icon: 'liquid', title: 'Folyékony áru', text: 'Tartálykocsik 20–40 m³', price: '2,1 €/km-től' },
      h1: 'Folyékony áru szállítása',
      lead: 'A tartálykocsit a folyadék fajtája, tulajdonságai és mennyisége szerint választjuk: élelmiszer-, vegyi vagy üzemanyag-szállítót. Teljes rakományok Ukrajnában és az EU-ba.',
      bullets: ['Tartálykocsik 20–40 m³', 'élelmiszer, vegyi, üzemanyag', 'Ukrajnában és Európába'],
      priceFrom: '2,1 €/km-től',
      cargo: {
        title: 'Mit szállítunk',
        items: ['Növényi olaj', 'Tej és tejipari alapanyag', 'Melasz', 'Ivóvíz és ipari víz', 'Műszaki folyadékok', 'Folyékony műtrágya', 'Üzemanyag és kőolajtermékek', 'Bitumen'],
      },
      sections: [
        {
          title: 'Tartálytípusok',
          items: ['Élelmiszer: rozsdamentes acél, élelmiszerhez', 'Vegyi: műszaki folyadékokhoz és műtrágyához', 'Üzemanyag: kőolajtermékekhez', 'Bitumen: fűtött'],
        },
      ],
      prices: {
        title: 'Árak',
        rows: [{ label: 'Tartálykocsi', value: '2,1 €/km-től' }],
        note: 'Az ár a tartály típusától, a mennyiségtől és az útvonaltól függ.',
      },
      vehicles: ['tanker'],
      faq: [
        {
          q: 'Ki kell mosni a tartályt?',
          a: 'Élelmiszerhez a tartálynak tisztának és a termékhez előkészítettnek kell lennie. A mosási követelményeket előre egyeztetjük.',
        },
      ],
    },

    // ——— International ———
    {
      slug: 'europe',
      group: 'international',
      meta: {
        title: 'Fuvarozás Ukrajna és Európa között',
        description:
          'Fuvarozás Ukrajna és Magyarország, Lengyelország, Németország, Csehország, Szlovénia és más EU-országok között. Furgon 1,2 €/km-től, kamion 1,5 €/km-től.',
      },
      card: { icon: 'europe', title: 'Európa', text: 'Ukrajna ↔ EU és fuvarok Európában', price: '1,2 €/km-től' },
      h1: 'Árufuvarozás Ukrajna – Európa',
      lead: 'Árut szállítunk Ukrajnából az EU országaiba és vissza, valamint európai országok között. Önálló járművel vagy bármilyen súlyú részrakományként.',
      bullets: ['Furgon, kamion, mélyágyas, autószállító', 'Bármilyen súlyú részrakomány', 'CMR és vámkezelés'],
      priceFrom: '1,2 €/km-től',
      intro: {
        title: 'Fuvarozás Ukrajna és az EU között',
        paragraphs: [
          'Kereskedelmi árut, személyes holmikat, gépeket és autókat szállítunk Ukrajnából európai országokba és vissza. Az önálló jármű akkor jó, ha számít az időpont; a részrakomány akkor, ha kicsi a küldemény és spórolna.',
          'A határon szükséges okmányokat és a vámügynökön keresztüli vámkezelést mi intézzük. Ön átadja az árut a felrakodás helyén, a címzett pedig az ajtajánál kapja meg.',
        ],
      },
      cargo: {
        title: 'Mit szállítunk',
        items: ['Kereskedelmi áru', 'Raklapok és részrakomány', 'Berendezések és gépek', 'Személyes holmik költözéskor', 'Autók', 'Túlméretes áru'],
      },
      sections: [
        {
          title: 'Országok',
          text: 'Magyarország, Németország, Ausztria, Lengyelország, Csehország, Szlovákia, Szlovénia, Horvátország, Olaszország, Franciaország, Spanyolország, Hollandia, Belgium, Litvánia, Lettország, Észtország, Románia, Bulgária és mások.',
        },
        {
          title: 'Háztól házig',
          items: ['Jármű az Ön árujához', 'Felrakodás az Ön címén', 'CMR és kísérő okmányok', 'Vámkezelés vámügynökön keresztül', 'Kézbesítés a címzett ajtajáig'],
        },
      ],
      prices: {
        title: 'Tájékoztató árak',
        rows: [
          { label: 'Furgon 2 t-ig', value: '1,2 €/km-től' },
          { label: 'Kamion 22 t', value: '1,5 €/km-től' },
          { label: 'Raklap 300 kg-ig (részrakomány)', value: '0,4 €/km-től' },
          { label: 'Ukrajna – Lengyelország, kamion', value: '1 000 €-tól' },
          { label: 'Ukrajna – Németország, kamion', value: '2 000 €-tól' },
        ],
        note: 'Az árak tájékoztató jellegűek: a térfogattól, az útvonaltól, a szezontól és a visszfuvartól függnek.',
      },
      vehicles: ['bus', 'fura', 'carrier', 'lowbed'],
      faq: [
        {
          q: 'Milyen okmányokra van szükség?',
          a: 'Kereskedelmi áruhoz: számla, csomagolási lista és az áru okmányai, a CMR-t mi állítjuk ki. Személyes holmikhoz rövidebb a lista, a logisztikus segít.',
        },
        {
          q: 'Mennyi ideig tart a szállítás Európába?',
          a: 'Az országtól és a határon való várakozástól függ. A logisztikus megmondja a várható időt az Ön útvonalára.',
        },
        {
          q: 'Európán belül Ukrajna érintése nélkül is fuvaroznak?',
          a: 'Igen, EU-országok között is szervezünk fuvart.',
        },
      ],
    },
    {
      slug: 'china',
      group: 'international',
      meta: {
        title: 'Szállítás Kínából Ukrajnába tengeren és légi úton',
        description:
          'Szállítás Kínából háztól házig: tengeren 55 naptól, légi úton 14 naptól. Gyűjtő- és teljes konténerek, vámkezelés, kézbesítés az ajtóig.',
      },
      card: { icon: 'china', title: 'Szállítás Kínából', text: 'Tengeri és légi, háztól házig', price: 'egyeztetés szerint' },
      h1: 'Szállítás Kínából',
      lead: 'Átvesszük az árut a kínai beszállítótól, tengeren vagy légi úton Európán át elhozzuk, elvámoltatjuk, és az Ön raktárába szállítjuk.',
      bullets: ['Bármilyen súly', 'Tengeren 55 naptól, légi úton 14 naptól', 'Vámkezelés és kézbesítés az ajtóig'],
      priceFrom: 'egyeztetés szerint',
      intro: {
        title: 'Import Kínából háztól házig',
        paragraphs: [
          'Kína a piacterek, üzletek és gyártók fő beszerzési forrása. Az egész láncot megszervezzük: a kínai beszállító raktárától az Ön ukrajnai raktáráig.',
          'A választás a sürgősségtől és a költségkerettől függ. A tengeri olcsóbb, de lassabb, a légi gyors, de drágább. Mindkettőt kiszámoljuk, és megmondjuk, melyik éri meg az Ön árujához.',
        ],
      },
      cargo: {
        title: 'Mit hoznak Kínából',
        items: ['Berendezések és szerszámgépek', 'Elektronika', 'Építőanyag', 'Autós kiegészítők és alkatrészek', 'Bútor és vasalat', 'Háztartási gépek', 'Áru online piacterekre'],
      },
      sections: [
        {
          title: 'Szállítási módok',
          items: [
            'Tengeri: a legolcsóbb, 55–60 naptól európai kikötőkön át (Gdańsk, Gdynia, Konstanca), majd közúton Ukrajnába',
            'Légi: 14 naptól Kijevig, sürgős és értékes áruhoz, többszörösen drágább a tengerinél',
            'Teljes konténer (FCL) 20’ vagy 40’: az egész konténert fizeti',
            'Gyűjtőkonténer (LCL): áruja másokéval együtt utazik, a saját köbmétereiért fizet',
          ],
        },
        {
          title: 'A folyamat',
          items: [
            'Megadja a súlyt, a térfogatot, az áru típusát, a számlaértéket és a kívánt szállítási módot',
            'Egyeztetjük az útvonalat, az időt és az árat',
            'Átvesszük az árut a beszállítótól, ellenőrizzük, és szükség esetén egy kínai raktárban összevonjuk',
            'Tengeren vagy légi úton feladjuk',
            'Vámkezelés Ukrajnában: nyilatkozat, vámtarifaszámok, vámok befizetése',
            'Leszállítjuk a raktárába vagy a címére, a teljes összeget a lerakodás előtt kell kifizetni',
          ],
        },
      ],
      prices: {
        title: 'Mitől függ az ár',
        rows: [
          { label: 'Súly és térfogat', value: 'kg vagy m³' },
          { label: 'Szállítási mód', value: 'tengeri / légi' },
          { label: 'Áru típusa és vám', value: 'vámtarifaszám szerint' },
          { label: 'Biztosítás és csomagolás', value: 'kérésre' },
        ],
        note: 'Az árat akkor rögzítjük, amikor kiszámoltuk az útvonalat az Ön árujára.',
      },
      vehicles: ['fura', 'bus'],
      faq: [
        {
          q: 'Mekkora a legkisebb tétel?',
          a: 'Bármilyen súly, gyűjtőszállítmányként. Nagy mennyiségnél megéri a teljes konténer.',
        },
        {
          q: 'Tengeren vagy légi úton?',
          a: 'A tengeri tervezett beszerzéshez és nehéz áruhoz jó: olcsó, de 55 naptól. A légi akkor, ha gyorsan kell az áru, vagy drága és könnyű.',
        },
        {
          q: 'Segítenek a vámkezelésben?',
          a: 'Igen, a vámkezelés vámügynökön keresztül történik: nyilatkozat, az áru besorolása, a vámok kiszámítása és befizetése.',
        },
        {
          q: 'Vasúton is szállítanak?',
          a: 'Nem, vasúti fuvarozást nem kínálunk. Csak tengeri, légi és közúti szállítást.',
        },
      ],
    },
    {
      slug: 'sea',
      group: 'international',
      meta: {
        title: 'Tengeri konténerszállítás: FCL és LCL',
        description:
          'Tengeri szállítás 20’ és 40’ konténerben, valamint gyűjtőszállítmányként európai kikötőkön át, továbbszállítással Ukrajnába. Vámkezelés háztól házig.',
      },
      card: { icon: 'sea', title: 'Tengeri szállítás', text: 'FCL konténerek és LCL', price: 'm³ alapján' },
      h1: 'Tengeri konténerszállítás',
      lead: 'Nagy tételek tengeren konténerben vagy gyűjtőszállítmányként európai kikötőkön át, majd közúton az Ön raktárába.',
      bullets: ['Konténerek 20’, 40’, 40’ HC', 'Gyűjtőszállítmány 1 m³-től', 'Kikötőtől raktárig, háztól házig'],
      cargo: {
        title: 'Mit szállítanak tengeren',
        items: ['Nagy árutételek', 'Alapanyagok', 'Berendezések és szerszámgépek', 'Túlméretes áru open top konténerben', 'Élelmiszer hűtőkonténerben'],
      },
      sections: [
        {
          title: 'FCL vagy LCL',
          items: [
            'FCL (full container load): az egész konténer az Öné, 15–20 m³-től éri meg',
            'LCL (less than container load): a saját köbmétereiért vagy tonnáiért fizet, a többit más ügyfelek áruja tölti ki',
          ],
        },
        {
          title: 'Konténertípusok',
          items: ['20’: max. ~28 t, ~33 m³', '40’: max. ~27 t, ~67 m³', '40’ High Cube: ~76 m³', 'Open Top túlméretes áruhoz, hűtőkonténer élelmiszerhez'],
        },
      ],
      vehicles: ['fura'],
      faq: [
        {
          q: 'Mennyi ideig tart a tengeri szállítás?',
          a: 'Kínából 55–60 naptól Ukrajnáig, az európai kikötőtől való szállítással együtt. A pontos idő a berakodó kikötőtől és a hajók menetrendjétől függ.',
        },
        {
          q: 'Mely kikötőket használják?',
          a: 'Leggyakrabban Gdańskot, Gdyniát és Konstancát, onnan az áru közúton megy Ukrajnába.',
        },
      ],
    },
    {
      slug: 'air',
      group: 'international',
      meta: {
        title: 'Légi szállítás Ukrajnába',
        description:
          'Légi szállítás európai repülőtereken át, közúti továbbszállítással Ukrajnába. Kínából 14 naptól, sürgős és értékes áruhoz. Ár kg alapján.',
      },
      card: { icon: 'air', title: 'Légi szállítás', text: 'Sürgős és értékes áru', price: 'kg alapján' },
      h1: 'Légi szállítás',
      lead: 'Amikor gyorsan kell az áru. Repülővel európai repülőterekre, majd közúton a határig, a vámon át, egészen az ajtajáig.',
      bullets: ['14 naptól Kínából', 'Ár kilogramm alapján', 'Vámkezelés'],
      cargo: {
        title: 'Mit szállítanak légi úton',
        items: ['Elektronika', 'Alkatrészek', 'Áruminták', 'Egészségügyi termékek', 'Ruházat és kiegészítők', 'Sürgős alkatrészek'],
      },
      sections: [
        {
          title: 'Mikor válassza a légi utat',
          text: 'A légi szállítás többszörösen drágább a tengerinél, de sokkal gyorsabb. Könnyű, értékes és sürgős áruhoz jó, amikor az állás többe kerülne, mint a szállítás.',
        },
        {
          title: 'Hogyan számolják a súlyt',
          text: 'A két súly közül a nagyobb számít: a tényleges vagy a térfogatsúly (a kilogrammra átszámított térfogat). Ezért a könnyű, de nagy dobozok drágábbak.',
        },
      ],
      vehicles: ['bus'],
      faq: [
        {
          q: 'Mit nem lehet légi úton küldeni?',
          a: 'A veszélyes anyagokra, egyes akkumulátorokra és folyadékokra külön szabályok vonatkoznak, vagy nem fogadják el őket. Írja meg az ajánlatkérésben, milyen áruról van szó.',
        },
      ],
    },
    {
      slug: 'poland',
      group: 'international',
      meta: {
        title: 'Fuvarozás Ukrajna – Lengyelország, oda és vissza',
        description:
          'Fuvarozás Lengyelországba és onnan: Varsó, Wrocław, Poznań, Gdańsk, Lublin. Kamion 1 000 €-tól, furgon 400 €-tól, bármilyen súlyú részrakomány.',
      },
      card: { icon: 'flag', title: 'Lengyelország', text: 'A legnépszerűbb útvonalunk', price: '400 €-tól' },
      h1: 'Árufuvarozás Ukrajna – Lengyelország',
      lead: 'Minden héten járunk Lengyelországba és vissza: furgonnal, kamionnal vagy részrakománnyal. Varsó, Wrocław, Poznań, Krakkó, Gdańsk, Lublin és más városok.',
      bullets: ['Furgon 400 €-tól, kamion 1 000 €-tól', 'Bármilyen súlyú részrakomány', 'CMR és vám'],
      priceFrom: '400 €-tól',
      cargo: {
        title: 'Mit szállítunk',
        items: ['Raklapos áru', 'Berendezések', 'Bútor', 'Építőanyag', 'Személyes holmik', 'Autók és gépek'],
      },
      sections: [
        {
          title: 'Városok',
          text: 'Varsó, Krakkó, Wrocław, Poznań, Łódź, Gdańsk, Gdynia, Szczecin, Lublin, Rzeszów, Chełm, Katowice és bármely más lengyelországi cím.',
        },
        {
          title: 'Lengyel kikötőkön át',
          text: 'Gdańsk és Gdynia a kínai tengeri konténerek fő kapui. A konténert átvesszük a kikötőben, és az árut közúton Ukrajnába visszük.',
        },
      ],
      prices: {
        title: 'Tájékoztató árak',
        rows: [
          { label: 'Furgon 2 t-ig', value: '400 €-tól' },
          { label: 'Kamion 22 t', value: '1 000 €-tól' },
          { label: 'Részrakomány', value: 'raklaponként 0,4 €/km-től' },
        ],
        note: 'Az ár a várostól, a térfogattól és a visszfuvartól függ.',
      },
      vehicles: ['bus', 'fura'],
      faq: [
        {
          q: 'Mennyi ideig tart a szállítás Lengyelországba?',
          a: 'A várostól és a határon való várakozástól függ. A logisztikus megmondja a várható időt az Ön útvonalára.',
        },
      ],
    },
    {
      slug: 'customs',
      group: 'international',
      meta: {
        title: 'Vámkezelés és raktár a lengyel határon',
        description: 'Import- és exportvámkezelés, T1, EUR.1, TIR, raktározás és átrakodás az ukrán–lengyel határon.',
      },
      card: { icon: 'docs', title: 'Vám és raktár', text: 'Vámkezelés, raktározás, átrakodás', price: 'egyeztetés szerint' },
      h1: 'Vámkezelés és raktár a lengyel határon',
      lead: 'Partnereinkkel a lengyel határon elintézzük az okmányokat és raktározzuk az árut, hogy késedelem nélkül mehessen tovább.',
      bullets: ['Import, export, tranzit', 'T1, EUR.1, EX, TIR', 'Raktározás, átrakodás, konszolidáció'],
      sections: [
        {
          title: 'Vámkezelés',
          items: [
            'T1 okmány: a tranzit ügyintézése és kísérése',
            'Import: az áru vámkezelése az EU-ba való belépéskor',
            'EX okmány: áru kivitele az EU-ból',
            'EUR.1 származási bizonyítvány',
            'Tranzitnyilatkozat EU-n kívüli országokból érkező áruhoz (Kína, USA, Dél-Korea és mások)',
            'TIR-igazolvány: kiállítás és kísérés',
          ],
        },
        {
          title: 'Raktár és logisztika',
          items: ['Raktározás', 'Átrakodás', 'Áruk összevonása és szétbontása', 'Fuvareszköz keresése', 'Áru átvétele repülőtereken és kikötőkben', 'Áru értékesítése tranzitban'],
        },
        {
          title: 'Okmányok és tanácsadás',
          items: ['Teljes körű segítség a vám- és fuvarokmányokban', 'Tanácsadás vámeljárásokról és külkereskedelemről'],
        },
      ],
      vehicles: ['fura'],
      faq: [
        { q: 'Mennyibe kerül a vámkezelés?', a: 'Az eljárástól és az árutól függ. Írja meg, mit és hová szállít, és megmondjuk az árat.' },
        { q: 'Rendelhetek csak vámkezelést vagy raktározást, fuvar nélkül?', a: 'Igen, a vámkezelés és a raktározás külön is megrendelhető.' },
      ],
    },
    {
      slug: 'asia',
      group: 'international',
      meta: {
        title: 'Áruszállítás Ázsiából Ukrajnába',
        description: 'Áru Ázsiából: Kína, Törökország, India, Vietnam. Tengeri konténerek és légi szállítás, vámkezeléssel.',
      },
      card: { icon: 'china', title: 'Ázsia', text: 'Kína, Törökország, India és mások', price: 'egyeztetés szerint' },
      h1: 'Áruszállítás Ázsiából Ukrajnába',
      lead: 'Ázsiai országokból hozunk árut tengeren vagy légi úton: a beszállítónál történő átvételtől az Ön ukrajnai raktáráig.',
      bullets: ['Kína, Törökország, India, Vietnam', 'Tengeri FCL/LCL vagy légi', 'Vámkezelés vámügynökön keresztül'],
      cargo: { title: 'Mit szállítunk', items: ['Kereskedelmi áru', 'Raklap', 'Berendezések', 'Konténerek'] },
      sections: [{ title: 'Hogyan szállítunk', text: 'Tengeren teljes vagy gyűjtőkonténerben, sürgős árut légi úton, majd közúton Ukrajnán belül.' }],
      vehicles: ['fura'],
      faq: [
        { q: 'Mennyibe kerül a szállítás Ázsiából?', a: 'Minden küldeményt egyedileg számolunk: az ország, a térfogat, a súly és a szállítási mód szerint.' },
        { q: 'Milyen okmányok kellenek?', a: 'Számla és az áru okmányai; a vámkezelést vámügynök végzi.' },
      ],
    },
    {
      slug: 'usa',
      group: 'international',
      meta: {
        title: 'Áruszállítás USA – Ukrajna',
        description: 'Áru az USA-ból Ukrajnába és az USA-ba: tengeri konténerek és légi szállítás, vámkezeléssel.',
      },
      card: { icon: 'air', title: 'USA', text: 'Tengeri és légi, mindkét irányban', price: 'egyeztetés szerint' },
      h1: 'Áruszállítás USA – Ukrajna',
      lead: 'Az USA és Ukrajna közötti szállítást szervezünk tengeren vagy légi úton, háztól házig.',
      bullets: ['Tengeri: FCL konténerek és LCL gyűjtőszállítmány', 'Légi út sürgős áruhoz', 'Vámkezelés vámügynökön keresztül'],
      cargo: { title: 'Mit szállítunk', items: ['Kereskedelmi áru', 'Raklap', 'Berendezések', 'Konténerek'] },
      sections: [{ title: 'Hogyan szállítunk', text: 'Tengeren európai kikötőkön át vagy légi úton, majd közúton az Ön címére.' }],
      vehicles: ['fura'],
      faq: [
        { q: 'Mennyibe kerül a szállítás az USA-ból?', a: 'Minden küldeményt egyedileg számolunk: a térfogat, a súly, a város és a szállítási mód szerint.' },
        { q: 'Milyen okmányok kellenek?', a: 'Számla és az áru okmányai; a vámkezelést vámügynök végzi.' },
      ],
    },
    {
      slug: 'uae',
      group: 'international',
      meta: {
        title: 'Áru az Emírségekből Ukrajnába és vissza',
        description:
          'Szállítás EAE – Ukrajna: Dubaj, Sardzsa, Abu-Dzabi. Tengeri FCL és LCL konténerek Jebel Ali kikötőjén át, sürgős áru légi úton, vámkezelés.',
      },
      card: { icon: 'sea', title: 'Emírségek', text: 'Dubaj, tengeri és légi', price: 'egyeztetés szerint' },
      h1: 'Áruszállítás EAE – Ukrajna',
      lead: 'Átvesszük az árut a dubaji, sardzsai vagy abu-dzabi beszállítótól, tengeren vagy légi úton elhozzuk, elvámoltatjuk, és az Ön raktárába szállítjuk. Visszafelé is: Ukrajnából az Emírségekbe.',
      bullets: ['Dubaj, Sardzsa, Abu-Dzabi', 'Tengeri FCL/LCL vagy légi', 'Vámkezelés és kézbesítés az ajtóig'],
      priceFrom: 'egyeztetés szerint',
      intro: {
        title: 'Import az Emírségekből kulcsrakészen',
        paragraphs: [
          'Az Emírségek a világ egyik legnagyobb kereskedelmi központja. Dubajon Ázsia, a Közel-Kelet és Afrika áruja halad át, ezernyi nagykereskedő és szabadkereskedelmi övezet működik ott.',
          'Az egész láncot vállaljuk: átvétel a beszállítótól, tengeri vagy légi szállítás, vámkezelés és kézbesítés Ukrajnában. Mindkét változatot kiszámoljuk, és megmondjuk, melyik éri meg az Ön árujához.',
        ],
      },
      cargo: {
        title: 'Mit hoznak az Emírségekből',
        items: ['Elektronika és háztartási gépek', 'Autóalkatrészek és gumiabroncsok', 'Berendezések', 'Építőanyag', 'Áru online piacterekre', 'Élelmiszer és ital', 'Áru szabadkereskedelmi övezetekből'],
      },
      sections: [
        {
          title: 'Szállítási módok',
          items: [
            'Tengeri: a fő megoldás nagy tételekhez, konténerek Jebel Ali kikötőjéből (Dubaj) európai kikötőkön át, majd közúton Ukrajnába',
            'Teljes konténer (FCL) 20’ vagy 40’: az egész konténert fizeti',
            'Gyűjtőszállítmány (LCL): csak a saját köbmétereiért fizet',
            'Légi: sürgős, értékes és könnyű áruhoz a dubaji repülőtereken át',
          ],
        },
        {
          title: 'A folyamat',
          items: [
            'Megadja a súlyt, a térfogatot, az áru típusát, a számlaértéket és a beszállító címét',
            'Egyeztetjük az útvonalat, az időt és az árat',
            'Átvesszük az árut a beszállítónál vagy a szabadkereskedelmi övezetben, és előkészítjük a feladásra',
            'Tengeren vagy légi úton feladjuk',
            'Vámkezelés Ukrajnában vámügynökön keresztül: nyilatkozat, vámtarifaszámok, vámok',
            'Leszállítjuk a raktárába vagy a címére',
          ],
        },
      ],
      prices: {
        title: 'Mitől függ az ár',
        rows: [
          { label: 'Súly és térfogat', value: 'kg vagy m³' },
          { label: 'Szállítási mód', value: 'tengeri / légi' },
          { label: 'Áru típusa és vám', value: 'vámtarifaszám szerint' },
          { label: 'Biztosítás és csomagolás', value: 'kérésre' },
        ],
        note: 'Az árat akkor rögzítjük, amikor kiszámoltuk az útvonalat az Ön árujára.',
      },
      vehicles: ['fura', 'bus'],
      faq: [
        { q: 'Mennyibe kerül a szállítás az Emírségekből?', a: 'Minden küldeményt egyedileg számolunk: a súly, a térfogat, a szállítási mód és a vámok szerint. Írja meg, mit szállít, és kiszámoljuk.' },
        { q: 'Tengeren vagy légi úton?', a: 'A tengeri nagy és nehéz tételekhez jó: olcsóbb, de lassabb. A légi akkor, ha gyorsan kell az áru, vagy értékes és könnyű.' },
        { q: 'Segítenek a vámkezelésben?', a: 'Igen, a vámkezelés vámügynökön keresztül történik: nyilatkozat, az áru besorolása, a vámok kiszámítása és befizetése.' },
        { q: 'Ukrajnából az Emírségekbe is szállítanak?', a: 'Igen, az ellenkező irányt is megszervezzük tengeren vagy légi úton, exportvámkezeléssel.' },
        { q: 'Milyen okmányok kellenek?', a: 'Számla, csomagolási lista és az áru okmányai. A többi fuvar- és vámokmányt mi készítjük el.' },
      ],
    },
    {
      slug: 'slovenia',
      group: 'international',
      meta: {
        title: 'Fuvarozás Ukrajna – Szlovénia',
        description: 'Fuvarozás Szlovéniába és onnan: Ljubljana, Maribor, Koper. Önálló jármű, részrakomány, áru Koper kikötőjén át.',
      },
      card: { icon: 'flag', title: 'Szlovénia', text: 'Ljubljana, Maribor, Koper kikötője', price: 'egyeztetés szerint' },
      h1: 'Árufuvarozás Ukrajna – Szlovénia',
      lead: 'Szlovéniában is jelen vagyunk, ezért jól ismerjük ezt az útvonalat. Ukrajna és Szlovénia között, valamint Szlovénián át Európa többi részébe is fuvarozunk.',
      bullets: ['Ljubljana, Maribor, Celje, Koper', 'Önálló jármű vagy részrakomány', 'Áru Koper kikötőjén át'],
      cargo: {
        title: 'Mit szállítunk',
        items: ['Kereskedelmi áru', 'Raklap', 'Berendezések', 'Személyes holmik költözéskor', 'Tengeri konténerek Koperből'],
      },
      sections: [
        {
          title: 'Koper kikötője',
          text: 'Koper Szlovénia adriai tengeri kikötője, az Ázsiából Közép-Európába tartó áru egy része itt halad át. Megszervezzük a szállítást a kikötőből Ukrajnába vagy más EU-országokba.',
        },
        {
          title: 'Szlovénián át',
          text: 'Szlovénia kedvező pont az Ausztriába, Olaszországba, Horvátországba és a Balkánra tartó fuvarokhoz. Az útvonalat az Ön címére számoljuk ki.',
        },
      ],
      vehicles: ['bus', 't5', 't10', 'fura', 'coupler', 'reefer', 'carrier', 'lowbed'],
      faq: [
        {
          q: 'Mennyibe kerül a fuvar Szlovéniába?',
          a: 'Az útvonal alapján számoljuk: a térfogattól, a várostól és a módtól függ (önálló jármű vagy részrakomány). Tájékoztatásul egy kamion Európában 1,5 €/km.',
        },
      ],
    },
  ],

  pricesPage: {
    meta: {
      title: 'Fuvardíjak kilométerenként Ukrajnában és Európában',
      description:
        'Tájékoztató díjak Ukrajnában: furgon 1,3 €/km-től, 5 t 1,7-től, 10 t 2,1-től, kamion 1,5-től. Árak Európára, rakodókra és költöztetésre.',
    },
    h1: 'Fuvarozási árak',
    lead: 'Tájékoztató díjak a költségvetés tervezéséhez. A pontos árat a logisztikus az ajánlatkérés után mondja meg, és a fuvarmegbízásban rögzíti.',
    ukraineTitle: 'Ukrajnán belül, önálló jármű',
    ukraineRows: [
      { label: 'Furgon 2 t-ig, 20 m³-ig', value: '1,3 €/km-től' },
      { label: 'Teherautó 5 t-ig', value: '1,7 €/km-től' },
      { label: 'Teherautó 10 t-ig', value: '2,1 €/km-től' },
      { label: 'Kamion 22 t-ig', value: '1,5 €/km-től' },
      { label: 'Tandem 120 m³-ig', value: '1,7 €/km-től' },
      { label: 'Hűtőkamion 22 t', value: '1,7 €/km-től' },
      { label: 'Billencs / gabonaszállító', value: '2,1 €/km-től' },
      { label: 'Tartálykocsi', value: '2,1 €/km-től' },
      { label: 'Autószállító', value: '0,9 €/km-től' },
      { label: 'Darus teherautó', value: '2,1 €/km-től' },
      { label: 'Mélyágyas (túlméretes áru)', value: '2,1 €/km-től' },
      { label: 'Autódaru', value: 'egyeztetés szerint' },
    ],
    extraTitle: 'Költöztetés és további szolgáltatások',
    extraRows: [
      { label: 'Költöztetés, önálló jármű 15–20 m³', value: '1,3 €/km-től' },
      { label: 'Részrakomány Ukrajnában', value: '0,4 €/km-től' },
      { label: 'Rakodó', value: '6 €/órától', note: 'legalább 2 óra' },
    ],
    europeTitle: 'Európa',
    europeRows: [
      { label: 'Furgon 2 t-ig', value: '1,2 €/km-től' },
      { label: 'Kamion 22 t', value: '1,5 €/km-től' },
      { label: 'Raklap 300 kg-ig (részrakomány)', value: '0,4 €/km-től' },
      { label: 'Ukrajna – Lengyelország, kamion', value: '1 000 €-tól' },
      { label: 'Ukrajna – Németország, kamion', value: '2 000 €-tól' },
    ],
    note: 'Az árak tájékoztató jellegűek és változhatnak. A végösszeg az árutól, az útvonaltól és az időponttól függ.',
    factorsTitle: 'Mi befolyásolja az árat',
    factors: [
      'Távolság és a jármű típusa',
      'Az áru súlya, térfogata és jellege',
      'A fel- és lerakodóhelyek száma',
      'Rakodók, emelőhátfal, várakozás',
      'Szabad járművek a környéken és visszfuvarok',
      'Sürgősség',
    ],
    faq: [
      {
        q: 'Miért minimális díjak szerepelnek?',
        a: 'A feltüntetett díj egy önálló jármű legalacsonyabb ára keresett útvonalon. Visszfuvar nélkül, több megállóval vagy rakodókkal drágább lesz.',
      },
      {
        q: 'Változhat az ár a megállapodás után?',
        a: 'Nem, ha az áru adatai és az útvonal nem változnak: az árat a fuvarmegbízásban rögzítjük.',
      },
    ],
  },

  contactsPage: {
    meta: {
      title: 'Kapcsolat: telefon, Viber, Telegram, WhatsApp',
      description: 'A GR Logistics telefonja, Viber, Telegram, WhatsApp és e-mail elérhetősége. Kijev, Ukrajna, és Szlovénia.',
    },
    h1: 'Kapcsolat',
    lead: 'Hívjon, vagy írjon a kedvenc üzenetküldőjén. Az ajánlathoz adja meg az útvonalat, az áru súlyát és térfogatát.',
    aboutTitle: 'Rólunk',
    about: [
      'A GR Logistics árufuvarozást szervez Ukrajnán belül és külföldre: közúton, tengeren és légi úton. A járművet az áruhoz választjuk: a furgontól a kamionig, mélyágyasig, autószállítóig vagy darus teherautóig. A vámkezelést is intézzük Ukrajnában és Európában.',
      'Ukrajnában, Lengyelországban és Szlovéniában vagyunk jelen. Cégekkel és magánszemélyekkel is dolgozunk.',
    ],
    hours: 'A honlapról érkező ajánlatkérések azonnal megjönnek a Telegramunkra',
  },

  thanksPage: {
    meta: { title: 'Köszönjük az ajánlatkérést', description: 'Ajánlatkérés megérkezett.' },
    h1: 'Köszönjük, megkaptuk az ajánlatkérését',
    lead: 'A logisztikus felhívja, pontosítja a részleteket és megmondja az árat. Ha sürgős, hívjon vagy írjon.',
    next: 'Mi történik ezután',
  },
}
