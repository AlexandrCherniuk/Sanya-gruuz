// Версия сайта: svenska. Та же структура и факты, что в ua.ts, цены в EUR те же, что в sl.ts.
// Перевод сделан Claude, носитель языка его пока не читал. Ставки ориентировочные, Александр их поправит.
import type { LangContent } from './types'

export const sv: LangContent = {
  ui: {
    skip: 'Till förfrågningsformuläret',
    menu: 'Meny',
    nav: { services: 'Tjänster', ukraine: 'Inom Ukraina', international: 'Internationellt', prices: 'Priser', contacts: 'Kontakt' },
    menuGroups: { special: 'Specialfordon', cargo: 'Gods och uppdrag', europe: 'Europa', overseas: 'Asien och USA' },
    cta: 'Få pris',
    ctaShort: 'Offert',
    call: 'Ring',
    write: 'Skriv',
    breadcrumbHome: 'Start',
    city: 'Kyjiv',
    location: 'Ukraina · Polen · Slovenien',
    from: 'från',
    more: 'Mer',
    allServices: 'Alla tjänster',
    perKm: '€/km',
    orderVehicle: 'Få offert',
    footerAbout:
      'Godstransport inom Ukraina och utomlands: från skåpbil till trailer, specialtransporter, biltransportbilar, kranar. Sjö- och flygfrakt från Asien och USA.',
    footerNote: 'Priserna på webbplatsen är vägledande. Det exakta priset får du av vår logistiker efter förfrågan, och det skrivs in i transportuppdraget.',
    rights: 'Alla rättigheter förbehållna.',
    notFound: {
      title: 'Sidan hittades inte',
      text: 'Den kan ha flyttats. Börja på startsidan eller skicka en transportförfrågan direkt.',
    },
    routesHead: { route: 'Sträcka', km: 'Avstånd', bus: 'Skåpbil upp till 2 t', fura: 'Trailer 22 t' },
    langSwitch: 'Webbplatsens språk',
    langNote: 'Våra handläggare talar engelska, spanska, ukrainska och ryska.',
    prev: 'Tillbaka',
    next: 'Nästa',
    theme: 'Mörkt tema',
    units: { km: 'km', uah: '€' },
  },

  blocks: {
    truck: 'Kör i gång lastbilen',
    trustStrip: [
      { title: 'Från skåpbil till maskintrailer', text: 'Fordon efter vikt och volym' },
      { title: 'Ukraina, Europa, Asien, USA', text: 'Väg, sjö, flyg' },
      { title: 'Priset i uppdraget', text: 'Avtalat före lastning' },
      { title: 'En logistiker', text: 'Från förfrågan till lossning' },
    ],
    transport: {
      eyebrow: 'Fordon',
      title: 'Rätt fordon för ditt gods',
      sub: 'Typiska mått på lastutrymmen. För varje uppdrag väljer vi ett fordon med rätt lastkapacitet, volym och lastningssätt.',
    },
    steps: {
      eyebrow: 'Så arbetar vi',
      title: 'Fyra steg till leverans',
      sub: 'En och samma logistiker sköter transporten från första samtalet till lossningen.',
      items: [
        { title: 'Förfrågan', text: 'Fyll i formuläret, ring eller skriv: varifrån, vart och vad vi ska köra.' },
        { title: 'Offert och uppdrag', text: 'Logistikern väljer fordon och rutt och ger dig priset. Villkoren skriver vi in i transportuppdraget.' },
        { title: 'Lastning', text: 'Fordonet kommer till lastningen på avtalad tid. Föraren ser till att godset är säkert surrat.' },
        { title: 'Leverans', text: 'Vi berättar regelbundet var godset är. Vi går alltid att nå för att snabbt lösa force majeure och alla slags problem.' },
      ],
      note: 'Hela betalningen ska göras innan lossningen börjar. Handläggaren kan be om förskott för att boka fordonet.',
    },
    why: {
      eyebrow: 'Varför oss',
      title: 'Ditt gods under kontroll',
      sub: 'Inga tomma löften: det här gör vi på riktigt för att transporten ska gå smidigt.',
      items: [
        { icon: 'check', title: 'Vi löser varje problem', text: 'Med vår erfarenhet löser vi de flesta situationer på vägen: dokument, tillstånd, väntetider vid gränsen och i tullen.' },
        { icon: 'contract', title: 'Priset ändras inte på vägen', text: 'Rutt, tider och pris står i uppdraget redan före lastning.' },
        { icon: 'chat', title: 'Logistikern går alltid att nå', text: 'Telefon, Viber, Telegram, WhatsApp. Vi berättar var fordonet är och när det kommer fram.' },
        { icon: 'clock', title: 'Fordon direkt', text: 'Vid 95 % av samlastningarna är fordonet på lastplatsen inom 2 timmar. Du kan ringa logistikern när som helst: vi arbetar dygnet runt.' },
        { icon: 'shield', title: 'Försäkring av godset', text: 'Vi försäkrar godset mot skador genom pålitliga partner, med ersättning upp till 1 000 000 €.' },
        { icon: 'docs', title: 'Dokument för internationell transport', text: 'CMR, följedokument och förtullning via tullombud på internationella sträckor.' },
      ],
    },
    routes: {
      eyebrow: 'Vägledande priser',
      title: 'Populära sträckor från Kyjiv',
      sub: 'Räknat på lägsta pris för eget fordon. Samlastning blir billigare.',
      note: 'Vägledande beräkning på lägsta pris. Vikt, volym, lastning och efterfrågan på sträckan påverkar priset. Exakt belopp får du av logistikern.',
      list: [
        { from: 'Kyjiv', to: 'Lviv', km: 540 },
        { from: 'Kyjiv', to: 'Odesa', km: 475 },
        { from: 'Kyjiv', to: 'Dnipro', km: 480 },
        { from: 'Kyjiv', to: 'Charkiv', km: 480 },
        { from: 'Kyjiv', to: 'Vinnytsia', km: 270 },
        { from: 'Kyjiv', to: 'Rivne', km: 330 },
        { from: 'Kyjiv', to: 'Tjernivtsi', km: 530 },
        { from: 'Kyjiv', to: 'Uzjhorod', km: 790 },
      ],
    },
    faq: { eyebrow: 'Frågor', title: 'Vanliga frågor' },
    clients: {
      eyebrow: 'Vilka vi kör för',
      title: 'De anförtror oss sitt gods',
      sub: 'Vi kör för stora företag, småföretag och privatpersoner. För varje gods hittar vi rätt fordon och bästa rutten.',
      logosTitle: 'Bland våra kunder',
      items: [
        { icon: 'business', title: 'Små och medelstora företag', text: 'Regelbundna leveranser, pallgods, utkörning till kunder i hela Ukraina.' },
        { icon: 'store', title: 'Egenföretagare och nätbutiker', text: 'Sändningar från Asien, USA och Europa, leverans till lager eller direkt till köparen.' },
        { icon: 'factory', title: 'Tillverkare', text: 'Råvaror till fabriken, färdiga varor till distributören, utrustning.' },
        { icon: 'build', title: 'Byggföretag', text: 'Byggmaterial, maskiner på maskintrailer, kranbil och mobilkran till bygget.' },
        { icon: 'agro', title: 'Lantbruk', text: 'Lantbruksmaskiner, spannmål, gödsel, bulkgods med tippbil.' },
        { icon: 'home', title: 'Privatpersoner', text: 'Flytt, möbler och vitvaror, bilar från Europa.' },
      ],
    },
    cta: {
      title: 'Vi räknar på transporten av ditt gods',
      text: 'Lämna telefonnummer och sträcka. Logistikern ringer upp, väljer fordon och ger dig priset.',
      button: 'Få pris',
      or: 'eller skriv till oss',
      orMobile: 'Skriv till oss på',
    },
    related: 'Fler tjänster',
    cargoTitle: 'Vad vi kör',
    pricesTitle: 'Priser',
  },

  home: {
    meta: {
      title: 'Godstransport Sverige – Ukraina och Europa | GR Logistics',
      description:
        'Godstransport mellan Sverige, Europa och Ukraina och inom hela Ukraina: skåpbil, trailer, specialtransport, biltransport. Sjö- och flygfrakt.',
    },
    eyebrow: 'Väg · Flyg · Sjö',
    h1: 'Godstransport',
    h1Accent: 'inom Ukraina och utomlands',
    lead: 'Vi hittar ett fordon för ditt gods och skickar fordonet till valfri lastplats inom 2 timmar. Vi kör i hela Ukraina och Europa, fraktar med båt och flyg från Asien och USA och ordnar förtullningen.',
    bullets: ['Skåpbil från 1,2 €/km, trailer från 1,5 €/km i Europa', 'Eget fordon eller samlastning i din riktning', 'Logistiker tillgänglig dygnet runt', 'Villkoren skrivna i uppdraget'],
    faq: [
      {
        q: 'Hur får jag veta vad transporten kostar?',
        a: 'Fyll i formuläret eller ring. Logistikern kontrollerar rutt, vikt och volym, väljer fordon och ger dig priset. När du har godkänt skriver vi under transportuppdraget och bokar fordonet till ditt datum.',
      },
      {
        q: 'Vad består priset av?',
        a: 'Grunden är avståndet och fordonstypen. Vikt och volym, godsets särdrag (ömtåligt, överdimensionerat), antal lastplatser, bärare och efterfrågan på sträckan påverkar också: en resa utan returlast kostar mer.',
      },
      {
        q: 'Hur kan jag frakta billigare?',
        a: 'Om godset bara tar en del av fordonet lönar sig samlastning: du betalar bara för din plats. I gengäld får du anpassa dig till huvudresans datum.',
      },
      {
        q: 'Vem ansvarar för godset på vägen?',
        a: 'Enligt uppdraget ansvarar transportören. Vid lastning kontrollerar föraren skick och surrning. Vid internationella resor gäller CMR-försäkring, utökad försäkring går att få på begäran.',
      },
      {
        q: 'Hur betalar man?',
        a: 'Betalningssättet står i transportuppdraget. Hela betalningen ska göras innan lossningen börjar. Handläggaren kan be om förskott för att boka fordonet.',
      },
      {
        q: 'Kan jag beställa bärare också?',
        a: 'Ja. Vi ordnar folk till lastning och lossning, och vid flytt även till att montera ned möbler och packa.',
      },
      {
        q: 'Kan jag åka med godset?',
        a: 'Ja, i skåpbilar och lastbilar finns oftast en passagerarplats. Skriv det i förfrågan så väljer vi rätt fordon.',
      },
      {
        q: 'Kör ni även utanför Ukraina?',
        a: 'Ja. Vi kör från Ukraina till europeiska länder och tillbaka, inom Europa, och fraktar gods från Asien och USA med båt och flyg.',
      },
    ],
  },

  vehicles: [
    {
      id: 'bus',
      name: 'Skåpbil',
      use: 'Flytt, möbler, vitvaror, små partier',
      specs: [
        { label: 'Lastkapacitet', value: '1–2 t' },
        { label: 'Volym', value: 'upp till 20 m³' },
        { label: 'Lastutrymme, L×B×H', value: 'upp till 4,8×2,2×2,2 m' },
        { label: 'Pallar', value: 'upp till 8–10' },
      ],
      price: 'från 1,3 €/km',
    },
    {
      id: 't5',
      name: 'Lastbil 5 t',
      use: 'Kommersiellt gods, pallar, kontorsflytt',
      specs: [
        { label: 'Lastkapacitet', value: 'upp till 5 t' },
        { label: 'Volym', value: 'upp till 36–45 m³' },
        { label: 'Lastutrymme, L×B×H', value: 'upp till 7,2×2,45×2,5 m' },
        { label: 'Pallar', value: 'upp till 15–18' },
      ],
      price: 'från 1,7 €/km',
    },
    {
      id: 't10',
      name: 'Lastbil 10 t',
      use: 'Byggmaterial, utrustning, större partier',
      specs: [
        { label: 'Lastkapacitet', value: 'upp till 10 t' },
        { label: 'Volym', value: 'upp till 50 m³' },
        { label: 'Lastutrymme, L×B×H', value: 'upp till 9×2,45×2,7 m' },
        { label: 'Pallar', value: 'upp till 22' },
      ],
      price: 'från 2,1 €/km',
    },
    {
      id: 'fura',
      name: 'Trailer (kapell)',
      use: 'Hela laster inom Ukraina och till Europa',
      specs: [
        { label: 'Lastkapacitet', value: 'upp till 22 t' },
        { label: 'Volym', value: '86–92 m³' },
        { label: 'Lastutrymme, L×B×H', value: '13,6×2,45×2,7 m' },
        { label: 'Pallar', value: 'upp till 33–34' },
      ],
      price: 'från 1,5 €/km',
    },
    {
      id: 'coupler',
      name: 'Lastbil med släp (tandem)',
      use: 'Lätt och skrymmande gods, när kubikmetrarna räknas',
      specs: [
        { label: 'Lastkapacitet', value: 'upp till 22 t' },
        { label: 'Volym', value: '110–120 m³' },
        { label: 'Lastutrymme', value: '2 × 7,7 m' },
        { label: 'Pallar', value: 'upp till 36–38' },
      ],
      price: 'från 1,7 €/km',
    },
    {
      id: 'carrier',
      name: 'Biltransportbil',
      use: 'Nya och begagnade bilar, flera per resa',
      specs: [
        { label: 'Kapacitet', value: 'upp till 8 personbilar' },
        { label: 'Varianter', value: 'bärgningsbil, öppen, täckt' },
        { label: 'Även', value: 'motorcyklar, krockade bilar' },
      ],
      price: 'från 0,9 €/km',
    },
    {
      id: 'lowbed',
      name: 'Maskintrailer',
      use: 'Bygg- och lantbruksmaskiner, överdimensionerat gods',
      specs: [
        { label: 'Lastkapacitet', value: 'upp till 400 t' },
        { label: 'Flak', value: 'lågt, utdragbart' },
        { label: 'Tillstånd', value: 'ordnar vi för rutten' },
      ],
      price: 'från 2,1 €/km',
    },
    {
      id: 'manipulator',
      name: 'Kranbil',
      use: 'Lastning utan mobilkran: block, kiosker, utrustning',
      specs: [
        { label: 'Flak', value: '6–8 m' },
        { label: 'Kran', value: '3 till 7 t' },
        { label: 'Transport', value: 'upp till 10 t' },
      ],
      price: 'från 2,1 €/km',
    },
    {
      id: 'reefer',
      name: 'Kylbil',
      use: 'Livsmedel, läkemedel, blommor i rätt temperatur',
      specs: [
        { label: 'Lastkapacitet', value: '1,5 till 22 t' },
        { label: 'Temperatur', value: 'från −20 till +20 °C' },
        { label: 'Pallar', value: 'upp till 33' },
      ],
      price: 'från 1,7 €/km',
    },
    {
      id: 'tipper',
      name: 'Tippbil / spannmålsbil',
      use: 'Sand, grus, jord, spannmål, gödsel',
      specs: [
        { label: 'Volym', value: '20–60 m³' },
        { label: 'Lastkapacitet', value: 'upp till 25–40 t' },
        { label: 'Lossning', value: 'genom tippning' },
      ],
      price: 'från 2,1 €/km',
    },
    {
      id: 'tanker',
      name: 'Tankbil',
      use: 'Livsmedelsvätskor och tekniska vätskor, olja, bränsle',
      specs: [
        { label: 'Volym', value: '20–40 m³' },
        { label: 'Typer', value: 'livsmedel, kemikalier, bränsle' },
      ],
      price: 'från 2,1 €/km',
    },
    {
      id: 'crane',
      name: 'Mobilkran',
      use: 'Lyft och montering av tunga laster på plats',
      specs: [
        { label: 'Kranens lyftkapacitet', value: '25–50 t' },
        { label: 'Debitering', value: 'per timme, minsta tid' },
      ],
      price: 'på förfrågan',
    },
  ],

  hubs: [
    {
      slug: 'ukraine',
      meta: {
        title: 'Godstransport inom Ukraina',
        description:
          'Transport mellan städer i Ukraina: skåpbil upp till 2 t, lastbil 5–10 t, trailer 22 t, överdimensionerat. Från 1,3 €/km, eget eller samlastat.',
      },
      h1: 'Godstransport inom Ukraina',
      lead: 'Vi kör mellan alla städer och byar i Ukraina: från några kartonger i samlastning till full trailer eller överdimensionerat gods på maskintrailer.',
      bullets: ['Skåpbil, lastbil 5–10 t, trailer 22 t', 'Eget fordon eller samlastning', 'Bärare vid behov'],
      sections: [
        {
          title: 'Vad vi gör',
          items: [
            'Transport mellan städer: Kyjiv, Lviv, Odesa, Dnipro, Charkiv, Vinnytsia, Uzjhorod och alla andra orter',
            'Kompletta flyttar av bostäder och kontor',
            'Kommersiellt gods: pallar, utrustning, byggmaterial',
            'Samlastning för små partier',
            'Överdimensionerat gods, maskiner, biltransportbilar, kranbilar, mobilkranar',
            'Kylbilar, tippbilar och spannmålsbilar, tankbilar',
          ],
        },
        {
          title: 'Så räknar vi priset',
          text: 'Priset beror på fordonstyp och avstånd. Vikt och volym, antal lastplatser, behov av bärare och efterfrågan på sträckan påverkar också. Från-priserna på webbplatsen är vägledande, det exakta priset får du av logistikern efter förfrågan.',
        },
      ],
      faq: [
        {
          q: 'Vad kostar en transport inom Ukraina?',
          a: 'En egen skåpbil upp till 2 t kostar från 1,3 €/km, en lastbil på 5 t från 1,7, en på 10 t från 2,1, en trailer på 22 t från 1,5 €/km. Exakt pris beror på gods och sträcka.',
        },
        {
          q: 'Hur snabbt kan ett fordon komma?',
          a: 'Det beror på lediga fordon i området. Ofta hittar vi ett till samma eller nästa dag; för ett fast datum är det bättre att boka i förväg.',
        },
        {
          q: 'Kör ni även till små orter och byar?',
          a: 'Ja, last- och lossningsadressen kan vara var som helst utom i områden med aktiva strider.',
        },
        {
          q: 'Kan någon följa med godset?',
          a: 'Ja, i skåpbilar och lastbilar finns oftast plats för en medföljare. Skriv det i förfrågan.',
        },
      ],
    },
    {
      slug: 'international',
      meta: {
        title: 'Internationell transport: Ukraina – Europa, Asien, USA',
        description:
          'Transport från Sverige och Europa till Ukraina och tillbaka, resor i Europa, import från Asien och USA med båt och flyg. Samlastning, containrar.',
      },
      h1: 'Internationell godstransport',
      lead: 'Vi kör gods från Ukraina till Europa och tillbaka, inom Europa, och ordnar leverans av varor från Asien och USA med båt eller flyg.',
      bullets: ['Ukraina ↔ Europa, resor inom EU', 'Import från Asien och USA: sjö, flyg', 'Dokument och förtullning'],
      sections: [
        {
          title: 'Länder',
          text: 'Sverige, Norge, Finland, Polen, Tyskland, Tjeckien, Slovakien, Ungern, Rumänien, Bulgarien, Österrike, Slovenien, Kroatien, Italien, Frankrike, Spanien, Nederländerna, Belgien, Baltikum med flera. För varje sträcka väljer vi fordon och transportsätt.',
        },
        {
          title: 'Från dörr till dörr',
          items: [
            'Fordon efter godsets vikt, volym och typ',
            'Lastning på avsändarens adress',
            'CMR och följedokument, förtullning via tullombud',
            'Leverans ända till mottagarens dörr',
          ],
        },
      ],
      faq: [
        {
          q: 'Hur räknas priset på en internationell transport?',
          a: 'På väg per kilometer eller fast pris för sträckan: skåpbil upp till 2 t cirka 1,2 €/km, trailer 22 t 1,5 €/km, en pall i samlastning från 0,4 €/km. Med båt och flyg per kubikmeter eller kilo.',
        },
        {
          q: 'Vem sköter tullen?',
          a: 'Förtullningen sköts av ett tullombud som är vår partner. Av dig behöver vi faktura, packlista och andra dokument för varorna.',
        },
        {
          q: 'Kan jag skicka ett litet parti?',
          a: 'Ja, vilken vikt som helst i samlastning. Från Kina i samlastad container eller med flyg.',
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
        title: 'Skåpbil upp till 2 t inom Ukraina från 1,3 €/km',
        description:
          'Skåpbil upp till 2 t och 20 m³ för flytt, möbler och små partier. Eget fordon eller samlastning, möjlighet att åka med, bärare.',
      },
      card: { icon: 'bus', title: 'Skåpbil upp till 2 t', text: 'Flytt, möbler, vitvaror, små partier', price: 'från 1,3 €/km' },
      h1: 'Transport med skåpbil upp till 2 ton',
      lead: 'Skåpbil av typen Sprinter, Crafter eller Master: rymlig, snabb och prisvärd för små laster i hela Ukraina.',
      bullets: ['Upp till 2 t och upp till 20 m³', 'Du kan åka med', 'Bärare vid behov'],
      priceFrom: 'från 1,3 €/km',
      intro: {
        title: 'Skåpbil för små laster',
        paragraphs: [
          'För gods upp till 2 ton är skåpbilen det vanligaste valet. Den är snabb på vägen, kommer lätt in på gårdar och fram till porten, och 20 m³ räcker till en lägenhetsflytt eller ett varuparti till en butik.',
          'Fordonet kommer till din adress, föraren surrar godset med spännband och kör direkt till målet utan omlastning. Vid behov åker en medföljare i hytten och bärare kommer till lastningen.',
        ],
      },
      cargo: {
        title: 'Vad vi kör med skåpbil',
        items: ['Saker och möbler vid flytt', 'Vitvaror', 'Kartonger, paket', 'Varor på 1–8 pallar', 'Reservdelar', 'Butiks- eller kontorsinredning'],
      },
      sections: [
        {
          title: 'När en skåpbil räcker',
          text: 'En skåpbil passar en etta eller tvåa, ett litet kontor eller ett parti upp till 2 ton. Tar godset mindre än halva utrymmet föreslår vi samlastning, som är billigare.',
        },
        {
          title: 'Vad som ingår i priset',
          items: ['Framkörning till din adress', 'Spännband för att surra godset', 'Plats för en medföljare', 'Extra lastplats enligt överenskommelse'],
        },
      ],
      prices: {
        title: 'Priser för skåpbil',
        rows: [
          { label: 'Egen skåpbil upp till 2 t', value: 'från 1,3 €/km' },
          { label: 'Saker och möbler (flytt)', value: 'från 1,3 €/km' },
          { label: 'Samlastning', value: 'från 0,4 €/km' },
          { label: 'Bärare', value: 'från 6 €/tim', note: 'minst 2 timmar' },
        ],
        note: 'Priserna är vägledande. Det exakta priset får du av logistikern efter förfrågan.',
      },
      vehicles: ['bus', 't5'],
      faq: [
        {
          q: 'Hur mycket får plats i en skåpbil?',
          a: 'Ett lastutrymme på upp till 20 m³ motsvarar ungefär innehållet i en etta: garderob, soffa, säng, kylskåp, tvättmaskin och 15–20 kartonger.',
        },
        {
          q: 'Kan jag åka med godset?',
          a: 'Ja, i hytten finns oftast en eller två passagerarplatser. Skriv det i förfrågan.',
        },
        {
          q: 'Hjälper föraren till att lasta?',
          a: 'Föraren surrar godset i lastutrymmet. För att bära är det bättre att beställa bärare: vi ordnar dem till både lastning och lossning.',
        },
      ],
    },
    {
      slug: 'trucks',
      group: 'ukraine',
      meta: {
        title: 'Transport med lastbil 5 och 10 t i Ukraina från 1,7 €/km',
        description:
          'Lastbilar på 5 t och 10 t för kommersiellt gods, pallar, utrustning och byggmaterial. Kapell, isolerat skåp, bakgavellyft. Från 1,7 €/km.',
      },
      card: { icon: 'truck', title: 'Lastbilar 5–10 t', text: 'Kommersiellt gods, pallar, utrustning', price: 'från 1,7 €/km' },
      h1: 'Transport med lastbil på 5 och 10 ton',
      lead: 'Medelstora lastbilar för företag: varupartier, pallar, utrustning, byggmaterial. Påbyggnaden väljer vi efter gods och lastningssätt.',
      bullets: ['Upp till 10 t och upp till 50 m³', 'Kapell, isolerat skåp, bakgavellyft', 'Lastning ovanifrån, från sidan, bakifrån'],
      priceFrom: 'från 1,7 €/km',
      intro: {
        title: 'Lastbilar för företag',
        paragraphs: [
          'Lastbilar på 5 och 10 ton täcker de flesta företags behov: påfyllning av lager, leverans till kunder, transport av utrustning och byggmaterial. I pris och kapacitet ligger de mellan skåpbil och trailer.',
          'Påbyggnaden väljer vi efter godset: kapell om man lastar från sidan eller ovanifrån, slutet skåp för varor som inte tål damm, isolerat eller kylt för livsmedel, bakgavellyft om det inte finns truck på plats.',
        ],
      },
      cargo: {
        title: 'Vad vi kör',
        items: ['Varor på pall', 'Byggmaterial', 'Utrustning och verktygsmaskiner', 'Generatorer', 'Kabel och stålprodukter', 'Möbler och vitvaror i större mängd', 'Varor i kartonger, säckar, storsäckar', 'Jordbruksprodukter'],
      },
      sections: [
        {
          title: 'Påbyggnader',
          items: ['Kapell: mångsidigt, öppnas helt', 'Slutet metallskåp', 'Isolerat och kylt för livsmedel', 'Bakgavellyft för lastning utan truck'],
        },
        {
          title: 'För företag',
          text: 'Vi sköter regelbundna leveranser till lager och butiker, transport från tillverkare till kund samt flytt av kontor och lager. Villkor och betalningssätt står i avtalet.',
        },
      ],
      prices: {
        title: 'Priser för lastbil',
        rows: [
          { label: 'Lastbil upp till 5 t', value: 'från 1,7 €/km' },
          { label: 'Lastbil upp till 10 t', value: 'från 2,1 €/km' },
          { label: 'Samlastning', value: 'enligt överenskommelse' },
        ],
        note: 'Priserna är vägledande. Priset beror på vikt, volym, påbyggnad och sträcka.',
      },
      vehicles: ['t5', 't10'],
      faq: [
        {
          q: 'Vilken lastbil behöver jag: 5 eller 10 ton?',
          a: 'Gå efter vikt och antal pallar: upp till 15–18 pallar och 5 t en 5-tonsbil, upp till 22 pallar och 10 t en 10-tonsbil. Logistikern hjälper dig utifrån uppgifterna om godset.',
        },
        {
          q: 'Har ni fordon med bakgavellyft?',
          a: 'Ja, om det inte finns truck på plats hittar vi en lastbil med bakgavellyft. Skriv det i förfrågan.',
        },
        {
          q: 'Kan ni köra livsmedel?',
          a: 'Ja, för livsmedel väljer vi ett isolerat eller kylt fordon med rätt temperatur.',
        },
      ],
    },
    {
      slug: 'fura',
      group: 'ukraine',
      meta: {
        title: 'Trailer 22 t: hela laster inom Ukraina från 1,5 €/km',
        description:
          'Trailer 22 t, 86–92 m³, 33 pallar, samt tandem upp till 120 m³. Hela laster inom Ukraina och till Europa. Från 1,5 €/km.',
      },
      card: { icon: 'trailer', title: 'Trailer 22 t och tandem', text: 'Hela laster, upp till 34 pallar', price: 'från 1,5 €/km' },
      h1: 'Hela laster med trailer, 22 ton',
      lead: 'Kapelltrailrar och tandem för stora partier: upp till 22 ton, upp till 34 pallar eller upp till 120 m³ lätt och skrymmande gods.',
      bullets: ['Upp till 22 t, 86–120 m³', 'Upp till 33–38 pallar', 'Kapellet öppnas helt'],
      priceFrom: 'från 1,5 €/km',
      intro: {
        title: 'En hel last i ett fordon',
        paragraphs: [
          'En trailer är det billigaste sättet att köra ett stort parti: per ton eller pall betalar du mindre än med en mindre lastbil.',
          'Med trailer kör vi i hela Ukraina och till europeiska länder. För lätt men skrymmande gods erbjuder vi tandem upp till 120 m³, för livsmedel kylbilar.',
        ],
      },
      cargo: {
        title: 'Vad vi kör med trailer',
        items: ['Varor på pall', 'Byggmaterial', 'Stålkonstruktioner', 'Förpackningar', 'Möbler', 'Spannmål i storsäck', 'Livsmedel (kylda)', 'Lätt och skrymmande gods (tandem)'],
      },
      sections: [
        {
          title: 'Trailer eller tandem',
          text: 'En standardtrailer är 13,6 m lång och rymmer 86–92 m³. Är godset lätt men skrymmande lönar sig tandem: två lastutrymmen på 7,7 m ger upp till 120 m³.',
        },
        {
          title: 'Lastningssätt',
          items: ['Bakifrån, från lastkaj', 'Från sidan, med öppet kapell', 'Ovanifrån, utan stolpar och tvärbalkar', 'Flera last- eller lossningsplatser'],
        },
      ],
      prices: {
        title: 'Priser för trailer',
        rows: [
          { label: 'Trailer 22 t (kapell)', value: 'från 1,5 €/km' },
          { label: 'Tandem upp till 120 m³', value: 'från 1,7 €/km' },
          { label: 'Trailer i Europa', value: 'från 1,5 €/km' },
        ],
        note: 'Priserna är vägledande. Priset beror på sträcka, säsong och returlast.',
      },
      vehicles: ['fura', 'coupler'],
      faq: [
        {
          q: 'Hur många pallar får plats i en trailer?',
          a: 'I en standardtrailer på 13,6 m får 33–34 europapallar plats, i en tandem upp till 36–38.',
        },
        {
          q: 'Kan jag lasta på ett ställe och lossa på flera?',
          a: 'Ja, en rutt med flera stopp kommer vi överens om i förväg och räknar in i priset.',
        },
        {
          q: 'Kör ni trailer utomlands?',
          a: 'Ja, vi kör till europeiska länder och tillbaka. Vägledande pris är 1,5 €/km.',
        },
      ],
    },
    {
      slug: 'negabaryt',
      group: 'ukraine',
      meta: {
        title: 'Specialtransport med maskintrailer från 2,1 €/km',
        description:
          'Överdimensionerat och tungt gods upp till 400 t: bygg- och lantbruksmaskiner, utrustning, moduler. Maskintrailrar, tillstånd, ruttplan.',
      },
      card: { icon: 'oversized', title: 'Specialtransport', text: 'Maskiner och utrustning upp till 400 t', price: 'från 2,1 €/km' },
      h1: 'Transport av överdimensionerat gods',
      lead: 'På maskintrailrar och flak kör vi det som inte får plats i ett vanligt fordon: maskiner, utrustning, konstruktioner, vindkraftsblad och transformatorer. Inom Ukraina och utomlands. Vi ordnar tillstånd och planerar rutten.',
      bullets: ['Upp till 400 t', 'Maskintrailrar och utdragbara släp', 'Tillstånd och rutt för ditt gods', 'Inom Ukraina och utomlands'],
      priceFrom: 'från 2,1 €/km',
      cargo: {
        title: 'Vad vi kör',
        items: ['Grävmaskiner, lastare, bandschaktare', 'Traktorer och skördetröskor', 'Vägmaskiner', 'Industriutrustning och produktionslinjer', 'Stålkonstruktioner, tankar', 'Kiosker, bodar, modulbyggnader', 'Betongelement, plattor', 'Vindkraftsblad', 'Transformatorer och energiutrustning'],
      },
      sections: [
        {
          title: 'Så går det till',
          items: [
            'Du skickar mått, vikt och foton på godset',
            'Vi väljer maskintrailer eller flak',
            'Vi planerar rutten efter broar, ledningar och begränsningar',
            'Vi ordnar tillstånd för transporten',
            'Vid behov ordnar vi följebil och kran för lastningen',
          ],
        },
      ],
      prices: {
        title: 'Priser för specialtransport',
        rows: [
          { label: 'Maskintrailer inom Ukraina', value: 'från 2,1 €/km' },
          { label: 'Tillstånd och följebil', value: 'räknas separat' },
        ],
        note: 'Vi räknar på varje transport för sig: priset beror på mått, vikt och rutt.',
      },
      vehicles: ['lowbed', 'manipulator', 'crane'],
      faq: [
        {
          q: 'Vad är överdimensionerat gods?',
          a: 'Gods som är bredare än 2,6 m, med fordonet högre än 4 m, längre än 22 m eller tyngre än tillåtet axeltryck. Det kräver tillstånd och en godkänd rutt.',
        },
        {
          q: 'Hur lång tid tar tillstånden?',
          a: 'Det beror på mått och rutt. Hör därför av dig i god tid.',
        },
        {
          q: 'Kan ni hämta maskiner i Europa?',
          a: 'Ja, med maskintrailer kör vi från Sverige, Polen, Tyskland och andra EU-länder till Ukraina.',
        },
      ],
    },
    {
      slug: 'avtovoz',
      group: 'ukraine',
      meta: {
        title: 'Biltransport till Ukraina och inom Ukraina',
        description:
          'Biltransport med transportbil och bärgningsbil inom Ukraina och från Europa: personbilar, motorcyklar, elbilar, krockade bilar. Öppet och täckt.',
      },
      card: { icon: 'car', title: 'Biltransportbil', text: 'Bilar inom Ukraina och från Europa', price: 'från 0,9 €/km' },
      h1: 'Biltransport',
      lead: 'En bil kör vi på bärgningsbil, flera på biltransportbil: inom Ukraina, från Europa till Ukraina och tillbaka.',
      bullets: ['Bärgningsbil för 1–2 bilar, transportbil upp till 8', 'Öppna och täckta biltransportbilar', 'Krockade och ej körbara bilar'],
      priceFrom: 'från 0,9 €/km',
      cargo: {
        title: 'Vad vi kör',
        items: ['Personbilar', 'Stadsjeepar och minibussar', 'Elbilar', 'Motorcyklar och fyrhjulingar', 'Krockade bilar', 'Nya bilar från återförsäljare'],
      },
      sections: [
        {
          title: 'Varianter',
          items: ['Bärgningsbil för en eller två bilar: snabbt, utan att vänta på full last', 'Transportbil upp till 8 bilar: billigare per bil', 'Täckt transport för dyra bilar och veteranbilar'],
        },
        {
          title: 'Från Europa',
          text: 'Vi hämtar bilar från Sverige, Litauen, Polen, Tyskland och andra länder: från auktion, återförsäljare eller privatperson. Vi hjälper till med dokumenten för gränsen.',
        },
      ],
      prices: {
        title: 'Priser för biltransport',
        rows: [
          { label: 'Inom Ukraina', value: 'från 0,9 €/km' },
          { label: 'Från Litauen till Ukraina', value: 'från 850 €' },
        ],
        note: 'Priset beror på modell, vikt, sträcka och antal bilar.',
      },
      vehicles: ['carrier'],
      faq: [
        {
          q: 'Kör ni en bil som inte går?',
          a: 'Ja, vi lastar den med vinsch. Beskriv bilens skick i förfrågan.',
        },
        {
          q: 'Är bilen försäkrad under transporten?',
          a: 'Enligt avtalet ansvarar transportören för bilen. Extra försäkring går att få på begäran.',
        },
      ],
    },
    {
      slug: 'manipulator',
      group: 'ukraine',
      meta: {
        title: 'Kranbil i Kyjiv och hela Ukraina',
        description:
          'Lastbil med flak på 6–8 m och kran upp till 7 t: lastning och transport av block, kiosker, utrustning och byggmaterial utan separat kran.',
      },
      card: { icon: 'manipulator', title: 'Kranbil', text: 'Lastar och kör själv', price: 'från 2,1 €/km' },
      h1: 'Kranbil',
      lead: 'En lastbil med egen kran lastar, kör och lossar godset själv, även där det inte finns truck eller mobilkran.',
      bullets: ['Flak 6–8 m', 'Kran 3 till 7 t', 'Kyjiv med omnejd och hela Ukraina'],
      priceFrom: 'från 2,1 €/km',
      cargo: {
        title: 'Vad vi kör',
        items: ['Byggmaterial på pall', 'Betongringar, block, plattor', 'Kiosker, byggbodar', 'Generatorer, utrustning', 'Containrar', 'Kassaskåp och tunga föremål'],
      },
      sections: [
        {
          title: 'Varför kranbil',
          text: 'Du behöver inte beställa kran och lastbil var för sig: ett fordon gör allt. På små byggen sparar det tid och pengar.',
        },
      ],
      prices: {
        title: 'Priser',
        rows: [
          { label: 'Kranbil (transport)', value: 'från 2,1 €/km' },
          { label: 'Arbete i staden', value: 'per timme, på förfrågan' },
        ],
        note: 'Priset beror på kranens kapacitet, arbetstid och avstånd.',
      },
      vehicles: ['manipulator', 'crane'],
      faq: [
        {
          q: 'Hur mycket lyfter kranen?',
          a: 'Det beror på kranen och räckvidden: intill bilen upp till 7 t, med utskjuten arm mycket mindre. Berätta vikten och avståndet från bilen till platsen, så väljer vi rätt fordon.',
        },
      ],
    },
    {
      slug: 'avtokran',
      group: 'ukraine',
      meta: {
        title: 'Hyra mobilkran 25–50 t i Kyjiv med omnejd',
        description:
          'Mobilkran för montering, lastning och lyft av tunga laster. Kapacitet 25–50 t, debitering per timme, kan kombineras med maskintrailer.',
      },
      card: { icon: 'crane', title: 'Mobilkran', text: 'Lyft och montering upp till 50 t', price: 'på förfrågan' },
      h1: 'Hyra mobilkran',
      lead: 'Mobilkran med 25–50 tons kapacitet för lastning, lossning och montering. Kan kombineras med maskintrailer eller trailer för transporten.',
      bullets: ['25–50 t', 'Debitering per timme', 'Tillsammans med transport'],
      cargo: {
        title: 'Vad den används till',
        items: ['Lastning av maskiner på maskintrailer', 'Montering av stålkonstruktioner', 'Placering av utrustning', 'Lossning av byggmaterial', 'Montering av modulbyggnader'],
      },
      sections: [
        {
          title: 'Vad vi behöver för offerten',
          items: ['Lastens vikt och mått', 'Avstånd från kranen till monteringsplatsen', 'Adress och tillfart', 'Beräknad arbetstid'],
        },
      ],
      vehicles: ['crane', 'lowbed'],
      faq: [
        {
          q: 'Hur debiteras mobilkranen?',
          a: 'Per timme, med en minsta tid. Framkörning utanför staden räknas separat.',
        },
      ],
    },
    {
      slug: 'pereizd',
      group: 'ukraine',
      meta: {
        title: 'Flytt inom Ukraina och till Europa',
        description:
          'Komplett flytt: skåpbil 15–20 m³, bärare från 6 €/tim, packning, till en annan stad eller utomlands. Eget fordon från 1,3 €/km.',
      },
      card: { icon: 'moving', title: 'Flytt', text: 'Bostad, kontor, annan stad eller utomlands', price: 'från 1,3 €/km' },
      h1: 'Flytt av bostäder och kontor',
      lead: 'Vi kör dina saker, möbler och vitvaror till en annan stad eller ett annat land. På begäran bärare, packning och nedmontering av möbler.',
      bullets: ['Eget fordon från 1,3 €/km', 'Bärare från 6 €/tim', 'Inom Ukraina och till Europa'],
      priceFrom: 'från 1,3 €/km',
      intro: {
        title: 'Flytta utan bekymmer',
        paragraphs: [
          'Att flytta till en annan stad är mer än bara ett fordon. Möblerna ska monteras ned, sakerna packas, allt bäras ut och lika varsamt bäras in på det nya stället. Vi gör så mycket du vill: från bara fordonet till en komplett flytt.',
          'Fordonet väljer vi efter mängden: till en etta räcker en skåpbil på 15–20 m³, till mer behövs en lastbil. Du kan åka med dina saker eller överlåta allt åt oss.',
        ],
      },
      cargo: {
        title: 'Vad vi flyttar',
        items: ['Möbler', 'Vitvaror', 'Personliga saker i kartong', 'Kontorsmöbler och teknik', 'Dokument och arkiv', 'Krukväxter'],
      },
      sections: [
        {
          title: 'Komplett flytt',
          items: ['Fordon efter mängden', 'Folk till lastning och lossning', 'Nedmontering och montering av möbler', 'Packmaterial', 'Uppbärning till våningen'],
        },
        {
          title: 'Flytt utomlands',
          text: 'Vi kör saker till Sverige, Polen, Tyskland, Tjeckien, Slovenien och andra europeiska länder och hjälper till med dokumenten för gränsen. Priset räknar vi från fall till fall: efter land, volym och sätt, eget fordon eller samlastning.',
        },
      ],
      prices: {
        title: 'Priser för flytt',
        rows: [
          { label: 'Eget fordon 15–20 m³', value: 'från 1,3 €/km' },
          { label: 'Samlastning', value: 'från 0,4 €/km' },
          { label: 'Bärare', value: 'från 6 €/tim', note: 'minst 2 timmar' },
          { label: 'Flytt till Europa', value: 'från 0,3 €/km' },
        ],
        note: 'Priserna är vägledande. Det exakta priset ger vi när vi vet volymen.',
      },
      vehicles: ['bus', 't5'],
      faq: [
        {
          q: 'Hur vet jag vilket fordon jag behöver?',
          a: 'Skriv upp de stora sakerna (garderober, soffa, vitvaror) och ungefär hur många kartonger det är, eller skicka foton i en meddelandeapp. Logistikern väljer rätt fordon.',
        },
        {
          q: 'Går det att flytta billigare?',
          a: 'Ja, med samlastning: du betalar bara för platsen som sakerna tar. Datumet beror då på huvudresan.',
        },
        {
          q: 'Kan ett husdjur följa med?',
          a: 'Stäm av med logistikern: i vissa fordon går det med en medföljare.',
        },
      ],
    },
    {
      slug: 'zbirni',
      group: 'ukraine',
      meta: {
        title: 'Samlastning inom Ukraina och till Europa',
        description:
          'Samlastning för små partier: du betalar bara för din plats. Inom Ukraina från 0,4 €/km, till Europa från 0,4 €/km per pall.',
      },
      card: { icon: 'groupage', title: 'Samlastning', text: 'Du betalar bara för din plats', price: 'från 0,4 €/km' },
      h1: 'Transport med samlastning',
      lead: 'Ett litet parti behöver inget eget fordon. Vi lägger till ditt gods på en resa i samma riktning och du betalar bara för platsen det tar.',
      bullets: ['Ingen minsta vikt', 'Inom Ukraina och till Europa', 'Billigare än eget fordon'],
      priceFrom: 'från 0,4 €/km',
      sections: [
        {
          title: 'Vem det passar',
          items: ['Några pallar eller kartonger', 'Liten flytt', 'Regelbundna små leveranser', 'När datumet inte brådskar'],
        },
        {
          title: 'Att tänka på',
          text: 'Samlastning är billigare, men lastningsdatumet beror på huvudresan. Måste godset komma fram en bestämd dag är eget fordon bättre.',
        },
      ],
      prices: {
        title: 'Priser för samlastning',
        rows: [
          { label: 'Samlastning inom Ukraina', value: 'från 0,4 €/km' },
          { label: 'Pall upp till 300 kg till Europa', value: 'från 0,4 €/km' },
        ],
        note: 'Priserna är vägledande och beror på sträcka och volym.',
      },
      vehicles: ['bus', 'fura'],
      faq: [
        {
          q: 'Hur mycket billigare är samlastning?',
          a: 'Det beror på volym och sträcka. Ju mindre plats godset tar, desto mer sparar du jämfört med eget fordon.',
        },
      ],
    },
    {
      slug: 'palety',
      group: 'ukraine',
      meta: {
        title: 'Palltransport inom Ukraina: 1 till 34 pallar',
        description:
          'Transport av varor på pall: skåpbil upp till 8–10 pallar, lastbil upp till 22, trailer upp till 34. Kapell, isolerat, bakgavellyft, sidolastning.',
      },
      card: { icon: 'pallet', title: 'Pallar', text: '1 till 34 pallar per resa', price: 'från 1,3 €/km' },
      h1: 'Palltransport',
      lead: 'Från en enda pall i samlastning till full trailer med 34 pallar. Fordonet väljer vi efter antal pallar, vikt och lastningssätt.',
      bullets: ['1–34 pallar', 'Bakgavellyft och öppningsbart kapell', 'Isolerat skåp för livsmedel'],
      priceFrom: 'från 1,3 €/km',
      cargo: {
        title: 'Vad vi kör på pall',
        items: ['Livsmedel och drycker', 'Byggmaterial', 'Vitvaror', 'Varor till butikskedjor', 'Elmaterial, kabel', 'Råvaror och färdiga varor'],
      },
      sections: [
        {
          title: 'Hur många pallar får plats',
          items: ['Skåpbil: upp till 8–10 pallar', 'Lastbil 5 t: upp till 15–18 pallar', 'Lastbil 10 t: upp till 22 pallar', 'Trailer: upp till 33–34 pallar'],
        },
      ],
      vehicles: ['bus', 't5', 't10', 'fura'],
      faq: [
        {
          q: 'Kan jag skicka en enda pall?',
          a: 'Ja, i samlastning med ett fordon som kör i din riktning.',
        },
      ],
    },

    {
      slug: 'kyiv',
      group: 'ukraine',
      meta: {
        title: 'Godstransport i Kyjiv: stad, omnejd, hela Ukraina',
        description:
          'Transport i Kyjiv med omnejd: skåpbil från 8 €/tim, bärare, flytt. Från Kyjiv till hela Ukraina från 1,3 €/km. Hämtning i alla stadsdelar.',
      },
      card: { icon: 'city', title: 'Transport i Kyjiv', text: 'Staden, omnejden och resor från Kyjiv', price: 'från 8 €/tim' },
      h1: 'Godstransport i Kyjiv',
      lead: 'Vi kör i Kyjiv, till omnejden eller från Kyjiv till vilken stad som helst i Ukraina. Skåpbil, lastbil, bärare: efter uppdraget.',
      bullets: ['I staden per timme', 'Kyjiv oblast och hela Ukraina', 'Bärare och flytt'],
      priceFrom: 'från 8 €/tim',
      intro: {
        title: 'Skåpbil i Kyjiv',
        paragraphs: [
          'I staden räknar vi per timme: minst 2 timmar, därefter betalar du för faktisk tid. Utanför staden gäller kilometerpris.',
          'Vi kör på båda sidor om Dnepr och till Brovary, Irpin, Butja, Vysjneve, Boryspil och andra orter i området. För resor från Kyjiv till andra städer gäller våra vanliga priser för Ukraina.',
        ],
      },
      cargo: {
        title: 'Vad vi kör i Kyjiv',
        items: ['Flytt av bostäder och kontor', 'Möbler och vitvaror från butik', 'Byggmaterial', 'Varor till lager och butiker', 'Bortforsling av gamla möbler', 'Utrustning'],
      },
      sections: [
        {
          title: 'Så sparar du',
          items: [
            'Boka i förväg, särskilt till månadsslut och helger',
            'Ange exakta mått och vikt så att du inte betalar för ett för stort fordon',
            'Gör allt klart innan fordonet kommer: även väntetid kostar',
            'Låt vitvaror och sanitetsporslin stå kvar i originalförpackningen',
          ],
        },
      ],
      prices: {
        title: 'Priser i Kyjiv',
        rows: [
          { label: 'Skåpbil i staden', value: 'från 8 €/tim', note: 'minst 2 timmar' },
          { label: 'Lastbil 3–5 t i staden', value: 'från 13 €/tim', note: 'minst 2 timmar' },
          { label: 'Utanför staden', value: 'från 0,4 €/km' },
          { label: 'Bärare', value: 'från 6 €/tim' },
          { label: 'Från Kyjiv till hela Ukraina', value: 'från 1,3 €/km' },
        ],
        note: 'Priserna är vägledande. Det exakta priset får du av logistikern efter förfrågan.',
      },
      vehicles: ['bus', 't5', 'manipulator'],
      faq: [
        {
          q: 'Hur räknas en resa i staden?',
          a: 'Per timme: minst 2 timmar, därefter faktisk tid. Om fordonet lämnar staden tillkommer kilometerpriset.',
        },
        {
          q: 'Kan jag få ett fordon redan i dag?',
          a: 'Ofta ja, om något är ledigt. Boka i förväg för att vara säker på tiden.',
        },
        {
          q: 'Arbetar ni även i Kyjiv oblast?',
          a: 'Ja: Brovary, Boryspil, Irpin, Butja, Vysjneve, Obuchiv, Bila Tserkva och andra orter.',
        },
      ],
    },
    {
      slug: 'refrigerator',
      group: 'ukraine',
      meta: {
        title: 'Kyltransport inom Ukraina och till Europa',
        description:
          'Kylbilar 1,5 till 22 t för livsmedel och temperaturkänsligt gods. Från −20 till +20 °C. Inom Ukraina från 1,7 €/km.',
      },
      card: { icon: 'reefer', title: 'Kyltransport', text: 'Livsmedel och temperaturkänsligt gods', price: 'från 1,7 €/km' },
      h1: 'Kyltransport',
      lead: 'Vi kör livsmedel, läkemedel, blommor och annat gods som kräver jämn temperatur: inom Ukraina och till europeiska länder.',
      bullets: ['1,5 till 22 t', 'från −20 till +20 °C', 'Förkyld före lastning'],
      priceFrom: 'från 1,7 €/km',
      cargo: {
        title: 'Vad vi kör',
        items: ['Kött och fisk', 'Mejeriprodukter', 'Frukt och grönsaker', 'Frysta varor', 'Konfektyr', 'Läkemedel', 'Blommor och växter', 'Drycker'],
      },
      sections: [
        {
          title: 'Så håller vi temperaturen',
          items: [
            'Temperaturen avtalar vi före lastning och skriver in i transportuppdraget',
            'Fordonet kommer redan kylt till rätt temperatur',
            'Temperaturen hålls ända till lossningen',
          ],
        },
        {
          title: 'Isolerat skåp eller kylbil',
          text: 'Ett isolerat skåp bara bevarar temperaturen och passar därför korta resor och gods utan stränga krav. En kylbil har kylaggregat och håller inställd temperatur även på långa sträckor.',
        },
      ],
      prices: {
        title: 'Priser för kyltransport',
        rows: [
          { label: 'Kylbil upp till 5 t', value: 'från 2,1 €/km' },
          { label: 'Kyltrailer 22 t', value: 'från 1,7 €/km' },
        ],
        note: 'Priserna är vägledande och beror på temperatur och sträcka.',
      },
      vehicles: ['reefer', 't5'],
      faq: [
        {
          q: 'Kan olika livsmedel köras tillsammans?',
          a: 'Bara om de kräver samma temperatur och inte tar lukt av varandra. Skriv i förfrågan vilka varor det gäller.',
        },
        {
          q: 'Behövs dokument för livsmedel?',
          a: 'Ja, för livsmedel behövs följedokument från avsändaren. Vid internationella resor behövs fler, logistikern berättar vilka.',
        },
      ],
    },
    {
      slug: 'bulk',
      group: 'ukraine',
      meta: {
        title: 'Bulktransport med tippbil',
        description:
          'Sand, grus, jord, spannmål, gödsel: tippbilar och spannmålsbilar på 20–60 m³ i hela Ukraina. Från 2,1 €/km, hela laster.',
      },
      card: { icon: 'bulk', title: 'Bulkgods', text: 'Tippbilar och spannmålsbilar 20–60 m³', price: 'från 2,1 €/km' },
      h1: 'Transport av bulkgods',
      lead: 'Tippbilar och spannmålsbilar för lösa byggmaterial, spannmål och gödsel. Hela laster till bygget, silon eller lagret.',
      bullets: ['Flak 20–60 m³', 'Tippbilar och spannmålsbilar', 'I hela Ukraina'],
      priceFrom: 'från 2,1 €/km',
      cargo: {
        title: 'Vad vi kör',
        items: ['Sand, makadam, stenkross, grus', 'Jord och matjord', 'Lättklinker', 'Vete, majs, korn', 'Solros, raps, soja', 'Mineralgödsel', 'Cement, salt', 'Torv, kol'],
      },
      sections: [
        {
          title: 'Fordon',
          items: ['Tippbil: för byggmaterial och jord', 'Spannmålsbil: för spannmål, oljeväxter och gödsel', 'Tipptrailer: för stora volymer'],
        },
      ],
      prices: {
        title: 'Priser',
        rows: [{ label: 'Tippbil / spannmålsbil', value: 'från 2,1 €/km' }],
        note: 'Priset beror på volym, avstånd och antal resor.',
      },
      vehicles: ['tipper'],
      faq: [
        {
          q: 'Kan jag beställa flera fordon samtidigt?',
          a: 'Ja, för stora volymer skickar vi flera fordon till samma lastplats. Ange volymen i förfrågan.',
        },
      ],
    },
    {
      slug: 'liquid',
      group: 'ukraine',
      meta: {
        title: 'Transport av vätskor med tankbil',
        description:
          'Livsmedelsvätskor och tekniska vätskor, olja, vatten, bränsle: tankbilar på 20–40 m³ inom Ukraina och till Europa. Tank efter godset.',
      },
      card: { icon: 'liquid', title: 'Vätskor', text: 'Tankbilar 20–40 m³', price: 'från 2,1 €/km' },
      h1: 'Transport av flytande gods',
      lead: 'Tanken väljer vi efter vätskans typ, egenskaper och volym: livsmedel, kemikalier eller bränsle. Hela laster inom Ukraina och till EU.',
      bullets: ['Tankbilar 20–40 m³', 'livsmedel, kemikalier, bränsle', 'Inom Ukraina och till Europa'],
      priceFrom: 'från 2,1 €/km',
      cargo: {
        title: 'Vad vi kör',
        items: ['Vegetabilisk olja', 'Mjölk och mejeriråvaror', 'Melass', 'Dricks- och processvatten', 'Tekniska vätskor', 'Flytande gödsel', 'Bränsle och oljeprodukter', 'Bitumen'],
      },
      sections: [
        {
          title: 'Typer av tankbilar',
          items: ['Livsmedel: rostfritt stål, för livsmedel', 'Kemikalier: för tekniska vätskor och gödsel', 'Bränsle: för oljeprodukter', 'Bitumen: uppvärmd'],
        },
      ],
      prices: {
        title: 'Priser',
        rows: [{ label: 'Tankbil', value: 'från 2,1 €/km' }],
        note: 'Priset beror på typ av tank, volym och sträcka.',
      },
      vehicles: ['tanker'],
      faq: [
        {
          q: 'Måste tanken tvättas?',
          a: 'För livsmedel måste tanken vara ren och förberedd för produkten. Tvättkraven kommer vi överens om i förväg.',
        },
      ],
    },

    // ——— International ———
    {
      slug: 'europe',
      group: 'international',
      meta: {
        title: 'Transport mellan Ukraina och Europa',
        description:
          'Transport mellan Ukraina och Sverige, Polen, Tyskland, Tjeckien, Slovenien och andra EU-länder. Skåpbil från 1,2 €/km, trailer från 1,5 €/km.',
      },
      card: { icon: 'europe', title: 'Europa', text: 'Ukraina ↔ EU och resor i Europa', price: 'från 1,2 €/km' },
      h1: 'Godstransport Ukraina – Europa',
      lead: 'Vi kör gods från Ukraina till EU-länder och tillbaka, och även mellan europeiska länder. Med eget fordon eller samlastning av vilken vikt som helst.',
      bullets: ['Skåpbil, trailer, maskintrailer, biltransportbil', 'Samlastning av vilken vikt som helst', 'CMR och förtullning'],
      priceFrom: 'från 1,2 €/km',
      intro: {
        title: 'Transport mellan Ukraina och EU',
        paragraphs: [
          'Vi kör kommersiellt gods, personliga saker, maskiner och bilar från Ukraina till europeiska länder och tillbaka. Eget fordon passar när datumet är viktigt, samlastning när partiet är litet och du vill spara.',
          'Vi sköter gränsdokumenten och förtullningen via tullombud. Du lämnar godset på lastplatsen och mottagaren får det vid dörren.',
        ],
      },
      cargo: {
        title: 'Vad vi kör',
        items: ['Kommersiellt gods', 'Pallar och samlastning', 'Utrustning och maskiner', 'Flyttgods', 'Bilar', 'Överdimensionerat gods'],
      },
      sections: [
        {
          title: 'Länder',
          text: 'Sverige, Finland, Tyskland, Österrike, Polen, Tjeckien, Slovakien, Ungern, Slovenien, Kroatien, Italien, Frankrike, Spanien, Nederländerna, Belgien, Litauen, Lettland, Estland, Rumänien, Bulgarien med flera.',
        },
        {
          title: 'Från dörr till dörr',
          items: ['Fordon som passar ditt gods', 'Lastning på din adress', 'CMR och följedokument', 'Förtullning via tullombud', 'Leverans ända till mottagarens dörr'],
        },
      ],
      prices: {
        title: 'Vägledande priser',
        rows: [
          { label: 'Skåpbil upp till 2 t', value: 'från 1,2 €/km' },
          { label: 'Trailer 22 t', value: 'från 1,5 €/km' },
          { label: 'Pall upp till 300 kg (samlastning)', value: 'från 0,4 €/km' },
          { label: 'Ukraina – Polen, trailer', value: 'från 1 000 €' },
          { label: 'Ukraina – Tyskland, trailer', value: 'från 2 000 €' },
        ],
        note: 'Priserna är vägledande: de beror på volym, sträcka, säsong och returlast.',
      },
      vehicles: ['bus', 'fura', 'carrier', 'lowbed'],
      faq: [
        {
          q: 'Vilka dokument behövs?',
          a: 'För kommersiellt gods: faktura, packlista och dokument för varorna, CMR upprättar vi. För personliga saker är listan kortare, logistikern hjälper dig.',
        },
        {
          q: 'Hur lång tid tar leverans till Europa?',
          a: 'Det beror på landet och väntetiden vid gränsen. Logistikern ger dig beräknad tid för din sträcka.',
        },
        {
          q: 'Kör ni även i Europa utan att passera Ukraina?',
          a: 'Ja, vi ordnar även transporter mellan EU-länder.',
        },
      ],
    },
    {
      slug: 'china',
      group: 'international',
      meta: {
        title: 'Frakt från Kina till Ukraina med båt och flyg',
        description:
          'Från Kina från dörr till dörr: båt från 55 dagar, flyg från 14 dagar. Samlastade och hela containrar, förtullning, leverans till dörren.',
      },
      card: { icon: 'china', title: 'Frakt från Kina', text: 'Båt och flyg, från dörr till dörr', price: 'på förfrågan' },
      h1: 'Frakt från Kina',
      lead: 'Vi hämtar varorna hos leverantören i Kina, fraktar dem med båt eller flyg genom Europa, förtullar och levererar till ditt lager.',
      bullets: ['Vilken vikt som helst', 'Båt från 55 dagar, flyg från 14', 'Förtullning och leverans till dörren'],
      priceFrom: 'på förfrågan',
      intro: {
        title: 'Import från Kina från dörr till dörr',
        paragraphs: [
          'Kina är den viktigaste varukällan för marknadsplatser, butiker och tillverkare. Vi ordnar hela kedjan: från leverantörens lager i Kina till ditt lager i Ukraina.',
          'Valet beror på brådska och budget. Båt är billigare men långsammare, flyg är snabbt men dyrare. Vi räknar på båda och säger vilket som passar dina varor.',
        ],
      },
      cargo: {
        title: 'Vad som fraktas från Kina',
        items: ['Utrustning och verktygsmaskiner', 'Elektronik', 'Byggmaterial', 'Biltillbehör och reservdelar', 'Möbler och beslag', 'Vitvaror', 'Varor till marknadsplatser på nätet'],
      },
      sections: [
        {
          title: 'Transportsätt',
          items: [
            'Båt: billigast, från 55–60 dagar via europeiska hamnar (Gdańsk, Gdynia, Constanța), sedan på väg till Ukraina',
            'Flyg: från 14 dagar till Kyjiv, för brådskande och värdefullt gods, flera gånger dyrare än båt',
            'Hel container (FCL) 20’ eller 40’: du betalar för hela containern',
            'Samlastad container (LCL): dina varor åker med andras, du betalar för dina kubikmeter',
          ],
        },
        {
          title: 'Så går det till',
          items: [
            'Du skickar vikt, volym, varuslag, fakturavärde och önskat transportsätt',
            'Vi kommer överens om rutt, tid och pris',
            'Vi hämtar varorna hos leverantören, kontrollerar dem och samlar dem vid behov på ett lager i Kina',
            'Vi skickar med båt eller flyg',
            'Förtullning i Ukraina: deklaration, varukoder, betalning av avgifter',
            'Vi levererar till ditt lager eller din adress, hela betalningen görs innan lossningen börjar',
          ],
        },
      ],
      prices: {
        title: 'Vad priset beror på',
        rows: [
          { label: 'Vikt och volym', value: 'kg eller m³' },
          { label: 'Transportsätt', value: 'båt / flyg' },
          { label: 'Varuslag och tull', value: 'enligt varukoden' },
          { label: 'Försäkring och förpackning', value: 'på begäran' },
        ],
        note: 'Priset sätter vi när vi har räknat på rutten för dina varor.',
      },
      vehicles: ['fura', 'bus'],
      faq: [
        {
          q: 'Vilken är den minsta sändningen?',
          a: 'Vilken vikt som helst, som samlastning. För stora mängder är hel container mer lönsamt.',
        },
        {
          q: 'Båt eller flyg?',
          a: 'Båt passar planerade inköp och tungt gods: billigt, men från 55 dagar. Flyg när varorna behövs snabbt eller är dyra och lätta.',
        },
        {
          q: 'Hjälper ni till med förtullningen?',
          a: 'Ja, det går via ett tullombud: deklaration, klassificering av varorna, beräkning och betalning av avgifter.',
        },
        {
          q: 'Fraktar ni med järnväg?',
          a: 'Nej, vi erbjuder inte järnvägstransport. Bara båt, flyg och väg.',
        },
      ],
    },
    {
      slug: 'sea',
      group: 'international',
      meta: {
        title: 'Containertransport till sjöss: FCL och LCL',
        description:
          'Sjöfrakt i 20’- och 40’-containrar och som samlastning via europeiska hamnar med leverans i Ukraina. Förtullning från dörr till dörr.',
      },
      card: { icon: 'sea', title: 'Sjöfrakt', text: 'FCL-containrar och LCL', price: 'per m³' },
      h1: 'Containertransport till sjöss',
      lead: 'Stora partier till sjöss i container eller som samlastning via europeiska hamnar, sedan på väg till ditt lager.',
      bullets: ['Containrar 20’, 40’, 40’ HC', 'Samlastning från 1 m³', 'Från hamn till lager, från dörr till dörr'],
      cargo: {
        title: 'Vad som fraktas till sjöss',
        items: ['Stora varupartier', 'Råvaror', 'Utrustning och verktygsmaskiner', 'Överdimensionerat gods i open top-container', 'Livsmedel i kylcontainer'],
      },
      sections: [
        {
          title: 'FCL eller LCL',
          items: [
            'FCL (full container load): hela containern är din, lönar sig från 15–20 m³',
            'LCL (less than container load): du betalar för dina kubikmeter eller ton, resten fylls av andra kunders gods',
          ],
        },
        {
          title: 'Containertyper',
          items: ['20’: upp till ~28 t, ~33 m³', '40’: upp till ~27 t, ~67 m³', '40’ High Cube: ~76 m³', 'Open Top för överdimensionerat gods, kylcontainer för livsmedel'],
        },
      ],
      vehicles: ['fura'],
      faq: [
        {
          q: 'Hur lång tid tar sjöfrakt?',
          a: 'Från Kina från 55–60 dagar till Ukraina, inklusive leverans från den europeiska hamnen. Exakt tid beror på lasthamnen och fartygens tidtabell.',
        },
        {
          q: 'Vilka hamnar använder ni?',
          a: 'Oftast Gdańsk, Gdynia och Constanța, sedan går godset på väg till Ukraina.',
        },
      ],
    },
    {
      slug: 'air',
      group: 'international',
      meta: {
        title: 'Flygfrakt till Ukraina',
        description:
          'Flygfrakt via europeiska flygplatser, sedan på väg till Ukraina. Från 14 dagar från Kina, för brådskande och värdefullt gods. Pris per kg.',
      },
      card: { icon: 'air', title: 'Flygfrakt', text: 'Brådskande och värdefullt gods', price: 'per kg' },
      h1: 'Flygfrakt',
      lead: 'När varorna behövs snabbt. Med flyg till europeiska flygplatser, sedan på väg till gränsen, genom tullen och ända till din dörr.',
      bullets: ['Från 14 dagar från Kina', 'Pris per kilo', 'Förtullning'],
      cargo: {
        title: 'Vad som skickas med flyg',
        items: ['Elektronik', 'Reservdelar', 'Varuprover', 'Medicinska produkter', 'Kläder och accessoarer', 'Brådskande reservdelar'],
      },
      sections: [
        {
          title: 'När man ska välja flyg',
          text: 'Flygfrakt kostar flera gånger mer än sjöfrakt men går mycket snabbare. Det passar lätt, värdefullt och brådskande gods, när ett stopp skulle kosta mer än frakten.',
        },
        {
          title: 'Hur vikten räknas',
          text: 'Den högre av två vikter gäller: verklig vikt eller volymvikt (volymen omräknad till kilo). Därför kostar lätta men stora kartonger mer.',
        },
      ],
      vehicles: ['bus'],
      faq: [
        {
          q: 'Vad får inte skickas med flyg?',
          a: 'För farligt gods, vissa batterier och vätskor gäller särskilda regler, eller så tas de inte emot. Skriv i förfrågan vilka varor det gäller.',
        },
      ],
    },
    {
      slug: 'poland',
      group: 'international',
      meta: {
        title: 'Transport Ukraina – Polen och Polen – Ukraina',
        description:
          'Transport till och från Polen: Warszawa, Wrocław, Poznań, Gdańsk, Lublin. Trailer från 1 000 €, skåpbil från 400 €, samlastning.',
      },
      card: { icon: 'flag', title: 'Polen', text: 'Vår populäraste sträcka', price: 'från 400 €' },
      h1: 'Godstransport Ukraina – Polen',
      lead: 'Vi kör till Polen och tillbaka varje vecka: skåpbil, trailer eller samlastning. Warszawa, Wrocław, Poznań, Kraków, Gdańsk, Lublin och andra städer.',
      bullets: ['Skåpbil från 400 €, trailer från 1 000 €', 'Samlastning av vilken vikt som helst', 'CMR och tull'],
      priceFrom: 'från 400 €',
      cargo: {
        title: 'Vad vi kör',
        items: ['Varor på pall', 'Utrustning', 'Möbler', 'Byggmaterial', 'Personliga saker', 'Bilar och maskiner'],
      },
      sections: [
        {
          title: 'Städer',
          text: 'Warszawa, Kraków, Wrocław, Poznań, Łódź, Gdańsk, Gdynia, Szczecin, Lublin, Rzeszów, Chełm, Katowice och alla andra adresser i Polen.',
        },
        {
          title: 'Via polska hamnar',
          text: 'Gdańsk och Gdynia är de viktigaste inkörsportarna för sjöcontainrar från Kina. Vi hämtar containern i hamnen och kör godset på väg till Ukraina.',
        },
      ],
      prices: {
        title: 'Vägledande priser',
        rows: [
          { label: 'Skåpbil upp till 2 t', value: 'från 400 €' },
          { label: 'Trailer 22 t', value: 'från 1 000 €' },
          { label: 'Samlastning', value: 'från 0,4 €/km per pall' },
        ],
        note: 'Priset beror på stad, volym och returlast.',
      },
      vehicles: ['bus', 'fura'],
      faq: [
        {
          q: 'Hur lång tid tar leverans till Polen?',
          a: 'Det beror på staden och väntetiden vid gränsen. Logistikern ger dig beräknad tid för din sträcka.',
        },
      ],
    },
    {
      slug: 'customs',
      group: 'international',
      meta: {
        title: 'Förtullning och lager vid polska gränsen',
        description: 'Import- och exportförtullning, T1, EUR.1, TIR, lagring och omlastning vid gränsen mellan Ukraina och Polen.',
      },
      card: { icon: 'docs', title: 'Tull och lager', text: 'Förtullning, lagring, omlastning', price: 'på förfrågan' },
      h1: 'Förtullning och lager vid polska gränsen',
      lead: 'Med partner vid polska gränsen ordnar vi dokumenten och lagrar godset så att det kan gå vidare utan dröjsmål.',
      bullets: ['Import, export, transitering', 'T1, EUR.1, EX, TIR', 'Lagring, omlastning, konsolidering'],
      sections: [
        {
          title: 'Förtullning',
          items: [
            'T1-dokument: upprättande och uppföljning av transitering',
            'Import: förtullning av varor vid införsel till EU',
            'EX-dokument: export av varor från EU',
            'Ursprungscertifikat EUR.1',
            'Transiteringsdeklaration för gods från länder utanför EU (Kina, USA, Sydkorea med flera)',
            'TIR-carnet: upprättande och uppföljning',
          ],
        },
        {
          title: 'Lager och logistik',
          items: ['Lagring', 'Omlastning', 'Samling och uppdelning av gods', 'Hitta transport', 'Hämtning av gods på flygplatser och i hamnar', 'Försäljning av varor i transit'],
        },
        {
          title: 'Dokument och rådgivning',
          items: ['Full hjälp med tull- och transportdokument', 'Rådgivning om tullförfaranden och utrikeshandel'],
        },
      ],
      vehicles: ['fura'],
      faq: [
        { q: 'Vad kostar förtullning?', a: 'Det beror på förfarandet och godset. Skriv vad du fraktar och vart, så ger vi dig priset.' },
        { q: 'Kan jag beställa bara tull eller lager, utan transport?', a: 'Ja, förtullning och lagring går också att beställa var för sig.' },
      ],
    },
    {
      slug: 'asia',
      group: 'international',
      meta: {
        title: 'Godstransport från Asien till Ukraina',
        description: 'Gods från Asien: Kina, Turkiet, Indien, Vietnam. Sjöcontainrar och flygfrakt med förtullning.',
      },
      card: { icon: 'china', title: 'Asien', text: 'Kina, Turkiet, Indien med flera', price: 'på förfrågan' },
      h1: 'Godstransport från Asien till Ukraina',
      lead: 'Vi fraktar varor från asiatiska länder med båt eller flyg: från hämtning hos leverantören till ditt lager i Ukraina.',
      bullets: ['Kina, Turkiet, Indien, Vietnam', 'Båt FCL/LCL eller flyg', 'Förtullning via tullombud'],
      cargo: { title: 'Vad vi kör', items: ['Kommersiellt gods', 'Pallar', 'Utrustning', 'Containrar'] },
      sections: [{ title: 'Så fraktar vi', text: 'Med båt i hela eller samlastade containrar, med flyg när det brådskar, sedan på väg inom Ukraina.' }],
      vehicles: ['fura'],
      faq: [
        { q: 'Vad kostar frakt från Asien?', a: 'Vi räknar på varje sändning för sig: efter land, volym, vikt och transportsätt.' },
        { q: 'Vilka dokument krävs?', a: 'Faktura och dokument för varorna; förtullningen sköter tullombudet.' },
      ],
    },
    {
      slug: 'usa',
      group: 'international',
      meta: {
        title: 'Godstransport USA – Ukraina',
        description: 'Gods från USA till Ukraina och till USA: sjöcontainrar och flygfrakt med förtullning.',
      },
      card: { icon: 'air', title: 'USA', text: 'Båt och flyg, i båda riktningar', price: 'på förfrågan' },
      h1: 'Godstransport USA – Ukraina',
      lead: 'Vi ordnar transport mellan USA och Ukraina med båt eller flyg, från dörr till dörr.',
      bullets: ['Båt: FCL-containrar och LCL-samlastning', 'Flyg för brådskande gods', 'Förtullning via tullombud'],
      cargo: { title: 'Vad vi kör', items: ['Kommersiellt gods', 'Pallar', 'Utrustning', 'Containrar'] },
      sections: [{ title: 'Så fraktar vi', text: 'Med båt via europeiska hamnar eller med flyg, sedan på väg till din adress.' }],
      vehicles: ['fura'],
      faq: [
        { q: 'Vad kostar frakt från USA?', a: 'Vi räknar på varje sändning för sig: efter volym, vikt, stad och transportsätt.' },
        { q: 'Vilka dokument krävs?', a: 'Faktura och dokument för varorna; förtullningen sköter tullombudet.' },
      ],
    },
    {
      slug: 'uae',
      group: 'international',
      meta: {
        title: 'Gods från Emiraten till Ukraina och tillbaka',
        description:
          'Transport Förenade Arabemiraten – Ukraina: Dubai, Sharjah, Abu Dhabi. FCL- och LCL-containrar via Jebel Ali, brådskande gods med flyg, tull.',
      },
      card: { icon: 'sea', title: 'Emiraten', text: 'Dubai, båt och flyg', price: 'på förfrågan' },
      h1: 'Godstransport Emiraten – Ukraina',
      lead: 'Vi hämtar varorna hos leverantören i Dubai, Sharjah eller Abu Dhabi, fraktar dem med båt eller flyg, förtullar och levererar till ditt lager. Även åt andra hållet: från Ukraina till Emiraten.',
      bullets: ['Dubai, Sharjah, Abu Dhabi', 'Båt FCL/LCL eller flyg', 'Förtullning och leverans till dörren'],
      priceFrom: 'på förfrågan',
      intro: {
        title: 'Komplett import från Emiraten',
        paragraphs: [
          'Emiraten är ett av världens största handelsnav. Genom Dubai går varor från Asien, Mellanöstern och Afrika, och där finns tusentals grossister och frizoner.',
          'Vi tar hand om hela kedjan: hämtning hos leverantören, frakt med båt eller flyg, förtullning och leverans i Ukraina. Vi räknar på båda alternativen och säger vilket som passar dina varor.',
        ],
      },
      cargo: {
        title: 'Vad som fraktas från Emiraten',
        items: ['Elektronik och vitvaror', 'Bildelar och däck', 'Utrustning', 'Byggmaterial', 'Varor till marknadsplatser på nätet', 'Livsmedel och drycker', 'Gods från frizoner'],
      },
      sections: [
        {
          title: 'Transportsätt',
          items: [
            'Båt: huvudalternativet för stora partier, containrar från hamnen Jebel Ali (Dubai) via europeiska hamnar, sedan på väg till Ukraina',
            'Hel container (FCL) 20’ eller 40’: du betalar för hela containern',
            'Samlastning (LCL): du betalar bara för dina kubikmeter',
            'Flyg: för brådskande, värdefullt och lätt gods via Dubais flygplatser',
          ],
        },
        {
          title: 'Så går det till',
          items: [
            'Du skickar vikt, volym, varuslag, fakturavärde och leverantörens adress',
            'Vi kommer överens om rutt, tid och pris',
            'Vi hämtar varorna hos leverantören eller i frizonen och förbereder dem för avsändning',
            'Vi skickar med båt eller flyg',
            'Förtullning i Ukraina via tullombud: deklaration, varukoder, avgifter',
            'Vi levererar till ditt lager eller din adress',
          ],
        },
      ],
      prices: {
        title: 'Vad priset beror på',
        rows: [
          { label: 'Vikt och volym', value: 'kg eller m³' },
          { label: 'Transportsätt', value: 'båt / flyg' },
          { label: 'Varuslag och tull', value: 'enligt varukoden' },
          { label: 'Försäkring och förpackning', value: 'på begäran' },
        ],
        note: 'Priset sätter vi när vi har räknat på rutten för dina varor.',
      },
      vehicles: ['fura', 'bus'],
      faq: [
        { q: 'Vad kostar frakt från Emiraten?', a: 'Vi räknar på varje sändning för sig: efter vikt, volym, transportsätt och avgifter. Skriv vad du fraktar så räknar vi.' },
        { q: 'Båt eller flyg?', a: 'Båt passar stora och tunga partier: billigare men långsammare. Flyg när varorna behövs snabbt eller är värdefulla och lätta.' },
        { q: 'Hjälper ni till med förtullningen?', a: 'Ja, det går via ett tullombud: deklaration, klassificering av varorna, beräkning och betalning av avgifter.' },
        { q: 'Fraktar ni även från Ukraina till Emiraten?', a: 'Ja, vi ordnar även motsatt riktning med båt eller flyg, med exportförtullning.' },
        { q: 'Vilka dokument krävs?', a: 'Faktura, packlista och dokument för varorna. Övriga transport- och tulldokument tar vi fram själva.' },
      ],
    },
    {
      slug: 'slovenia',
      group: 'international',
      meta: {
        title: 'Transport Ukraina – Slovenien',
        description: 'Transport till och från Slovenien: Ljubljana, Maribor, Koper. Eget fordon, samlastning, gods via hamnen i Koper.',
      },
      card: { icon: 'flag', title: 'Slovenien', text: 'Ljubljana, Maribor, hamnen i Koper', price: 'på förfrågan' },
      h1: 'Godstransport Ukraina – Slovenien',
      lead: 'Vi har representation i Slovenien och känner därför sträckan väl. Vi kör mellan Ukraina och Slovenien och via Slovenien till övriga Europa.',
      bullets: ['Ljubljana, Maribor, Celje, Koper', 'Eget fordon eller samlastning', 'Gods via hamnen i Koper'],
      cargo: {
        title: 'Vad vi kör',
        items: ['Kommersiellt gods', 'Pallar', 'Utrustning', 'Flyttgods', 'Sjöcontainrar från Koper'],
      },
      sections: [
        {
          title: 'Hamnen i Koper',
          text: 'Koper är Sloveniens hamn vid Adriatiska havet, där en del av godset från Asien till Centraleuropa passerar. Vi ordnar transport från hamnen till Ukraina eller andra EU-länder.',
        },
        {
          title: 'Via Slovenien',
          text: 'Slovenien är en bra punkt för resor till Österrike, Italien, Kroatien och Balkan. Vi räknar på rutten till din adress.',
        },
      ],
      vehicles: ['bus', 't5', 't10', 'fura', 'coupler', 'reefer', 'carrier', 'lowbed'],
      faq: [
        {
          q: 'Vad kostar en transport till Slovenien?',
          a: 'Vi räknar efter sträckan: priset beror på volym, stad och sätt (eget fordon eller samlastning). Som riktmärke kostar en trailer i Europa 1,5 €/km.',
        },
      ],
    },
  ],

  pricesPage: {
    meta: {
      title: 'Transportpriser per km i Ukraina och Europa',
      description:
        'Vägledande priser i Ukraina: skåpbil från 1,3 €/km, 5 t från 1,7, 10 t från 2,1, trailer från 1,5. Priser för Europa, bärare och flytt.',
    },
    h1: 'Priser för godstransport',
    lead: 'Vägledande priser för att planera budgeten. Det exakta priset får du av logistikern efter förfrågan, och det skrivs in i transportuppdraget.',
    ukraineTitle: 'Inom Ukraina, eget fordon',
    ukraineRows: [
      { label: 'Skåpbil upp till 2 t, upp till 20 m³', value: 'från 1,3 €/km' },
      { label: 'Lastbil upp till 5 t', value: 'från 1,7 €/km' },
      { label: 'Lastbil upp till 10 t', value: 'från 2,1 €/km' },
      { label: 'Trailer upp till 22 t', value: 'från 1,5 €/km' },
      { label: 'Tandem upp till 120 m³', value: 'från 1,7 €/km' },
      { label: 'Kyltrailer 22 t', value: 'från 1,7 €/km' },
      { label: 'Tippbil / spannmålsbil', value: 'från 2,1 €/km' },
      { label: 'Tankbil', value: 'från 2,1 €/km' },
      { label: 'Biltransportbil', value: 'från 0,9 €/km' },
      { label: 'Kranbil', value: 'från 2,1 €/km' },
      { label: 'Maskintrailer (överdimensionerat)', value: 'från 2,1 €/km' },
      { label: 'Mobilkran', value: 'på förfrågan' },
    ],
    extraTitle: 'Flytt och tilläggstjänster',
    extraRows: [
      { label: 'Flytt, eget fordon 15–20 m³', value: 'från 1,3 €/km' },
      { label: 'Samlastning inom Ukraina', value: 'från 0,4 €/km' },
      { label: 'Bärare', value: 'från 6 €/tim', note: 'minst 2 timmar' },
    ],
    europeTitle: 'Europa',
    europeRows: [
      { label: 'Skåpbil upp till 2 t', value: 'från 1,2 €/km' },
      { label: 'Trailer 22 t', value: 'från 1,5 €/km' },
      { label: 'Pall upp till 300 kg (samlastning)', value: 'från 0,4 €/km' },
      { label: 'Ukraina – Polen, trailer', value: 'från 1 000 €' },
      { label: 'Ukraina – Tyskland, trailer', value: 'från 2 000 €' },
    ],
    note: 'Priserna är vägledande och kan ändras. Slutsumman beror på gods, sträcka och datum.',
    factorsTitle: 'Vad som påverkar priset',
    factors: [
      'Avstånd och fordonstyp',
      'Godsets vikt, volym och särdrag',
      'Antal last- och lossningsplatser',
      'Bärare, bakgavellyft, väntetid',
      'Lediga fordon i området och returlaster',
      'Brådska',
    ],
    faq: [
      {
        q: 'Varför står det ”från” vid priserna?',
        a: 'Från-priset är det lägsta för eget fordon på en efterfrågad sträcka. Utan returlast, med flera stopp eller bärare blir det dyrare.',
      },
      {
        q: 'Kan priset ändras efter överenskommelsen?',
        a: 'Nej, om uppgifterna om godset och rutten är desamma: vi skriver in priset i transportuppdraget.',
      },
    ],
  },

  contactsPage: {
    meta: {
      title: 'Kontakt: telefon, Viber, Telegram, WhatsApp',
      description: 'Telefon, Viber, Telegram, WhatsApp och e-post till GR Logistics. Kyjiv, Ukraina, och Slovenien.',
    },
    h1: 'Kontakt',
    lead: 'Ring eller skriv till oss i den app du föredrar. För en offert anger du sträcka, godsets vikt och volym.',
    aboutTitle: 'Om oss',
    about: [
      'GR Logistics ordnar godstransporter inom Ukraina och utomlands: på väg, till sjöss och med flyg. Fordonet väljer vi efter godset: från skåpbil till trailer, maskintrailer, biltransportbil eller kranbil. Vi ordnar även förtullning i Ukraina och Europa.',
      'Vi finns i Ukraina, Polen och Slovenien. Vi arbetar med både företag och privatpersoner.',
    ],
    hours: 'Förfrågningar från webbplatsen kommer direkt till oss på Telegram',
  },

  thanksPage: {
    meta: { title: 'Tack för din förfrågan', description: 'Förfrågan mottagen.' },
    h1: 'Tack, vi har fått din förfrågan',
    lead: 'Logistikern ringer upp dig, går igenom detaljerna och ger dig priset. Är det bråttom, ring eller skriv.',
    next: 'Vad händer nu',
  },
}
