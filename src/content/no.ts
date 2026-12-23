// Версия сайта: norsk (bokmål). Та же структура и факты, что в ua.ts, цены в EUR те же, что в sl.ts.
// Перевод сделан Claude, носитель языка его пока не читал. Ставки ориентировочные, Александр их поправит.
import type { LangContent } from './types'

export const no: LangContent = {
  ui: {
    skip: 'Til forespørselsskjemaet',
    menu: 'Meny',
    nav: { services: 'Tjenester', ukraine: 'Innen Ukraina', international: 'Internasjonalt', prices: 'Priser', contacts: 'Kontakt' },
    menuGroups: { special: 'Spesialkjøretøy', cargo: 'Gods og oppdrag', europe: 'Europa', overseas: 'Asia og USA' },
    cta: 'Få pris',
    ctaShort: 'Tilbud',
    call: 'Ring',
    write: 'Skriv',
    breadcrumbHome: 'Forside',
    city: 'Kyiv',
    location: 'Ukraina · Polen · Slovenia',
    from: 'fra',
    more: 'Mer',
    allServices: 'Alle tjenester',
    perKm: '€/km',
    orderVehicle: 'Send forespørsel',
    footerAbout:
      'Godstransport i Ukraina og til utlandet: fra varebil til semitrailer, spesialtransport, biltransport, kraner. Sjø- og flyfrakt fra Asia og USA.',
    footerNote: 'Prisene på nettstedet er veiledende. Den nøyaktige prisen får du av logistikeren vår etter forespørselen, og den skrives inn i transportoppdraget.',
    rights: 'Alle rettigheter forbeholdt.',
    notFound: {
      title: 'Fant ikke siden',
      text: 'Den kan være flyttet. Start på forsiden, eller send en transportforespørsel med en gang.',
    },
    routesHead: { route: 'Rute', km: 'Avstand', bus: 'Varebil opptil 2 t', fura: 'Semitrailer 22 t' },
    langSwitch: 'Språk på nettstedet',
    langNote: 'Våre medarbeidere snakker engelsk, spansk, ukrainsk og russisk.',
    prev: 'Tilbake',
    next: 'Neste',
    theme: 'Mørkt tema',
    units: { km: 'km', uah: '€' },
  },

  blocks: {
    truck: 'Få lastebilen til å kjøre',
    trustStrip: [
      { title: 'Fra varebil til maskinhenger', text: 'Kjøretøy etter vekt og volum' },
      { title: 'Ukraina, Europa, Asia, USA', text: 'Vei, sjø, fly' },
      { title: 'Prisen i oppdraget', text: 'Avtalt før lasting' },
      { title: 'Én logistiker', text: 'Fra forespørsel til lossing' },
    ],
    transport: {
      eyebrow: 'Kjøretøy',
      title: 'Riktig kjøretøy til godset ditt',
      sub: 'Typiske mål på lasterom. Til hvert oppdrag velger vi et kjøretøy med riktig nyttelast, volum og lastemåte.',
    },
    steps: {
      eyebrow: 'Slik jobber vi',
      title: 'Fire steg til levering',
      sub: 'Én logistiker følger transporten din fra første samtale til lossing.',
      items: [
        { title: 'Forespørsel', text: 'Fyll ut skjemaet, ring eller skriv: hvor fra, hvor til og hva vi skal kjøre.' },
        { title: 'Tilbud og oppdrag', text: 'Logistikeren velger kjøretøy og rute og gir deg prisen. Vilkårene skriver vi inn i transportoppdraget.' },
        { title: 'Lasting', text: 'Kjøretøyet kommer til lasting til avtalt tid. Sjåføren sørger for at godset er godt sikret.' },
        { title: 'Levering', text: 'Vi forteller deg jevnlig hvor godset er. Vi er alltid tilgjengelige for å løse force majeure og alle problemer raskt.' },
      ],
      note: 'Hele beløpet skal betales før lossingen starter. Medarbeideren vår kan be om forskudd for å reservere kjøretøyet.',
    },
    why: {
      eyebrow: 'Hvorfor oss',
      title: 'Godset ditt under kontroll',
      sub: 'Ingen tomme løfter: dette gjør vi faktisk for at transporten skal gå greit.',
      items: [
        { icon: 'check', title: 'Vi løser alle problemer', text: 'Med erfaringen vår løser vi det meste som skjer underveis: dokumenter, tillatelser, ventetid på grensen og i tollen.' },
        { icon: 'contract', title: 'Prisen endrer seg ikke underveis', text: 'Rute, frister og pris står i oppdraget allerede før lasting.' },
        { icon: 'chat', title: 'Logistikeren er alltid tilgjengelig', text: 'Telefon, Viber, Telegram, WhatsApp. Vi sier hvor kjøretøyet er og når det kommer fram.' },
        { icon: 'clock', title: 'Kjøretøy med en gang', text: 'Ved 95 % av samlastoppdragene er kjøretøyet på lastestedet innen 2 timer. Du kan ringe logistikeren når som helst: vi jobber døgnet rundt.' },
        { icon: 'shield', title: 'Forsikring av godset', text: 'Vi forsikrer godset mot skader gjennom pålitelige partnere, med dekning opptil 1 000 000 €.' },
        { icon: 'docs', title: 'Dokumenter for internasjonal transport', text: 'CMR, følgedokumenter og fortolling via tollagent på internasjonale ruter.' },
      ],
    },
    routes: {
      eyebrow: 'Veiledende priser',
      title: 'Populære ruter fra Kyiv',
      sub: 'Beregnet etter laveste pris for eget kjøretøy. Samlast blir billigere.',
      note: 'Veiledende beregning etter laveste pris. Vekt, volum, lasting og etterspørsel på ruten påvirker prisen. Nøyaktig beløp får du av logistikeren.',
      list: [
        { from: 'Kyiv', to: 'Lviv', km: 540 },
        { from: 'Kyiv', to: 'Odesa', km: 475 },
        { from: 'Kyiv', to: 'Dnipro', km: 480 },
        { from: 'Kyiv', to: 'Kharkiv', km: 480 },
        { from: 'Kyiv', to: 'Vinnytsia', km: 270 },
        { from: 'Kyiv', to: 'Rivne', km: 330 },
        { from: 'Kyiv', to: 'Tsjernivtsi', km: 530 },
        { from: 'Kyiv', to: 'Uzjhorod', km: 790 },
      ],
    },
    faq: { eyebrow: 'Spørsmål', title: 'Vanlige spørsmål' },
    clients: {
      eyebrow: 'Hvem vi kjører for',
      title: 'De stoler på oss med godset sitt',
      sub: 'Vi kjører for store selskaper, små bedrifter og privatpersoner. Til alt gods finner vi riktig kjøretøy og den beste ruten.',
      logosTitle: 'Blant kundene våre',
      items: [
        { icon: 'business', title: 'Små og mellomstore bedrifter', text: 'Faste leveranser, pallegods, utkjøring til kunder i hele Ukraina.' },
        { icon: 'store', title: 'Selvstendige og nettbutikker', text: 'Forsendelser fra Asia, USA og Europa, levering til lager eller rett til kjøperen.' },
        { icon: 'factory', title: 'Produsenter', text: 'Råvarer til fabrikken, ferdige varer til distributøren, utstyr.' },
        { icon: 'build', title: 'Byggefirmaer', text: 'Byggematerialer, maskiner på maskinhenger, kranbil og mobilkran til byggeplassen.' },
        { icon: 'agro', title: 'Landbruk', text: 'Landbruksmaskiner, korn, gjødsel, bulkgods med tippbil.' },
        { icon: 'home', title: 'Privatpersoner', text: 'Flytting, møbler og hvitevarer, biler fra Europa.' },
      ],
    },
    cta: {
      title: 'Vi beregner transporten av godset ditt',
      text: 'Legg igjen telefonnummer og rute. Logistikeren ringer deg, velger kjøretøy og gir deg prisen.',
      button: 'Få pris',
      or: 'eller skriv til oss',
      orMobile: 'Skriv til oss på',
    },
    related: 'Flere tjenester',
    cargoTitle: 'Hva vi kjører',
    pricesTitle: 'Priser',
  },

  home: {
    meta: {
      title: 'Godstransport Norge – Ukraina og Europa | GR Logistics',
      description:
        'Godstransport mellom Norge, Europa og Ukraina og i hele Ukraina: varebil, semitrailer, spesialtransport, biltransport. Sjø- og flyfrakt.',
    },
    eyebrow: 'Vei · Fly · Sjø',
    h1: 'Godstransport',
    h1Accent: 'i Ukraina og til utlandet',
    lead: 'Vi finner et kjøretøy til godset ditt og sender kjøretøyet til et hvilket som helst lastested innen 2 timer. Vi kjører i hele Ukraina og Europa, frakter med skip og fly fra Asia og USA og ordner fortollingen.',
    bullets: ['Varebil fra 1,2 €/km, semitrailer fra 1,5 €/km i Europa', 'Eget kjøretøy eller samlast i din retning', 'Logistiker tilgjengelig døgnet rundt', 'Vilkårene skrevet i oppdraget'],
    faq: [
      {
        q: 'Hvordan får jeg vite transportprisen?',
        a: 'Fyll ut skjemaet eller ring. Logistikeren sjekker rute, vekt og volum, velger kjøretøy og gir deg prisen. Når du har godkjent, signerer vi transportoppdraget og reserverer kjøretøyet til din dato.',
      },
      {
        q: 'Hva består prisen av?',
        a: 'Grunnlaget er avstanden og typen kjøretøy. Vekt og volum, særtrekk ved godset (skjørt, overdimensjonert), antall lastesteder, bærere og etterspørsel på ruten teller også: en tur uten returlast koster mer.',
      },
      {
        q: 'Hvordan kan jeg frakte billigere?',
        a: 'Hvis godset bare tar en del av kjøretøyet, lønner det seg med samlast: du betaler bare for din plass. Til gjengjeld må du tilpasse deg datoen for hovedturen.',
      },
      {
        q: 'Hvem har ansvar for godset underveis?',
        a: 'Ifølge oppdraget har transportøren ansvaret. Ved lasting kontrollerer sjåføren tilstand og sikring. På internasjonale turer gjelder CMR-forsikring, utvidet forsikring kan ordnes på forespørsel.',
      },
      {
        q: 'Hvordan betaler jeg?',
        a: 'Betalingsmåten står i transportoppdraget. Hele beløpet skal betales før lossingen starter. Medarbeideren vår kan be om forskudd for å reservere kjøretøyet.',
      },
      {
        q: 'Kan jeg bestille bærere også?',
        a: 'Ja. Vi skaffer folk til lasting og lossing, og ved flytting også til å demontere møbler og pakke.',
      },
      {
        q: 'Kan jeg kjøre med godset?',
        a: 'Ja, i varebiler og lastebiler er det som regel plass til en passasjer. Skriv det i forespørselen, så velger vi riktig kjøretøy.',
      },
      {
        q: 'Kjører dere også utenfor Ukraina?',
        a: 'Ja. Vi kjører fra Ukraina til europeiske land og tilbake, innad i Europa, og frakter gods fra Asia og USA med skip og fly.',
      },
    ],
  },

  vehicles: [
    {
      id: 'bus',
      name: 'Varebil',
      use: 'Flytting, møbler, hvitevarer, små partier',
      specs: [
        { label: 'Nyttelast', value: '1–2 t' },
        { label: 'Volum', value: 'opptil 20 m³' },
        { label: 'Lasterom, L×B×H', value: 'opptil 4,8×2,2×2,2 m' },
        { label: 'Paller', value: 'opptil 8–10' },
      ],
      price: 'fra 1,3 €/km',
    },
    {
      id: 't5',
      name: 'Lastebil 5 t',
      use: 'Kommersielt gods, paller, kontorflytting',
      specs: [
        { label: 'Nyttelast', value: 'opptil 5 t' },
        { label: 'Volum', value: 'opptil 36–45 m³' },
        { label: 'Lasterom, L×B×H', value: 'opptil 7,2×2,45×2,5 m' },
        { label: 'Paller', value: 'opptil 15–18' },
      ],
      price: 'fra 1,7 €/km',
    },
    {
      id: 't10',
      name: 'Lastebil 10 t',
      use: 'Byggematerialer, utstyr, større partier',
      specs: [
        { label: 'Nyttelast', value: 'opptil 10 t' },
        { label: 'Volum', value: 'opptil 50 m³' },
        { label: 'Lasterom, L×B×H', value: 'opptil 9×2,45×2,7 m' },
        { label: 'Paller', value: 'opptil 22' },
      ],
      price: 'fra 2,1 €/km',
    },
    {
      id: 'fura',
      name: 'Semitrailer (kapell)',
      use: 'Hele lass i Ukraina og til Europa',
      specs: [
        { label: 'Nyttelast', value: 'opptil 22 t' },
        { label: 'Volum', value: '86–92 m³' },
        { label: 'Lasterom, L×B×H', value: '13,6×2,45×2,7 m' },
        { label: 'Paller', value: 'opptil 33–34' },
      ],
      price: 'fra 1,5 €/km',
    },
    {
      id: 'coupler',
      name: 'Lastebil med henger (tandem)',
      use: 'Lett og plasskrevende gods, når kubikkmeterne teller',
      specs: [
        { label: 'Nyttelast', value: 'opptil 22 t' },
        { label: 'Volum', value: '110–120 m³' },
        { label: 'Lasterom', value: '2 × 7,7 m' },
        { label: 'Paller', value: 'opptil 36–38' },
      ],
      price: 'fra 1,7 €/km',
    },
    {
      id: 'carrier',
      name: 'Biltransporter',
      use: 'Nye og brukte biler, flere per tur',
      specs: [
        { label: 'Kapasitet', value: 'opptil 8 personbiler' },
        { label: 'Varianter', value: 'bergingsbil, åpen, lukket' },
        { label: 'Også', value: 'motorsykler, kolliderte biler' },
      ],
      price: 'fra 0,9 €/km',
    },
    {
      id: 'lowbed',
      name: 'Maskinhenger',
      use: 'Anleggs- og landbruksmaskiner, overdimensjonert gods',
      specs: [
        { label: 'Nyttelast', value: 'opptil 400 t' },
        { label: 'Plan', value: 'lavt, uttrekkbart' },
        { label: 'Tillatelser', value: 'ordner vi for ruten' },
      ],
      price: 'fra 2,1 €/km',
    },
    {
      id: 'manipulator',
      name: 'Kranbil',
      use: 'Lasting uten mobilkran: blokker, kiosker, utstyr',
      specs: [
        { label: 'Plan', value: '6–8 m' },
        { label: 'Kran', value: '3 til 7 t' },
        { label: 'Transport', value: 'opptil 10 t' },
      ],
      price: 'fra 2,1 €/km',
    },
    {
      id: 'reefer',
      name: 'Kjølebil',
      use: 'Mat, medisiner, blomster i riktig temperatur',
      specs: [
        { label: 'Nyttelast', value: '1,5 til 22 t' },
        { label: 'Temperatur', value: 'fra −20 til +20 °C' },
        { label: 'Paller', value: 'opptil 33' },
      ],
      price: 'fra 1,7 €/km',
    },
    {
      id: 'tipper',
      name: 'Tippbil / kornbil',
      use: 'Sand, grus, jord, korn, gjødsel',
      specs: [
        { label: 'Volum', value: '20–60 m³' },
        { label: 'Nyttelast', value: 'opptil 25–40 t' },
        { label: 'Lossing', value: 'ved tipping' },
      ],
      price: 'fra 2,1 €/km',
    },
    {
      id: 'tanker',
      name: 'Tankbil',
      use: 'Flytende næringsmidler og tekniske væsker, olje, drivstoff',
      specs: [
        { label: 'Volum', value: '20–40 m³' },
        { label: 'Typer', value: 'næringsmidler, kjemi, drivstoff' },
      ],
      price: 'fra 2,1 €/km',
    },
    {
      id: 'crane',
      name: 'Mobilkran',
      use: 'Løft og montering av tunge laster på stedet',
      specs: [
        { label: 'Kranens løftekapasitet', value: '25–50 t' },
        { label: 'Betaling', value: 'per time, minstetid' },
      ],
      price: 'på forespørsel',
    },
  ],

  hubs: [
    {
      slug: 'ukraine',
      meta: {
        title: 'Godstransport i Ukraina',
        description:
          'Transport mellom byer i Ukraina: varebil opptil 2 t, lastebil 5–10 t, semitrailer 22 t, spesialtransport. Fra 1,3 €/km, eget eller samlast.',
      },
      h1: 'Godstransport i Ukraina',
      lead: 'Vi kjører mellom alle byer og landsbyer i Ukraina: fra noen få esker som samlast til fullt lass på semitrailer eller overdimensjonert gods på maskinhenger.',
      bullets: ['Varebil, lastebil 5–10 t, semitrailer 22 t', 'Eget kjøretøy eller samlast', 'Bærere ved behov'],
      sections: [
        {
          title: 'Hva vi gjør',
          items: [
            'Transport mellom byer: Kyiv, Lviv, Odesa, Dnipro, Kharkiv, Vinnytsia, Uzjhorod og alle andre steder',
            'Komplett flytting av boliger og kontorer',
            'Kommersielt gods: paller, utstyr, byggematerialer',
            'Samlast for små partier',
            'Overdimensjonert gods, maskiner, biltransportere, kranbiler, mobilkraner',
            'Kjølebiler, tippbiler og kornbiler, tankbiler',
          ],
        },
        {
          title: 'Slik beregner vi prisen',
          text: 'Prisen avhenger av type kjøretøy og avstand. Vekt og volum, antall lastesteder, behov for bærere og etterspørsel på ruten påvirker også summen. Fra-prisene på nettstedet er veiledende, den nøyaktige prisen får du av logistikeren etter forespørselen.',
        },
      ],
      faq: [
        {
          q: 'Hva koster en transport i Ukraina?',
          a: 'En egen varebil opptil 2 t koster fra 1,3 €/km, en lastebil på 5 t fra 1,7, en på 10 t fra 2,1, en semitrailer på 22 t fra 1,5 €/km. Nøyaktig pris avhenger av gods og rute.',
        },
        {
          q: 'Hvor raskt kan et kjøretøy komme?',
          a: 'Det avhenger av ledige kjøretøy i området. Ofte finner vi et til samme eller neste dag; for en fast dato er det bedre å reservere på forhånd.',
        },
        {
          q: 'Kjører dere også til små steder og landsbyer?',
          a: 'Ja, laste- og losseadressen kan være hvor som helst, unntatt i områder med aktive kamper.',
        },
        {
          q: 'Kan en ledsager kjøre med godset?',
          a: 'Ja, i varebiler og lastebiler er det som regel plass til en ledsager. Skriv det i forespørselen.',
        },
      ],
    },
    {
      slug: 'international',
      meta: {
        title: 'Internasjonal transport: Ukraina – Europa, Asia, USA',
        description:
          'Transport fra Norge og Europa til Ukraina og tilbake, turer i Europa, import fra Asia og USA med skip og fly. Eget kjøretøy, samlast, containere.',
      },
      h1: 'Internasjonal godstransport',
      lead: 'Vi kjører gods fra Ukraina til Europa og tilbake, innad i Europa, og ordner levering av varer fra Asia og USA med skip eller fly.',
      bullets: ['Ukraina ↔ Europa, turer innen EU', 'Import fra Asia og USA: sjø, fly', 'Dokumenter og fortolling'],
      sections: [
        {
          title: 'Land',
          text: 'Norge, Sverige, Finland, Polen, Tyskland, Tsjekkia, Slovakia, Ungarn, Romania, Bulgaria, Østerrike, Slovenia, Kroatia, Italia, Frankrike, Spania, Nederland, Belgia, Baltikum og andre. For hver rute velger vi kjøretøy og transportmåte.',
        },
        {
          title: 'Fra dør til dør',
          items: [
            'Kjøretøy etter vekt, volum og type gods',
            'Lasting på avsenderens adresse',
            'CMR og følgedokumenter, fortolling via tollagent',
            'Levering helt til mottakerens dør',
          ],
        },
      ],
      faq: [
        {
          q: 'Hvordan beregnes prisen på en internasjonal transport?',
          a: 'På vei per kilometer eller fast pris for ruten: varebil opptil 2 t cirka 1,2 €/km, semitrailer 22 t 1,5 €/km, en pall som samlast fra 0,4 €/km. Med skip og fly per kubikkmeter eller kilo.',
        },
        {
          q: 'Hvem tar seg av tollen?',
          a: 'Fortollingen går via en tollagent som er vår partner. Fra deg trenger vi faktura, pakkliste og andre dokumenter for varene.',
        },
        {
          q: 'Kan jeg sende et lite parti?',
          a: 'Ja, uansett vekt som samlast. Fra Kina i samlastcontainer eller med fly.',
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
        title: 'Varebil opptil 2 t i Ukraina fra 1,3 €/km',
        description:
          'Varebil opptil 2 t og 20 m³ til flytting, møbler og små partier. Eget kjøretøy eller samlast, mulighet til å kjøre med, bærere.',
      },
      card: { icon: 'bus', title: 'Varebil opptil 2 t', text: 'Flytting, møbler, hvitevarer, små partier', price: 'fra 1,3 €/km' },
      h1: 'Transport med varebil opptil 2 tonn',
      lead: 'Varebil av typen Sprinter, Crafter eller Master: romslig, rask og rimelig for små lass i hele Ukraina.',
      bullets: ['Opptil 2 t og opptil 20 m³', 'Du kan kjøre med', 'Bærere ved behov'],
      priceFrom: 'fra 1,3 €/km',
      intro: {
        title: 'Varebil til små lass',
        paragraphs: [
          'For gods opptil 2 tonn er varebilen det vanligste valget. Den er rask på veien, kommer lett inn i gårdsrom og fram til inngangen, og 20 m³ holder til en leilighetsflytting eller et vareparti til en butikk.',
          'Kjøretøyet kommer til adressen din, sjåføren sikrer godset med stropper og kjører rett til målet uten omlasting. Ved behov sitter en ledsager i førerhuset, og bærere kommer til lastingen.',
        ],
      },
      cargo: {
        title: 'Hva vi kjører med varebil',
        items: ['Eiendeler og møbler ved flytting', 'Hvitevarer', 'Esker, pakker', 'Varer på 1–8 paller', 'Reservedeler', 'Butikk- eller kontorinnredning'],
      },
      sections: [
        {
          title: 'Når en varebil er nok',
          text: 'En varebil passer til en ett- eller toroms leilighet, et lite kontor eller et parti opptil 2 tonn. Tar godset under halve plassen, foreslår vi samlast, som er billigere.',
        },
        {
          title: 'Hva prisen omfatter',
          items: ['Oppmøte på adressen din', 'Stropper til å sikre godset', 'Plass til en ledsager', 'Ekstra lastested etter avtale'],
        },
      ],
      prices: {
        title: 'Priser for varebil',
        rows: [
          { label: 'Egen varebil opptil 2 t', value: 'fra 1,3 €/km' },
          { label: 'Eiendeler og møbler (flytting)', value: 'fra 1,3 €/km' },
          { label: 'Samlast', value: 'fra 0,4 €/km' },
          { label: 'Bærer', value: 'fra 6 €/time', note: 'minst 2 timer' },
        ],
        note: 'Prisene er veiledende. Den nøyaktige prisen får du av logistikeren etter forespørselen.',
      },
      vehicles: ['bus', 't5'],
      faq: [
        {
          q: 'Hvor mye får plass i en varebil?',
          a: 'Et lasterom på opptil 20 m³ tilsvarer omtrent innholdet i en ettroms: skap, sofa, seng, kjøleskap, vaskemaskin og 15–20 esker.',
        },
        {
          q: 'Kan jeg kjøre med godset?',
          a: 'Ja, i førerhuset er det som regel én eller to passasjerplasser. Skriv det i forespørselen.',
        },
        {
          q: 'Hjelper sjåføren med lastingen?',
          a: 'Sjåføren sikrer godset i lasterommet. Til bæring er det bedre å bestille bærere: vi skaffer dem til både lasting og lossing.',
        },
      ],
    },
    {
      slug: 'trucks',
      group: 'ukraine',
      meta: {
        title: 'Transport med lastebil 5 og 10 t i Ukraina fra 1,7 €/km',
        description:
          'Lastebiler på 5 t og 10 t til kommersielt gods, paller, utstyr og byggematerialer. Kapell, isolert skap, bakløfter. Fra 1,7 €/km.',
      },
      card: { icon: 'truck', title: 'Lastebiler 5–10 t', text: 'Kommersielt gods, paller, utstyr', price: 'fra 1,7 €/km' },
      h1: 'Transport med lastebil på 5 og 10 tonn',
      lead: 'Mellomstore lastebiler til bedrifter: varepartier, paller, utstyr, byggematerialer. Påbygget velger vi etter gods og lastemåte.',
      bullets: ['Opptil 10 t og opptil 50 m³', 'Kapell, isolert skap, bakløfter', 'Lasting ovenfra, fra siden, bakfra'],
      priceFrom: 'fra 1,7 €/km',
      intro: {
        title: 'Lastebiler til bedrifter',
        paragraphs: [
          'Lastebiler på 5 og 10 tonn dekker de fleste behov i en bedrift: påfyll av lager, levering til kunder, transport av utstyr og byggematerialer. I pris og kapasitet ligger de mellom varebil og semitrailer.',
          'Påbygget velger vi etter godset: kapell hvis det lastes fra siden eller ovenfra, lukket skap til varer som ikke tåler støv, isolert eller kjølt til mat, bakløfter hvis det ikke finnes truck på stedet.',
        ],
      },
      cargo: {
        title: 'Hva vi kjører',
        items: ['Varer på pall', 'Byggematerialer', 'Utstyr og verktøymaskiner', 'Generatorer', 'Kabel og stålprodukter', 'Møbler og hvitevarer i større mengder', 'Varer i esker, sekker, storsekker', 'Landbruksprodukter'],
      },
      sections: [
        {
          title: 'Påbygg',
          items: ['Kapell: allsidig, åpnes helt', 'Lukket metallskap', 'Isolert og kjølt til mat', 'Bakløfter til lasting uten truck'],
        },
        {
          title: 'Til bedrifter',
          text: 'Vi tar faste leveranser til lagre og butikker, transport fra produsent til kunde og flytting av kontorer og lagre. Vilkår og betalingsmåte står i avtalen.',
        },
      ],
      prices: {
        title: 'Priser for lastebil',
        rows: [
          { label: 'Lastebil opptil 5 t', value: 'fra 1,7 €/km' },
          { label: 'Lastebil opptil 10 t', value: 'fra 2,1 €/km' },
          { label: 'Samlast', value: 'etter avtale' },
        ],
        note: 'Prisene er veiledende. Prisen avhenger av vekt, volum, påbygg og rute.',
      },
      vehicles: ['t5', 't10'],
      faq: [
        {
          q: 'Hvilken lastebil trenger jeg: 5 eller 10 tonn?',
          a: 'Gå ut fra vekt og antall paller: opptil 15–18 paller og 5 t femtonneren, opptil 22 paller og 10 t titonneren. Logistikeren gir deg råd ut fra opplysningene om godset.',
        },
        {
          q: 'Har dere kjøretøy med bakløfter?',
          a: 'Ja, hvis det ikke finnes truck på stedet, finner vi en lastebil med bakløfter. Skriv det i forespørselen.',
        },
        {
          q: 'Kan dere kjøre mat?',
          a: 'Ja, til mat velger vi et isolert eller kjølt kjøretøy med riktig temperatur.',
        },
      ],
    },
    {
      slug: 'fura',
      group: 'ukraine',
      meta: {
        title: 'Semitrailer 22 t: hele lass i Ukraina fra 1,5 €/km',
        description:
          'Semitrailer 22 t, 86–92 m³, 33 paller, og tandem opptil 120 m³. Hele lass i Ukraina og til Europa. Fra 1,5 €/km.',
      },
      card: { icon: 'trailer', title: 'Semitrailer 22 t og tandem', text: 'Hele lass, opptil 34 paller', price: 'fra 1,5 €/km' },
      h1: 'Hele lass med semitrailer, 22 tonn',
      lead: 'Kapelltrailere og tandem til store partier: opptil 22 tonn, opptil 34 paller eller opptil 120 m³ lett og plasskrevende gods.',
      bullets: ['Opptil 22 t, 86–120 m³', 'Opptil 33–38 paller', 'Kapellet åpnes helt'],
      priceFrom: 'fra 1,5 €/km',
      intro: {
        title: 'Et helt lass i ett kjøretøy',
        paragraphs: [
          'Semitrailer er den billigste måten å kjøre et stort parti på: per tonn eller pall betaler du mindre enn med en mindre lastebil.',
          'Med semitrailer kjører vi i hele Ukraina og til europeiske land. Til lett, men plasskrevende gods tilbyr vi tandem opptil 120 m³, til mat kjølebiler.',
        ],
      },
      cargo: {
        title: 'Hva vi kjører med semitrailer',
        items: ['Varer på pall', 'Byggematerialer', 'Stålkonstruksjoner', 'Emballasje', 'Møbler', 'Korn i storsekk', 'Mat (kjølt)', 'Lett og plasskrevende gods (tandem)'],
      },
      sections: [
        {
          title: 'Semitrailer eller tandem',
          text: 'En standard semitrailer er 13,6 m lang og rommer 86–92 m³. Er godset lett, men plasskrevende, lønner tandem seg: to lasterom på 7,7 m gir opptil 120 m³.',
        },
        {
          title: 'Lastemåter',
          items: ['Bakfra, fra rampe', 'Fra siden, med åpent kapell', 'Ovenfra, uten stolper og tverrbjelker', 'Flere laste- eller lossesteder'],
        },
      ],
      prices: {
        title: 'Priser for semitrailer',
        rows: [
          { label: 'Semitrailer 22 t (kapell)', value: 'fra 1,5 €/km' },
          { label: 'Tandem opptil 120 m³', value: 'fra 1,7 €/km' },
          { label: 'Semitrailer i Europa', value: 'fra 1,5 €/km' },
        ],
        note: 'Prisene er veiledende. Prisen avhenger av rute, sesong og returlast.',
      },
      vehicles: ['fura', 'coupler'],
      faq: [
        {
          q: 'Hvor mange paller får plass i en semitrailer?',
          a: 'I en standard semitrailer på 13,6 m er det plass til 33–34 europaller, i en tandem opptil 36–38.',
        },
        {
          q: 'Kan jeg laste ett sted og losse flere steder?',
          a: 'Ja, en rute med flere stopp avtaler vi på forhånd og regner inn i prisen.',
        },
        {
          q: 'Kjører dere semitrailer til utlandet?',
          a: 'Ja, vi kjører til europeiske land og tilbake. Veiledende pris er 1,5 €/km.',
        },
      ],
    },
    {
      slug: 'negabaryt',
      group: 'ukraine',
      meta: {
        title: 'Spesialtransport med maskinhenger fra 2,1 €/km',
        description:
          'Overdimensjonert og tungt gods opptil 400 t: anleggs- og landbruksmaskiner, utstyr, modulbygg. Maskinhengere, tillatelser, ruteplan.',
      },
      card: { icon: 'oversized', title: 'Spesialtransport', text: 'Maskiner og utstyr opptil 400 t', price: 'fra 2,1 €/km' },
      h1: 'Transport av overdimensjonert gods',
      lead: 'På maskinhengere og plan kjører vi det som ikke får plass i et vanlig kjøretøy: maskiner, utstyr, konstruksjoner, vindturbinblader og transformatorer. I Ukraina og til utlandet. Vi ordner tillatelser og planlegger ruten.',
      bullets: ['Opptil 400 t', 'Maskinhengere og uttrekkbare hengere', 'Tillatelser og rute til godset ditt', 'I Ukraina og til utlandet'],
      priceFrom: 'fra 2,1 €/km',
      cargo: {
        title: 'Hva vi kjører',
        items: ['Gravemaskiner, lastere, bulldosere', 'Traktorer og skurtreskere', 'Veimaskiner', 'Industriutstyr og produksjonslinjer', 'Stålkonstruksjoner, tanker', 'Kiosker, brakker, modulbygg', 'Betongelementer, plater', 'Vindturbinblader', 'Transformatorer og energiutstyr'],
      },
      sections: [
        {
          title: 'Slik foregår det',
          items: [
            'Du sender mål, vekt og bilder av godset',
            'Vi velger maskinhenger eller plan',
            'Vi planlegger ruten etter bruer, ledninger og begrensninger',
            'Vi ordner tillatelser til transporten',
            'Ved behov ordner vi følgebil og kran til lastingen',
          ],
        },
      ],
      prices: {
        title: 'Priser for spesialtransport',
        rows: [
          { label: 'Maskinhenger i Ukraina', value: 'fra 2,1 €/km' },
          { label: 'Tillatelser og følgebil', value: 'beregnes separat' },
        ],
        note: 'Vi beregner hver transport for seg: prisen avhenger av mål, vekt og rute.',
      },
      vehicles: ['lowbed', 'manipulator', 'crane'],
      faq: [
        {
          q: 'Hva er overdimensjonert gods?',
          a: 'Gods som er bredere enn 2,6 m, med kjøretøyet høyere enn 4 m, lengre enn 22 m eller tyngre enn tillatt akseltrykk. Det krever tillatelser og en godkjent rute.',
        },
        {
          q: 'Hvor lang tid tar tillatelsene?',
          a: 'Det avhenger av mål og rute. Ta derfor kontakt i god tid.',
        },
        {
          q: 'Kan dere hente maskiner i Europa?',
          a: 'Ja, med maskinhenger kjører vi fra Norge, Polen, Tyskland og andre land til Ukraina.',
        },
      ],
    },
    {
      slug: 'avtovoz',
      group: 'ukraine',
      meta: {
        title: 'Biltransport til Ukraina og i Ukraina',
        description:
          'Biltransport med transporter og bergingsbil i Ukraina og fra Europa: personbiler, motorsykler, elbiler, kolliderte biler. Åpen og lukket.',
      },
      card: { icon: 'car', title: 'Biltransporter', text: 'Biler i Ukraina og fra Europa', price: 'fra 0,9 €/km' },
      h1: 'Biltransport',
      lead: 'Én bil kjører vi på bergingsbil, flere på biltransporter: i Ukraina, fra Europa til Ukraina og tilbake.',
      bullets: ['Bergingsbil til 1–2 biler, transporter opptil 8', 'Åpne og lukkede biltransportere', 'Kolliderte biler og biler som ikke går'],
      priceFrom: 'fra 0,9 €/km',
      cargo: {
        title: 'Hva vi kjører',
        items: ['Personbiler', 'SUV-er og flerbruksbiler', 'Elbiler', 'Motorsykler og firhjulinger', 'Kolliderte biler', 'Nye biler fra forhandlere'],
      },
      sections: [
        {
          title: 'Varianter',
          items: ['Bergingsbil til én eller to biler: raskt, uten å vente på fullt lass', 'Transporter opptil 8 biler: billigere per bil', 'Lukket transport til dyre biler og veteranbiler'],
        },
        {
          title: 'Fra Europa',
          text: 'Vi henter biler fra Norge, Litauen, Polen, Tyskland og andre land: fra auksjon, forhandler eller privatperson. Vi hjelper med dokumentene til grensen.',
        },
      ],
      prices: {
        title: 'Priser for biltransport',
        rows: [
          { label: 'Innen Ukraina', value: 'fra 0,9 €/km' },
          { label: 'Fra Litauen til Ukraina', value: 'fra 850 €' },
        ],
        note: 'Prisen avhenger av modell, vekt, rute og antall biler.',
      },
      vehicles: ['carrier'],
      faq: [
        {
          q: 'Kjører dere en bil som ikke går?',
          a: 'Ja, vi laster den med vinsj. Beskriv bilens tilstand i forespørselen.',
        },
        {
          q: 'Er bilen forsikret underveis?',
          a: 'Ifølge avtalen har transportøren ansvaret for bilen. Ekstra forsikring kan ordnes på forespørsel.',
        },
      ],
    },
    {
      slug: 'manipulator',
      group: 'ukraine',
      meta: {
        title: 'Kranbil i Kyiv og hele Ukraina',
        description:
          'Lastebil med plan på 6–8 m og kran opptil 7 t: lasting og transport av blokker, kiosker, utstyr og byggematerialer uten egen kran.',
      },
      card: { icon: 'manipulator', title: 'Kranbil', text: 'Laster og kjører selv', price: 'fra 2,1 €/km' },
      h1: 'Kranbil',
      lead: 'En lastebil med egen kran laster, kjører og losser godset selv, også der det ikke finnes truck eller mobilkran.',
      bullets: ['Plan 6–8 m', 'Kran 3 til 7 t', 'Kyiv, omegn og hele Ukraina'],
      priceFrom: 'fra 2,1 €/km',
      cargo: {
        title: 'Hva vi kjører',
        items: ['Byggematerialer på pall', 'Betongringer, blokker, plater', 'Kiosker, byggebrakker', 'Generatorer, utstyr', 'Containere', 'Safer og tunge gjenstander'],
      },
      sections: [
        {
          title: 'Hvorfor kranbil',
          text: 'Du trenger ikke å bestille kran og lastebil hver for seg: ett kjøretøy gjør alt. På små byggeplasser sparer det tid og penger.',
        },
      ],
      prices: {
        title: 'Priser',
        rows: [
          { label: 'Kranbil (transport)', value: 'fra 2,1 €/km' },
          { label: 'Arbeid i byen', value: 'per time, på forespørsel' },
        ],
        note: 'Prisen avhenger av kranens kapasitet, arbeidstid og avstand.',
      },
      vehicles: ['manipulator', 'crane'],
      faq: [
        {
          q: 'Hvor mye løfter kranen?',
          a: 'Det avhenger av kranen og rekkevidden: rett ved bilen opptil 7 t, med armen ute mye mindre. Si oss vekten og avstanden fra bilen til plassen, så velger vi riktig kjøretøy.',
        },
      ],
    },
    {
      slug: 'avtokran',
      group: 'ukraine',
      meta: {
        title: 'Leie av mobilkran 25–50 t i Kyiv og omegn',
        description:
          'Mobilkran til montering, lasting og løft av tunge laster. Kapasitet 25–50 t, betaling per time, kan kombineres med maskinhenger.',
      },
      card: { icon: 'crane', title: 'Mobilkran', text: 'Løft og montering opptil 50 t', price: 'på forespørsel' },
      h1: 'Leie av mobilkran',
      lead: 'Mobilkran med 25–50 tonns kapasitet til lasting, lossing og montering. Kan kombineres med maskinhenger eller semitrailer til transporten.',
      bullets: ['25–50 t', 'Betaling per time', 'Sammen med transport'],
      cargo: {
        title: 'Hva den brukes til',
        items: ['Lasting av maskiner på maskinhenger', 'Montering av stålkonstruksjoner', 'Plassering av utstyr', 'Lossing av byggematerialer', 'Montering av modulbygg'],
      },
      sections: [
        {
          title: 'Hva vi trenger til tilbudet',
          items: ['Lastens vekt og mål', 'Avstand fra kranen til monteringsstedet', 'Adresse og adkomst', 'Beregnet arbeidstid'],
        },
      ],
      vehicles: ['crane', 'lowbed'],
      faq: [
        {
          q: 'Hvordan beregnes mobilkranen?',
          a: 'Per time, med en minstetid. Oppmøte utenfor byen beregnes separat.',
        },
      ],
    },
    {
      slug: 'pereizd',
      group: 'ukraine',
      meta: {
        title: 'Flytting i Ukraina og til Europa',
        description:
          'Komplett flytting: varebil 15–20 m³, bærere fra 6 €/time, pakking, til en annen by eller utlandet. Eget kjøretøy fra 1,3 €/km.',
      },
      card: { icon: 'moving', title: 'Flytting', text: 'Bolig, kontor, annen by eller utlandet', price: 'fra 1,3 €/km' },
      h1: 'Flytting av boliger og kontorer',
      lead: 'Vi kjører eiendeler, møbler og hvitevarer til en annen by eller et annet land. Ved ønske bærere, pakking og demontering av møbler.',
      bullets: ['Eget kjøretøy fra 1,3 €/km', 'Bærere fra 6 €/time', 'I Ukraina og til Europa'],
      priceFrom: 'fra 1,3 €/km',
      intro: {
        title: 'Flytting uten bekymringer',
        paragraphs: [
          'Å flytte til en annen by er mer enn bare et kjøretøy. Møblene må demonteres, tingene pakkes, alt bæres ut og like forsiktig bæres inn på det nye stedet. Vi gjør så mye du vil: fra bare kjøretøyet til komplett flytting.',
          'Kjøretøyet velger vi etter mengden: til en ettroms holder en varebil på 15–20 m³, til mer trengs en lastebil. Du kan kjøre med tingene dine eller overlate alt til oss.',
        ],
      },
      cargo: {
        title: 'Hva vi flytter',
        items: ['Møbler', 'Hvitevarer', 'Personlige eiendeler i esker', 'Kontormøbler og teknikk', 'Dokumenter og arkiver', 'Stueplanter'],
      },
      sections: [
        {
          title: 'Komplett flytting',
          items: ['Kjøretøy etter mengden', 'Folk til lasting og lossing', 'Demontering og montering av møbler', 'Pakkemateriale', 'Bæring opp i etasjen'],
        },
        {
          title: 'Flytting til utlandet',
          text: 'Vi kjører eiendeler til Norge, Polen, Tyskland, Tsjekkia, Slovenia og andre europeiske land og hjelper med dokumentene til grensen. Prisen beregner vi i hvert tilfelle: etter land, volum og måte, eget kjøretøy eller samlast.',
        },
      ],
      prices: {
        title: 'Priser for flytting',
        rows: [
          { label: 'Eget kjøretøy 15–20 m³', value: 'fra 1,3 €/km' },
          { label: 'Samlast', value: 'fra 0,4 €/km' },
          { label: 'Bærer', value: 'fra 6 €/time', note: 'minst 2 timer' },
          { label: 'Flytting til Europa', value: 'fra 0,3 €/km' },
        ],
        note: 'Prisene er veiledende. Den nøyaktige prisen gir vi når vi vet volumet.',
      },
      vehicles: ['bus', 't5'],
      faq: [
        {
          q: 'Hvordan vet jeg hvilket kjøretøy jeg trenger?',
          a: 'Skriv opp de store tingene (skap, sofa, hvitevarer) og omtrent antall esker, eller send bilder i en meldingsapp. Logistikeren velger riktig kjøretøy.',
        },
        {
          q: 'Kan man flytte billigere?',
          a: 'Ja, som samlast: du betaler bare for plassen tingene tar. Datoen avhenger da av hovedturen.',
        },
        {
          q: 'Kan et kjæledyr være med?',
          a: 'Avtal det med logistikeren: i noen kjøretøy går det med en ledsager.',
        },
      ],
    },
    {
      slug: 'zbirni',
      group: 'ukraine',
      meta: {
        title: 'Samlast i Ukraina og til Europa',
        description:
          'Samlast til små partier: du betaler bare for din plass. I Ukraina fra 0,4 €/km, til Europa fra 0,4 €/km per pall.',
      },
      card: { icon: 'groupage', title: 'Samlast', text: 'Du betaler bare for din plass', price: 'fra 0,4 €/km' },
      h1: 'Transport som samlast',
      lead: 'Et lite parti trenger ikke eget kjøretøy. Vi legger godset ditt til en tur i samme retning, og du betaler bare for plassen det tar.',
      bullets: ['Ingen minstevekt', 'I Ukraina og til Europa', 'Billigere enn eget kjøretøy'],
      priceFrom: 'fra 0,4 €/km',
      sections: [
        {
          title: 'Hvem det passer for',
          items: ['Noen få paller eller esker', 'Liten flytting', 'Faste små leveranser', 'Når datoen ikke haster'],
        },
        {
          title: 'Dette bør du tenke på',
          text: 'Samlast er billigere, men lastedatoen avhenger av hovedturen. Må godset fram en bestemt dag, er eget kjøretøy bedre.',
        },
      ],
      prices: {
        title: 'Priser for samlast',
        rows: [
          { label: 'Samlast i Ukraina', value: 'fra 0,4 €/km' },
          { label: 'Pall opptil 300 kg til Europa', value: 'fra 0,4 €/km' },
        ],
        note: 'Prisene er veiledende og avhenger av rute og volum.',
      },
      vehicles: ['bus', 'fura'],
      faq: [
        {
          q: 'Hvor mye billigere er samlast?',
          a: 'Det avhenger av volum og rute. Jo mindre plass godset tar, desto mer sparer du sammenlignet med eget kjøretøy.',
        },
      ],
    },
    {
      slug: 'palety',
      group: 'ukraine',
      meta: {
        title: 'Palletransport i Ukraina: 1 til 34 paller',
        description:
          'Transport av varer på pall: varebil opptil 8–10 paller, lastebil opptil 22, semitrailer opptil 34. Kapell, isolert, bakløfter, sidelasting.',
      },
      card: { icon: 'pallet', title: 'Paller', text: '1 til 34 paller per tur', price: 'fra 1,3 €/km' },
      h1: 'Palletransport',
      lead: 'Fra én pall som samlast til full semitrailer med 34 paller. Kjøretøyet velger vi etter antall paller, vekt og lastemåte.',
      bullets: ['1–34 paller', 'Bakløfter og kapell som åpnes', 'Isolert skap til mat'],
      priceFrom: 'fra 1,3 €/km',
      cargo: {
        title: 'Hva vi kjører på pall',
        items: ['Mat og drikke', 'Byggematerialer', 'Hvitevarer', 'Varer til butikkjeder', 'Elektromateriell, kabel', 'Råvarer og ferdige varer'],
      },
      sections: [
        {
          title: 'Hvor mange paller får plass',
          items: ['Varebil: opptil 8–10 paller', 'Lastebil 5 t: opptil 15–18 paller', 'Lastebil 10 t: opptil 22 paller', 'Semitrailer: opptil 33–34 paller'],
        },
      ],
      vehicles: ['bus', 't5', 't10', 'fura'],
      faq: [
        {
          q: 'Kan jeg sende én pall?',
          a: 'Ja, som samlast med et kjøretøy som kjører i din retning.',
        },
      ],
    },

    {
      slug: 'kyiv',
      group: 'ukraine',
      meta: {
        title: 'Godstransport i Kyiv: by, omegn, hele Ukraina',
        description:
          'Transport i Kyiv og omegn: varebil fra 8 €/time, bærere, flytting. Fra Kyiv til hele Ukraina fra 1,3 €/km. Henting i alle bydeler.',
      },
      card: { icon: 'city', title: 'Transport i Kyiv', text: 'Byen, omegnen og turer fra Kyiv', price: 'fra 8 €/time' },
      h1: 'Godstransport i Kyiv',
      lead: 'Vi kjører i Kyiv, til omegnen eller fra Kyiv til en hvilken som helst by i Ukraina. Varebil, lastebil, bærere: etter oppdraget.',
      bullets: ['I byen per time', 'Kyiv oblast og hele Ukraina', 'Bærere og flytting'],
      priceFrom: 'fra 8 €/time',
      intro: {
        title: 'Varebil i Kyiv',
        paragraphs: [
          'I byen regner vi per time: minst 2 timer, deretter betaler du for faktisk tid. Utenfor byen gjelder kilometerpris.',
          'Vi kjører på begge sider av Dnipro og til Brovary, Irpin, Butsja, Vysjneve, Boryspil og andre steder i området. For turer fra Kyiv til andre byer gjelder de vanlige prisene våre for Ukraina.',
        ],
      },
      cargo: {
        title: 'Hva vi kjører i Kyiv',
        items: ['Flytting av boliger og kontorer', 'Møbler og hvitevarer fra butikker', 'Byggematerialer', 'Varer til lagre og butikker', 'Bortkjøring av gamle møbler', 'Utstyr'],
      },
      sections: [
        {
          title: 'Slik sparer du',
          items: [
            'Reserver på forhånd, særlig til månedsslutt og helger',
            'Oppgi nøyaktige mål og vekt, så du ikke betaler for et for stort kjøretøy',
            'Gjør alt klart før kjøretøyet kommer: også ventetid koster',
            'La hvitevarer og sanitærutstyr stå i originalemballasjen',
          ],
        },
      ],
      prices: {
        title: 'Priser i Kyiv',
        rows: [
          { label: 'Varebil i byen', value: 'fra 8 €/time', note: 'minst 2 timer' },
          { label: 'Lastebil 3–5 t i byen', value: 'fra 13 €/time', note: 'minst 2 timer' },
          { label: 'Utenfor byen', value: 'fra 0,4 €/km' },
          { label: 'Bærer', value: 'fra 6 €/time' },
          { label: 'Fra Kyiv til hele Ukraina', value: 'fra 1,3 €/km' },
        ],
        note: 'Prisene er veiledende. Den nøyaktige prisen får du av logistikeren etter forespørselen.',
      },
      vehicles: ['bus', 't5', 'manipulator'],
      faq: [
        {
          q: 'Hvordan beregnes en tur i byen?',
          a: 'Per time: minst 2 timer, deretter faktisk tid. Hvis kjøretøyet forlater byen, kommer kilometerprisen i tillegg.',
        },
        {
          q: 'Kan jeg få et kjøretøy allerede i dag?',
          a: 'Ofte ja, hvis det er et ledig. Reserver på forhånd for å være sikker på tidspunktet.',
        },
        {
          q: 'Jobber dere også i Kyiv oblast?',
          a: 'Ja: Brovary, Boryspil, Irpin, Butsja, Vysjneve, Obukhiv, Bila Tserkva og andre steder.',
        },
      ],
    },
    {
      slug: 'refrigerator',
      group: 'ukraine',
      meta: {
        title: 'Kjøletransport i Ukraina og til Europa',
        description:
          'Kjølebiler fra 1,5 til 22 t til mat og temperaturfølsomt gods. Fra −20 til +20 °C. I Ukraina fra 1,7 €/km.',
      },
      card: { icon: 'reefer', title: 'Kjøletransport', text: 'Mat og temperaturfølsomt gods', price: 'fra 1,7 €/km' },
      h1: 'Kjøletransport',
      lead: 'Vi kjører mat, medisiner, blomster og annet gods som krever jevn temperatur: i Ukraina og til europeiske land.',
      bullets: ['1,5 til 22 t', 'fra −20 til +20 °C', 'Forkjølt før lasting'],
      priceFrom: 'fra 1,7 €/km',
      cargo: {
        title: 'Hva vi kjører',
        items: ['Kjøtt og fisk', 'Meieriprodukter', 'Frukt og grønnsaker', 'Frysevarer', 'Søtsaker', 'Medisiner', 'Blomster og planter', 'Drikkevarer'],
      },
      sections: [
        {
          title: 'Slik holder vi temperaturen',
          items: [
            'Temperaturen avtaler vi før lasting og skriver inn i transportoppdraget',
            'Kjøretøyet kommer ferdig nedkjølt til riktig temperatur',
            'Temperaturen holdes helt til lossing',
          ],
        },
        {
          title: 'Isolert skap eller kjølebil',
          text: 'Et isolert skap bare bevarer temperaturen og passer derfor til korte turer og gods uten strenge krav. En kjølebil har kjøleaggregat og holder innstilt temperatur også på lange turer.',
        },
      ],
      prices: {
        title: 'Priser for kjøletransport',
        rows: [
          { label: 'Kjølebil opptil 5 t', value: 'fra 2,1 €/km' },
          { label: 'Kjøletrailer 22 t', value: 'fra 1,7 €/km' },
        ],
        note: 'Prisene er veiledende og avhenger av temperatur og rute.',
      },
      vehicles: ['reefer', 't5'],
      faq: [
        {
          q: 'Kan ulike matvarer kjøres sammen?',
          a: 'Bare hvis de krever samme temperatur og ikke smitter lukt på hverandre. Skriv i forespørselen hvilke varer det gjelder.',
        },
        {
          q: 'Trengs det dokumenter for mat?',
          a: 'Ja, til mat trengs følgedokumenter fra avsenderen. På internasjonale turer trengs flere, logistikeren sier hvilke.',
        },
      ],
    },
    {
      slug: 'bulk',
      group: 'ukraine',
      meta: {
        title: 'Transport av bulkgods med tippbil',
        description:
          'Sand, grus, jord, korn, gjødsel: tippbiler og kornbiler på 20–60 m³ i hele Ukraina. Fra 2,1 €/km, hele lass.',
      },
      card: { icon: 'bulk', title: 'Bulkgods', text: 'Tippbiler og kornbiler 20–60 m³', price: 'fra 2,1 €/km' },
      h1: 'Transport av bulkgods',
      lead: 'Tippbiler og kornbiler til løse byggematerialer, korn og gjødsel. Hele lass til byggeplassen, siloen eller lageret.',
      bullets: ['Lasteplan 20–60 m³', 'Tippbiler og kornbiler', 'I hele Ukraina'],
      priceFrom: 'fra 2,1 €/km',
      cargo: {
        title: 'Hva vi kjører',
        items: ['Sand, pukk, steinmel, grus', 'Jord og matjord', 'Lettklinker', 'Hvete, mais, bygg', 'Solsikke, raps, soya', 'Mineralgjødsel', 'Sement, salt', 'Torv, kull'],
      },
      sections: [
        {
          title: 'Kjøretøy',
          items: ['Tippbil: til byggematerialer og jord', 'Kornbil: til korn, oljevekster og gjødsel', 'Tippsemi: til store volumer'],
        },
      ],
      prices: {
        title: 'Priser',
        rows: [{ label: 'Tippbil / kornbil', value: 'fra 2,1 €/km' }],
        note: 'Prisen avhenger av volum, avstand og antall turer.',
      },
      vehicles: ['tipper'],
      faq: [
        {
          q: 'Kan jeg bestille flere kjøretøy samtidig?',
          a: 'Ja, til store volumer sender vi flere kjøretøy til samme lastested. Oppgi volumet i forespørselen.',
        },
      ],
    },
    {
      slug: 'liquid',
      group: 'ukraine',
      meta: {
        title: 'Transport av væsker med tankbil',
        description:
          'Flytende næringsmidler og tekniske væsker, olje, vann, drivstoff: tankbiler på 20–40 m³ i Ukraina og til Europa. Tank etter godset.',
      },
      card: { icon: 'liquid', title: 'Væsker', text: 'Tankbiler 20–40 m³', price: 'fra 2,1 €/km' },
      h1: 'Transport av flytende gods',
      lead: 'Tanken velger vi etter væskens type, egenskaper og volum: næringsmidler, kjemi eller drivstoff. Hele lass i Ukraina og til EU.',
      bullets: ['Tankbiler 20–40 m³', 'næringsmidler, kjemi, drivstoff', 'I Ukraina og til Europa'],
      priceFrom: 'fra 2,1 €/km',
      cargo: {
        title: 'Hva vi kjører',
        items: ['Vegetabilsk olje', 'Melk og meieriråvarer', 'Melasse', 'Drikke- og prosessvann', 'Tekniske væsker', 'Flytende gjødsel', 'Drivstoff og oljeprodukter', 'Bitumen'],
      },
      sections: [
        {
          title: 'Typer tankbiler',
          items: ['Næringsmidler: rustfritt stål, til mat', 'Kjemi: til tekniske væsker og gjødsel', 'Drivstoff: til oljeprodukter', 'Bitumen: oppvarmet'],
        },
      ],
      prices: {
        title: 'Priser',
        rows: [{ label: 'Tankbil', value: 'fra 2,1 €/km' }],
        note: 'Prisen avhenger av type tank, volum og rute.',
      },
      vehicles: ['tanker'],
      faq: [
        {
          q: 'Må tanken vaskes?',
          a: 'Til mat må tanken være ren og klargjort for produktet. Vaskekravene avtaler vi på forhånd.',
        },
      ],
    },

    // ——— International ———
    {
      slug: 'europe',
      group: 'international',
      meta: {
        title: 'Transport mellom Ukraina og Europa',
        description:
          'Transport mellom Ukraina og Norge, Polen, Tyskland, Tsjekkia, Slovenia og andre land. Varebil fra 1,2 €/km, semitrailer fra 1,5 €/km, samlast.',
      },
      card: { icon: 'europe', title: 'Europa', text: 'Ukraina ↔ EU og turer i Europa', price: 'fra 1,2 €/km' },
      h1: 'Godstransport Ukraina – Europa',
      lead: 'Vi kjører gods fra Ukraina til EU-land og tilbake, og også mellom europeiske land. Med eget kjøretøy eller samlast uansett vekt.',
      bullets: ['Varebil, semitrailer, maskinhenger, biltransporter', 'Samlast uansett vekt', 'CMR og fortolling'],
      priceFrom: 'fra 1,2 €/km',
      intro: {
        title: 'Transport mellom Ukraina og EU',
        paragraphs: [
          'Vi kjører kommersielt gods, personlige eiendeler, maskiner og biler fra Ukraina til europeiske land og tilbake. Eget kjøretøy passer når datoen er viktig, samlast når partiet er lite og du vil spare.',
          'Vi ordner grensedokumentene og fortollingen via tollagent. Du leverer godset på lastestedet, og mottakeren får det ved døren.',
        ],
      },
      cargo: {
        title: 'Hva vi kjører',
        items: ['Kommersielt gods', 'Paller og samlast', 'Utstyr og maskiner', 'Flyttegods', 'Biler', 'Overdimensjonert gods'],
      },
      sections: [
        {
          title: 'Land',
          text: 'Norge, Sverige, Finland, Tyskland, Østerrike, Polen, Tsjekkia, Slovakia, Ungarn, Slovenia, Kroatia, Italia, Frankrike, Spania, Nederland, Belgia, Litauen, Latvia, Estland, Romania, Bulgaria og andre.',
        },
        {
          title: 'Fra dør til dør',
          items: ['Kjøretøy som passer godset ditt', 'Lasting på adressen din', 'CMR og følgedokumenter', 'Fortolling via tollagent', 'Levering helt til mottakerens dør'],
        },
      ],
      prices: {
        title: 'Veiledende priser',
        rows: [
          { label: 'Varebil opptil 2 t', value: 'fra 1,2 €/km' },
          { label: 'Semitrailer 22 t', value: 'fra 1,5 €/km' },
          { label: 'Pall opptil 300 kg (samlast)', value: 'fra 0,4 €/km' },
          { label: 'Ukraina – Polen, semitrailer', value: 'fra 1 000 €' },
          { label: 'Ukraina – Tyskland, semitrailer', value: 'fra 2 000 €' },
        ],
        note: 'Prisene er veiledende: de avhenger av volum, rute, sesong og returlast.',
      },
      vehicles: ['bus', 'fura', 'carrier', 'lowbed'],
      faq: [
        {
          q: 'Hvilke dokumenter trengs?',
          a: 'Til kommersielt gods: faktura, pakkliste og dokumenter for varene, CMR utsteder vi. Til personlige eiendeler er listen kortere, logistikeren hjelper deg.',
        },
        {
          q: 'Hvor lang tid tar levering til Europa?',
          a: 'Det avhenger av landet og ventetiden på grensen. Logistikeren gir deg forventet tid for ruten din.',
        },
        {
          q: 'Kjører dere også i Europa uten å være innom Ukraina?',
          a: 'Ja, vi ordner også transport mellom EU-land.',
        },
      ],
    },
    {
      slug: 'china',
      group: 'international',
      meta: {
        title: 'Frakt fra Kina til Ukraina med skip og fly',
        description:
          'Fra Kina fra dør til dør: skip fra 55 dager, fly fra 14 dager. Samlast og hele containere, fortolling, levering på døren.',
      },
      card: { icon: 'china', title: 'Frakt fra Kina', text: 'Skip og fly, fra dør til dør', price: 'på forespørsel' },
      h1: 'Frakt fra Kina',
      lead: 'Vi henter varene hos leverandøren i Kina, frakter dem med skip eller fly gjennom Europa, fortoller og leverer til lageret ditt.',
      bullets: ['Uansett vekt', 'Skip fra 55 dager, fly fra 14', 'Fortolling og levering på døren'],
      priceFrom: 'på forespørsel',
      intro: {
        title: 'Import fra Kina fra dør til dør',
        paragraphs: [
          'Kina er den viktigste varekilden for markedsplasser, butikker og produsenter. Vi ordner hele kjeden: fra leverandørens lager i Kina til lageret ditt i Ukraina.',
          'Valget avhenger av hastverk og budsjett. Skip er billigere, men tregere, fly er raskt, men dyrere. Vi beregner begge deler og sier hva som passer varene dine.',
        ],
      },
      cargo: {
        title: 'Hva som fraktes fra Kina',
        items: ['Utstyr og verktøymaskiner', 'Elektronikk', 'Byggematerialer', 'Biltilbehør og reservedeler', 'Møbler og beslag', 'Hvitevarer', 'Varer til markedsplasser på nett'],
      },
      sections: [
        {
          title: 'Transportmåter',
          items: [
            'Skip: billigst, fra 55–60 dager via europeiske havner (Gdańsk, Gdynia, Constanța), deretter på vei til Ukraina',
            'Fly: fra 14 dager til Kyiv, til hastegods og verdifullt gods, flere ganger dyrere enn skip',
            'Hel container (FCL) 20’ eller 40’: du betaler for hele containeren',
            'Samlastcontainer (LCL): varene dine reiser med andres, du betaler for dine kubikkmeter',
          ],
        },
        {
          title: 'Slik foregår det',
          items: [
            'Du sender vekt, volum, type varer, fakturaverdi og ønsket transportmåte',
            'Vi avtaler rute, tid og pris',
            'Vi henter varene hos leverandøren, kontrollerer dem og samler dem ved behov på et lager i Kina',
            'Vi sender med skip eller fly',
            'Fortolling i Ukraina: deklarasjon, varekoder, betaling av avgifter',
            'Vi leverer til lageret eller adressen din, hele beløpet betales før lossingen starter',
          ],
        },
      ],
      prices: {
        title: 'Hva prisen avhenger av',
        rows: [
          { label: 'Vekt og volum', value: 'kg eller m³' },
          { label: 'Transportmåte', value: 'skip / fly' },
          { label: 'Type varer og toll', value: 'etter varekoden' },
          { label: 'Forsikring og emballasje', value: 'etter ønske' },
        ],
        note: 'Prisen fastsetter vi når vi har beregnet ruten for varene dine.',
      },
      vehicles: ['fura', 'bus'],
      faq: [
        {
          q: 'Hva er den minste forsendelsen?',
          a: 'Uansett vekt, som samlast. Ved store mengder lønner hel container seg mer.',
        },
        {
          q: 'Skip eller fly?',
          a: 'Skip passer til planlagte innkjøp og tungt gods: billig, men fra 55 dager. Fly når varene haster eller er dyre og lette.',
        },
        {
          q: 'Hjelper dere med fortollingen?',
          a: 'Ja, det går via en tollagent: deklarasjon, klassifisering av varene, beregning og betaling av avgifter.',
        },
        {
          q: 'Frakter dere med jernbane?',
          a: 'Nei, vi tilbyr ikke jernbanetransport. Bare skip, fly og vei.',
        },
      ],
    },
    {
      slug: 'sea',
      group: 'international',
      meta: {
        title: 'Containertransport til sjøs: FCL og LCL',
        description:
          'Sjøfrakt i 20’- og 40’-containere og som samlast via europeiske havner med levering i Ukraina. Fortolling fra dør til dør.',
      },
      card: { icon: 'sea', title: 'Sjøfrakt', text: 'FCL-containere og LCL', price: 'per m³' },
      h1: 'Containertransport til sjøs',
      lead: 'Store partier til sjøs i container eller som samlast via europeiske havner, deretter på vei til lageret ditt.',
      bullets: ['Containere 20’, 40’, 40’ HC', 'Samlast fra 1 m³', 'Fra havn til lager, fra dør til dør'],
      cargo: {
        title: 'Hva som fraktes til sjøs',
        items: ['Store varepartier', 'Råvarer', 'Utstyr og verktøymaskiner', 'Overdimensjonert gods i open top-container', 'Mat i kjølecontainer'],
      },
      sections: [
        {
          title: 'FCL eller LCL',
          items: [
            'FCL (full container load): hele containeren er din, lønner seg fra 15–20 m³',
            'LCL (less than container load): du betaler for dine kubikkmeter eller tonn, resten fylles av andre kunders gods',
          ],
        },
        {
          title: 'Containertyper',
          items: ['20’: opptil ~28 t, ~33 m³', '40’: opptil ~27 t, ~67 m³', '40’ High Cube: ~76 m³', 'Open Top til overdimensjonert gods, kjølecontainer til mat'],
        },
      ],
      vehicles: ['fura'],
      faq: [
        {
          q: 'Hvor lang tid tar sjøfrakt?',
          a: 'Fra Kina fra 55–60 dager til Ukraina, medregnet levering fra den europeiske havnen. Nøyaktig tid avhenger av lastehavnen og skipenes rutetider.',
        },
        {
          q: 'Hvilke havner bruker dere?',
          a: 'Oftest Gdańsk, Gdynia og Constanța, deretter går godset på vei til Ukraina.',
        },
      ],
    },
    {
      slug: 'air',
      group: 'international',
      meta: {
        title: 'Flyfrakt til Ukraina',
        description:
          'Flyfrakt via europeiske flyplasser, deretter på vei til Ukraina. Fra 14 dager fra Kina, til hastegods og verdifullt gods. Pris per kg.',
      },
      card: { icon: 'air', title: 'Flyfrakt', text: 'Hastegods og verdifullt gods', price: 'per kg' },
      h1: 'Flyfrakt',
      lead: 'Når varene haster. Med fly til europeiske flyplasser, deretter på vei til grensen, gjennom tollen og helt til døren din.',
      bullets: ['Fra 14 dager fra Kina', 'Pris per kilo', 'Fortolling'],
      cargo: {
        title: 'Hva som sendes med fly',
        items: ['Elektronikk', 'Reservedeler', 'Vareprøver', 'Medisinske produkter', 'Klær og tilbehør', 'Deler som haster'],
      },
      sections: [
        {
          title: 'Når du bør velge fly',
          text: 'Flyfrakt koster flere ganger mer enn sjøfrakt, men går mye raskere. Det passer til lett, verdifullt gods som haster, når stans ville kostet mer enn frakten.',
        },
        {
          title: 'Slik beregnes vekten',
          text: 'Den høyeste av to vekter gjelder: faktisk vekt eller volumvekt (volumet omregnet til kilo). Derfor koster lette, men store esker mer.',
        },
      ],
      vehicles: ['bus'],
      faq: [
        {
          q: 'Hva kan ikke sendes med fly?',
          a: 'For farlig gods, enkelte batterier og væsker gjelder egne regler, eller de tas ikke imot. Skriv i forespørselen hvilke varer det gjelder.',
        },
      ],
    },
    {
      slug: 'poland',
      group: 'international',
      meta: {
        title: 'Transport Ukraina – Polen og Polen – Ukraina',
        description:
          'Transport til og fra Polen: Warszawa, Wrocław, Poznań, Gdańsk, Lublin. Semitrailer fra 1 000 €, varebil fra 400 €, samlast.',
      },
      card: { icon: 'flag', title: 'Polen', text: 'Vår mest populære rute', price: 'fra 400 €' },
      h1: 'Godstransport Ukraina – Polen',
      lead: 'Vi kjører til Polen og tilbake hver uke: varebil, semitrailer eller samlast. Warszawa, Wrocław, Poznań, Kraków, Gdańsk, Lublin og andre byer.',
      bullets: ['Varebil fra 400 €, semitrailer fra 1 000 €', 'Samlast uansett vekt', 'CMR og toll'],
      priceFrom: 'fra 400 €',
      cargo: {
        title: 'Hva vi kjører',
        items: ['Varer på pall', 'Utstyr', 'Møbler', 'Byggematerialer', 'Personlige eiendeler', 'Biler og maskiner'],
      },
      sections: [
        {
          title: 'Byer',
          text: 'Warszawa, Kraków, Wrocław, Poznań, Łódź, Gdańsk, Gdynia, Szczecin, Lublin, Rzeszów, Chełm, Katowice og alle andre adresser i Polen.',
        },
        {
          title: 'Via polske havner',
          text: 'Gdańsk og Gdynia er hovedportene for sjøcontainere fra Kina. Vi henter containeren i havnen og kjører godset på vei til Ukraina.',
        },
      ],
      prices: {
        title: 'Veiledende priser',
        rows: [
          { label: 'Varebil opptil 2 t', value: 'fra 400 €' },
          { label: 'Semitrailer 22 t', value: 'fra 1 000 €' },
          { label: 'Samlast', value: 'fra 0,4 €/km per pall' },
        ],
        note: 'Prisen avhenger av by, volum og returlast.',
      },
      vehicles: ['bus', 'fura'],
      faq: [
        {
          q: 'Hvor lang tid tar levering til Polen?',
          a: 'Det avhenger av byen og ventetiden på grensen. Logistikeren gir deg forventet tid for ruten din.',
        },
      ],
    },
    {
      slug: 'customs',
      group: 'international',
      meta: {
        title: 'Fortolling og lager på den polske grensen',
        description: 'Import- og eksportfortolling, T1, EUR.1, TIR, lagring og omlasting på grensen mellom Ukraina og Polen.',
      },
      card: { icon: 'docs', title: 'Toll og lager', text: 'Fortolling, lagring, omlasting', price: 'på forespørsel' },
      h1: 'Fortolling og lager på den polske grensen',
      lead: 'Sammen med partnere på den polske grensen ordner vi dokumentene og lagrer godset, så det kan gå videre uten forsinkelse.',
      bullets: ['Import, eksport, transitt', 'T1, EUR.1, EX, TIR', 'Lagring, omlasting, konsolidering'],
      sections: [
        {
          title: 'Fortolling',
          items: [
            'T1-dokument: utstedelse og oppfølging av transitt',
            'Import: fortolling av varer ved innførsel til EU',
            'EX-dokument: eksport av varer fra EU',
            'Opprinnelsessertifikat EUR.1',
            'Transittdeklarasjon for gods fra land utenfor EU (Kina, USA, Sør-Korea og andre)',
            'TIR-carnet: utstedelse og oppfølging',
          ],
        },
        {
          title: 'Lager og logistikk',
          items: ['Lagring', 'Omlasting', 'Samling og deling av gods', 'Finne transport', 'Henting av gods på flyplasser og i havner', 'Salg av varer i transitt'],
        },
        {
          title: 'Dokumenter og rådgivning',
          items: ['Full hjelp med toll- og transportdokumenter', 'Rådgivning om tollprosedyrer og utenrikshandel'],
        },
      ],
      vehicles: ['fura'],
      faq: [
        { q: 'Hva koster fortolling?', a: 'Det avhenger av prosedyren og godset. Skriv hva du frakter og hvor, så gir vi deg prisen.' },
        { q: 'Kan jeg bestille bare toll eller lager, uten transport?', a: 'Ja, fortolling og lagring kan også bestilles hver for seg.' },
      ],
    },
    {
      slug: 'asia',
      group: 'international',
      meta: {
        title: 'Godstransport fra Asia til Ukraina',
        description: 'Gods fra Asia: Kina, Tyrkia, India, Vietnam. Sjøcontainere og flyfrakt med fortolling.',
      },
      card: { icon: 'china', title: 'Asia', text: 'Kina, Tyrkia, India og andre', price: 'på forespørsel' },
      h1: 'Godstransport fra Asia til Ukraina',
      lead: 'Vi frakter varer fra asiatiske land med skip eller fly: fra henting hos leverandøren til lageret ditt i Ukraina.',
      bullets: ['Kina, Tyrkia, India, Vietnam', 'Skip FCL/LCL eller fly', 'Fortolling via tollagent'],
      cargo: { title: 'Hva vi kjører', items: ['Kommersielt gods', 'Paller', 'Utstyr', 'Containere'] },
      sections: [{ title: 'Slik frakter vi', text: 'Med skip i hele containere eller samlast, med fly når det haster, deretter på vei i Ukraina.' }],
      vehicles: ['fura'],
      faq: [
        { q: 'Hva koster frakt fra Asia?', a: 'Vi beregner hver forsendelse for seg: etter land, volum, vekt og transportmåte.' },
        { q: 'Hvilke dokumenter kreves?', a: 'Faktura og dokumenter for varene; fortollingen gjør tollagenten.' },
      ],
    },
    {
      slug: 'usa',
      group: 'international',
      meta: {
        title: 'Godstransport USA – Ukraina',
        description: 'Gods fra USA til Ukraina og til USA: sjøcontainere og flyfrakt med fortolling.',
      },
      card: { icon: 'air', title: 'USA', text: 'Skip og fly, begge veier', price: 'på forespørsel' },
      h1: 'Godstransport USA – Ukraina',
      lead: 'Vi ordner transport mellom USA og Ukraina med skip eller fly, fra dør til dør.',
      bullets: ['Skip: FCL-containere og LCL-samlast', 'Fly til hastegods', 'Fortolling via tollagent'],
      cargo: { title: 'Hva vi kjører', items: ['Kommersielt gods', 'Paller', 'Utstyr', 'Containere'] },
      sections: [{ title: 'Slik frakter vi', text: 'Med skip via europeiske havner eller med fly, deretter på vei til adressen din.' }],
      vehicles: ['fura'],
      faq: [
        { q: 'Hva koster frakt fra USA?', a: 'Vi beregner hver forsendelse for seg: etter volum, vekt, by og transportmåte.' },
        { q: 'Hvilke dokumenter kreves?', a: 'Faktura og dokumenter for varene; fortollingen gjør tollagenten.' },
      ],
    },
    {
      slug: 'uae',
      group: 'international',
      meta: {
        title: 'Gods fra Emiratene til Ukraina og tilbake',
        description:
          'Transport Emiratene – Ukraina: Dubai, Sharjah, Abu Dhabi. FCL- og LCL-containere via havnen Jebel Ali, hastegods med fly, fortolling.',
      },
      card: { icon: 'sea', title: 'Emiratene', text: 'Dubai, skip og fly', price: 'på forespørsel' },
      h1: 'Godstransport Emiratene – Ukraina',
      lead: 'Vi henter varene hos leverandøren i Dubai, Sharjah eller Abu Dhabi, frakter dem med skip eller fly, fortoller og leverer til lageret ditt. Også motsatt vei: fra Ukraina til Emiratene.',
      bullets: ['Dubai, Sharjah, Abu Dhabi', 'Skip FCL/LCL eller fly', 'Fortolling og levering på døren'],
      priceFrom: 'på forespørsel',
      intro: {
        title: 'Komplett import fra Emiratene',
        paragraphs: [
          'Emiratene er et av verdens største handelsknutepunkter. Gjennom Dubai går varer fra Asia, Midtøsten og Afrika, og der finnes tusenvis av grossister og frisoner.',
          'Vi tar oss av hele kjeden: henting hos leverandøren, frakt med skip eller fly, fortolling og levering i Ukraina. Vi beregner begge muligheter og sier hva som passer varene dine.',
        ],
      },
      cargo: {
        title: 'Hva som fraktes fra Emiratene',
        items: ['Elektronikk og hvitevarer', 'Bildeler og dekk', 'Utstyr', 'Byggematerialer', 'Varer til markedsplasser på nett', 'Mat og drikke', 'Gods fra frisoner'],
      },
      sections: [
        {
          title: 'Transportmåter',
          items: [
            'Skip: hovedløsningen for store partier, containere fra havnen Jebel Ali (Dubai) via europeiske havner, deretter på vei til Ukraina',
            'Hel container (FCL) 20’ eller 40’: du betaler for hele containeren',
            'Samlast (LCL): du betaler bare for dine kubikkmeter',
            'Fly: til hastegods, verdifullt og lett gods via flyplassene i Dubai',
          ],
        },
        {
          title: 'Slik foregår det',
          items: [
            'Du sender vekt, volum, type varer, fakturaverdi og leverandørens adresse',
            'Vi avtaler rute, tid og pris',
            'Vi henter varene hos leverandøren eller i frisonen og klargjør dem til forsendelse',
            'Vi sender med skip eller fly',
            'Fortolling i Ukraina via tollagent: deklarasjon, varekoder, avgifter',
            'Vi leverer til lageret eller adressen din',
          ],
        },
      ],
      prices: {
        title: 'Hva prisen avhenger av',
        rows: [
          { label: 'Vekt og volum', value: 'kg eller m³' },
          { label: 'Transportmåte', value: 'skip / fly' },
          { label: 'Type varer og toll', value: 'etter varekoden' },
          { label: 'Forsikring og emballasje', value: 'etter ønske' },
        ],
        note: 'Prisen fastsetter vi når vi har beregnet ruten for varene dine.',
      },
      vehicles: ['fura', 'bus'],
      faq: [
        { q: 'Hva koster frakt fra Emiratene?', a: 'Vi beregner hver forsendelse for seg: etter vekt, volum, transportmåte og avgifter. Skriv hva du frakter, så regner vi det ut.' },
        { q: 'Skip eller fly?', a: 'Skip passer til store og tunge partier: billigere, men tregere. Fly når varene haster eller er verdifulle og lette.' },
        { q: 'Hjelper dere med fortollingen?', a: 'Ja, det går via en tollagent: deklarasjon, klassifisering av varene, beregning og betaling av avgifter.' },
        { q: 'Frakter dere også fra Ukraina til Emiratene?', a: 'Ja, vi ordner også motsatt retning med skip eller fly, med eksportfortolling.' },
        { q: 'Hvilke dokumenter kreves?', a: 'Faktura, pakkliste og dokumenter for varene. Resten av transport- og tolldokumentene lager vi selv.' },
      ],
    },
    {
      slug: 'slovenia',
      group: 'international',
      meta: {
        title: 'Transport Ukraina – Slovenia',
        description: 'Transport til og fra Slovenia: Ljubljana, Maribor, Koper. Eget kjøretøy, samlast, gods via havnen i Koper.',
      },
      card: { icon: 'flag', title: 'Slovenia', text: 'Ljubljana, Maribor, havnen i Koper', price: 'på forespørsel' },
      h1: 'Godstransport Ukraina – Slovenia',
      lead: 'Vi er representert i Slovenia og kjenner derfor ruten godt. Vi kjører mellom Ukraina og Slovenia og via Slovenia til resten av Europa.',
      bullets: ['Ljubljana, Maribor, Celje, Koper', 'Eget kjøretøy eller samlast', 'Gods via havnen i Koper'],
      cargo: {
        title: 'Hva vi kjører',
        items: ['Kommersielt gods', 'Paller', 'Utstyr', 'Flyttegods', 'Sjøcontainere fra Koper'],
      },
      sections: [
        {
          title: 'Havnen i Koper',
          text: 'Koper er Slovenias havn ved Adriaterhavet, der en del av godset fra Asia til Sentral-Europa går gjennom. Vi ordner transport fra havnen til Ukraina eller andre EU-land.',
        },
        {
          title: 'Via Slovenia',
          text: 'Slovenia er et gunstig punkt for turer til Østerrike, Italia, Kroatia og Balkan. Vi beregner ruten til adressen din.',
        },
      ],
      vehicles: ['bus', 't5', 't10', 'fura', 'coupler', 'reefer', 'carrier', 'lowbed'],
      faq: [
        {
          q: 'Hva koster en transport til Slovenia?',
          a: 'Vi beregner etter ruten: prisen avhenger av volum, by og måte (eget kjøretøy eller samlast). Som pekepinn koster en semitrailer i Europa 1,5 €/km.',
        },
      ],
    },
  ],

  pricesPage: {
    meta: {
      title: 'Transportpriser per km i Ukraina og Europa',
      description:
        'Veiledende priser i Ukraina: varebil fra 1,3 €/km, 5 t fra 1,7, 10 t fra 2,1, semitrailer fra 1,5. Priser for Europa, bærere og flytting.',
    },
    h1: 'Priser for godstransport',
    lead: 'Veiledende priser til å planlegge budsjettet. Den nøyaktige prisen får du av logistikeren etter forespørselen, og den skrives inn i transportoppdraget.',
    ukraineTitle: 'I Ukraina, eget kjøretøy',
    ukraineRows: [
      { label: 'Varebil opptil 2 t, opptil 20 m³', value: 'fra 1,3 €/km' },
      { label: 'Lastebil opptil 5 t', value: 'fra 1,7 €/km' },
      { label: 'Lastebil opptil 10 t', value: 'fra 2,1 €/km' },
      { label: 'Semitrailer opptil 22 t', value: 'fra 1,5 €/km' },
      { label: 'Tandem opptil 120 m³', value: 'fra 1,7 €/km' },
      { label: 'Kjøletrailer 22 t', value: 'fra 1,7 €/km' },
      { label: 'Tippbil / kornbil', value: 'fra 2,1 €/km' },
      { label: 'Tankbil', value: 'fra 2,1 €/km' },
      { label: 'Biltransporter', value: 'fra 0,9 €/km' },
      { label: 'Kranbil', value: 'fra 2,1 €/km' },
      { label: 'Maskinhenger (overdimensjonert)', value: 'fra 2,1 €/km' },
      { label: 'Mobilkran', value: 'på forespørsel' },
    ],
    extraTitle: 'Flytting og tilleggstjenester',
    extraRows: [
      { label: 'Flytting, eget kjøretøy 15–20 m³', value: 'fra 1,3 €/km' },
      { label: 'Samlast i Ukraina', value: 'fra 0,4 €/km' },
      { label: 'Bærer', value: 'fra 6 €/time', note: 'minst 2 timer' },
    ],
    europeTitle: 'Europa',
    europeRows: [
      { label: 'Varebil opptil 2 t', value: 'fra 1,2 €/km' },
      { label: 'Semitrailer 22 t', value: 'fra 1,5 €/km' },
      { label: 'Pall opptil 300 kg (samlast)', value: 'fra 0,4 €/km' },
      { label: 'Ukraina – Polen, semitrailer', value: 'fra 1 000 €' },
      { label: 'Ukraina – Tyskland, semitrailer', value: 'fra 2 000 €' },
    ],
    note: 'Prisene er veiledende og kan endre seg. Sluttsummen avhenger av gods, rute og dato.',
    factorsTitle: 'Hva påvirker prisen',
    factors: [
      'Avstand og type kjøretøy',
      'Godsets vekt, volum og særtrekk',
      'Antall laste- og lossesteder',
      'Bærere, bakløfter, ventetid',
      'Ledige kjøretøy i området og returlast',
      'Hastverk',
    ],
    faq: [
      {
        q: 'Hvorfor står det «fra» ved prisene?',
        a: 'Fra-prisen er minimum for eget kjøretøy på en etterspurt rute. Uten returlast, med flere stopp eller bærere blir det dyrere.',
      },
      {
        q: 'Kan prisen endre seg etter at vi er enige?',
        a: 'Nei, hvis opplysningene om godset og ruten er de samme: vi skriver prisen inn i transportoppdraget.',
      },
    ],
  },

  contactsPage: {
    meta: {
      title: 'Kontakt: telefon, Viber, Telegram, WhatsApp',
      description: 'Telefon, Viber, Telegram, WhatsApp og e-post til GR Logistics. Kyiv, Ukraina, og Slovenia.',
    },
    h1: 'Kontakt',
    lead: 'Ring eller skriv til oss i appen du liker best. For et tilbud oppgir du rute, vekt og volum på godset.',
    aboutTitle: 'Om oss',
    about: [
      'GR Logistics ordner godstransport i Ukraina og til utlandet: på vei, til sjøs og med fly. Kjøretøyet velger vi etter godset: fra varebil til semitrailer, maskinhenger, biltransporter eller kranbil. Vi ordner også fortolling i Ukraina og Europa.',
      'Vi er til stede i Ukraina, Polen og Slovenia. Vi jobber med både bedrifter og privatpersoner.',
    ],
    hours: 'Forespørsler fra nettstedet kommer rett til oss på Telegram',
  },

  thanksPage: {
    meta: { title: 'Takk for forespørselen', description: 'Forespørsel mottatt.' },
    h1: 'Takk, vi har fått forespørselen din',
    lead: 'Logistikeren ringer deg, avklarer detaljene og gir deg prisen. Haster det, ring eller skriv.',
    next: 'Hva skjer nå',
  },
}
