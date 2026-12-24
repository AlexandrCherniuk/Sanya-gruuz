// Версия сайта: lietuvių. Та же структура и факты, что в ua.ts, цены в EUR те же, что в sl.ts.
// Перевод сделан Claude, носитель языка его пока не читал. Ставки ориентировочные, Александр их поправит.
import type { LangContent } from './types'

export const lt: LangContent = {
  ui: {
    skip: 'Pereiti prie užklausos formos',
    menu: 'Meniu',
    nav: { services: 'Paslaugos', ukraine: 'Ukrainoje', international: 'Tarptautiniai', prices: 'Kainos', contacts: 'Kontaktai' },
    menuGroups: { special: 'Speciali technika', cargo: 'Kroviniai ir užduotys', europe: 'Europa', overseas: 'Azija ir JAV' },
    cta: 'Sužinoti kainą',
    ctaShort: 'Pasiūlymas',
    call: 'Skambinti',
    write: 'Rašyti',
    breadcrumbHome: 'Pradžia',
    city: 'Kyjivas',
    location: 'Ukraina · Lenkija · Slovėnija',
    from: 'nuo',
    more: 'Plačiau',
    allServices: 'Visos paslaugos',
    perKm: '€/km',
    orderVehicle: 'Užsakyti',
    footerAbout:
      'Krovinių vežimas Ukrainoje ir į užsienį: nuo furgono iki vilkiko, negabaritiniai kroviniai, autovežiai, kranai. Jūrų ir oro pervežimai iš Azijos ir JAV.',
    footerNote: 'Svetainės kainos yra orientacinės. Tikslią kainą logistikos vadybininkas pasako po užklausos ir įrašo į vežimo užsakymą.',
    rights: 'Visos teisės saugomos.',
    notFound: {
      title: 'Puslapis nerastas',
      text: 'Galbūt jis perkeltas. Pradėkite nuo pradžios puslapio arba iškart siųskite vežimo užklausą.',
    },
    routesHead: { route: 'Maršrutas', km: 'Atstumas', bus: 'Furgonas iki 2 t', fura: 'Vilkikas 22 t' },
    langSwitch: 'Svetainės kalba',
    langNote: 'Mūsų vadybininkai kalba angliškai, ispaniškai, ukrainietiškai ir rusiškai.',
    prev: 'Atgal',
    next: 'Toliau',
    theme: 'Tamsi tema',
    units: { km: 'km', uah: '€' },
  },

  blocks: {
    truck: 'Paleisti vilkiką',
    trustStrip: [
      { title: 'Nuo furgono iki žemagrindės', text: 'Transportas pagal svorį ir tūrį' },
      { title: 'Ukraina, Europa, Azija, JAV', text: 'Keliu, jūra, oru' },
      { title: 'Kaina užsakyme', text: 'Sutarta prieš pakrovimą' },
      { title: 'Vienas vadybininkas', text: 'Nuo užklausos iki iškrovimo' },
    ],
    transport: {
      eyebrow: 'Transportas',
      title: 'Tinkamas transportas jūsų kroviniui',
      sub: 'Tipiniai kėbulų matmenys. Kiekvienam užsakymui parenkame reikiamos keliamosios galios, tūrio ir pakrovimo būdo transportą.',
    },
    steps: {
      eyebrow: 'Kaip dirbame',
      title: 'Keturi žingsniai iki pristatymo',
      sub: 'Jūsų vežimą nuo pirmo skambučio iki iškrovimo tvarko vienas vadybininkas.',
      items: [
        { title: 'Užklausa', text: 'Užpildykite formą, skambinkite arba rašykite: iš kur, kur ir ką vežame.' },
        { title: 'Pasiūlymas ir užsakymas', text: 'Vadybininkas parenka transportą ir maršrutą ir pasako kainą. Sąlygas įrašome į vežimo užsakymą.' },
        { title: 'Pakrovimas', text: 'Transportas atvyksta krauti sutartu laiku. Vairuotojas pasirūpina, kad krovinys būtų patikimai pritvirtintas.' },
        { title: 'Pristatymas', text: 'Reguliariai pranešame, kur yra krovinys. Esame visada pasiekiami, kad greitai išspręstume force majeure ir bet kokią problemą.' },
      ],
      note: 'Visa suma sumokama prieš pradedant iškrovimą. Vadybininkas gali paprašyti avanso už transporto rezervavimą.',
    },
    why: {
      eyebrow: 'Kodėl mes',
      title: 'Jūsų krovinys kontroliuojamas',
      sub: 'Jokių tuščių pažadų: tai mes iš tikrųjų darome, kad vežimas vyktų sklandžiai.',
      items: [
        { icon: 'check', title: 'Išsprendžiame kiekvieną problemą', text: 'Turėdami patirties, išsprendžiame daugumą situacijų kelyje: dokumentai, leidimai, vėlavimai pasienyje ir muitinėje.' },
        { icon: 'contract', title: 'Kaina kelyje nesikeičia', text: 'Maršrutas, terminai ir kaina įrašomi į užsakymą dar prieš pakrovimą.' },
        { icon: 'chat', title: 'Vadybininkas visada pasiekiamas', text: 'Telefonas, Viber, Telegram, WhatsApp. Pasakysime, kur yra transportas ir kada jis atvyks.' },
        { icon: 'clock', title: 'Transportas iškart', text: '95 % dalinių krovinių atvejų transportas pakrovimo vietoje būna per 2 valandas. Vadybininkui galite skambinti bet kada: dirbame dieną ir naktį.' },
        { icon: 'shield', title: 'Krovinio draudimas', text: 'Krovinį nuo sugadinimo draudžiame per patikimus partnerius, draudimo suma iki 1 000 000 €.' },
        { icon: 'docs', title: 'Tarptautinio vežimo dokumentai', text: 'CMR, lydintieji dokumentai ir muitinės formalumai per muitinės tarpininką tarptautiniuose maršrutuose.' },
      ],
    },
    routes: {
      eyebrow: 'Orientacinės kainos',
      title: 'Populiarūs maršrutai iš Kyjivo',
      sub: 'Skaičiuota pagal mažiausią atskiro transporto tarifą. Dalinis krovinys kainuoja mažiau.',
      note: 'Orientacinis skaičiavimas pagal mažiausią tarifą. Kainą lemia svoris, tūris, pakrovimas ir maršruto paklausa. Tikslią sumą pasakys vadybininkas.',
      list: [
        { from: 'Kyjivas', to: 'Lvivas', km: 540 },
        { from: 'Kyjivas', to: 'Odesa', km: 475 },
        { from: 'Kyjivas', to: 'Dnipras', km: 480 },
        { from: 'Kyjivas', to: 'Charkivas', km: 480 },
        { from: 'Kyjivas', to: 'Vinycia', km: 270 },
        { from: 'Kyjivas', to: 'Rivnė', km: 330 },
        { from: 'Kyjivas', to: 'Černivciai', km: 530 },
        { from: 'Kyjivas', to: 'Užhorodas', km: 790 },
      ],
    },
    faq: { eyebrow: 'Klausimai', title: 'Dažni klausimai' },
    clients: {
      eyebrow: 'Kam vežame',
      title: 'Mums patiki savo krovinius',
      sub: 'Vežame didelėms įmonėms, smulkiajam verslui ir privatiems klientams. Kiekvienam kroviniui randame tinkamą transportą ir geriausią maršrutą.',
      logosTitle: 'Tarp mūsų klientų',
      items: [
        { icon: 'business', title: 'Smulkios ir vidutinės įmonės', text: 'Reguliarūs tiekimai, prekės ant palečių, pristatymas klientams visoje Ukrainoje.' },
        { icon: 'store', title: 'Individuali veikla ir el. parduotuvės', text: 'Siuntos iš Azijos, JAV ir Europos, pristatymas į sandėlį arba tiesiai pirkėjui.' },
        { icon: 'factory', title: 'Gamintojai', text: 'Žaliavos į gamyklą, gatava produkcija platintojui, įranga.' },
        { icon: 'build', title: 'Statybos įmonės', text: 'Statybinės medžiagos, technika ant žemagrindės, manipuliatorius ir autokranas į statybvietę.' },
        { icon: 'agro', title: 'Žemės ūkis', text: 'Žemės ūkio technika, grūdai, trąšos, birūs kroviniai savivarčiais.' },
        { icon: 'home', title: 'Privatūs klientai', text: 'Persikraustymas, baldai ir buitinė technika, automobiliai iš Europos.' },
      ],
    },
    cta: {
      title: 'Apskaičiuosime jūsų krovinio vežimą',
      text: 'Palikite telefoną ir maršrutą. Vadybininkas jums paskambins, parinks transportą ir pasakys kainą.',
      button: 'Sužinoti kainą',
      or: 'arba parašykite mums',
      orMobile: 'Rašykite mums per',
    },
    related: 'Kitos paslaugos',
    cargoTitle: 'Ką vežame',
    pricesTitle: 'Kainos',
  },

  home: {
    meta: {
      title: 'Krovinių vežimas Lietuva – Ukraina ir Europa | GR Logistics',
      description:
        'Krovinių vežimas tarp Lietuvos, Europos ir Ukrainos bei visoje Ukrainoje: furgonas, vilkikas, negabaritas, autovežis. Jūrų ir oro pervežimai.',
    },
    eyebrow: 'Keliu · Oru · Jūra',
    h1: 'Krovinių vežimas',
    h1Accent: 'Ukrainoje ir į užsienį',
    lead: 'Rasime transportą jūsų kroviniui ir per 2 valandas išsiųsime jį į pakrovimo vietą, kad ir kur ji būtų. Važiuojame po visą Ukrainą ir Europą, jūra ir oru vežame iš Azijos ir JAV, sutvarkome muitinės formalumus.',
    bullets: ['Furgonas nuo 1,2 €/km, vilkikas nuo 1,5 €/km Europoje', 'Atskiras transportas arba dalinis krovinys jūsų kryptimi', 'Vadybininkas pasiekiamas 24 valandas per parą', 'Sąlygos įrašytos užsakyme'],
    faq: [
      {
        q: 'Kaip sužinoti vežimo kainą?',
        a: 'Užpildykite formą arba paskambinkite. Vadybininkas patikrina maršrutą, svorį ir tūrį, parenka transportą ir pasako kainą. Jums sutikus, pasirašome vežimo užsakymą ir rezervuojame transportą jūsų datai.',
      },
      {
        q: 'Iš ko susideda kaina?',
        a: 'Pagrindas yra atstumas ir transporto tipas. Įtakos turi ir svoris bei tūris, krovinio ypatumai (dužus, negabaritinis), pakrovimo vietų skaičius, krovikai ir maršruto paklausa: reisas be grįžtamojo krovinio kainuoja daugiau.',
      },
      {
        q: 'Kaip vežti pigiau?',
        a: 'Jei krovinys užima tik dalį transporto, apsimoka dalinis krovinys: mokate tik už savo vietą. Tačiau reikia prisitaikyti prie pagrindinio reiso datos.',
      },
      {
        q: 'Kas atsako už krovinį kelyje?',
        a: 'Pagal užsakymą atsako vežėjas. Kraunant vairuotojas patikrina krovinio būklę ir tvirtinimą. Tarptautiniams reisams galioja CMR draudimas, pageidaujant galimas išplėstinis draudimas.',
      },
      {
        q: 'Kaip mokama?',
        a: 'Mokėjimo būdas nurodytas vežimo užsakyme. Visa suma sumokama prieš pradedant iškrovimą. Vadybininkas gali paprašyti avanso už transporto rezervavimą.',
      },
      {
        q: 'Ar galiu užsakyti ir krovikus?',
        a: 'Taip. Parūpinsime žmonių pakrauti ir iškrauti, o persikraustant ir išardyti baldus bei supakuoti.',
      },
      {
        q: 'Ar galiu važiuoti kartu su kroviniu?',
        a: 'Taip, furgonuose ir sunkvežimiuose paprastai yra vieta keleiviui. Nurodykite tai užklausoje, kad parinktume tinkamą transportą.',
      },
      {
        q: 'Ar vežate ir už Ukrainos ribų?',
        a: 'Taip. Vežame iš Ukrainos į Europos šalis ir atgal, po Europą, o iš Azijos ir JAV krovinius atgabename jūra ir oru.',
      },
    ],
  },

  vehicles: [
    {
      id: 'bus',
      name: 'Furgonas',
      use: 'Persikraustymas, baldai, buitinė technika, mažos siuntos',
      specs: [
        { label: 'Keliamoji galia', value: '1–2 t' },
        { label: 'Tūris', value: 'iki 20 m³' },
        { label: 'Krovinių skyrius, I×P×A', value: 'iki 4,8×2,2×2,2 m' },
        { label: 'Paletės', value: 'iki 8–10' },
      ],
      price: 'nuo 1,3 €/km',
    },
    {
      id: 't5',
      name: 'Sunkvežimis 5 t',
      use: 'Komerciniai kroviniai, paletės, biurų perkraustymas',
      specs: [
        { label: 'Keliamoji galia', value: 'iki 5 t' },
        { label: 'Tūris', value: 'iki 36–45 m³' },
        { label: 'Krovinių skyrius, I×P×A', value: 'iki 7,2×2,45×2,5 m' },
        { label: 'Paletės', value: 'iki 15–18' },
      ],
      price: 'nuo 1,7 €/km',
    },
    {
      id: 't10',
      name: 'Sunkvežimis 10 t',
      use: 'Statybinės medžiagos, įranga, didesnės siuntos',
      specs: [
        { label: 'Keliamoji galia', value: 'iki 10 t' },
        { label: 'Tūris', value: 'iki 50 m³' },
        { label: 'Krovinių skyrius, I×P×A', value: 'iki 9×2,45×2,7 m' },
        { label: 'Paletės', value: 'iki 22' },
      ],
      price: 'nuo 2,1 €/km',
    },
    {
      id: 'fura',
      name: 'Vilkikas (tentinis)',
      use: 'Pilni kroviniai Ukrainoje ir į Europą',
      specs: [
        { label: 'Keliamoji galia', value: 'iki 22 t' },
        { label: 'Tūris', value: '86–92 m³' },
        { label: 'Krovinių skyrius, I×P×A', value: '13,6×2,45×2,7 m' },
        { label: 'Paletės', value: 'iki 33–34' },
      ],
      price: 'nuo 1,5 €/km',
    },
    {
      id: 'coupler',
      name: 'Sunkvežimis su priekaba (tandemas)',
      use: 'Lengvi tūriniai kroviniai, kai svarbūs kubiniai metrai',
      specs: [
        { label: 'Keliamoji galia', value: 'iki 22 t' },
        { label: 'Tūris', value: '110–120 m³' },
        { label: 'Krovinių skyrius', value: '2 × 7,7 m' },
        { label: 'Paletės', value: 'iki 36–38' },
      ],
      price: 'nuo 1,7 €/km',
    },
    {
      id: 'carrier',
      name: 'Autovežis',
      use: 'Nauji ir naudoti automobiliai, keli per vieną reisą',
      specs: [
        { label: 'Talpa', value: 'iki 8 lengvųjų automobilių' },
        { label: 'Variantai', value: 'tralas, atviras, uždaras' },
        { label: 'Taip pat', value: 'motociklai, daužti automobiliai' },
      ],
      price: 'nuo 0,9 €/km',
    },
    {
      id: 'lowbed',
      name: 'Žemagrindė priekaba',
      use: 'Statybinė ir žemės ūkio technika, negabaritas',
      specs: [
        { label: 'Keliamoji galia', value: 'iki 400 t' },
        { label: 'Platforma', value: 'žema, ištraukiama' },
        { label: 'Leidimai', value: 'gauname maršrutui' },
      ],
      price: 'nuo 2,1 €/km',
    },
    {
      id: 'manipulator',
      name: 'Manipuliatorius',
      use: 'Pakrovimas be autokrano: blokeliai, kioskai, įranga',
      specs: [
        { label: 'Platforma', value: '6–8 m' },
        { label: 'Kranas', value: 'nuo 3 iki 7 t' },
        { label: 'Vežimas', value: 'iki 10 t' },
      ],
      price: 'nuo 2,1 €/km',
    },
    {
      id: 'reefer',
      name: 'Šaldytuvas',
      use: 'Maistas, vaistai, gėlės tinkamoje temperatūroje',
      specs: [
        { label: 'Keliamoji galia', value: 'nuo 1,5 iki 22 t' },
        { label: 'Temperatūra', value: 'nuo −20 iki +20 °C' },
        { label: 'Paletės', value: 'iki 33' },
      ],
      price: 'nuo 1,7 €/km',
    },
    {
      id: 'tipper',
      name: 'Savivartis / grūdvežis',
      use: 'Smėlis, skalda, žemė, grūdai, trąšos',
      specs: [
        { label: 'Tūris', value: '20–60 m³' },
        { label: 'Keliamoji galia', value: 'iki 25–40 t' },
        { label: 'Iškrovimas', value: 'išverčiant' },
      ],
      price: 'nuo 2,1 €/km',
    },
    {
      id: 'tanker',
      name: 'Cisterna',
      use: 'Maistiniai ir techniniai skysčiai, aliejus, degalai',
      specs: [
        { label: 'Tūris', value: '20–40 m³' },
        { label: 'Tipai', value: 'maistinė, cheminė, degalų' },
      ],
      price: 'nuo 2,1 €/km',
    },
    {
      id: 'crane',
      name: 'Autokranas',
      use: 'Sunkių krovinių kėlimas ir montavimas vietoje',
      specs: [
        { label: 'Krano keliamoji galia', value: '25–50 t' },
        { label: 'Apmokėjimas', value: 'valandinis, minimalus laikas' },
      ],
      price: 'pagal užklausą',
    },
  ],

  hubs: [
    {
      slug: 'ukraine',
      meta: {
        title: 'Krovinių vežimas Ukrainoje',
        description:
          'Vežimas tarp Ukrainos miestų: furgonas iki 2 t, sunkvežimis 5–10 t, vilkikas 22 t, negabaritas. Nuo 1,3 €/km, atskiras ar dalinis krovinys.',
      },
      h1: 'Krovinių vežimas Ukrainoje',
      lead: 'Važiuojame tarp visų Ukrainos miestų ir kaimų: nuo kelių dėžių daliniu kroviniu iki pilno vilkiko arba negabaritinio krovinio ant žemagrindės.',
      bullets: ['Furgonas, sunkvežimis 5–10 t, vilkikas 22 t', 'Atskiras transportas arba dalinis krovinys', 'Krovikai pagal poreikį'],
      sections: [
        {
          title: 'Ką darome',
          items: [
            'Vežimai tarp miestų: Kyjivas, Lvivas, Odesa, Dnipras, Charkivas, Vinycia, Užhorodas ir bet kuri kita vieta',
            'Butų ir biurų perkraustymas nuo pradžios iki galo',
            'Komerciniai kroviniai: paletės, įranga, statybinės medžiagos',
            'Dalinis krovinys mažoms siuntoms',
            'Negabaritas, technika, autovežiai, manipuliatoriai, autokranai',
            'Šaldytuvai, savivarčiai ir grūdvežiai, cisternos',
          ],
        },
        {
          title: 'Kaip skaičiuojame kainą',
          text: 'Tarifas priklauso nuo transporto tipo ir atstumo. Sumą lemia ir svoris bei tūris, pakrovimo vietų skaičius, krovikų poreikis ir maršruto paklausa. Svetainės tarifai „nuo“ yra orientaciniai, tikslią kainą vadybininkas pasako po užklausos.',
        },
      ],
      faq: [
        {
          q: 'Kiek kainuoja vežimas Ukrainoje?',
          a: 'Atskiras furgonas iki 2 t kainuoja nuo 1,3 €/km, 5 t sunkvežimis nuo 1,7, 10 t sunkvežimis nuo 2,1, 22 t vilkikas nuo 1,5 €/km. Tiksli kaina priklauso nuo krovinio ir maršruto.',
        },
        {
          q: 'Kaip greitai gali atvykti transportas?',
          a: 'Priklauso nuo laisvo transporto regione. Dažnai randame tą pačią ar kitą dieną; konkrečiai datai geriau rezervuoti iš anksto.',
        },
        {
          q: 'Ar vežate ir į mažas gyvenvietes bei kaimus?',
          a: 'Taip, pakrovimo ir iškrovimo adresas gali būti bet kur, išskyrus aktyvių kovų zonas.',
        },
        {
          q: 'Ar su kroviniu gali važiuoti lydintis asmuo?',
          a: 'Taip, furgonuose ir sunkvežimiuose paprastai yra vieta lydinčiam asmeniui. Nurodykite tai užklausoje.',
        },
      ],
    },
    {
      slug: 'international',
      meta: {
        title: 'Tarptautiniai vežimai: Ukraina – Europa, Azija, JAV',
        description:
          'Vežimas iš Lietuvos ir Europos į Ukrainą ir atgal, reisai po Europą, importas iš Azijos ir JAV jūra ir oru. Atskiras, dalinis, konteineriai.',
      },
      h1: 'Tarptautinis krovinių vežimas',
      lead: 'Vežame krovinius iš Ukrainos į Europą ir atgal, po Europą, organizuojame prekių pristatymą iš Azijos ir JAV jūra arba oru.',
      bullets: ['Ukraina ↔ Europa, reisai ES viduje', 'Importas iš Azijos ir JAV: jūra, oras', 'Dokumentai ir muitinė'],
      sections: [
        {
          title: 'Šalys',
          text: 'Lietuva, Latvija, Estija, Lenkija, Vokietija, Čekija, Slovakija, Vengrija, Rumunija, Bulgarija, Austrija, Slovėnija, Kroatija, Italija, Prancūzija, Ispanija, Nyderlandai, Belgija ir kitos. Kiekvienam maršrutui parenkame transportą ir vežimo būdą.',
        },
        {
          title: 'Nuo durų iki durų',
          items: [
            'Transportas pagal svorį, tūrį ir krovinio rūšį',
            'Pakrovimas siuntėjo adresu',
            'CMR ir lydintieji dokumentai, muitinės formalumai per muitinės tarpininką',
            'Pristatymas iki gavėjo durų',
          ],
        },
      ],
      faq: [
        {
          q: 'Kaip skaičiuojama tarptautinio vežimo kaina?',
          a: 'Keliu už kilometrą arba fiksuota maršruto kaina: furgonas iki 2 t apie 1,2 €/km, vilkikas 22 t 1,5 €/km, paletė daliniu kroviniu nuo 0,4 €/km. Jūra ir oru už kubinį metrą arba kilogramą.',
        },
        {
          q: 'Kas tvarko muitinę?',
          a: 'Muitinės formalumus atlieka mūsų partneris, muitinės tarpininkas. Iš jūsų reikia sąskaitos, pakavimo lapo ir kitų prekių dokumentų.',
        },
        {
          q: 'Ar galiu siųsti mažą siuntą?',
          a: 'Taip, bet kokį svorį daliniu kroviniu. Iš Kinijos konsoliduotame konteineryje arba oru.',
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
        title: 'Furgonas iki 2 t Ukrainoje nuo 1,3 €/km',
        description:
          'Furgonas iki 2 t ir 20 m³ persikraustymui, baldams ir mažoms siuntoms. Atskiras ar dalinis krovinys, galima važiuoti kartu, krovikai.',
      },
      card: { icon: 'bus', title: 'Furgonas iki 2 t', text: 'Persikraustymas, baldai, buitinė technika, mažos siuntos', price: 'nuo 1,3 €/km' },
      h1: 'Vežimas furgonu iki 2 tonų',
      lead: 'Sprinter, Crafter ar Master tipo furgonas: erdvus, greitas ir nebrangus mažiems kroviniams visoje Ukrainoje.',
      bullets: ['Iki 2 t ir iki 20 m³', 'Galite važiuoti kartu', 'Krovikai pagal poreikį'],
      priceFrom: 'nuo 1,3 €/km',
      intro: {
        title: 'Furgonas mažiems kroviniams',
        paragraphs: [
          'Kroviniams iki 2 tonų furgonas pasirenkamas dažniausiai. Jis greitas kelyje, lengvai įvažiuoja į kiemą ir privažiuoja prie laiptinės, o 20 m³ užtenka butui perkraustyti ar prekių siuntai į parduotuvę.',
          'Transportas atvyksta jūsų adresu, vairuotojas pritvirtina krovinį diržais ir be perkrovimo važiuoja tiesiai į vietą. Prireikus kabinoje važiuoja lydintis asmuo, o krauti atvyksta krovikai.',
        ],
      },
      cargo: {
        title: 'Ką vežame furgonu',
        items: ['Daiktai ir baldai persikraustant', 'Buitinė technika', 'Dėžės, siuntiniai', 'Prekės ant 1–8 palečių', 'Atsarginės dalys', 'Parduotuvės ar biuro įranga'],
      },
      sections: [
        {
          title: 'Kada užtenka furgono',
          text: 'Furgonas tinka vieno ar dviejų kambarių butui, nedideliam biurui arba siuntai iki 2 tonų. Jei krovinys užima mažiau nei pusę vietos, pasiūlysime dalinį krovinį, jis pigesnis.',
        },
        {
          title: 'Kas įeina į kainą',
          items: ['Atvykimas jūsų adresu', 'Diržai kroviniui tvirtinti', 'Vieta lydinčiam asmeniui', 'Papildoma pakrovimo vieta susitarus'],
        },
      ],
      prices: {
        title: 'Furgono kainos',
        rows: [
          { label: 'Atskiras furgonas iki 2 t', value: 'nuo 1,3 €/km' },
          { label: 'Daiktai ir baldai (persikraustymas)', value: 'nuo 1,3 €/km' },
          { label: 'Dalinis krovinys', value: 'nuo 0,4 €/km' },
          { label: 'Krovikas', value: 'nuo 6 €/val.', note: 'mažiausiai 2 valandos' },
        ],
        note: 'Tarifai orientaciniai. Tikslią kainą vadybininkas pasako po užklausos.',
      },
      vehicles: ['bus', 't5'],
      faq: [
        {
          q: 'Kiek telpa į furgoną?',
          a: 'Iki 20 m³ skyriuje telpa maždaug vieno kambario buto turinys: spinta, sofa, lova, šaldytuvas, skalbyklė ir 15–20 dėžių.',
        },
        {
          q: 'Ar galiu važiuoti kartu su kroviniu?',
          a: 'Taip, kabinoje paprastai yra viena ar dvi vietos keleiviams. Nurodykite tai užklausoje.',
        },
        {
          q: 'Ar vairuotojas padeda krauti?',
          a: 'Vairuotojas pritvirtina krovinį skyriuje. Nešti geriau užsakyti krovikus: parūpinsime juos ir pakrauti, ir iškrauti.',
        },
      ],
    },
    {
      slug: 'trucks',
      group: 'ukraine',
      meta: {
        title: 'Vežimas 5 ir 10 t sunkvežimiu Ukrainoje nuo 1,7 €/km',
        description:
          '5 t ir 10 t sunkvežimiai komerciniams kroviniams, paletėms, įrangai ir statybinėms medžiagoms. Tentas, izoterminis, liftas. Nuo 1,7 €/km.',
      },
      card: { icon: 'truck', title: 'Sunkvežimiai 5–10 t', text: 'Komerciniai kroviniai, paletės, įranga', price: 'nuo 1,7 €/km' },
      h1: 'Vežimas 5 ir 10 tonų sunkvežimiu',
      lead: 'Vidutiniai sunkvežimiai įmonėms: prekių siuntos, paletės, įranga, statybinės medžiagos. Kėbulą parenkame pagal krovinį ir pakrovimo būdą.',
      bullets: ['Iki 10 t ir iki 50 m³', 'Tentas, izoterminis, hidraulinis liftas', 'Pakrovimas iš viršaus, šono, galo'],
      priceFrom: 'nuo 1,7 €/km',
      intro: {
        title: 'Sunkvežimiai įmonėms',
        paragraphs: [
          '5 ir 10 tonų sunkvežimiai patenkina daugumą įmonių poreikių: sandėlio aprūpinimas, pristatymas klientams, įrangos ir statybinių medžiagų vežimas. Kaina ir talpa jie yra tarp furgono ir vilkiko.',
          'Kėbulą parenkame pagal krovinį: tentinį, jei kraunama iš šono ar viršaus, uždarą, jei prekės bijo dulkių, izoterminį ar šaldytuvą maistui, su hidrauliniu liftu, jei vietoje nėra krautuvo.',
        ],
      },
      cargo: {
        title: 'Ką vežame',
        items: ['Prekės ant palečių', 'Statybinės medžiagos', 'Įranga ir staklės', 'Generatoriai', 'Kabeliai ir metalo gaminiai', 'Baldai ir buitinė technika dideliais kiekiais', 'Prekės dėžėse, maišuose, didmaišiuose', 'Žemės ūkio produkcija'],
      },
      sections: [
        {
          title: 'Kėbulai',
          items: ['Tentinis: universalus, visiškai atidaromas', 'Uždaras metalinis', 'Izoterminis ir šaldytuvas maistui', 'Hidraulinis liftas krauti be krautuvo'],
        },
        {
          title: 'Įmonėms',
          text: 'Imamės reguliarių tiekimų į sandėlius ir parduotuves, vežimo iš gamintojo klientui, biurų ir sandėlių perkraustymo. Sąlygos ir mokėjimo būdas nurodyti sutartyje.',
        },
      ],
      prices: {
        title: 'Sunkvežimių kainos',
        rows: [
          { label: 'Sunkvežimis iki 5 t', value: 'nuo 1,7 €/km' },
          { label: 'Sunkvežimis iki 10 t', value: 'nuo 2,1 €/km' },
          { label: 'Dalinis krovinys', value: 'susitarus' },
        ],
        note: 'Tarifai orientaciniai. Kaina priklauso nuo svorio, tūrio, kėbulo ir maršruto.',
      },
      vehicles: ['t5', 't10'],
      faq: [
        {
          q: 'Kokio sunkvežimio reikia: 5 ar 10 tonų?',
          a: 'Žiūrėkite svorį ir palečių skaičių: iki 15–18 palečių ir 5 t tinka penkiatonis, iki 22 palečių ir 10 t dešimtonis. Vadybininkas patars pagal krovinio duomenis.',
        },
        {
          q: 'Ar turite transporto su hidrauliniu liftu?',
          a: 'Taip, jei vietoje nėra krautuvo, rasime sunkvežimį su hidrauliniu liftu. Nurodykite tai užklausoje.',
        },
        {
          q: 'Ar galite vežti maistą?',
          a: 'Taip, maistui parenkame izoterminį transportą arba šaldytuvą su tinkama temperatūra.',
        },
      ],
    },
    {
      slug: 'fura',
      group: 'ukraine',
      meta: {
        title: 'Vilkikas 22 t: pilni kroviniai Ukrainoje nuo 1,5 €/km',
        description:
          'Vilkikas 22 t, 86–92 m³, 33 paletės, taip pat tandemai iki 120 m³. Pilni kroviniai Ukrainoje ir į Europą. Nuo 1,5 €/km.',
      },
      card: { icon: 'trailer', title: 'Vilkikas 22 t ir tandemas', text: 'Pilni kroviniai, iki 34 palečių', price: 'nuo 1,5 €/km' },
      h1: 'Pilnų krovinių vežimas vilkiku, 22 tonos',
      lead: 'Tentinės puspriekabės ir tandemai didelėms siuntoms: iki 22 tonų, iki 34 palečių arba iki 120 m³ lengvų tūrinių krovinių.',
      bullets: ['Iki 22 t, 86–120 m³', 'Iki 33–38 palečių', 'Tentas visiškai atidaromas'],
      priceFrom: 'nuo 1,5 €/km',
      intro: {
        title: 'Pilnas krovinys viename transporte',
        paragraphs: [
          'Vilkikas yra pigiausias būdas vežti didelę siuntą: skaičiuojant tonai ar paletei, mokate mažiau nei už mažesnį sunkvežimį.',
          'Vilkikais važiuojame po visą Ukrainą ir į Europos šalis. Lengviems, bet tūriniams kroviniams siūlome tandemus iki 120 m³, maistui šaldytuvus.',
        ],
      },
      cargo: {
        title: 'Ką vežame vilkiku',
        items: ['Prekės ant palečių', 'Statybinės medžiagos', 'Plieno konstrukcijos', 'Pakuotės', 'Baldai', 'Grūdai didmaišiuose', 'Maistas (šaldomas)', 'Lengvi tūriniai kroviniai (tandemas)'],
      },
      sections: [
        {
          title: 'Puspriekabė ar tandemas',
          text: 'Standartinė puspriekabė yra 13,6 m ilgio ir talpina 86–92 m³. Jei krovinys lengvas, bet tūrinis, labiau apsimoka tandemas: du 7,7 m skyriai talpina iki 120 m³.',
        },
        {
          title: 'Pakrovimo būdai',
          items: ['Iš galo, nuo rampos', 'Iš šono, atidarius tentą', 'Iš viršaus, be statramsčių ir skersinių', 'Kelios pakrovimo ar iškrovimo vietos'],
        },
      ],
      prices: {
        title: 'Vilkiko kainos',
        rows: [
          { label: 'Vilkikas 22 t (tentas)', value: 'nuo 1,5 €/km' },
          { label: 'Tandemas iki 120 m³', value: 'nuo 1,7 €/km' },
          { label: 'Vilkikas Europoje', value: 'nuo 1,5 €/km' },
        ],
        note: 'Tarifai orientaciniai. Kaina priklauso nuo maršruto, sezono ir grįžtamojo krovinio.',
      },
      vehicles: ['fura', 'coupler'],
      faq: [
        {
          q: 'Kiek palečių telpa į vilkiką?',
          a: 'Į standartinę 13,6 m puspriekabę telpa 33–34 europaletės, į tandemą iki 36–38.',
        },
        {
          q: 'Ar galiu pakrauti vienoje vietoje, o iškrauti keliose?',
          a: 'Taip, maršrutą su keliais sustojimais suderiname iš anksto ir įtraukiame į kainą.',
        },
        {
          q: 'Ar vilkikais važiuojate į užsienį?',
          a: 'Taip, važiuojame į Europos šalis ir atgal. Orientacinis tarifas 1,5 €/km.',
        },
      ],
    },
    {
      slug: 'negabaryt',
      group: 'ukraine',
      meta: {
        title: 'Negabaritinių krovinių vežimas nuo 2,1 €/km',
        description:
          'Negabaritiniai ir sunkūs kroviniai iki 400 t: statybinė ir žemės ūkio technika, įranga, moduliai. Žemagrindės, leidimai, maršruto planas.',
      },
      card: { icon: 'oversized', title: 'Negabaritiniai kroviniai', text: 'Technika ir įranga iki 400 t', price: 'nuo 2,1 €/km' },
      h1: 'Negabaritinių krovinių vežimas',
      lead: 'Žemagrindėmis ir platformomis vežame tai, kas netelpa į įprastą transportą: techniką, įrangą, konstrukcijas, vėjo jėgainių mentes ir transformatorius. Ukrainoje ir į užsienį. Gauname leidimus ir suplanuojame maršrutą.',
      bullets: ['Iki 400 t', 'Žemagrindės ir ištraukiamos priekabos', 'Leidimai ir maršrutas jūsų kroviniui', 'Ukrainoje ir į užsienį'],
      priceFrom: 'nuo 2,1 €/km',
      cargo: {
        title: 'Ką vežame',
        items: ['Ekskavatoriai, krautuvai, buldozeriai', 'Traktoriai ir kombainai', 'Kelių technika', 'Pramoninė įranga ir gamybos linijos', 'Plieno konstrukcijos, talpyklos', 'Kioskai, vagonėliai, moduliniai pastatai', 'Betono gaminiai, plokštės', 'Vėjo jėgainių mentės', 'Transformatoriai ir energetikos įranga'],
      },
      sections: [
        {
          title: 'Kaip tai vyksta',
          items: [
            'Atsiunčiate krovinio matmenis, svorį ir nuotraukas',
            'Parenkame žemagrindę arba platformą',
            'Planuojame maršrutą pagal tiltus, linijas ir apribojimus',
            'Gauname vežimo leidimus',
            'Prireikus organizuojame palydą ir kraną pakrovimui',
          ],
        },
      ],
      prices: {
        title: 'Negabaritinio vežimo kainos',
        rows: [
          { label: 'Žemagrindė Ukrainoje', value: 'nuo 2,1 €/km' },
          { label: 'Leidimai ir palyda', value: 'skaičiuojama atskirai' },
        ],
        note: 'Kiekvieną vežimą skaičiuojame atskirai: kaina priklauso nuo matmenų, svorio ir maršruto.',
      },
      vehicles: ['lowbed', 'manipulator', 'crane'],
      faq: [
        {
          q: 'Kas yra negabaritinis krovinys?',
          a: 'Platesnis nei 2,6 m, su transportu aukštesnis nei 4 m, ilgesnis nei 22 m arba viršijantis leistiną ašies apkrovą krovinys. Jam reikia leidimų ir suderinto maršruto.',
        },
        {
          q: 'Kiek trunka leidimai?',
          a: 'Priklauso nuo matmenų ir maršruto. Todėl geriau kreiptis iš anksto.',
        },
        {
          q: 'Ar galite atvežti techniką iš Europos?',
          a: 'Taip, žemagrindėmis važiuojame iš Lietuvos, Lenkijos, Vokietijos ir kitų ES šalių į Ukrainą.',
        },
      ],
    },
    {
      slug: 'avtovoz',
      group: 'ukraine',
      meta: {
        title: 'Automobilių vežimas į Ukrainą ir Ukrainoje',
        description:
          'Automobilių vežimas autovežiu ir tralu Ukrainoje ir iš Europos: lengvieji, motociklai, elektromobiliai, daužti. Atviri ir uždari autovežiai.',
      },
      card: { icon: 'car', title: 'Autovežis', text: 'Automobiliai Ukrainoje ir iš Europos', price: 'nuo 0,9 €/km' },
      h1: 'Automobilių vežimas',
      lead: 'Vieną automobilį vežame tralu, kelis autovežiu: Ukrainoje, iš Europos į Ukrainą ir atgal.',
      bullets: ['Tralas 1–2 automobiliams, autovežis iki 8', 'Atviri ir uždari autovežiai', 'Daužti ir nevažiuojantys automobiliai'],
      priceFrom: 'nuo 0,9 €/km',
      cargo: {
        title: 'Ką vežame',
        items: ['Lengvieji automobiliai', 'Visureigiai ir vienatūriai', 'Elektromobiliai', 'Motociklai ir keturračiai', 'Daužti automobiliai', 'Nauji automobiliai iš prekybininkų'],
      },
      sections: [
        {
          title: 'Variantai',
          items: ['Tralas vienam ar dviem automobiliams: greitai, nelaukiant pilno krovinio', 'Autovežis iki 8 automobilių: pigiau vienam automobiliui', 'Uždaras autovežis brangiems ir senoviniams automobiliams'],
        },
        {
          title: 'Iš Europos',
          text: 'Atvežame automobilius iš Lietuvos, Lenkijos, Vokietijos ir kitų šalių: iš aukciono, prekybininko ar privataus asmens. Padedame su dokumentais sienai kirsti.',
        },
      ],
      prices: {
        title: 'Automobilių vežimo kainos',
        rows: [
          { label: 'Ukrainoje', value: 'nuo 0,9 €/km' },
          { label: 'Iš Lietuvos į Ukrainą', value: 'nuo 850 €' },
        ],
        note: 'Kaina priklauso nuo modelio, svorio, maršruto ir automobilių skaičiaus.',
      },
      vehicles: ['carrier'],
      faq: [
        {
          q: 'Ar vežate nevažiuojantį automobilį?',
          a: 'Taip, užkrauname gerve. Automobilio būklę aprašykite užklausoje.',
        },
        {
          q: 'Ar automobilis kelyje apdraustas?',
          a: 'Pagal sutartį už automobilį atsako vežėjas. Pageidaujant galimas papildomas draudimas.',
        },
      ],
    },
    {
      slug: 'manipulator',
      group: 'ukraine',
      meta: {
        title: 'Manipuliatorius Kyjive ir visoje Ukrainoje',
        description:
          'Sunkvežimis su 6–8 m platforma ir kranu iki 7 t: blokelių, kioskų, įrangos ir statybinių medžiagų pakrovimas ir vežimas be atskiro krano.',
      },
      card: { icon: 'manipulator', title: 'Manipuliatorius', text: 'Pats pakrauna ir atveža', price: 'nuo 2,1 €/km' },
      h1: 'Manipuliatorius',
      lead: 'Sunkvežimis su savo kranu pats pakrauna, atveža ir iškrauna krovinį net ten, kur nėra krautuvo ar autokrano.',
      bullets: ['Platforma 6–8 m', 'Kranas nuo 3 iki 7 t', 'Kyjivas, apylinkės ir visa Ukraina'],
      priceFrom: 'nuo 2,1 €/km',
      cargo: {
        title: 'Ką vežame',
        items: ['Statybinės medžiagos ant palečių', 'Betono žiedai, blokeliai, plokštės', 'Kioskai, statybiniai vagonėliai', 'Generatoriai, įranga', 'Konteineriai', 'Seifai ir sunkūs daiktai'],
      },
      sections: [
        {
          title: 'Kodėl manipuliatorius',
          text: 'Nereikia atskirai užsakyti krano ir sunkvežimio: viską padaro vienas transportas. Mažose statybvietėse tai taupo laiką ir pinigus.',
        },
      ],
      prices: {
        title: 'Kainos',
        rows: [
          { label: 'Manipuliatorius (vežimas)', value: 'nuo 2,1 €/km' },
          { label: 'Darbas mieste', value: 'valandinis, pagal užklausą' },
        ],
        note: 'Kaina priklauso nuo krano keliamosios galios, darbo laiko ir atstumo.',
      },
      vehicles: ['manipulator', 'crane'],
      faq: [
        {
          q: 'Kiek pakelia kranas?',
          a: 'Priklauso nuo krano ir strėlės siekio: prie pat sunkvežimio iki 7 t, ištiesus strėlę daug mažiau. Pasakykite svorį ir atstumą nuo sunkvežimio iki padėjimo vietos, ir parinksime tinkamą transportą.',
        },
      ],
    },
    {
      slug: 'avtokran',
      group: 'ukraine',
      meta: {
        title: 'Autokrano nuoma 25–50 t Kyjive ir apylinkėse',
        description:
          'Autokranas montavimui, pakrovimui ir sunkių krovinių kėlimui. Keliamoji galia 25–50 t, valandinis apmokėjimas, galima derinti su žemagrinde.',
      },
      card: { icon: 'crane', title: 'Autokranas', text: 'Kėlimas ir montavimas iki 50 t', price: 'pagal užklausą' },
      h1: 'Autokrano nuoma',
      lead: '25–50 tonų keliamosios galios autokranas pakrauti, iškrauti ir montuoti. Vežimui galima derinti su žemagrinde ar vilkiku.',
      bullets: ['25–50 t', 'Valandinis apmokėjimas', 'Kartu su vežimu'],
      cargo: {
        title: 'Kam naudojamas',
        items: ['Technikos pakrovimas ant žemagrindės', 'Plieno konstrukcijų montavimas', 'Įrangos pastatymas', 'Statybinių medžiagų iškrovimas', 'Modulinių pastatų montavimas'],
      },
      sections: [
        {
          title: 'Ko reikia pasiūlymui',
          items: ['Krovinio svoris ir matmenys', 'Atstumas nuo krano iki montavimo vietos', 'Adresas ir privažiavimas', 'Numatomas darbo laikas'],
        },
      ],
      vehicles: ['crane', 'lowbed'],
      faq: [
        {
          q: 'Kaip skaičiuojamas autokranas?',
          a: 'Valandomis, su minimaliu laiku. Atvykimą už miesto skaičiuojame atskirai.',
        },
      ],
    },
    {
      slug: 'pereizd',
      group: 'ukraine',
      meta: {
        title: 'Persikraustymas Ukrainoje ir į Europą',
        description:
          'Persikraustymas nuo pradžios iki galo: furgonas 15–20 m³, krovikai nuo 6 €/val., pakavimas, kitas miestas ar užsienis. Nuo 1,3 €/km.',
      },
      card: { icon: 'moving', title: 'Persikraustymas', text: 'Butas, biuras, kitas miestas ar užsienis', price: 'nuo 1,3 €/km' },
      h1: 'Butų ir biurų perkraustymas',
      lead: 'Daiktus, baldus ir buitinę techniką nuvešime į kitą miestą ar šalį. Pageidaujant krovikai, pakavimas ir baldų išardymas.',
      bullets: ['Atskiras transportas nuo 1,3 €/km', 'Krovikai nuo 6 €/val.', 'Ukrainoje ir į Europą'],
      priceFrom: 'nuo 1,3 €/km',
      intro: {
        title: 'Persikraustymas be rūpesčių',
        paragraphs: [
          'Persikraustyti į kitą miestą reiškia daugiau nei tik transportą. Baldus reikia išardyti, daiktus supakuoti, viską išnešti ir naujoje vietoje taip pat rūpestingai sunešti. Padarysime tiek, kiek norite: nuo vien transporto iki viso persikraustymo.',
          'Transportą parenkame pagal daiktų kiekį: vieno kambario butui užtenka 15–20 m³ furgono, didesniam reikia sunkvežimio. Galite važiuoti kartu arba viską patikėti mums.',
        ],
      },
      cargo: {
        title: 'Ką perkraustome',
        items: ['Baldai', 'Buitinė technika', 'Asmeniniai daiktai dėžėse', 'Biuro baldai ir technika', 'Dokumentai ir archyvai', 'Kambariniai augalai'],
      },
      sections: [
        {
          title: 'Persikraustymas nuo pradžios iki galo',
          items: ['Transportas pagal daiktų kiekį', 'Žmonės pakrauti ir iškrauti', 'Baldų išardymas ir surinkimas', 'Pakavimo medžiagos', 'Užnešimas į aukštą'],
        },
        {
          title: 'Persikraustymas į užsienį',
          text: 'Vežame daiktus į Lietuvą, Lenkiją, Vokietiją, Čekiją, Slovėniją ir kitas Europos šalis ir padedame su dokumentais pasienyje. Kainą skaičiuojame individualiai: pagal šalį, tūrį ir būdą, atskiras transportas arba dalinis krovinys.',
        },
      ],
      prices: {
        title: 'Persikraustymo kainos',
        rows: [
          { label: 'Atskiras transportas 15–20 m³', value: 'nuo 1,3 €/km' },
          { label: 'Dalinis krovinys', value: 'nuo 0,4 €/km' },
          { label: 'Krovikas', value: 'nuo 6 €/val.', note: 'mažiausiai 2 valandos' },
          { label: 'Persikraustymas į Europą', value: 'nuo 0,3 €/km' },
        ],
        note: 'Tarifai orientaciniai. Tikslią kainą pasakysime žinodami tūrį.',
      },
      vehicles: ['bus', 't5'],
      faq: [
        {
          q: 'Kaip sužinoti, kokio transporto reikia?',
          a: 'Surašykite didelius daiktus (spintas, sofą, techniką) ir apytikslį dėžių skaičių arba atsiųskite nuotraukų žinute. Vadybininkas parinks tinkamą transportą.',
        },
        {
          q: 'Ar galima persikraustyti pigiau?',
          a: 'Taip, daliniu kroviniu: mokate tik už daiktų užimamą vietą. Tada data priklauso nuo pagrindinio reiso.',
        },
        {
          q: 'Ar gali važiuoti ir augintinis?',
          a: 'Suderinkite su vadybininku: kai kuriame transporte tai įmanoma su lydinčiu asmeniu.',
        },
      ],
    },
    {
      slug: 'zbirni',
      group: 'ukraine',
      meta: {
        title: 'Daliniai kroviniai Ukrainoje ir į Europą',
        description:
          'Dalinis krovinys mažoms siuntoms: mokate tik už savo vietą. Ukrainoje nuo 0,4 €/km, į Europą nuo 0,4 €/km už paletę.',
      },
      card: { icon: 'groupage', title: 'Dalinis krovinys', text: 'Mokate tik už savo vietą', price: 'nuo 0,4 €/km' },
      h1: 'Dalinių krovinių vežimas',
      lead: 'Mažai siuntai nereikia atskiro transporto. Pridėsime jūsų krovinį prie reiso ta pačia kryptimi, ir mokėsite tik už jo užimamą vietą.',
      bullets: ['Be minimalaus svorio', 'Ukrainoje ir į Europą', 'Pigiau nei atskiras transportas'],
      priceFrom: 'nuo 0,4 €/km',
      sections: [
        {
          title: 'Kam tinka',
          items: ['Kelios paletės ar dėžės', 'Nedidelis persikraustymas', 'Reguliarūs maži tiekimai', 'Kai laikas nespaudžia'],
        },
        {
          title: 'Į ką atsižvelgti',
          text: 'Dalinis krovinys pigesnis, bet pakrovimo data priklauso nuo pagrindinio reiso. Jei krovinys turi atvykti tikslią dieną, geriau atskiras transportas.',
        },
      ],
      prices: {
        title: 'Dalinių krovinių kainos',
        rows: [
          { label: 'Dalinis krovinys Ukrainoje', value: 'nuo 0,4 €/km' },
          { label: 'Paletė iki 300 kg į Europą', value: 'nuo 0,4 €/km' },
        ],
        note: 'Tarifai orientaciniai ir priklauso nuo maršruto bei tūrio.',
      },
      vehicles: ['bus', 'fura'],
      faq: [
        {
          q: 'Kiek pigesnis dalinis krovinys?',
          a: 'Priklauso nuo tūrio ir maršruto. Kuo mažiau vietos užima krovinys, tuo daugiau sutaupote, palyginti su atskiru transportu.',
        },
      ],
    },
    {
      slug: 'palety',
      group: 'ukraine',
      meta: {
        title: 'Palečių vežimas Ukrainoje: nuo 1 iki 34 palečių',
        description:
          'Prekių ant palečių vežimas: furgonas iki 8–10 palečių, sunkvežimis iki 22, vilkikas iki 34. Tentas, izoterminis, liftas, šoninis pakrovimas.',
      },
      card: { icon: 'pallet', title: 'Paletės', text: 'Nuo 1 iki 34 palečių per reisą', price: 'nuo 1,3 €/km' },
      h1: 'Palečių vežimas',
      lead: 'Nuo vienos paletės daliniu kroviniu iki pilno vilkiko su 34 paletėmis. Transportą parenkame pagal palečių skaičių, svorį ir pakrovimo būdą.',
      bullets: ['1–34 paletės', 'Hidraulinis liftas ir atidaromas tentas', 'Izoterminis maistui'],
      priceFrom: 'nuo 1,3 €/km',
      cargo: {
        title: 'Ką vežame ant palečių',
        items: ['Maistas ir gėrimai', 'Statybinės medžiagos', 'Buitinė technika', 'Prekės prekybos tinklams', 'Elektros medžiagos, kabeliai', 'Žaliavos ir gatava produkcija'],
      },
      sections: [
        {
          title: 'Kiek palečių telpa',
          items: ['Furgonas: iki 8–10 palečių', 'Sunkvežimis 5 t: iki 15–18 palečių', 'Sunkvežimis 10 t: iki 22 palečių', 'Vilkikas: iki 33–34 palečių'],
        },
      ],
      vehicles: ['bus', 't5', 't10', 'fura'],
      faq: [
        {
          q: 'Ar galiu siųsti vieną paletę?',
          a: 'Taip, daliniu kroviniu transportu, važiuojančiu jūsų kryptimi.',
        },
      ],
    },

    {
      slug: 'kyiv',
      group: 'ukraine',
      meta: {
        title: 'Krovinių vežimas Kyjive: miestas, sritis, Ukraina',
        description:
          'Vežimas Kyjive ir apylinkėse: furgonas nuo 8 €/val., krovikai, persikraustymas. Iš Kyjivo po visą Ukrainą nuo 1,3 €/km. Paimame visur.',
      },
      card: { icon: 'city', title: 'Vežimas Kyjive', text: 'Miestas, apylinkės ir reisai iš Kyjivo', price: 'nuo 8 €/val.' },
      h1: 'Krovinių vežimas Kyjive',
      lead: 'Vežame Kyjive, į apylinkes arba iš Kyjivo į bet kurį Ukrainos miestą. Furgonas, sunkvežimis, krovikai: pagal užduotį.',
      bullets: ['Mieste valandinis apmokėjimas', 'Kyjivo sritis ir visa Ukraina', 'Krovikai ir persikraustymas'],
      priceFrom: 'nuo 8 €/val.',
      intro: {
        title: 'Furgonas Kyjive',
        paragraphs: [
          'Mieste skaičiuojame valandomis: mažiausiai 2 valandos, toliau mokate už faktinį laiką. Už miesto galioja kilometrų tarifas.',
          'Važiuojame į abu Dnipro krantus, taip pat į Brovarus, Irpinę, Bučą, Vyšnevę, Boryspilį ir kitas srities vietas. Reisams iš Kyjivo į kitus miestus galioja įprasti mūsų tarifai Ukrainoje.',
        ],
      },
      cargo: {
        title: 'Ką vežame Kyjive',
        items: ['Butų ir biurų perkraustymas', 'Baldai ir technika iš parduotuvių', 'Statybinės medžiagos', 'Prekės į sandėlius ir parduotuves', 'Senų baldų išvežimas', 'Įranga'],
      },
      sections: [
        {
          title: 'Kaip sutaupyti',
          items: [
            'Rezervuokite iš anksto, ypač mėnesio pabaigai ir savaitgaliams',
            'Nurodykite tikslius matmenis ir svorį, kad nemokėtumėte už per didelį transportą',
            'Viską paruoškite iki transporto atvykimo: laukimas taip pat apmokamas',
            'Techniką ir santechniką palikite originalioje pakuotėje',
          ],
        },
      ],
      prices: {
        title: 'Kainos Kyjive',
        rows: [
          { label: 'Furgonas mieste', value: 'nuo 8 €/val.', note: 'mažiausiai 2 valandos' },
          { label: 'Sunkvežimis 3–5 t mieste', value: 'nuo 13 €/val.', note: 'mažiausiai 2 valandos' },
          { label: 'Už miesto', value: 'nuo 0,4 €/km' },
          { label: 'Krovikas', value: 'nuo 6 €/val.' },
          { label: 'Iš Kyjivo po visą Ukrainą', value: 'nuo 1,3 €/km' },
        ],
        note: 'Tarifai orientaciniai. Tikslią kainą vadybininkas pasako po užklausos.',
      },
      vehicles: ['bus', 't5', 'manipulator'],
      faq: [
        {
          q: 'Kaip skaičiuojamas reisas mieste?',
          a: 'Valandomis: mažiausiai 2 valandos, toliau faktinis laikas. Jei transportas išvyksta už miesto, prisideda kilometrų tarifas.',
        },
        {
          q: 'Ar galiu gauti transportą šiandien?',
          a: 'Dažnai taip, jei yra laisvas transportas. Kad tikrai gautumėte norimu laiku, rezervuokite iš anksto.',
        },
        {
          q: 'Ar dirbate ir Kyjivo srityje?',
          a: 'Taip: Brovarai, Boryspilis, Irpinė, Buča, Vyšnevė, Obuchivas, Bila Cerkva ir kitos vietos.',
        },
      ],
    },
    {
      slug: 'refrigerator',
      group: 'ukraine',
      meta: {
        title: 'Šaldytų krovinių vežimas Ukrainoje ir į Europą',
        description:
          'Šaldytuvai nuo 1,5 iki 22 t maistui ir temperatūrai jautriems kroviniams. Nuo −20 iki +20 °C. Ukrainoje nuo 1,7 €/km.',
      },
      card: { icon: 'reefer', title: 'Vežimas šaldytuvais', text: 'Maistas ir temperatūrai jautrūs kroviniai', price: 'nuo 1,7 €/km' },
      h1: 'Vežimas šaldytuvais',
      lead: 'Vežame maistą, vaistus, gėles ir kitus krovinius, kuriems reikia pastovios temperatūros: Ukrainoje ir į Europos šalis.',
      bullets: ['nuo 1,5 iki 22 t', 'nuo −20 iki +20 °C', 'Atšaldyta prieš pakrovimą'],
      priceFrom: 'nuo 1,7 €/km',
      cargo: {
        title: 'Ką vežame',
        items: ['Mėsa ir žuvis', 'Pieno produktai', 'Vaisiai ir daržovės', 'Šaldyti produktai', 'Saldumynai', 'Vaistai', 'Gėlės ir augalai', 'Gėrimai'],
      },
      sections: [
        {
          title: 'Kaip palaikome temperatūrą',
          items: [
            'Temperatūrą suderiname prieš pakrovimą ir įrašome į vežimo užsakymą',
            'Transportas atvyksta jau atšaldytas iki reikiamos temperatūros',
            'Temperatūra palaikoma iki iškrovimo',
          ],
        },
        {
          title: 'Izoterminis ar šaldytuvas',
          text: 'Izoterminis kėbulas temperatūrą tik išlaiko, todėl tinka trumpiems reisams ir kroviniams be griežtų reikalavimų. Šaldytuvas turi šaldymo agregatą ir palaiko nustatytą temperatūrą net ilguose reisuose.',
        },
      ],
      prices: {
        title: 'Vežimo šaldytuvais kainos',
        rows: [
          { label: 'Šaldytuvas iki 5 t', value: 'nuo 2,1 €/km' },
          { label: 'Vilkikas šaldytuvas 22 t', value: 'nuo 1,7 €/km' },
        ],
        note: 'Tarifai orientaciniai ir priklauso nuo temperatūros bei maršruto.',
      },
      vehicles: ['reefer', 't5'],
      faq: [
        {
          q: 'Ar galima vežti skirtingus maisto produktus kartu?',
          a: 'Tik jei jiems reikia tos pačios temperatūros ir jie neperduoda kvapų. Užklausoje parašykite, kokios tai prekės.',
        },
        {
          q: 'Ar maistui reikia dokumentų?',
          a: 'Taip, maistui reikia siuntėjo lydinčiųjų dokumentų. Tarptautiniams reisams jų reikia daugiau, vadybininkas pasakys kokių.',
        },
      ],
    },
    {
      slug: 'bulk',
      group: 'ukraine',
      meta: {
        title: 'Birių krovinių vežimas savivarčiais',
        description:
          'Smėlis, skalda, žemė, grūdai, trąšos: 20–60 m³ savivarčiai ir grūdvežiai visoje Ukrainoje. Nuo 2,1 €/km, pilni kroviniai.',
      },
      card: { icon: 'bulk', title: 'Birūs kroviniai', text: 'Savivarčiai ir grūdvežiai 20–60 m³', price: 'nuo 2,1 €/km' },
      h1: 'Birių krovinių vežimas',
      lead: 'Savivarčiai ir grūdvežiai birioms statybinėms medžiagoms, grūdams ir trąšoms. Pilni kroviniai į statybvietę, elevatorių ar sandėlį.',
      bullets: ['Kėbulas 20–60 m³', 'Savivarčiai ir grūdvežiai', 'Visoje Ukrainoje'],
      priceFrom: 'nuo 2,1 €/km',
      cargo: {
        title: 'Ką vežame',
        items: ['Smėlis, skalda, atsijos, žvyras', 'Žemė ir juodžemis', 'Keramzitas', 'Kviečiai, kukurūzai, miežiai', 'Saulėgrąžos, rapsai, soja', 'Mineralinės trąšos', 'Cementas, druska', 'Durpės, anglis'],
      },
      sections: [
        {
          title: 'Transportas',
          items: ['Savivartis: statybinėms medžiagoms ir žemei', 'Grūdvežis: grūdams, aliejinėms kultūroms ir trąšoms', 'Savivartė puspriekabė: dideliems kiekiams'],
        },
      ],
      prices: {
        title: 'Kainos',
        rows: [{ label: 'Savivartis / grūdvežis', value: 'nuo 2,1 €/km' }],
        note: 'Kaina priklauso nuo kiekio, atstumo ir reisų skaičiaus.',
      },
      vehicles: ['tipper'],
      faq: [
        {
          q: 'Ar galiu užsakyti kelis transportus iš karto?',
          a: 'Taip, dideliems kiekiams siunčiame kelis transportus į vieną pakrovimo vietą. Kiekį nurodykite užklausoje.',
        },
      ],
    },
    {
      slug: 'liquid',
      group: 'ukraine',
      meta: {
        title: 'Skysčių vežimas cisternomis',
        description:
          'Maistiniai ir techniniai skysčiai, aliejus, vanduo, degalai: 20–40 m³ cisternos Ukrainoje ir į Europą. Cisterna pagal krovinį.',
      },
      card: { icon: 'liquid', title: 'Skysti kroviniai', text: 'Cisternos 20–40 m³', price: 'nuo 2,1 €/km' },
      h1: 'Skystų krovinių vežimas',
      lead: 'Cisterną parenkame pagal skysčio rūšį, savybes ir kiekį: maistinę, cheminę ar degalų. Pilni kroviniai Ukrainoje ir į ES.',
      bullets: ['Cisternos 20–40 m³', 'maistinė, cheminė, degalų', 'Ukrainoje ir į Europą'],
      priceFrom: 'nuo 2,1 €/km',
      cargo: {
        title: 'Ką vežame',
        items: ['Augalinis aliejus', 'Pienas ir pieno žaliavos', 'Melasa', 'Geriamasis ir techninis vanduo', 'Techniniai skysčiai', 'Skystos trąšos', 'Degalai ir naftos produktai', 'Bitumas'],
      },
      sections: [
        {
          title: 'Cisternų tipai',
          items: ['Maistinė: nerūdijančio plieno, maistui', 'Cheminė: techniniams skysčiams ir trąšoms', 'Degalų: naftos produktams', 'Bitumo: šildoma'],
        },
      ],
      prices: {
        title: 'Kainos',
        rows: [{ label: 'Cisterna', value: 'nuo 2,1 €/km' }],
        note: 'Kaina priklauso nuo cisternos tipo, kiekio ir maršruto.',
      },
      vehicles: ['tanker'],
      faq: [
        {
          q: 'Ar cisterną reikia plauti?',
          a: 'Maistui cisterna turi būti švari ir paruošta konkrečiam produktui. Plovimo reikalavimus suderiname iš anksto.',
        },
      ],
    },

    // ——— International ———
    {
      slug: 'europe',
      group: 'international',
      meta: {
        title: 'Vežimai tarp Ukrainos ir Europos',
        description:
          'Vežimai tarp Ukrainos ir Lietuvos, Lenkijos, Vokietijos, Čekijos bei kitų ES šalių. Furgonas nuo 1,2 €/km, vilkikas nuo 1,5 €/km.',
      },
      card: { icon: 'europe', title: 'Europa', text: 'Ukraina ↔ ES ir reisai po Europą', price: 'nuo 1,2 €/km' },
      h1: 'Krovinių vežimas Ukraina – Europa',
      lead: 'Vežame krovinius iš Ukrainos į ES šalis ir atgal, taip pat tarp Europos šalių. Atskiru transportu arba bet kokio svorio daliniu kroviniu.',
      bullets: ['Furgonas, vilkikas, žemagrindė, autovežis', 'Bet kokio svorio dalinis krovinys', 'CMR ir muitinės formalumai'],
      priceFrom: 'nuo 1,2 €/km',
      intro: {
        title: 'Vežimai tarp Ukrainos ir ES',
        paragraphs: [
          'Vežame komercinius krovinius, asmeninius daiktus, techniką ir automobilius iš Ukrainos į Europos šalis ir atgal. Atskiras transportas tinka, kai svarbi data; dalinis krovinys, kai siunta maža ir norite sutaupyti.',
          'Pasirūpiname pasienio dokumentais ir muitinės formalumais per muitinės tarpininką. Jūs perduodate krovinį pakrovimo vietoje, o gavėjas gauna jį prie durų.',
        ],
      },
      cargo: {
        title: 'Ką vežame',
        items: ['Komerciniai kroviniai', 'Paletės ir daliniai kroviniai', 'Įranga ir technika', 'Persikraustymo daiktai', 'Automobiliai', 'Negabaritiniai kroviniai'],
      },
      sections: [
        {
          title: 'Šalys',
          text: 'Lietuva, Latvija, Estija, Vokietija, Austrija, Lenkija, Čekija, Slovakija, Vengrija, Slovėnija, Kroatija, Italija, Prancūzija, Ispanija, Nyderlandai, Belgija, Rumunija, Bulgarija ir kitos.',
        },
        {
          title: 'Nuo durų iki durų',
          items: ['Transportas pagal jūsų krovinį', 'Pakrovimas jūsų adresu', 'CMR ir lydintieji dokumentai', 'Muitinės formalumai per muitinės tarpininką', 'Pristatymas iki gavėjo durų'],
        },
      ],
      prices: {
        title: 'Orientacinės kainos',
        rows: [
          { label: 'Furgonas iki 2 t', value: 'nuo 1,2 €/km' },
          { label: 'Vilkikas 22 t', value: 'nuo 1,5 €/km' },
          { label: 'Paletė iki 300 kg (dalinis krovinys)', value: 'nuo 0,4 €/km' },
          { label: 'Ukraina – Lenkija, vilkikas', value: 'nuo 1 000 €' },
          { label: 'Ukraina – Vokietija, vilkikas', value: 'nuo 2 000 €' },
        ],
        note: 'Kainos orientacinės: priklauso nuo tūrio, maršruto, sezono ir grįžtamojo krovinio.',
      },
      vehicles: ['bus', 'fura', 'carrier', 'lowbed'],
      faq: [
        {
          q: 'Kokių dokumentų reikia?',
          a: 'Komerciniam kroviniui: sąskaitos, pakavimo lapo ir prekių dokumentų, CMR išrašome mes. Asmeniniams daiktams sąrašas trumpesnis, vadybininkas padės.',
        },
        {
          q: 'Kiek trunka pristatymas į Europą?',
          a: 'Priklauso nuo šalies ir laukimo pasienyje. Vadybininkas pasakys numatomą laiką jūsų maršrutui.',
        },
        {
          q: 'Ar vežate po Europą neužvažiuodami į Ukrainą?',
          a: 'Taip, organizuojame vežimus ir tarp ES šalių.',
        },
      ],
    },
    {
      slug: 'china',
      group: 'international',
      meta: {
        title: 'Pristatymas iš Kinijos į Ukrainą jūra ir oru',
        description:
          'Iš Kinijos nuo durų iki durų: jūra nuo 55 dienų, oru nuo 14 dienų. Konsoliduoti ir pilni konteineriai, muitinė, pristatymas iki durų.',
      },
      card: { icon: 'china', title: 'Pristatymas iš Kinijos', text: 'Jūra ir oru, nuo durų iki durų', price: 'pagal užklausą' },
      h1: 'Pristatymas iš Kinijos',
      lead: 'Paimame prekes iš tiekėjo Kinijoje, atgabename jūra ar oru per Europą, sutvarkome muitinę ir pristatome į jūsų sandėlį.',
      bullets: ['Bet koks svoris', 'Jūra nuo 55 dienų, oru nuo 14', 'Muitinė ir pristatymas iki durų'],
      priceFrom: 'pagal užklausą',
      intro: {
        title: 'Importas iš Kinijos nuo durų iki durų',
        paragraphs: [
          'Kinija yra pagrindinis prekių šaltinis prekyvietėms, parduotuvėms ir gamintojams. Organizuojame visą grandinę: nuo tiekėjo sandėlio Kinijoje iki jūsų sandėlio Ukrainoje.',
          'Pasirinkimas priklauso nuo skubos ir biudžeto. Jūra pigiau, bet lėčiau, oru greitai, bet brangiau. Apskaičiuojame abu variantus ir pasakome, kuris tinka jūsų prekėms.',
        ],
      },
      cargo: {
        title: 'Kas vežama iš Kinijos',
        items: ['Įranga ir staklės', 'Elektronika', 'Statybinės medžiagos', 'Automobilių priedai ir dalys', 'Baldai ir furnitūra', 'Buitinė technika', 'Prekės internetinėms prekyvietėms'],
      },
      sections: [
        {
          title: 'Vežimo būdai',
          items: [
            'Jūra: pigiausia, nuo 55–60 dienų per Europos uostus (Gdanskas, Gdynė, Konstanca), toliau keliu į Ukrainą',
            'Oru: nuo 14 dienų iki Kyjivo, skubiems ir vertingiems kroviniams, kelis kartus brangiau nei jūra',
            'Pilnas konteineris (FCL) 20’ arba 40’: mokate už visą konteinerį',
            'Konsoliduotas konteineris (LCL): jūsų prekės keliauja su kitomis, mokate už savo kubinius metrus',
          ],
        },
        {
          title: 'Kaip tai vyksta',
          items: [
            'Nurodote svorį, tūrį, prekių rūšį, sąskaitos vertę ir pageidaujamą vežimo būdą',
            'Suderiname maršrutą, terminą ir kainą',
            'Paimame prekes iš tiekėjo, patikriname ir prireikus sujungiame sandėlyje Kinijoje',
            'Išsiunčiame jūra arba oru',
            'Muitinė Ukrainoje: deklaracija, prekių kodai, mokesčių sumokėjimas',
            'Pristatome į jūsų sandėlį ar adresu, visa suma sumokama prieš pradedant iškrovimą',
          ],
        },
      ],
      prices: {
        title: 'Nuo ko priklauso kaina',
        rows: [
          { label: 'Svoris ir tūris', value: 'kg arba m³' },
          { label: 'Vežimo būdas', value: 'jūra / oru' },
          { label: 'Prekių rūšis ir muitas', value: 'pagal prekės kodą' },
          { label: 'Draudimas ir pakavimas', value: 'pasirinktinai' },
        ],
        note: 'Kainą nustatome apskaičiavę maršrutą jūsų prekėms.',
      },
      vehicles: ['fura', 'bus'],
      faq: [
        {
          q: 'Kokia mažiausia siunta?',
          a: 'Bet koks svoris, konsoliduota siunta. Dideliems kiekiams labiau apsimoka pilnas konteineris.',
        },
        {
          q: 'Jūra ar oru?',
          a: 'Jūra tinka planuotiems pirkimams ir sunkiems kroviniams: pigu, bet nuo 55 dienų. Oru, kai prekių reikia greitai arba jos brangios ir lengvos.',
        },
        {
          q: 'Ar padedate su muitine?',
          a: 'Taip, formalumus atlieka muitinės tarpininkas: deklaracija, prekių klasifikavimas, mokesčių apskaičiavimas ir sumokėjimas.',
        },
        {
          q: 'Ar vežate geležinkeliu?',
          a: 'Ne, geležinkelio pervežimų nesiūlome. Tik jūra, oru ir keliu.',
        },
      ],
    },
    {
      slug: 'sea',
      group: 'international',
      meta: {
        title: 'Jūrų konteinerių pervežimas: FCL ir LCL',
        description:
          'Jūrų pervežimai 20’ ir 40’ konteineriais bei konsoliduotomis siuntomis per Europos uostus su pristatymu į Ukrainą. Muitinė nuo durų iki durų.',
      },
      card: { icon: 'sea', title: 'Jūrų pervežimai', text: 'FCL konteineriai ir LCL', price: 'už m³' },
      h1: 'Jūrų konteinerių pervežimas',
      lead: 'Didelės siuntos jūra konteineriais arba konsoliduotai per Europos uostus, toliau keliu iki jūsų sandėlio.',
      bullets: ['Konteineriai 20’, 40’, 40’ HC', 'Konsoliduotos siuntos nuo 1 m³', 'Nuo uosto iki sandėlio, nuo durų iki durų'],
      cargo: {
        title: 'Kas vežama jūra',
        items: ['Didelės prekių siuntos', 'Žaliavos', 'Įranga ir staklės', 'Negabaritas open top konteineriuose', 'Maistas šaldomuose konteineriuose'],
      },
      sections: [
        {
          title: 'FCL ar LCL',
          items: [
            'FCL (full container load): visas konteineris jūsų, apsimoka nuo 15–20 m³',
            'LCL (less than container load): mokate už savo kubinius metrus ar tonas, likusią vietą užima kitų klientų kroviniai',
          ],
        },
        {
          title: 'Konteinerių tipai',
          items: ['20’: iki ~28 t, ~33 m³', '40’: iki ~27 t, ~67 m³', '40’ High Cube: ~76 m³', 'Open Top negabaritui, šaldomi konteineriai maistui'],
        },
      ],
      vehicles: ['fura'],
      faq: [
        {
          q: 'Kiek trunka jūrų pervežimas?',
          a: 'Iš Kinijos į Ukrainą nuo 55–60 dienų, įskaitant pristatymą iš Europos uosto. Tikslus laikas priklauso nuo pakrovimo uosto ir laivų grafiko.',
        },
        {
          q: 'Kuriais uostais naudojatės?',
          a: 'Dažniausiai Gdansku, Gdyne ir Konstanca, toliau krovinys keliauja keliu į Ukrainą.',
        },
      ],
    },
    {
      slug: 'air',
      group: 'international',
      meta: {
        title: 'Oro pervežimai į Ukrainą',
        description:
          'Oro pervežimai per Europos oro uostus, toliau keliu į Ukrainą. Nuo 14 dienų iš Kinijos, skubiems ir vertingiems kroviniams. Kaina už kg.',
      },
      card: { icon: 'air', title: 'Oro pervežimai', text: 'Skubūs ir vertingi kroviniai', price: 'už kg' },
      h1: 'Oro pervežimai',
      lead: 'Kai prekių reikia greitai. Lėktuvu į Europos oro uostus, toliau keliu iki sienos, per muitinę ir iki jūsų durų.',
      bullets: ['Nuo 14 dienų iš Kinijos', 'Kaina už kilogramą', 'Muitinės formalumai'],
      cargo: {
        title: 'Kas vežama oru',
        items: ['Elektronika', 'Atsarginės dalys', 'Prekių pavyzdžiai', 'Medicinos prekės', 'Drabužiai ir aksesuarai', 'Skubios dalys'],
      },
      sections: [
        {
          title: 'Kada rinktis oro transportą',
          text: 'Oro pervežimas kelis kartus brangesnis nei jūrų, bet daug greitesnis. Tinka lengviems, vertingiems ir skubiems kroviniams, kai prastova kainuotų daugiau nei pristatymas.',
        },
        {
          title: 'Kaip skaičiuojamas svoris',
          text: 'Skaičiuojamas didesnis iš dviejų svorių: tikrasis arba tūrinis (tūris, perskaičiuotas į kilogramus). Todėl lengvos, bet didelės dėžės kainuoja daugiau.',
        },
      ],
      vehicles: ['bus'],
      faq: [
        {
          q: 'Ko negalima siųsti oru?',
          a: 'Pavojingosioms medžiagoms, kai kurioms baterijoms ir skysčiams taikomos atskiros taisyklės arba jie nepriimami. Užklausoje parašykite, kokios tai prekės.',
        },
      ],
    },
    {
      slug: 'poland',
      group: 'international',
      meta: {
        title: 'Vežimas Ukraina – Lenkija ir Lenkija – Ukraina',
        description:
          'Vežimas į Lenkiją ir iš jos: Varšuva, Vroclavas, Poznanė, Gdanskas, Liublinas. Vilkikas nuo 1 000 €, furgonas nuo 400 €, dalinis krovinys.',
      },
      card: { icon: 'flag', title: 'Lenkija', text: 'Populiariausias mūsų maršrutas', price: 'nuo 400 €' },
      h1: 'Krovinių vežimas Ukraina – Lenkija',
      lead: 'Į Lenkiją ir atgal važiuojame kiekvieną savaitę: furgonu, vilkiku ar daliniu kroviniu. Varšuva, Vroclavas, Poznanė, Krokuva, Gdanskas, Liublinas ir kiti miestai.',
      bullets: ['Furgonas nuo 400 €, vilkikas nuo 1 000 €', 'Bet kokio svorio dalinis krovinys', 'CMR ir muitinė'],
      priceFrom: 'nuo 400 €',
      cargo: {
        title: 'Ką vežame',
        items: ['Prekės ant palečių', 'Įranga', 'Baldai', 'Statybinės medžiagos', 'Asmeniniai daiktai', 'Automobiliai ir technika'],
      },
      sections: [
        {
          title: 'Miestai',
          text: 'Varšuva, Krokuva, Vroclavas, Poznanė, Lodzė, Gdanskas, Gdynė, Ščecinas, Liublinas, Žešuvas, Chelmas, Katovicai ir bet kuris kitas adresas Lenkijoje.',
        },
        {
          title: 'Per Lenkijos uostus',
          text: 'Gdanskas ir Gdynė yra pagrindiniai vartai jūrų konteineriams iš Kinijos. Paimame konteinerį uoste ir keliu atgabename krovinį į Ukrainą.',
        },
      ],
      prices: {
        title: 'Orientacinės kainos',
        rows: [
          { label: 'Furgonas iki 2 t', value: 'nuo 400 €' },
          { label: 'Vilkikas 22 t', value: 'nuo 1 000 €' },
          { label: 'Dalinis krovinys', value: 'nuo 0,4 €/km už paletę' },
        ],
        note: 'Kaina priklauso nuo miesto, tūrio ir grįžtamojo krovinio.',
      },
      vehicles: ['bus', 'fura'],
      faq: [
        {
          q: 'Kiek trunka pristatymas į Lenkiją?',
          a: 'Priklauso nuo miesto ir laukimo pasienyje. Vadybininkas pasakys numatomą laiką jūsų maršrutui.',
        },
      ],
    },
    {
      slug: 'customs',
      group: 'international',
      meta: {
        title: 'Muitinė ir sandėlis Lenkijos pasienyje',
        description: 'Importo ir eksporto muitinės formalumai, T1, EUR.1, TIR, sandėliavimas ir perkrovimas Ukrainos ir Lenkijos pasienyje.',
      },
      card: { icon: 'docs', title: 'Muitinė ir sandėlis', text: 'Muitinė, sandėliavimas, perkrovimas', price: 'pagal užklausą' },
      h1: 'Muitinė ir sandėlis Lenkijos pasienyje',
      lead: 'Su partneriais Lenkijos pasienyje sutvarkome dokumentus ir sandėliuojame krovinį, kad jis be vėlavimo keliautų toliau.',
      bullets: ['Importas, eksportas, tranzitas', 'T1, EUR.1, EX, TIR', 'Sandėliavimas, perkrovimas, konsolidavimas'],
      sections: [
        {
          title: 'Muitinės formalumai',
          items: [
            'T1 dokumentas: tranzito įforminimas ir priežiūra',
            'Importas: prekių muitinis įforminimas įvežant į ES',
            'EX dokumentas: prekių eksportas iš ES',
            'Kilmės sertifikatas EUR.1',
            'Tranzito deklaracija kroviniams iš ne ES šalių (Kinija, JAV, Pietų Korėja ir kitos)',
            'TIR knygelė: įforminimas ir priežiūra',
          ],
        },
        {
          title: 'Sandėlis ir logistika',
          items: ['Sandėliavimas', 'Perkrovimas', 'Krovinių sujungimas ir išskirstymas', 'Transporto paieška', 'Krovinių paėmimas oro uostuose ir uostuose', 'Tranzitinių prekių pardavimas'],
        },
        {
          title: 'Dokumentai ir konsultacijos',
          items: ['Visapusiška pagalba dėl muitinės ir vežimo dokumentų', 'Konsultacijos dėl muitinės procedūrų ir užsienio prekybos'],
        },
      ],
      vehicles: ['fura'],
      faq: [
        { q: 'Kiek kainuoja muitinės formalumai?', a: 'Priklauso nuo procedūros ir krovinio. Parašykite, ką ir kur vežate, ir pasakysime kainą.' },
        { q: 'Ar galiu užsakyti tik muitinę ar sandėlį be vežimo?', a: 'Taip, muitinės formalumus ir sandėliavimą galima užsakyti atskirai.' },
      ],
    },
    {
      slug: 'asia',
      group: 'international',
      meta: {
        title: 'Krovinių vežimas iš Azijos į Ukrainą',
        description: 'Kroviniai iš Azijos: Kinija, Turkija, Indija, Vietnamas. Jūrų konteineriai ir oro pervežimai su muitinės formalumais.',
      },
      card: { icon: 'china', title: 'Azija', text: 'Kinija, Turkija, Indija ir kitos', price: 'pagal užklausą' },
      h1: 'Krovinių vežimas iš Azijos į Ukrainą',
      lead: 'Vežame prekes iš Azijos šalių jūra arba oru: nuo paėmimo iš tiekėjo iki jūsų sandėlio Ukrainoje.',
      bullets: ['Kinija, Turkija, Indija, Vietnamas', 'Jūra FCL/LCL arba oru', 'Muitinės formalumai per muitinės tarpininką'],
      cargo: { title: 'Ką vežame', items: ['Komerciniai kroviniai', 'Paletės', 'Įranga', 'Konteineriai'] },
      sections: [{ title: 'Kaip vežame', text: 'Jūra pilnuose ar konsoliduotuose konteineriuose, skubius krovinius oru, toliau keliu Ukrainoje.' }],
      vehicles: ['fura'],
      faq: [
        { q: 'Kiek kainuoja pristatymas iš Azijos?', a: 'Kiekvieną siuntą skaičiuojame atskirai: pagal šalį, tūrį, svorį ir vežimo būdą.' },
        { q: 'Kokie dokumentai būtini?', a: 'Sąskaita ir prekių dokumentai; muitinės formalumus atlieka muitinės tarpininkas.' },
      ],
    },
    {
      slug: 'usa',
      group: 'international',
      meta: {
        title: 'Krovinių vežimas JAV – Ukraina',
        description: 'Kroviniai iš JAV į Ukrainą ir į JAV: jūrų konteineriai ir oro pervežimai su muitinės formalumais.',
      },
      card: { icon: 'air', title: 'JAV', text: 'Jūra ir oru, abiem kryptimis', price: 'pagal užklausą' },
      h1: 'Krovinių vežimas JAV – Ukraina',
      lead: 'Organizuojame vežimą tarp JAV ir Ukrainos jūra arba oru, nuo durų iki durų.',
      bullets: ['Jūra: FCL konteineriai ir LCL siuntos', 'Oru skubiems kroviniams', 'Muitinės formalumai per muitinės tarpininką'],
      cargo: { title: 'Ką vežame', items: ['Komerciniai kroviniai', 'Paletės', 'Įranga', 'Konteineriai'] },
      sections: [{ title: 'Kaip vežame', text: 'Jūra per Europos uostus arba oru, toliau keliu jūsų adresu.' }],
      vehicles: ['fura'],
      faq: [
        { q: 'Kiek kainuoja pristatymas iš JAV?', a: 'Kiekvieną siuntą skaičiuojame atskirai: pagal tūrį, svorį, miestą ir vežimo būdą.' },
        { q: 'Kokie dokumentai būtini?', a: 'Sąskaita ir prekių dokumentai; muitinės formalumus atlieka muitinės tarpininkas.' },
      ],
    },
    {
      slug: 'uae',
      group: 'international',
      meta: {
        title: 'Kroviniai iš JAE į Ukrainą ir atgal',
        description:
          'Vežimas JAE – Ukraina: Dubajus, Šardža, Abu Dabis. Jūrų FCL ir LCL konteineriai per Džebel Ali uostą, skubūs kroviniai oru, muitinė.',
      },
      card: { icon: 'sea', title: 'JAE', text: 'Dubajus, jūra ir oru', price: 'pagal užklausą' },
      h1: 'Krovinių vežimas JAE – Ukraina',
      lead: 'Paimame prekes iš tiekėjo Dubajuje, Šardžoje ar Abu Dabyje, atgabename jūra ar oru, sutvarkome muitinę ir pristatome į jūsų sandėlį. Taip pat ir atgal: iš Ukrainos į Emyratus.',
      bullets: ['Dubajus, Šardža, Abu Dabis', 'Jūra FCL/LCL arba oru', 'Muitinė ir pristatymas iki durų'],
      priceFrom: 'pagal užklausą',
      intro: {
        title: 'Importas iš Emyratų nuo pradžios iki galo',
        paragraphs: [
          'JAE yra vienas didžiausių pasaulio prekybos centrų. Per Dubajų keliauja prekės iš Azijos, Artimųjų Rytų ir Afrikos, ten veikia tūkstančiai didmenininkų ir laisvosios zonos.',
          'Perimame visą grandinę: paėmimą iš tiekėjo, vežimą jūra ar oru, muitinę ir pristatymą Ukrainoje. Apskaičiuojame abu variantus ir pasakome, kuris tinka jūsų prekėms.',
        ],
      },
      cargo: {
        title: 'Kas vežama iš JAE',
        items: ['Elektronika ir buitinė technika', 'Automobilių dalys ir padangos', 'Įranga', 'Statybinės medžiagos', 'Prekės internetinėms prekyvietėms', 'Maistas ir gėrimai', 'Kroviniai iš laisvųjų zonų'],
      },
      sections: [
        {
          title: 'Vežimo būdai',
          items: [
            'Jūra: pagrindinis variantas didelėms siuntoms, konteineriai iš Džebel Ali uosto (Dubajus) per Europos uostus, toliau keliu į Ukrainą',
            'Pilnas konteineris (FCL) 20’ arba 40’: mokate už visą konteinerį',
            'Konsoliduota siunta (LCL): mokate tik už savo kubinius metrus',
            'Oru: skubiems, vertingiems ir lengviems kroviniams per Dubajaus oro uostus',
          ],
        },
        {
          title: 'Kaip tai vyksta',
          items: [
            'Nurodote svorį, tūrį, prekių rūšį, sąskaitos vertę ir tiekėjo adresą',
            'Suderiname maršrutą, terminą ir kainą',
            'Paimame prekes iš tiekėjo ar laisvojoje zonoje ir paruošiame išsiųsti',
            'Išsiunčiame jūra arba oru',
            'Muitinė Ukrainoje per muitinės tarpininką: deklaracija, prekių kodai, mokesčiai',
            'Pristatome į jūsų sandėlį arba adresu',
          ],
        },
      ],
      prices: {
        title: 'Nuo ko priklauso kaina',
        rows: [
          { label: 'Svoris ir tūris', value: 'kg arba m³' },
          { label: 'Vežimo būdas', value: 'jūra / oru' },
          { label: 'Prekių rūšis ir muitas', value: 'pagal prekės kodą' },
          { label: 'Draudimas ir pakavimas', value: 'pasirinktinai' },
        ],
        note: 'Kainą nustatome apskaičiavę maršrutą jūsų prekėms.',
      },
      vehicles: ['fura', 'bus'],
      faq: [
        { q: 'Kiek kainuoja pristatymas iš JAE?', a: 'Kiekvieną siuntą skaičiuojame atskirai: pagal svorį, tūrį, vežimo būdą ir mokesčius. Parašykite, ką vežate, ir apskaičiuosime.' },
        { q: 'Jūra ar oru?', a: 'Jūra tinka didelėms ir sunkioms siuntoms: pigiau, bet lėčiau. Oru, kai prekių reikia greitai arba jos vertingos ir lengvos.' },
        { q: 'Ar padedate su muitine?', a: 'Taip, formalumus atlieka muitinės tarpininkas: deklaracija, prekių klasifikavimas, mokesčių apskaičiavimas ir sumokėjimas.' },
        { q: 'Ar vežate ir iš Ukrainos į JAE?', a: 'Taip, organizuojame ir priešingą kryptį jūra arba oru, su eksporto formalumais.' },
        { q: 'Kokie dokumentai būtini?', a: 'Sąskaita, pakavimo lapas ir prekių dokumentai. Kitus vežimo ir muitinės dokumentus parengiame patys.' },
      ],
    },
    {
      slug: 'slovenia',
      group: 'international',
      meta: {
        title: 'Vežimas Ukraina – Slovėnija',
        description: 'Vežimas į Slovėniją ir iš jos: Liubliana, Mariboras, Koperis. Atskiras transportas, dalinis krovinys, kroviniai per Koperio uostą.',
      },
      card: { icon: 'flag', title: 'Slovėnija', text: 'Liubliana, Mariboras, Koperio uostas', price: 'pagal užklausą' },
      h1: 'Krovinių vežimas Ukraina – Slovėnija',
      lead: 'Slovėnijoje turime atstovybę, todėl gerai pažįstame šį maršrutą. Vežame tarp Ukrainos ir Slovėnijos bei per Slovėniją į likusią Europą.',
      bullets: ['Liubliana, Mariboras, Celjė, Koperis', 'Atskiras transportas arba dalinis krovinys', 'Kroviniai per Koperio uostą'],
      cargo: {
        title: 'Ką vežame',
        items: ['Komerciniai kroviniai', 'Paletės', 'Įranga', 'Persikraustymo daiktai', 'Jūrų konteineriai iš Koperio'],
      },
      sections: [
        {
          title: 'Koperio uostas',
          text: 'Koperis yra Slovėnijos jūrų uostas prie Adrijos jūros, per kurį keliauja dalis krovinių iš Azijos į Vidurio Europą. Organizuojame vežimą iš uosto į Ukrainą ar kitas ES šalis.',
        },
        {
          title: 'Per Slovėniją',
          text: 'Slovėnija yra patogus taškas reisams į Austriją, Italiją, Kroatiją ir Balkanus. Maršrutą apskaičiuojame jūsų adresui.',
        },
      ],
      vehicles: ['bus', 't5', 't10', 'fura', 'coupler', 'reefer', 'carrier', 'lowbed'],
      faq: [
        {
          q: 'Kiek kainuoja vežimas į Slovėniją?',
          a: 'Skaičiuojame pagal maršrutą: priklauso nuo tūrio, miesto ir būdo (atskiras transportas ar dalinis krovinys). Orientacinė vilkiko kaina Europoje 1,5 €/km.',
        },
      ],
    },
  ],

  pricesPage: {
    meta: {
      title: 'Vežimo kainos už km Ukrainoje ir Europoje',
      description:
        'Orientaciniai tarifai Ukrainoje: furgonas nuo 1,3 €/km, 5 t nuo 1,7, 10 t nuo 2,1, vilkikas nuo 1,5. Kainos Europai, krovikams, kraustymui.',
    },
    h1: 'Krovinių vežimo kainos',
    lead: 'Orientaciniai tarifai biudžetui planuoti. Tikslią kainą vadybininkas pasako po užklausos ir įrašo į vežimo užsakymą.',
    ukraineTitle: 'Ukrainoje, atskiras transportas',
    ukraineRows: [
      { label: 'Furgonas iki 2 t, iki 20 m³', value: 'nuo 1,3 €/km' },
      { label: 'Sunkvežimis iki 5 t', value: 'nuo 1,7 €/km' },
      { label: 'Sunkvežimis iki 10 t', value: 'nuo 2,1 €/km' },
      { label: 'Vilkikas iki 22 t', value: 'nuo 1,5 €/km' },
      { label: 'Tandemas iki 120 m³', value: 'nuo 1,7 €/km' },
      { label: 'Vilkikas šaldytuvas 22 t', value: 'nuo 1,7 €/km' },
      { label: 'Savivartis / grūdvežis', value: 'nuo 2,1 €/km' },
      { label: 'Cisterna', value: 'nuo 2,1 €/km' },
      { label: 'Autovežis', value: 'nuo 0,9 €/km' },
      { label: 'Manipuliatorius', value: 'nuo 2,1 €/km' },
      { label: 'Žemagrindė (negabaritas)', value: 'nuo 2,1 €/km' },
      { label: 'Autokranas', value: 'pagal užklausą' },
    ],
    extraTitle: 'Persikraustymas ir papildomos paslaugos',
    extraRows: [
      { label: 'Persikraustymas, atskiras transportas 15–20 m³', value: 'nuo 1,3 €/km' },
      { label: 'Dalinis krovinys Ukrainoje', value: 'nuo 0,4 €/km' },
      { label: 'Krovikas', value: 'nuo 6 €/val.', note: 'mažiausiai 2 valandos' },
    ],
    europeTitle: 'Europa',
    europeRows: [
      { label: 'Furgonas iki 2 t', value: 'nuo 1,2 €/km' },
      { label: 'Vilkikas 22 t', value: 'nuo 1,5 €/km' },
      { label: 'Paletė iki 300 kg (dalinis krovinys)', value: 'nuo 0,4 €/km' },
      { label: 'Ukraina – Lenkija, vilkikas', value: 'nuo 1 000 €' },
      { label: 'Ukraina – Vokietija, vilkikas', value: 'nuo 2 000 €' },
    ],
    note: 'Kainos orientacinės ir gali keistis. Galutinė suma priklauso nuo krovinio, maršruto ir datos.',
    factorsTitle: 'Kas lemia kainą',
    factors: [
      'Atstumas ir transporto tipas',
      'Krovinio svoris, tūris ir ypatumai',
      'Pakrovimo ir iškrovimo vietų skaičius',
      'Krovikai, hidraulinis liftas, laukimas',
      'Laisvas transportas regione ir grįžtamieji kroviniai',
      'Skuba',
    ],
    faq: [
      {
        q: 'Kodėl kainos nurodytos su „nuo“?',
        a: 'Tarifas „nuo“ yra mažiausia atskiro transporto kaina paklausiame maršrute. Be grįžtamojo krovinio, su keliais sustojimais ar krovikais bus brangiau.',
      },
      {
        q: 'Ar susitarus kaina gali pasikeisti?',
        a: 'Ne, jei krovinio duomenys ir maršrutas nesikeičia: kainą įrašome į vežimo užsakymą.',
      },
    ],
  },

  contactsPage: {
    meta: {
      title: 'Kontaktai: telefonas, Viber, Telegram, WhatsApp',
      description: 'GR Logistics telefonas, Viber, Telegram, WhatsApp ir el. paštas. Kyjivas, Ukraina, ir Slovėnija.',
    },
    h1: 'Kontaktai',
    lead: 'Skambinkite arba rašykite mėgstamoje programėlėje. Pasiūlymui nurodykite maršrutą, krovinio svorį ir tūrį.',
    aboutTitle: 'Apie mus',
    about: [
      'GR Logistics organizuoja krovinių vežimą Ukrainoje ir į užsienį: keliu, jūra ir oru. Transportą parenkame pagal krovinį: nuo furgono iki vilkiko, žemagrindės, autovežio ar manipuliatoriaus. Sutvarkome ir muitinės formalumus Ukrainoje bei Europoje.',
      'Veikiame Ukrainoje, Lenkijoje ir Slovėnijoje. Dirbame su įmonėmis ir privačiais klientais.',
    ],
    hours: 'Užklausos iš svetainės iškart pasiekia mus per Telegram',
  },

  thanksPage: {
    meta: { title: 'Ačiū už užklausą', description: 'Užklausa gauta.' },
    h1: 'Ačiū, gavome jūsų užklausą',
    lead: 'Vadybininkas jums paskambins, patikslins detales ir pasakys kainą. Jei skuba, skambinkite arba rašykite.',
    next: 'Kas toliau',
  },
}
