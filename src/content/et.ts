// Версия сайта: eesti. Та же структура и факты, что в ua.ts, цены в EUR те же, что в sl.ts.
// Перевод сделан Claude, носитель языка его пока не читал. Ставки ориентировочные, Александр их поправит.
import type { LangContent } from './types'

export const et: LangContent = {
  ui: {
    skip: 'Päringuvormi juurde',
    menu: 'Menüü',
    nav: { services: 'Teenused', ukraine: 'Ukrainas', international: 'Rahvusvaheline', prices: 'Hinnad', contacts: 'Kontakt' },
    menuGroups: { special: 'Eritehnika', cargo: 'Kaubad ja tööd', europe: 'Euroopa', overseas: 'Aasia ja USA' },
    cta: 'Küsi hinda',
    ctaShort: 'Pakkumine',
    call: 'Helista',
    write: 'Kirjuta',
    breadcrumbHome: 'Avaleht',
    city: 'Kiiev',
    location: 'Ukraina · Poola · Sloveenia',
    from: 'alates',
    more: 'Loe lähemalt',
    allServices: 'Kõik teenused',
    perKm: '€/km',
    orderVehicle: 'Saada päring',
    footerAbout:
      'Kaubavedu Ukrainas ja välismaale: kaubikust poolhaagiseni, ülegabariidilised veosed, autotreilerid, kraanad. Mere- ja lennuvedu Aasiast ja USA-st.',
    footerNote: 'Veebilehe hinnad on orienteeruvad. Täpse hinna ütleb logistik pärast päringut ja kirjutab selle veotellimusse.',
    rights: 'Kõik õigused kaitstud.',
    notFound: {
      title: 'Lehte ei leitud',
      text: 'Võib-olla on see teisaldatud. Alustage avalehelt või saatke kohe veopäring.',
    },
    routesHead: { route: 'Marsruut', km: 'Vahemaa', bus: 'Kaubik kuni 2 t', fura: 'Poolhaagis 22 t' },
    langSwitch: 'Veebilehe keel',
    langNote: 'Meie haldurid räägivad inglise, hispaania, ukraina ja vene keelt.',
    prev: 'Tagasi',
    next: 'Edasi',
    theme: 'Tume režiim',
    units: { km: 'km', uah: '€' },
  },

  blocks: {
    truck: 'Pane veoauto sõitma',
    trustStrip: [
      { title: 'Kaubikust madeltreilerini', text: 'Sõiduk kaalu ja mahu järgi' },
      { title: 'Ukraina, Euroopa, Aasia, USA', text: 'Maantee, meri, õhk' },
      { title: 'Hind tellimuses', text: 'Kokku lepitud enne laadimist' },
      { title: 'Üks logistik', text: 'Päringust mahalaadimiseni' },
    ],
    transport: {
      eyebrow: 'Sõidukid',
      title: 'Teie kaubale sobiv sõiduk',
      sub: 'Kaubaruumide tüüpilised mõõdud. Iga tellimuse jaoks valime vajaliku kandevõime, mahu ja laadimisviisiga sõiduki.',
    },
    steps: {
      eyebrow: 'Kuidas me töötame',
      title: 'Neli sammu kohaletoimetamiseni',
      sub: 'Teie vedu juhib esimesest kõnest mahalaadimiseni üks logistik.',
      items: [
        { title: 'Päring', text: 'Täitke vorm, helistage või kirjutage: kust, kuhu ja mida veame.' },
        { title: 'Pakkumine ja tellimus', text: 'Logistik valib sõiduki ja marsruudi ning ütleb hinna. Tingimused kirjutame veotellimusse.' },
        { title: 'Pealelaadimine', text: 'Sõiduk saabub laadima kokkulepitud ajal. Juht hoolitseb, et kaup oleks kindlalt kinnitatud.' },
        { title: 'Kohaletoimetamine', text: 'Anname regulaarselt teada, kus kaup on. Oleme alati kättesaadavad, et vääramatu jõu juhtumid ja kõik probleemid kiiresti lahendada.' },
      ],
      note: 'Kogu summa tuleb tasuda enne mahalaadimise algust. Haldur võib sõiduki broneerimiseks küsida ettemaksu.',
    },
    why: {
      eyebrow: 'Miks meie',
      title: 'Teie kaup on kontrolli all',
      sub: 'Ei mingeid tühje lubadusi: seda me päriselt teeme, et vedu sujuks.',
      items: [
        { icon: 'check', title: 'Lahendame iga probleemi', text: 'Kogemusega lahendame enamiku teel tekkivatest olukordadest: dokumendid, load, viivitused piiril ja tollis.' },
        { icon: 'contract', title: 'Hind teel ei muutu', text: 'Marsruut, tähtajad ja hind on tellimuses juba enne laadimist.' },
        { icon: 'chat', title: 'Logistik on alati kättesaadav', text: 'Telefon, Viber, Telegram, WhatsApp. Ütleme, kus sõiduk on ja millal see jõuab.' },
        { icon: 'clock', title: 'Sõiduk kohe', text: '95% osakoormate puhul on sõiduk laadimiskohas 2 tunni jooksul. Logistikule võite helistada igal ajal: töötame ööpäev läbi.' },
        { icon: 'shield', title: 'Kauba kindlustus', text: 'Kindlustame kauba kahjustuste vastu usaldusväärsete partnerite kaudu, kattega kuni 1 000 000 €.' },
        { icon: 'docs', title: 'Rahvusvahelise veo dokumendid', text: 'CMR, saatedokumendid ja tollivormistus tolliagendi kaudu rahvusvahelistel marsruutidel.' },
      ],
    },
    routes: {
      eyebrow: 'Orienteeruvad hinnad',
      title: 'Populaarsed marsruudid Kiievist',
      sub: 'Arvestatud eraldi sõiduki miinimumtariifi järgi. Osakoorem on soodsam.',
      note: 'Orienteeruv arvutus miinimumtariifi järgi. Hinda mõjutavad kaal, maht, laadimine ja marsruudi nõudlus. Täpse summa ütleb logistik.',
      list: [
        { from: 'Kiiev', to: 'Lviv', km: 540 },
        { from: 'Kiiev', to: 'Odessa', km: 475 },
        { from: 'Kiiev', to: 'Dnipro', km: 480 },
        { from: 'Kiiev', to: 'Harkiv', km: 480 },
        { from: 'Kiiev', to: 'Vinnõtsja', km: 270 },
        { from: 'Kiiev', to: 'Rivne', km: 330 },
        { from: 'Kiiev', to: 'Tšernivtsi', km: 530 },
        { from: 'Kiiev', to: 'Užhorod', km: 790 },
      ],
    },
    faq: { eyebrow: 'Küsimused', title: 'Korduvad küsimused' },
    clients: {
      eyebrow: 'Kellele me veame',
      title: 'Meile usaldatakse kaup',
      sub: 'Veame suurfirmadele, väikeettevõtetele ja eraisikutele. Igale kaubale leiame sobiva sõiduki ja parima marsruudi.',
      logosTitle: 'Meie klientide seas',
      items: [
        { icon: 'business', title: 'Väikesed ja keskmised ettevõtted', text: 'Regulaarsed tarned, kaup alustel, kohalevedu klientidele üle Ukraina.' },
        { icon: 'store', title: 'Füüsilisest isikust ettevõtjad ja e-poed', text: 'Saadetised Aasiast, USA-st ja Euroopast, tarne lattu või otse ostjale.' },
        { icon: 'factory', title: 'Tootjad', text: 'Tooraine tehasesse, valmistoodang edasimüüjale, seadmed.' },
        { icon: 'build', title: 'Ehitusettevõtted', text: 'Ehitusmaterjalid, tehnika madeltreileril, kraanaga veoauto ja autokraana objektile.' },
        { icon: 'agro', title: 'Põllumajandus', text: 'Põllutehnika, teravili, väetised, puistekaup kalluritega.' },
        { icon: 'home', title: 'Eraisikud', text: 'Kolimine, mööbel ja kodumasinad, autod Euroopast.' },
      ],
    },
    cta: {
      title: 'Arvutame teie kauba veo hinna',
      text: 'Jätke oma telefon ja marsruut. Logistik helistab teile, valib sõiduki ja ütleb hinna.',
      button: 'Küsi hinda',
      or: 'või kirjutage meile',
      orMobile: 'Kirjutage meile',
    },
    related: 'Muud teenused',
    cargoTitle: 'Mida me veame',
    pricesTitle: 'Hinnad',
  },

  home: {
    meta: {
      title: 'Kaubavedu Eesti – Ukraina ja Euroopa | GR Logistics',
      description:
        'Kaubavedu Eesti, Euroopa ja Ukraina vahel ning kogu Ukrainas: kaubik, poolhaagis, ülegabariidiline veos, autotreiler. Mere- ja lennuvedu.',
    },
    eyebrow: 'Maantee · Õhk · Meri',
    h1: 'Kaubavedu',
    h1Accent: 'Ukrainas ja välismaale',
    lead: 'Leiame teie kaubale sõiduki ja saadame selle 2 tunniga laadimiskohta, kus iganes see asub. Sõidame üle Ukraina ja Euroopa, veame meritsi ja õhu kaudu Aasiast ja USA-st ning korraldame tollivormistuse.',
    bullets: ['Kaubik alates 1,2 €/km, poolhaagis alates 1,5 €/km Euroopas', 'Eraldi sõiduk või osakoorem teie suunal', 'Logistik on kättesaadav 24 tundi ööpäevas', 'Tingimused on tellimuses kirjas'],
    faq: [
      {
        q: 'Kuidas veo hinda teada saada?',
        a: 'Täitke vorm või helistage. Logistik kontrollib marsruuti, kaalu ja mahtu, valib sõiduki ja ütleb hinna. Pärast teie nõusolekut allkirjastame veotellimuse ja broneerime sõiduki teie kuupäevaks.',
      },
      {
        q: 'Millest hind koosneb?',
        a: 'Aluseks on vahemaa ja sõiduki tüüp. Mõjutavad ka kaal ja maht, kauba eripära (habras, ülegabariidiline), laadimiskohtade arv, laadijad ja marsruudi nõudlus: reis ilma tagasikoormata maksab rohkem.',
      },
      {
        q: 'Kuidas vedada soodsamalt?',
        a: 'Kui kaup võtab ainult osa sõidukist, tasub valida osakoorem: maksate ainult oma koha eest. Vastutasuks tuleb arvestada põhireisi kuupäevaga.',
      },
      {
        q: 'Kes vastutab kauba eest teel?',
        a: 'Tellimuse järgi vastutab vedaja. Laadimisel kontrollib juht kauba seisukorda ja kinnitust. Rahvusvahelistel reisidel kehtib CMR-kindlustus, soovi korral on võimalik laiendatud kindlustus.',
      },
      {
        q: 'Kuidas maksta?',
        a: 'Makseviis on kirjas veotellimuses. Kogu summa tuleb tasuda enne mahalaadimise algust. Haldur võib sõiduki broneerimiseks küsida ettemaksu.',
      },
      {
        q: 'Kas saan tellida ka laadijad?',
        a: 'Jah. Leiame inimesed peale- ja mahalaadimiseks ning kolimisel ka mööbli lahtivõtmiseks ja pakkimiseks.',
      },
      {
        q: 'Kas saan kaubaga kaasa sõita?',
        a: 'Jah, kaubikutes ja veoautodes on tavaliselt kaassõitja koht. Märkige see päringusse, et valiksime sobiva sõiduki.',
      },
      {
        q: 'Kas sõidate ka väljaspool Ukrainat?',
        a: 'Jah. Veame Ukrainast Euroopa riikidesse ja tagasi, Euroopa piires ning toome kaupa Aasiast ja USA-st meritsi ja õhu kaudu.',
      },
    ],
  },

  vehicles: [
    {
      id: 'bus',
      name: 'Kaubik',
      use: 'Kolimine, mööbel, kodumasinad, väikesed partiid',
      specs: [
        { label: 'Kandevõime', value: '1–2 t' },
        { label: 'Maht', value: 'kuni 20 m³' },
        { label: 'Kaubaruum, P×L×K', value: 'kuni 4,8×2,2×2,2 m' },
        { label: 'Alused', value: 'kuni 8–10' },
      ],
      price: 'alates 1,3 €/km',
    },
    {
      id: 't5',
      name: 'Veoauto 5 t',
      use: 'Ärikaup, alused, kontori kolimine',
      specs: [
        { label: 'Kandevõime', value: 'kuni 5 t' },
        { label: 'Maht', value: 'kuni 36–45 m³' },
        { label: 'Kaubaruum, P×L×K', value: 'kuni 7,2×2,45×2,5 m' },
        { label: 'Alused', value: 'kuni 15–18' },
      ],
      price: 'alates 1,7 €/km',
    },
    {
      id: 't10',
      name: 'Veoauto 10 t',
      use: 'Ehitusmaterjalid, seadmed, suuremad partiid',
      specs: [
        { label: 'Kandevõime', value: 'kuni 10 t' },
        { label: 'Maht', value: 'kuni 50 m³' },
        { label: 'Kaubaruum, P×L×K', value: 'kuni 9×2,45×2,7 m' },
        { label: 'Alused', value: 'kuni 22' },
      ],
      price: 'alates 2,1 €/km',
    },
    {
      id: 'fura',
      name: 'Poolhaagis (tent)',
      use: 'Täiskoormad Ukrainas ja Euroopasse',
      specs: [
        { label: 'Kandevõime', value: 'kuni 22 t' },
        { label: 'Maht', value: '86–92 m³' },
        { label: 'Kaubaruum, P×L×K', value: '13,6×2,45×2,7 m' },
        { label: 'Alused', value: 'kuni 33–34' },
      ],
      price: 'alates 1,5 €/km',
    },
    {
      id: 'coupler',
      name: 'Veoauto haagisega (tandem)',
      use: 'Kerge mahukas kaup, kui loevad kuupmeetrid',
      specs: [
        { label: 'Kandevõime', value: 'kuni 22 t' },
        { label: 'Maht', value: '110–120 m³' },
        { label: 'Kaubaruum', value: '2 × 7,7 m' },
        { label: 'Alused', value: 'kuni 36–38' },
      ],
      price: 'alates 1,7 €/km',
    },
    {
      id: 'carrier',
      name: 'Autotreiler',
      use: 'Uued ja kasutatud autod, mitu ühe reisiga',
      specs: [
        { label: 'Mahutavus', value: 'kuni 8 sõiduautot' },
        { label: 'Variandid', value: 'puksiirauto, avatud, kinnine' },
        { label: 'Samuti', value: 'mootorrattad, avariilised autod' },
      ],
      price: 'alates 0,9 €/km',
    },
    {
      id: 'lowbed',
      name: 'Madeltreiler',
      use: 'Ehitus- ja põllutehnika, ülegabariidiline veos',
      specs: [
        { label: 'Kandevõime', value: 'kuni 400 t' },
        { label: 'Platvorm', value: 'madal, pikendatav' },
        { label: 'Load', value: 'hangime marsruudile' },
      ],
      price: 'alates 2,1 €/km',
    },
    {
      id: 'manipulator',
      name: 'Kraanaga veoauto',
      use: 'Laadimine ilma autokraanata: plokid, kioskid, seadmed',
      specs: [
        { label: 'Platvorm', value: '6–8 m' },
        { label: 'Kraana', value: '3 kuni 7 t' },
        { label: 'Vedu', value: 'kuni 10 t' },
      ],
      price: 'alates 2,1 €/km',
    },
    {
      id: 'reefer',
      name: 'Külmutusauto',
      use: 'Toit, ravimid, lilled õigel temperatuuril',
      specs: [
        { label: 'Kandevõime', value: '1,5 kuni 22 t' },
        { label: 'Temperatuur', value: '−20 kuni +20 °C' },
        { label: 'Alused', value: 'kuni 33' },
      ],
      price: 'alates 1,7 €/km',
    },
    {
      id: 'tipper',
      name: 'Kallur / viljaveok',
      use: 'Liiv, killustik, muld, teravili, väetised',
      specs: [
        { label: 'Maht', value: '20–60 m³' },
        { label: 'Kandevõime', value: 'kuni 25–40 t' },
        { label: 'Mahalaadimine', value: 'kallutamisega' },
      ],
      price: 'alates 2,1 €/km',
    },
    {
      id: 'tanker',
      name: 'Tsistern',
      use: 'Toidu- ja tehnilised vedelikud, õli, kütus',
      specs: [
        { label: 'Maht', value: '20–40 m³' },
        { label: 'Tüübid', value: 'toidu-, keemia-, kütusetsistern' },
      ],
      price: 'alates 2,1 €/km',
    },
    {
      id: 'crane',
      name: 'Autokraana',
      use: 'Raskete koormate tõstmine ja paigaldus kohapeal',
      specs: [
        { label: 'Kraana tõstevõime', value: '25–50 t' },
        { label: 'Arvestus', value: 'tunnipõhine, minimaalne aeg' },
      ],
      price: 'päringu alusel',
    },
  ],

  hubs: [
    {
      slug: 'ukraine',
      meta: {
        title: 'Kaubavedu Ukrainas',
        description:
          'Vedu Ukraina linnade vahel: kaubik kuni 2 t, veoauto 5–10 t, poolhaagis 22 t, ülegabariidiline veos. Alates 1,3 €/km, eraldi või osakoorem.',
      },
      h1: 'Kaubavedu Ukrainas',
      lead: 'Sõidame kõigi Ukraina linnade ja külade vahel: mõnest kastist osakoormana kuni täis poolhaagise või ülegabariidilise veoseni madeltreileril.',
      bullets: ['Kaubik, veoauto 5–10 t, poolhaagis 22 t', 'Eraldi sõiduk või osakoorem', 'Laadijad vajaduse järgi'],
      sections: [
        {
          title: 'Mida me teeme',
          items: [
            'Vedu linnade vahel: Kiiev, Lviv, Odessa, Dnipro, Harkiv, Vinnõtsja, Užhorod ja iga muu koht',
            'Korterite ja kontorite kolimine täisteenusena',
            'Ärikaup: alused, seadmed, ehitusmaterjalid',
            'Osakoorem väikestele partiidele',
            'Ülegabariidilised veosed, tehnika, autotreilerid, kraanaga veoautod, autokraanad',
            'Külmutusautod, kallurid ja viljaveokid, tsisternid',
          ],
        },
        {
          title: 'Kuidas me hinda arvutame',
          text: 'Tariif sõltub sõiduki tüübist ja vahemaast. Summat mõjutavad ka kaal ja maht, laadimiskohtade arv, laadijate vajadus ja marsruudi nõudlus. Veebilehe alghinnad on orienteeruvad, täpse hinna ütleb logistik pärast päringut.',
        },
      ],
      faq: [
        {
          q: 'Kui palju maksab vedu Ukrainas?',
          a: 'Eraldi kaubik kuni 2 t maksab alates 1,3 €/km, 5 t veoauto alates 1,7, 10 t veoauto alates 2,1, 22 t poolhaagis alates 1,5 €/km. Täpne hind sõltub kaubast ja marsruudist.',
        },
        {
          q: 'Kui kiiresti saab sõiduk kohale tulla?',
          a: 'See sõltub piirkonna vabadest sõidukitest. Sageli leiame samaks või järgmiseks päevaks; kindlaks kuupäevaks on parem ette broneerida.',
        },
        {
          q: 'Kas sõidate ka väikestesse asulatesse ja küladesse?',
          a: 'Jah, peale- ja mahalaadimise aadress võib olla ükskõik kus, välja arvatud aktiivse lahingutegevuse piirkonnad.',
        },
        {
          q: 'Kas kaubaga võib kaasa sõita saatja?',
          a: 'Jah, kaubikutes ja veoautodes on tavaliselt koht ühele saatjale. Märkige see päringusse.',
        },
      ],
    },
    {
      slug: 'international',
      meta: {
        title: 'Rahvusvaheline vedu: Ukraina – Euroopa, Aasia, USA',
        description:
          'Vedu Eestist ja Euroopast Ukrainasse ja tagasi, reisid Euroopas, import Aasiast ja USA-st meritsi ja õhu kaudu. Osakoorem, konteinerid.',
      },
      h1: 'Rahvusvaheline kaubavedu',
      lead: 'Veame kaupa Ukrainast Euroopasse ja tagasi, Euroopa piires ning korraldame kauba tarne Aasiast ja USA-st meritsi või õhu kaudu.',
      bullets: ['Ukraina ↔ Euroopa, reisid EL-i piires', 'Import Aasiast ja USA-st: meri, õhk', 'Dokumendid ja tollivormistus'],
      sections: [
        {
          title: 'Riigid',
          text: 'Eesti, Läti, Leedu, Poola, Saksamaa, Tšehhi, Slovakkia, Ungari, Rumeenia, Bulgaaria, Austria, Sloveenia, Horvaatia, Itaalia, Prantsusmaa, Hispaania, Holland, Belgia ja teised. Igale marsruudile valime sõiduki ja veoviisi.',
        },
        {
          title: 'Uksest ukseni',
          items: [
            'Sõiduk kauba kaalu, mahu ja liigi järgi',
            'Pealelaadimine saatja aadressil',
            'CMR ja saatedokumendid, tollivormistus tolliagendi kaudu',
            'Kohaletoimetamine saaja ukseni',
          ],
        },
      ],
      faq: [
        {
          q: 'Kuidas arvutatakse rahvusvahelise veo hind?',
          a: 'Maanteel kilomeetri järgi või kindla hinnaga marsruudi eest: kaubik kuni 2 t umbes 1,2 €/km, poolhaagis 22 t 1,5 €/km, alus osakoormana alates 0,4 €/km. Meritsi ja õhu kaudu kuupmeetri või kilogrammi järgi.',
        },
        {
          q: 'Kes tegeleb tolliga?',
          a: 'Tollivormistuse teeb meie partner, tolliagent. Teilt vajame arvet, pakkelehte ja muid kauba dokumente.',
        },
        {
          q: 'Kas saan saata väikese partii?',
          a: 'Jah, mis tahes kaalu osakoormana. Hiinast koondkonteineris või lennukiga.',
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
        title: 'Kaubik kuni 2 t Ukrainas alates 1,3 €/km',
        description:
          'Kaubik kuni 2 t ja 20 m³ kolimiseks, mööbli ja väikeste partiide jaoks. Eraldi sõiduk või osakoorem, võimalus kaasa sõita, laadijad.',
      },
      card: { icon: 'bus', title: 'Kaubik kuni 2 t', text: 'Kolimine, mööbel, kodumasinad, väikesed partiid', price: 'alates 1,3 €/km' },
      h1: 'Vedu kaubikuga kuni 2 tonni',
      lead: 'Sprinteri, Crafteri või Masteri tüüpi kaubik: ruumikas, kiire ja soodne väikestele kaupadele üle Ukraina.',
      bullets: ['Kuni 2 t ja kuni 20 m³', 'Saate kaasa sõita', 'Laadijad vajaduse järgi'],
      priceFrom: 'alates 1,3 €/km',
      intro: {
        title: 'Kaubik väikestele kaupadele',
        paragraphs: [
          'Kuni 2-tonnise kauba jaoks valitakse kõige sagedamini kaubik. See on maanteel kiire, pääseb hõlpsalt hoovi ja ukse ette ning 20 m³ piisab korteri kolimiseks või kaubapartii viimiseks poodi.',
          'Sõiduk tuleb teie aadressile, juht kinnitab kauba rihmadega ja sõidab ümber laadimata otse sihtkohta. Vajadusel sõidab kabiinis saatja ja laadima tulevad laadijad.',
        ],
      },
      cargo: {
        title: 'Mida me kaubikuga veame',
        items: ['Asjad ja mööbel kolimisel', 'Kodumasinad', 'Kastid, pakid', 'Kaup 1–8 alusel', 'Varuosad', 'Poe või kontori sisustus'],
      },
      sections: [
        {
          title: 'Millal piisab kaubikust',
          text: 'Kaubik sobib ühe- või kahetoalisele korterile, väikesele kontorile või kuni 2-tonnisele partiile. Kui kaup võtab alla poole ruumist, pakume osakoormat, mis on soodsam.',
        },
        {
          title: 'Mida hind sisaldab',
          items: ['Saabumine teie aadressile', 'Rihmad kauba kinnitamiseks', 'Koht saatjale', 'Lisalaadimiskoht kokkuleppel'],
        },
      ],
      prices: {
        title: 'Kaubiku hinnad',
        rows: [
          { label: 'Eraldi kaubik kuni 2 t', value: 'alates 1,3 €/km' },
          { label: 'Asjad ja mööbel (kolimine)', value: 'alates 1,3 €/km' },
          { label: 'Osakoorem', value: 'alates 0,4 €/km' },
          { label: 'Laadija', value: 'alates 6 €/h', note: 'vähemalt 2 tundi' },
        ],
        note: 'Tariifid on orienteeruvad. Täpse hinna ütleb logistik pärast päringut.',
      },
      vehicles: ['bus', 't5'],
      faq: [
        {
          q: 'Kui palju mahub kaubikusse?',
          a: 'Kuni 20 m³ kaubaruum vastab umbes ühetoalise korteri sisule: kapp, diivan, voodi, külmkapp, pesumasin ja 15–20 kasti.',
        },
        {
          q: 'Kas saan kaubaga kaasa sõita?',
          a: 'Jah, kabiinis on tavaliselt üks või kaks kaassõitja kohta. Märkige see päringusse.',
        },
        {
          q: 'Kas juht aitab laadida?',
          a: 'Juht kinnitab kauba. Kandmiseks on parem tellida laadijad: leiame nad nii peale- kui ka mahalaadimiseks.',
        },
      ],
    },
    {
      slug: 'trucks',
      group: 'ukraine',
      meta: {
        title: 'Vedu 5 ja 10 t veoautoga Ukrainas alates 1,7 €/km',
        description:
          '5 t ja 10 t veoautod ärikaubale, alustele, seadmetele ja ehitusmaterjalidele. Tent, isotermiline, tagaluuktõstuk. Alates 1,7 €/km.',
      },
      card: { icon: 'truck', title: 'Veoautod 5–10 t', text: 'Ärikaup, alused, seadmed', price: 'alates 1,7 €/km' },
      h1: 'Vedu 5- ja 10-tonnise veoautoga',
      lead: 'Keskmised veoautod ettevõtetele: kaubapartiid, alused, seadmed, ehitusmaterjalid. Kere valime kauba ja laadimisviisi järgi.',
      bullets: ['Kuni 10 t ja kuni 50 m³', 'Tent, isotermiline, tagaluuktõstuk', 'Laadimine ülalt, küljelt, tagant'],
      priceFrom: 'alates 1,7 €/km',
      intro: {
        title: 'Veoautod ettevõtetele',
        paragraphs: [
          '5- ja 10-tonnised veoautod katavad enamiku ettevõtete vajadustest: lao varustamine, kohalevedu klientidele, seadmete ja ehitusmaterjalide vedu. Hinnalt ja mahult jäävad need kaubiku ja poolhaagise vahele.',
          'Kere valime kauba järgi: tent, kui laaditakse küljelt või ülalt, kinnine tolmukartlikule kaubale, isotermiline või külmutuskere toidule, tagaluuktõstuk, kui kohapeal pole tõstukit.',
        ],
      },
      cargo: {
        title: 'Mida me veame',
        items: ['Kaup alustel', 'Ehitusmaterjalid', 'Seadmed ja tööpingid', 'Generaatorid', 'Kaablid ja metalltooted', 'Mööbel ja kodumasinad suurtes kogustes', 'Kaup kastides, kottides, suurkottides', 'Põllumajandussaadused'],
      },
      sections: [
        {
          title: 'Kered',
          items: ['Tent: universaalne, täielikult avatav', 'Kinnine metallkere', 'Isotermiline ja külmutuskere toidule', 'Tagaluuktõstuk laadimiseks ilma tõstukita'],
        },
        {
          title: 'Ettevõtetele',
          text: 'Võtame enda peale regulaarsed tarned ladudesse ja poodidesse, veo tootjalt kliendile ning kontorite ja ladude kolimise. Tingimused ja makseviis on lepingus.',
        },
      ],
      prices: {
        title: 'Veoautode hinnad',
        rows: [
          { label: 'Veoauto kuni 5 t', value: 'alates 1,7 €/km' },
          { label: 'Veoauto kuni 10 t', value: 'alates 2,1 €/km' },
          { label: 'Osakoorem', value: 'kokkuleppel' },
        ],
        note: 'Tariifid on orienteeruvad. Hind sõltub kaalust, mahust, kerest ja marsruudist.',
      },
      vehicles: ['t5', 't10'],
      faq: [
        {
          q: 'Millist veoautot vajan: 5 või 10 tonni?',
          a: 'Lähtuge kaalust ja aluste arvust: kuni 15–18 alust ja 5 t sobib viietonnine, kuni 22 alust ja 10 t kümnetonnine. Logistik annab nõu kauba andmete järgi.',
        },
        {
          q: 'Kas teil on tagaluuktõstukiga sõidukeid?',
          a: 'Jah, kui kohapeal pole tõstukit, leiame tagaluuktõstukiga veoauto. Märkige see päringusse.',
        },
        {
          q: 'Kas saate vedada toitu?',
          a: 'Jah, toidule valime õige temperatuuriga isotermilise sõiduki või külmutusauto.',
        },
      ],
    },
    {
      slug: 'fura',
      group: 'ukraine',
      meta: {
        title: 'Poolhaagis 22 t: täiskoormad alates 1,5 €/km',
        description:
          'Poolhaagis 22 t, 86–92 m³, 33 alust, samuti tandemid kuni 120 m³. Täiskoormad Ukrainas ja Euroopasse. Alates 1,5 €/km.',
      },
      card: { icon: 'trailer', title: 'Poolhaagis 22 t ja tandem', text: 'Täiskoormad, kuni 34 alust', price: 'alates 1,5 €/km' },
      h1: 'Täiskoormate vedu poolhaagisega, 22 tonni',
      lead: 'Tentpoolhaagised ja tandemid suurtele partiidele: kuni 22 tonni, kuni 34 alust või kuni 120 m³ kerget mahukat kaupa.',
      bullets: ['Kuni 22 t, 86–120 m³', 'Kuni 33–38 alust', 'Tent on täielikult avatav'],
      priceFrom: 'alates 1,5 €/km',
      intro: {
        title: 'Täiskoorem ühes sõidukis',
        paragraphs: [
          'Poolhaagis on soodsaim viis suure partii vedamiseks: tonni või aluse kohta maksate vähem kui väiksema veoautoga.',
          'Poolhaagistega sõidame üle Ukraina ja Euroopa riikidesse. Kergele, kuid mahukale kaubale pakume tandemeid kuni 120 m³, toidule külmutusautosid.',
        ],
      },
      cargo: {
        title: 'Mida me poolhaagisega veame',
        items: ['Kaup alustel', 'Ehitusmaterjalid', 'Teraskonstruktsioonid', 'Pakendid', 'Mööbel', 'Teravili suurkottides', 'Toit (jahutatud)', 'Kerge mahukas kaup (tandem)'],
      },
      sections: [
        {
          title: 'Poolhaagis või tandem',
          text: 'Tavaline poolhaagis on 13,6 m pikk ja mahutab 86–92 m³. Kui kaup on kerge, kuid mahukas, on tandem soodsam: kaks 7,7 m kaubaruumi annavad kuni 120 m³.',
        },
        {
          title: 'Laadimisviisid',
          items: ['Tagant, rambilt', 'Küljelt, avatud tendiga', 'Ülalt, ilma postide ja põiktaladeta', 'Mitu peale- või mahalaadimiskohta'],
        },
      ],
      prices: {
        title: 'Poolhaagise hinnad',
        rows: [
          { label: 'Poolhaagis 22 t (tent)', value: 'alates 1,5 €/km' },
          { label: 'Tandem kuni 120 m³', value: 'alates 1,7 €/km' },
          { label: 'Poolhaagis Euroopas', value: 'alates 1,5 €/km' },
        ],
        note: 'Tariifid on orienteeruvad. Hind sõltub marsruudist, hooajast ja tagasikoormast.',
      },
      vehicles: ['fura', 'coupler'],
      faq: [
        {
          q: 'Mitu alust mahub poolhaagisesse?',
          a: 'Tavalisse 13,6 m poolhaagisesse mahub 33–34 euroalust, tandemisse kuni 36–38.',
        },
        {
          q: 'Kas saan laadida ühes kohas ja maha laadida mitmes?',
          a: 'Jah, mitme peatusega marsruudi lepime eelnevalt kokku ja arvestame hinna sisse.',
        },
        {
          q: 'Kas sõidate poolhaagisega välismaale?',
          a: 'Jah, sõidame Euroopa riikidesse ja tagasi. Orienteeruv tariif on 1,5 €/km.',
        },
      ],
    },
    {
      slug: 'negabaryt',
      group: 'ukraine',
      meta: {
        title: 'Ülegabariidiline vedu madeltreileriga alates 2,1 €/km',
        description:
          'Ülegabariidilised ja rasked veosed kuni 400 t: ehitus- ja põllutehnika, seadmed, moodulmajad. Madeltreilerid, load, marsruudi plaan.',
      },
      card: { icon: 'oversized', title: 'Ülegabariidiline vedu', text: 'Tehnika ja seadmed kuni 400 t', price: 'alates 2,1 €/km' },
      h1: 'Ülegabariidiliste veoste vedu',
      lead: 'Madeltreileritel ja platvormidel veame seda, mis tavalisse sõidukisse ei mahu: tehnikat, seadmeid, konstruktsioone, tuuliku labasid ja transformaatoreid. Ukrainas ja välismaale. Hangime load ja planeerime marsruudi.',
      bullets: ['Kuni 400 t', 'Madeltreilerid ja pikendatavad haagised', 'Load ja marsruut teie veosele', 'Ukrainas ja välismaale'],
      priceFrom: 'alates 2,1 €/km',
      cargo: {
        title: 'Mida me veame',
        items: ['Ekskavaatorid, laadurid, buldooserid', 'Traktorid ja kombainid', 'Teedeehitustehnika', 'Tööstusseadmed ja tootmisliinid', 'Teraskonstruktsioonid, mahutid', 'Kioskid, soojakud, moodulmajad', 'Betoonelemendid, plaadid', 'Tuuliku labad', 'Transformaatorid ja energeetikaseadmed'],
      },
      sections: [
        {
          title: 'Kuidas see käib',
          items: [
            'Saadate veose mõõdud, kaalu ja fotod',
            'Valime madeltreileri või platvormi',
            'Planeerime marsruudi sildade, liinide ja piirangute järgi',
            'Hangime veoload',
            'Vajadusel korraldame saateauto ja kraana laadimiseks',
          ],
        },
      ],
      prices: {
        title: 'Ülegabariidilise veo hinnad',
        rows: [
          { label: 'Madeltreiler Ukrainas', value: 'alates 2,1 €/km' },
          { label: 'Load ja saateauto', value: 'arvestatakse eraldi' },
        ],
        note: 'Iga veo arvutame eraldi: hind sõltub mõõtudest, kaalust ja marsruudist.',
      },
      vehicles: ['lowbed', 'manipulator', 'crane'],
      faq: [
        {
          q: 'Mis on ülegabariidiline veos?',
          a: 'Veos, mis on laiem kui 2,6 m, koos sõidukiga kõrgem kui 4 m, pikem kui 22 m või ületab lubatud teljekoormust. Selleks on vaja lube ja kooskõlastatud marsruuti.',
        },
        {
          q: 'Kui kaua võtavad load aega?',
          a: 'See sõltub mõõtudest ja marsruudist. Võtke seetõttu aegsasti ühendust.',
        },
        {
          q: 'Kas saate tuua tehnikat Euroopast?',
          a: 'Jah, sõidame madeltreileritega Eestist, Poolast, Saksamaalt ja teistest EL-i riikidest Ukrainasse.',
        },
      ],
    },
    {
      slug: 'avtovoz',
      group: 'ukraine',
      meta: {
        title: 'Autovedu Ukrainasse ja Ukrainas',
        description:
          'Autovedu autotreileri ja puksiirautoga Ukrainas ja Euroopast: sõiduautod, mootorrattad, elektriautod, avariilised autod. Avatud ja kinnised.',
      },
      card: { icon: 'car', title: 'Autotreiler', text: 'Autod Ukrainas ja Euroopast', price: 'alates 0,9 €/km' },
      h1: 'Autovedu',
      lead: 'Ühe auto toome puksiirautoga, mitu autotreileriga: Ukrainas, Euroopast Ukrainasse ja tagasi.',
      bullets: ['Puksiirauto 1–2 autole, treiler kuni 8-le', 'Avatud ja kinnised treilerid', 'Avariilised ja mittesõitvad autod'],
      priceFrom: 'alates 0,9 €/km',
      cargo: {
        title: 'Mida me veame',
        items: ['Sõiduautod', 'Maasturid ja mahtuniversaalid', 'Elektriautod', 'Mootorrattad ja ATV-d', 'Avariilised autod', 'Uued autod müüjatelt'],
      },
      sections: [
        {
          title: 'Variandid',
          items: ['Puksiirauto ühele või kahele autole: kiire, täiskoormat ei pea ootama', 'Treiler kuni 8 autole: ühe auto kohta soodsam', 'Kinnine treiler kallitele ja vanaautodele'],
        },
        {
          title: 'Euroopast',
          text: 'Toome autosid Eestist, Leedust, Poolast, Saksamaalt ja teistest riikidest: oksjonilt, müüjalt või eraisikult. Aitame piiriületuse dokumentidega.',
        },
      ],
      prices: {
        title: 'Autoveo hinnad',
        rows: [
          { label: 'Ukrainas', value: 'alates 0,9 €/km' },
          { label: 'Leedust Ukrainasse', value: 'alates 850 €' },
        ],
        note: 'Hind sõltub mudelist, kaalust, marsruudist ja autode arvust.',
      },
      vehicles: ['carrier'],
      faq: [
        {
          q: 'Kas veate autot, mis ei sõida?',
          a: 'Jah, laadime selle vintsiga. Kirjeldage auto seisukorda päringus.',
        },
        {
          q: 'Kas auto on teel kindlustatud?',
          a: 'Lepingu järgi vastutab auto eest vedaja. Soovi korral on võimalik lisakindlustus.',
        },
      ],
    },
    {
      slug: 'manipulator',
      group: 'ukraine',
      meta: {
        title: 'Kraanaga veoauto Kiievis ja üle Ukraina',
        description:
          'Veoauto 6–8 m platvormi ja kuni 7 t kraanaga: plokkide, kioskite, seadmete ja ehitusmaterjalide laadimine ja vedu ilma eraldi kraanata.',
      },
      card: { icon: 'manipulator', title: 'Kraanaga veoauto', text: 'Laadib ja veab ise', price: 'alates 2,1 €/km' },
      h1: 'Kraanaga veoauto',
      lead: 'Oma kraanaga veoauto laadib, veab ja laadib kauba ise maha ka seal, kus pole tõstukit ega autokraanat.',
      bullets: ['Platvorm 6–8 m', 'Kraana 3 kuni 7 t', 'Kiiev, ümbrus ja kogu Ukraina'],
      priceFrom: 'alates 2,1 €/km',
      cargo: {
        title: 'Mida me veame',
        items: ['Ehitusmaterjalid alustel', 'Betoonrõngad, plokid, plaadid', 'Kioskid, ehitussoojakud', 'Generaatorid, seadmed', 'Konteinerid', 'Seifid ja rasked esemed'],
      },
      sections: [
        {
          title: 'Miks kraanaga veoauto',
          text: 'Kraanat ja veoautot ei pea eraldi tellima: üks sõiduk teeb kõik ära. Väikestel objektidel säästab see aega ja raha.',
        },
      ],
      prices: {
        title: 'Hinnad',
        rows: [
          { label: 'Kraanaga veoauto (vedu)', value: 'alates 2,1 €/km' },
          { label: 'Töö linnas', value: 'tunnipõhine, päringu alusel' },
        ],
        note: 'Hind sõltub kraana tõstevõimest, tööajast ja vahemaast.',
      },
      vehicles: ['manipulator', 'crane'],
      faq: [
        {
          q: 'Kui palju kraana tõstab?',
          a: 'See sõltub kraanast ja noole ulatusest: otse auto kõrval kuni 7 t, väljasirutatud noolega palju vähem. Öelge kaal ja kaugus autost paigalduskohani, ja valime sobiva sõiduki.',
        },
      ],
    },
    {
      slug: 'avtokran',
      group: 'ukraine',
      meta: {
        title: 'Autokraana rent 25–50 t Kiievis ja ümbruses',
        description:
          'Autokraana montaažiks, laadimiseks ja raskete koormate tõstmiseks. Tõstevõime 25–50 t, tunnipõhine arvestus, sobib koos madeltreileriga.',
      },
      card: { icon: 'crane', title: 'Autokraana', text: 'Tõstmine ja montaaž kuni 50 t', price: 'päringu alusel' },
      h1: 'Autokraana rent',
      lead: '25–50-tonnise tõstevõimega autokraana laadimiseks ja montaažiks. Veoks saab kombineerida madeltreileri või poolhaagisega.',
      bullets: ['25–50 t', 'Tunnipõhine arvestus', 'Koos veoga'],
      cargo: {
        title: 'Milleks kasutatakse',
        items: ['Tehnika laadimine madeltreilerile', 'Teraskonstruktsioonide montaaž', 'Seadmete paigaldamine', 'Ehitusmaterjalide mahalaadimine', 'Moodulmajade montaaž'],
      },
      sections: [
        {
          title: 'Mida on pakkumiseks vaja',
          items: ['Koorma kaal ja mõõdud', 'Kaugus kraanast montaažikohani', 'Aadress ja juurdepääs', 'Hinnanguline tööaeg'],
        },
      ],
      vehicles: ['crane', 'lowbed'],
      faq: [
        {
          q: 'Kuidas autokraanat arvestatakse?',
          a: 'Tunnipõhiselt, minimaalse ajaga. Kohalesõit väljapoole linna arvestatakse eraldi.',
        },
      ],
    },
    {
      slug: 'pereizd',
      group: 'ukraine',
      meta: {
        title: 'Kolimine Ukrainas ja Euroopasse',
        description:
          'Kolimine täisteenusena: kaubik 15–20 m³, laadijad alates 6 €/h, pakkimine, teise linna või välismaale. Eraldi sõiduk alates 1,3 €/km.',
      },
      card: { icon: 'moving', title: 'Kolimine', text: 'Korter, kontor, teine linn või välismaa', price: 'alates 1,3 €/km' },
      h1: 'Korterite ja kontorite kolimine',
      lead: 'Viime teie asjad, mööbli ja kodumasinad teise linna või riiki. Soovi korral laadijad, pakkimine ja mööbli lahtivõtmine.',
      bullets: ['Eraldi sõiduk alates 1,3 €/km', 'Laadijad alates 6 €/h', 'Ukrainas ja Euroopasse'],
      priceFrom: 'alates 1,3 €/km',
      intro: {
        title: 'Muretu kolimine',
        paragraphs: [
          'Teise linna kolimine on enamat kui ainult sõiduk. Mööbel tuleb lahti võtta, asjad pakkida, kõik välja kanda ja uues kohas sama hoolikalt sisse viia. Teeme nii palju, kui soovite: ainult sõidukist kuni täisteenuseni.',
          'Sõiduki valime asjade hulga järgi: ühetoalisele korterile piisab 15–20 m³ kaubikust, rohkema jaoks on vaja veoautot. Võite asjadega kaasa sõita või jätta kõik meie hooleks.',
        ],
      },
      cargo: {
        title: 'Mida me kolime',
        items: ['Mööbel', 'Kodumasinad', 'Isiklikud asjad kastides', 'Kontorimööbel ja -tehnika', 'Dokumendid ja arhiivid', 'Toataimed'],
      },
      sections: [
        {
          title: 'Kolimine täisteenusena',
          items: ['Sõiduk asjade hulga järgi', 'Inimesed peale- ja mahalaadimiseks', 'Mööbli lahtivõtmine ja kokkupanek', 'Pakkematerjal', 'Korrusele kandmine'],
        },
        {
          title: 'Kolimine välismaale',
          text: 'Veame asju Eestisse, Poola, Saksamaale, Tšehhi, Sloveeniasse ja teistesse Euroopa riikidesse ning aitame piiridokumentidega. Hinna arvutame individuaalselt: riigi, mahu ja viisi järgi, eraldi sõiduk või osakoorem.',
        },
      ],
      prices: {
        title: 'Kolimise hinnad',
        rows: [
          { label: 'Eraldi sõiduk 15–20 m³', value: 'alates 1,3 €/km' },
          { label: 'Osakoorem', value: 'alates 0,4 €/km' },
          { label: 'Laadija', value: 'alates 6 €/h', note: 'vähemalt 2 tundi' },
          { label: 'Kolimine Euroopasse', value: 'alates 0,3 €/km' },
        ],
        note: 'Tariifid on orienteeruvad. Täpse hinna ütleme, kui teame mahtu.',
      },
      vehicles: ['bus', 't5'],
      faq: [
        {
          q: 'Kuidas teada, millist sõidukit vajan?',
          a: 'Pange kirja suured esemed (kapid, diivan, kodumasinad) ja ligikaudne kastide arv või saatke fotod sõnumiga. Logistik valib sobiva sõiduki.',
        },
        {
          q: 'Kas saab kolida soodsamalt?',
          a: 'Jah, osakoormana: maksate ainult asjade alla jääva koha eest. Kuupäev sõltub siis põhireisist.',
        },
        {
          q: 'Kas lemmikloom võib kaasa sõita?',
          a: 'Leppige logistikuga kokku: mõnes sõidukis on see koos saatjaga võimalik.',
        },
      ],
    },
    {
      slug: 'zbirni',
      group: 'ukraine',
      meta: {
        title: 'Osakoormad Ukrainas ja Euroopasse',
        description:
          'Osakoorem väikestele partiidele: maksate ainult oma koha eest. Ukrainas alates 0,4 €/km, Euroopasse alates 0,4 €/km aluse kohta.',
      },
      card: { icon: 'groupage', title: 'Osakoorem', text: 'Maksate ainult oma koha eest', price: 'alates 0,4 €/km' },
      h1: 'Osakoormate vedu',
      lead: 'Väike partii ei vaja eraldi sõidukit. Lisame teie kauba samas suunas sõitvale reisile ja maksate ainult koha eest, mille see võtab.',
      bullets: ['Miinimumkaalu ei ole', 'Ukrainas ja Euroopasse', 'Soodsam kui eraldi sõiduk'],
      priceFrom: 'alates 0,4 €/km',
      sections: [
        {
          title: 'Kellele sobib',
          items: ['Mõned alused või kastid', 'Väike kolimine', 'Regulaarsed väikesed tarned', 'Kui kuupäevaga pole kiiret'],
        },
        {
          title: 'Millega arvestada',
          text: 'Osakoorem on soodsam, kuid laadimiskuupäev sõltub põhireisist. Kui kaup peab jõudma kindlal päeval, on parem eraldi sõiduk.',
        },
      ],
      prices: {
        title: 'Osakoorma hinnad',
        rows: [
          { label: 'Osakoorem Ukrainas', value: 'alates 0,4 €/km' },
          { label: 'Alus kuni 300 kg Euroopasse', value: 'alates 0,4 €/km' },
        ],
        note: 'Tariifid on orienteeruvad ning sõltuvad marsruudist ja mahust.',
      },
      vehicles: ['bus', 'fura'],
      faq: [
        {
          q: 'Kui palju soodsam on osakoorem?',
          a: 'See sõltub mahust ja marsruudist. Mida vähem ruumi kaup võtab, seda rohkem säästate võrreldes eraldi sõidukiga.',
        },
      ],
    },
    {
      slug: 'palety',
      group: 'ukraine',
      meta: {
        title: 'Alusekauba vedu Ukrainas: 1 kuni 34 alust',
        description:
          'Kauba vedu alustel: kaubik kuni 8–10 alust, veoauto kuni 22, poolhaagis kuni 34. Tent, isotermiline, tagaluuktõstuk, küljelt laadimine.',
      },
      card: { icon: 'pallet', title: 'Alused', text: '1 kuni 34 alust ühe reisiga', price: 'alates 1,3 €/km' },
      h1: 'Aluste vedu',
      lead: 'Ühest alusest osakoormana kuni täis poolhaagiseni 34 alusega. Sõiduki valime aluste arvu, kaalu ja laadimisviisi järgi.',
      bullets: ['1–34 alust', 'Tagaluuktõstuk ja avatav tent', 'Isotermiline kere toidule'],
      priceFrom: 'alates 1,3 €/km',
      cargo: {
        title: 'Mida me alustel veame',
        items: ['Toit ja joogid', 'Ehitusmaterjalid', 'Kodumasinad', 'Kaup jaekettidele', 'Elektritarbed, kaablid', 'Tooraine ja valmistoodang'],
      },
      sections: [
        {
          title: 'Mitu alust mahub',
          items: ['Kaubik: kuni 8–10 alust', 'Veoauto 5 t: kuni 15–18 alust', 'Veoauto 10 t: kuni 22 alust', 'Poolhaagis: kuni 33–34 alust'],
        },
      ],
      vehicles: ['bus', 't5', 't10', 'fura'],
      faq: [
        {
          q: 'Kas saan saata ühe aluse?',
          a: 'Jah, osakoormana sõidukiga, mis sõidab teie suunas.',
        },
      ],
    },

    {
      slug: 'kyiv',
      group: 'ukraine',
      meta: {
        title: 'Kaubavedu Kiievis: linn, ümbrus, kogu Ukraina',
        description:
          'Vedu Kiievis ja ümbruses: kaubik alates 8 €/h, laadijad, kolimine. Kiievist üle Ukraina alates 1,3 €/km. Kauba järele igasse linnaossa.',
      },
      card: { icon: 'city', title: 'Vedu Kiievis', text: 'Linn, ümbrus ja reisid Kiievist', price: 'alates 8 €/h' },
      h1: 'Kaubavedu Kiievis',
      lead: 'Veame Kiievis, ümbruskonda või Kiievist igasse Ukraina linna. Kaubik, veoauto, laadijad: vastavalt ülesandele.',
      bullets: ['Linnas tunnipõhine arvestus', 'Kiievi oblast ja kogu Ukraina', 'Laadijad ja kolimine'],
      priceFrom: 'alates 8 €/h',
      intro: {
        title: 'Kaubik Kiievis',
        paragraphs: [
          'Linnas arvestame tunnipõhiselt: vähemalt 2 tundi, edasi maksate tegeliku aja eest. Väljaspool linna kehtib kilomeetritariif.',
          'Sõidame Dnepri mõlemale kaldale ning Brovarõsse, Irpinisse, Butšasse, Võšnevesse, Borõspilisse ja teistesse oblasti paikadesse. Reisidele Kiievist teistesse linnadesse kehtivad meie tavalised Ukraina tariifid.',
        ],
      },
      cargo: {
        title: 'Mida me Kiievis veame',
        items: ['Korterite ja kontorite kolimine', 'Mööbel ja kodumasinad poodidest', 'Ehitusmaterjalid', 'Kaup ladudesse ja poodidesse', 'Vana mööbli äravedu', 'Seadmed'],
      },
      sections: [
        {
          title: 'Kuidas säästa',
          items: [
            'Broneerige ette, eriti kuu lõpuks ja nädalavahetuseks',
            'Andke täpsed mõõdud ja kaal, et mitte maksta liiga suure sõiduki eest',
            'Pange kõik enne sõiduki saabumist valmis: ka ootamine on tasuline',
            'Jätke kodumasinad ja sanitaartehnika originaalpakendisse',
          ],
        },
      ],
      prices: {
        title: 'Hinnad Kiievis',
        rows: [
          { label: 'Kaubik linnas', value: 'alates 8 €/h', note: 'vähemalt 2 tundi' },
          { label: 'Veoauto 3–5 t linnas', value: 'alates 13 €/h', note: 'vähemalt 2 tundi' },
          { label: 'Väljaspool linna', value: 'alates 0,4 €/km' },
          { label: 'Laadija', value: 'alates 6 €/h' },
          { label: 'Kiievist üle Ukraina', value: 'alates 1,3 €/km' },
        ],
        note: 'Tariifid on orienteeruvad. Täpse hinna ütleb logistik pärast päringut.',
      },
      vehicles: ['bus', 't5', 'manipulator'],
      faq: [
        {
          q: 'Kuidas arvestatakse linnasõitu?',
          a: 'Tunnipõhiselt: vähemalt 2 tundi, edasi tegelik aeg. Kui sõiduk sõidab linnast välja, lisandub kilomeetritariif.',
        },
        {
          q: 'Kas saan sõiduki veel tänaseks?',
          a: 'Sageli jah, kui mõni on vaba. Et soovitud aeg oleks kindel, broneerige ette.',
        },
        {
          q: 'Kas töötate ka Kiievi oblastis?',
          a: 'Jah: Brovarõ, Borõspil, Irpin, Butša, Võšneve, Obuhhiv, Bila Tserkva ja teised kohad.',
        },
      ],
    },
    {
      slug: 'refrigerator',
      group: 'ukraine',
      meta: {
        title: 'Külmutusvedu Ukrainas ja Euroopasse',
        description:
          'Külmutusautod 1,5 kuni 22 t toidule ja temperatuuritundlikule kaubale. −20 kuni +20 °C. Ukrainas alates 1,7 €/km.',
      },
      card: { icon: 'reefer', title: 'Külmutusvedu', text: 'Toit ja temperatuuritundlik kaup', price: 'alates 1,7 €/km' },
      h1: 'Külmutusvedu',
      lead: 'Veame toitu, ravimeid, lilli ja muud kaupa, mis vajab püsivat temperatuuri: Ukrainas ja Euroopa riikidesse.',
      bullets: ['1,5 kuni 22 t', '−20 kuni +20 °C', 'Enne laadimist jahutatud'],
      priceFrom: 'alates 1,7 €/km',
      cargo: {
        title: 'Mida me veame',
        items: ['Liha ja kala', 'Piimatooted', 'Puu- ja köögiviljad', 'Külmutatud toit', 'Maiustused', 'Ravimid', 'Lilled ja taimed', 'Joogid'],
      },
      sections: [
        {
          title: 'Kuidas me temperatuuri hoiame',
          items: [
            'Lepime temperatuuri enne laadimist kokku ja kirjutame veotellimusse',
            'Sõiduk saabub juba vajaliku temperatuurini jahutatuna',
            'Temperatuuri hoitakse mahalaadimiseni',
          ],
        },
        {
          title: 'Isotermiline või külmutusauto',
          text: 'Isotermiline kere ainult säilitab temperatuuri, seega sobib see lühikestele reisidele ja rangete nõueteta kaubale. Külmutusautol on jahutusseade ja see hoiab määratud temperatuuri ka pikkadel reisidel.',
        },
      ],
      prices: {
        title: 'Külmutusveo hinnad',
        rows: [
          { label: 'Külmutusauto kuni 5 t', value: 'alates 2,1 €/km' },
          { label: 'Külmutuspoolhaagis 22 t', value: 'alates 1,7 €/km' },
        ],
        note: 'Tariifid on orienteeruvad ning sõltuvad temperatuurist ja marsruudist.',
      },
      vehicles: ['reefer', 't5'],
      faq: [
        {
          q: 'Kas erinevaid toiduaineid võib koos vedada?',
          a: 'Ainult siis, kui need vajavad sama temperatuuri ega anna lõhna edasi. Kirjutage päringusse, mis kaubaga on tegu.',
        },
        {
          q: 'Kas toidule on vaja dokumente?',
          a: 'Jah, toidule on vaja saatja saatedokumente. Rahvusvahelistel reisidel on neid vaja rohkem, logistik ütleb, milliseid.',
        },
      ],
    },
    {
      slug: 'bulk',
      group: 'ukraine',
      meta: {
        title: 'Puistekauba vedu kalluritega',
        description:
          'Liiv, killustik, muld, teravili, väetised: 20–60 m³ kallurid ja viljaveokid üle Ukraina. Alates 2,1 €/km, täiskoormad.',
      },
      card: { icon: 'bulk', title: 'Puistekaup', text: 'Kallurid ja viljaveokid 20–60 m³', price: 'alates 2,1 €/km' },
      h1: 'Puistekauba vedu',
      lead: 'Kallurid ja viljaveokid puistematerjalidele, teraviljale ja väetistele. Täiskoormad objektile, elevaatorisse või lattu.',
      bullets: ['Veokast 20–60 m³', 'Kallurid ja viljaveokid', 'Üle Ukraina'],
      priceFrom: 'alates 2,1 €/km',
      cargo: {
        title: 'Mida me veame',
        items: ['Liiv, killustik, sõelmed, kruus', 'Muld ja mustmuld', 'Kergkruus', 'Nisu, mais, oder', 'Päevalill, raps, soja', 'Mineraalväetised', 'Tsement, sool', 'Turvas, kivisüsi'],
      },
      sections: [
        {
          title: 'Sõidukid',
          items: ['Kallur: ehitusmaterjalidele ja mullale', 'Viljaveok: teraviljale, õlikultuuridele ja väetistele', 'Kallurpoolhaagis: suurtele kogustele'],
        },
      ],
      prices: {
        title: 'Hinnad',
        rows: [{ label: 'Kallur / viljaveok', value: 'alates 2,1 €/km' }],
        note: 'Hind sõltub kogusest, vahemaast ja reiside arvust.',
      },
      vehicles: ['tipper'],
      faq: [
        {
          q: 'Kas saan tellida mitu sõidukit korraga?',
          a: 'Jah, suurte koguste jaoks saadame mitu sõidukit ühte laadimiskohta. Märkige kogus päringusse.',
        },
      ],
    },
    {
      slug: 'liquid',
      group: 'ukraine',
      meta: {
        title: 'Vedelike vedu tsisterniga',
        description:
          'Toidu- ja tehnilised vedelikud, õli, vesi, kütus: 20–40 m³ tsisternid Ukrainas ja Euroopasse. Tsistern kauba järgi.',
      },
      card: { icon: 'liquid', title: 'Vedelikud', text: 'Tsisternid 20–40 m³', price: 'alates 2,1 €/km' },
      h1: 'Vedelkauba vedu',
      lead: 'Tsisterni valime vedeliku liigi, omaduste ja koguse järgi: toidu-, keemia- või kütusetsistern. Täiskoormad Ukrainas ja EL-i.',
      bullets: ['Tsisternid 20–40 m³', 'toidu-, keemia-, kütusetsistern', 'Ukrainas ja Euroopasse'],
      priceFrom: 'alates 2,1 €/km',
      cargo: {
        title: 'Mida me veame',
        items: ['Taimeõli', 'Piim ja piimatooraine', 'Melass', 'Joogi- ja tehniline vesi', 'Tehnilised vedelikud', 'Vedelväetised', 'Kütus ja naftatooted', 'Bituumen'],
      },
      sections: [
        {
          title: 'Tsisternide tüübid',
          items: ['Toidutsistern: roostevaba teras, toidule', 'Keemiatsistern: tehnilistele vedelikele ja väetistele', 'Kütusetsistern: naftatoodetele', 'Bituumenitsistern: soojendatav'],
        },
      ],
      prices: {
        title: 'Hinnad',
        rows: [{ label: 'Tsistern', value: 'alates 2,1 €/km' }],
        note: 'Hind sõltub tsisterni tüübist, kogusest ja marsruudist.',
      },
      vehicles: ['tanker'],
      faq: [
        {
          q: 'Kas tsisterni tuleb pesta?',
          a: 'Toidu jaoks peab tsistern olema puhas ja tootele ette valmistatud. Pesunõuded lepime eelnevalt kokku.',
        },
      ],
    },

    // ——— International ———
    {
      slug: 'europe',
      group: 'international',
      meta: {
        title: 'Vedu Ukraina ja Euroopa vahel',
        description:
          'Vedu Ukraina ja Eesti, Poola, Saksamaa, Tšehhi, Sloveenia ning teiste EL-i riikide vahel. Kaubik alates 1,2 €/km, poolhaagis alates 1,5 €/km.',
      },
      card: { icon: 'europe', title: 'Euroopa', text: 'Ukraina ↔ EL ja reisid Euroopas', price: 'alates 1,2 €/km' },
      h1: 'Kaubavedu Ukraina – Euroopa',
      lead: 'Veame kaupa Ukrainast EL-i riikidesse ja tagasi ning ka Euroopa riikide vahel. Eraldi sõidukiga või mis tahes kaalus osakoormana.',
      bullets: ['Kaubik, poolhaagis, madeltreiler, autotreiler', 'Mis tahes kaalus osakoorem', 'CMR ja tollivormistus'],
      priceFrom: 'alates 1,2 €/km',
      intro: {
        title: 'Vedu Ukraina ja EL-i vahel',
        paragraphs: [
          'Veame ärikaupa, isiklikke asju, tehnikat ja autosid Ukrainast Euroopa riikidesse ja tagasi. Eraldi sõiduk sobib, kui kuupäev on oluline; osakoorem siis, kui partii on väike ja soovite säästa.',
          'Hoolitseme piiridokumentide ja tollivormistuse eest tolliagendi kaudu. Teie annate kauba üle laadimiskohas ja saaja saab selle ukse juures kätte.',
        ],
      },
      cargo: {
        title: 'Mida me veame',
        items: ['Ärikaup', 'Alused ja osakoorem', 'Seadmed ja tehnika', 'Kolimisasjad', 'Autod', 'Ülegabariidiline veos'],
      },
      sections: [
        {
          title: 'Riigid',
          text: 'Eesti, Läti, Leedu, Saksamaa, Austria, Poola, Tšehhi, Slovakkia, Ungari, Sloveenia, Horvaatia, Itaalia, Prantsusmaa, Hispaania, Holland, Belgia, Rumeenia, Bulgaaria ja teised.',
        },
        {
          title: 'Uksest ukseni',
          items: ['Teie kaubale sobiv sõiduk', 'Pealelaadimine teie aadressil', 'CMR ja saatedokumendid', 'Tollivormistus tolliagendi kaudu', 'Kohaletoimetamine saaja ukseni'],
        },
      ],
      prices: {
        title: 'Orienteeruvad hinnad',
        rows: [
          { label: 'Kaubik kuni 2 t', value: 'alates 1,2 €/km' },
          { label: 'Poolhaagis 22 t', value: 'alates 1,5 €/km' },
          { label: 'Alus kuni 300 kg (osakoorem)', value: 'alates 0,4 €/km' },
          { label: 'Ukraina – Poola, poolhaagis', value: 'alates 1 000 €' },
          { label: 'Ukraina – Saksamaa, poolhaagis', value: 'alates 2 000 €' },
        ],
        note: 'Hinnad on orienteeruvad: sõltuvad mahust, marsruudist, hooajast ja tagasikoormast.',
      },
      vehicles: ['bus', 'fura', 'carrier', 'lowbed'],
      faq: [
        {
          q: 'Milliseid dokumente on vaja?',
          a: 'Ärikaubale: arve, pakkeleht ja kauba dokumendid, CMR-i vormistame meie. Isiklike asjade puhul on loetelu lühem, logistik aitab.',
        },
        {
          q: 'Kui kaua kestab tarne Euroopasse?',
          a: 'See sõltub riigist ja ooteajast piiril. Logistik ütleb teie marsruudi eeldatava aja.',
        },
        {
          q: 'Kas veate ka Euroopas ilma Ukrainat läbimata?',
          a: 'Jah, korraldame vedusid ka EL-i riikide vahel.',
        },
      ],
    },
    {
      slug: 'china',
      group: 'international',
      meta: {
        title: 'Kaubavedu Hiinast Ukrainasse meritsi ja õhu kaudu',
        description:
          'Hiinast uksest ukseni: meritsi alates 55 päevast, õhu kaudu alates 14 päevast. Koond- ja täiskonteinerid, toll, kohaletoimetamine.',
      },
      card: { icon: 'china', title: 'Kaubavedu Hiinast', text: 'Meri ja õhk, uksest ukseni', price: 'päringu alusel' },
      h1: 'Kaubavedu Hiinast',
      lead: 'Võtame kauba Hiinas tarnijalt vastu, toome meritsi või õhu kaudu läbi Euroopa, korraldame tolli ja toimetame teie lattu.',
      bullets: ['Mis tahes kaal', 'Meritsi alates 55 päevast, õhu kaudu alates 14', 'Toll ja kohaletoimetamine ukseni'],
      priceFrom: 'päringu alusel',
      intro: {
        title: 'Import Hiinast uksest ukseni',
        paragraphs: [
          'Hiina on kauplemisplatvormide, poodide ja tootjate peamine kaubaallikas. Korraldame kogu ahela: tarnija laost Hiinas teie laoni Ukrainas.',
          'Valik sõltub kiirusest ja eelarvest. Meri on odavam, kuid aeglasem, õhk kiire, kuid kallim. Arvutame mõlemad variandid ja ütleme, kumb teie kaubale sobib.',
        ],
      },
      cargo: {
        title: 'Mida Hiinast tuuakse',
        items: ['Seadmed ja tööpingid', 'Elektroonika', 'Ehitusmaterjalid', 'Autotarvikud ja varuosad', 'Mööbel ja furnituur', 'Kodumasinad', 'Kaup e-kauplemisplatvormidele'],
      },
      sections: [
        {
          title: 'Veoviisid',
          items: [
            'Meri: soodsaim, alates 55–60 päevast Euroopa sadamate kaudu (Gdańsk, Gdynia, Constanța), edasi maanteel Ukrainasse',
            'Õhk: alates 14 päevast Kiievisse, kiirele ja väärtuslikule kaubale, mitu korda kallim kui meri',
            'Täiskonteiner (FCL) 20’ või 40’: maksate kogu konteineri eest',
            'Koondkonteiner (LCL): teie kaup sõidab koos teistega, maksate oma kuupmeetrite eest',
          ],
        },
        {
          title: 'Kuidas see käib',
          items: [
            'Saadate kaalu, mahu, kauba liigi, arve väärtuse ja soovitud veoviisi',
            'Lepime kokku marsruudi, tähtaja ja hinna',
            'Võtame kauba tarnijalt vastu, kontrollime ja vajadusel koondame laos Hiinas',
            'Saadame meritsi või õhu kaudu',
            'Toll Ukrainas: deklaratsioon, kaubakoodid, maksude tasumine',
            'Toimetame teie lattu või aadressile, kogu summa tasute enne mahalaadimise algust',
          ],
        },
      ],
      prices: {
        title: 'Millest hind sõltub',
        rows: [
          { label: 'Kaal ja maht', value: 'kg või m³' },
          { label: 'Veoviis', value: 'meri / õhk' },
          { label: 'Kauba liik ja tollimaks', value: 'kaubakoodi järgi' },
          { label: 'Kindlustus ja pakend', value: 'soovi korral' },
        ],
        note: 'Hinna määrame pärast marsruudi arvutamist teie kaubale.',
      },
      vehicles: ['fura', 'bus'],
      faq: [
        {
          q: 'Mis on väikseim saadetis?',
          a: 'Mis tahes kaal, koondsaadetisena. Suurte koguste puhul on täiskonteiner soodsam.',
        },
        {
          q: 'Meri või õhk?',
          a: 'Meri sobib planeeritud ostudele ja raskele kaubale: odav, kuid alates 55 päevast. Õhk siis, kui kaupa on kiiresti vaja või see on kallis ja kerge.',
        },
        {
          q: 'Kas aitate tollivormistusega?',
          a: 'Jah, see käib tolliagendi kaudu: deklaratsioon, kauba klassifitseerimine, maksude arvutamine ja tasumine.',
        },
        {
          q: 'Kas veate raudteel?',
          a: 'Ei, raudteevedu me ei paku. Ainult meri, õhk ja maantee.',
        },
      ],
    },
    {
      slug: 'sea',
      group: 'international',
      meta: {
        title: 'Merekonteinerite vedu: FCL ja LCL',
        description:
          'Merevedu 20’ ja 40’ konteinerites ning koondsaadetisena Euroopa sadamate kaudu, tarnega Ukrainasse. Toll uksest ukseni.',
      },
      card: { icon: 'sea', title: 'Merevedu', text: 'FCL-konteinerid ja LCL', price: 'm³ kohta' },
      h1: 'Merekonteinerite vedu',
      lead: 'Suured partiid meritsi konteinerites või koondsaadetisena Euroopa sadamate kaudu, edasi maanteel teie lattu.',
      bullets: ['Konteinerid 20’, 40’, 40’ HC', 'Koondsaadetised alates 1 m³', 'Sadamast lattu, uksest ukseni'],
      cargo: {
        title: 'Mida meritsi veetakse',
        items: ['Suured kaubapartiid', 'Tooraine', 'Seadmed ja tööpingid', 'Ülegabariidiline veos open top konteinerites', 'Toit külmkonteinerites'],
      },
      sections: [
        {
          title: 'FCL või LCL',
          items: [
            'FCL (full container load): kogu konteiner on teie, tasub end ära alates 15–20 m³',
            'LCL (less than container load): maksate oma kuupmeetrite või tonnide eest, ülejäänu täidab teiste klientide kaup',
          ],
        },
        {
          title: 'Konteinerite tüübid',
          items: ['20’: kuni ~28 t, ~33 m³', '40’: kuni ~27 t, ~67 m³', '40’ High Cube: ~76 m³', 'Open Top ülegabariidilisele veosele, külmkonteinerid toidule'],
        },
      ],
      vehicles: ['fura'],
      faq: [
        {
          q: 'Kui kaua kestab merevedu?',
          a: 'Hiinast Ukrainasse alates 55–60 päevast koos tarnega Euroopa sadamast. Täpne aeg sõltub laadimissadamast ja laevade graafikust.',
        },
        {
          q: 'Milliseid sadamaid kasutate?',
          a: 'Kõige sagedamini Gdański, Gdyniat ja Constanțat, edasi läheb kaup maanteel Ukrainasse.',
        },
      ],
    },
    {
      slug: 'air',
      group: 'international',
      meta: {
        title: 'Lennuvedu Ukrainasse',
        description:
          'Lennuvedu Euroopa lennujaamade kaudu, edasi maanteel Ukrainasse. Hiinast alates 14 päevast, kiirele ja väärtuslikule kaubale. Hind kg kohta.',
      },
      card: { icon: 'air', title: 'Lennuvedu', text: 'Kiire ja väärtuslik kaup', price: 'kg kohta' },
      h1: 'Lennuvedu',
      lead: 'Kui kaupa on kiiresti vaja. Lennukiga Euroopa lennujaamadesse, edasi maanteel piirini, läbi tolli ja teie ukseni.',
      bullets: ['Alates 14 päevast Hiinast', 'Hind kilogrammi kohta', 'Tollivormistus'],
      cargo: {
        title: 'Mida lennukiga veetakse',
        items: ['Elektroonika', 'Varuosad', 'Kaubanäidised', 'Meditsiinitooted', 'Riided ja aksessuaarid', 'Kiireloomulised detailid'],
      },
      sections: [
        {
          title: 'Millal valida lennuvedu',
          text: 'Lennuvedu on mereveost mitu korda kallim, kuid palju kiirem. Sobib kergele, väärtuslikule ja kiirele kaubale, kui seisak maksaks rohkem kui vedu.',
        },
        {
          title: 'Kuidas kaalu arvestatakse',
          text: 'Arvesse läheb suurem kahest kaalust: tegelik või mahukaal (kilogrammideks arvutatud maht). Seetõttu maksavad kerged, kuid suured kastid rohkem.',
        },
      ],
      vehicles: ['bus'],
      faq: [
        {
          q: 'Mida ei saa lennukiga saata?',
          a: 'Ohtlikele ainetele, mõnele akule ja vedelikule kehtivad erireeglid või neid ei võeta vastu. Kirjutage päringusse, mis kaubaga on tegu.',
        },
      ],
    },
    {
      slug: 'poland',
      group: 'international',
      meta: {
        title: 'Vedu Ukraina – Poola ja Poola – Ukraina',
        description:
          'Vedu Poolasse ja Poolast: Varssavi, Wrocław, Poznań, Gdańsk, Lublin. Poolhaagis alates 1 000 €, kaubik alates 400 €, osakoorem.',
      },
      card: { icon: 'flag', title: 'Poola', text: 'Meie populaarseim marsruut', price: 'alates 400 €' },
      h1: 'Kaubavedu Ukraina – Poola',
      lead: 'Sõidame Poolasse ja tagasi iga nädal: kaubik, poolhaagis või osakoorem. Varssavi, Wrocław, Poznań, Krakow, Gdańsk, Lublin ja teised linnad.',
      bullets: ['Kaubik alates 400 €, poolhaagis alates 1 000 €', 'Mis tahes kaalus osakoorem', 'CMR ja toll'],
      priceFrom: 'alates 400 €',
      cargo: {
        title: 'Mida me veame',
        items: ['Kaup alustel', 'Seadmed', 'Mööbel', 'Ehitusmaterjalid', 'Isiklikud asjad', 'Autod ja tehnika'],
      },
      sections: [
        {
          title: 'Linnad',
          text: 'Varssavi, Krakow, Wrocław, Poznań, Łódź, Gdańsk, Gdynia, Szczecin, Lublin, Rzeszów, Chełm, Katowice ja iga muu aadress Poolas.',
        },
        {
          title: 'Poola sadamate kaudu',
          text: 'Gdańsk ja Gdynia on Hiinast tulevate merekonteinerite peamised väravad. Võtame konteineri sadamast ja viime kauba maanteel Ukrainasse.',
        },
      ],
      prices: {
        title: 'Orienteeruvad hinnad',
        rows: [
          { label: 'Kaubik kuni 2 t', value: 'alates 400 €' },
          { label: 'Poolhaagis 22 t', value: 'alates 1 000 €' },
          { label: 'Osakoorem', value: 'alates 0,4 €/km aluse kohta' },
        ],
        note: 'Hind sõltub linnast, mahust ja tagasikoormast.',
      },
      vehicles: ['bus', 'fura'],
      faq: [
        {
          q: 'Kui kaua kestab tarne Poolasse?',
          a: 'See sõltub linnast ja ooteajast piiril. Logistik ütleb teie marsruudi eeldatava aja.',
        },
      ],
    },
    {
      slug: 'customs',
      group: 'international',
      meta: {
        title: 'Tollivormistus ja ladu Poola piiril',
        description: 'Impordi ja ekspordi tollivormistus, T1, EUR.1, TIR, ladustamine ja ümberlaadimine Ukraina ja Poola piiril.',
      },
      card: { icon: 'docs', title: 'Toll ja ladu', text: 'Tollivormistus, ladustamine, ümberlaadimine', price: 'päringu alusel' },
      h1: 'Tollivormistus ja ladu Poola piiril',
      lead: 'Koos partneritega Poola piiril korraldame dokumendid ja ladustame kauba, et see viivituseta edasi liiguks.',
      bullets: ['Import, eksport, transiit', 'T1, EUR.1, EX, TIR', 'Ladustamine, ümberlaadimine, konsolideerimine'],
      sections: [
        {
          title: 'Tollivormistus',
          items: [
            'T1-dokument: transiidi vormistamine ja saatmine',
            'Import: kauba tollivormistus EL-i sisenemisel',
            'EX-dokument: kauba eksport EL-ist',
            'Päritolusertifikaat EUR.1',
            'Transiidideklaratsioon kaubale väljastpoolt EL-i (Hiina, USA, Lõuna-Korea ja teised)',
            'TIR-märkmik: vormistamine ja saatmine',
          ],
        },
        {
          title: 'Ladu ja logistika',
          items: ['Ladustamine', 'Ümberlaadimine', 'Saadetiste koondamine ja jagamine', 'Transpordi leidmine', 'Kauba vastuvõtt lennujaamades ja sadamates', 'Transiitkauba müük'],
        },
        {
          title: 'Dokumendid ja nõustamine',
          items: ['Täielik abi tolli- ja veodokumentidega', 'Nõustamine tolliprotseduuride ja väliskaubanduse alal'],
        },
      ],
      vehicles: ['fura'],
      faq: [
        { q: 'Kui palju maksab tollivormistus?', a: 'See sõltub protseduurist ja kaubast. Kirjutage, mida ja kuhu veate, ja ütleme hinna.' },
        { q: 'Kas saan tellida ainult tolli või lao, ilma veota?', a: 'Jah, tollivormistust ja ladustamist saab tellida ka eraldi.' },
      ],
    },
    {
      slug: 'asia',
      group: 'international',
      meta: {
        title: 'Kaubavedu Aasiast Ukrainasse',
        description: 'Kaup Aasiast: Hiina, Türgi, India, Vietnam. Merekonteinerid ja lennuvedu koos tollivormistusega.',
      },
      card: { icon: 'china', title: 'Aasia', text: 'Hiina, Türgi, India ja teised', price: 'päringu alusel' },
      h1: 'Kaubavedu Aasiast Ukrainasse',
      lead: 'Toome kaupa Aasia riikidest meritsi või õhu kaudu: tarnijalt vastuvõtmisest teie laoni Ukrainas.',
      bullets: ['Hiina, Türgi, India, Vietnam', 'Meri FCL/LCL või õhk', 'Tollivormistus tolliagendi kaudu'],
      cargo: { title: 'Mida me veame', items: ['Ärikaup', 'Alused', 'Seadmed', 'Konteinerid'] },
      sections: [{ title: 'Kuidas me veame', text: 'Meritsi täis- või koondkonteinerites, kiire kaup lennukiga, edasi maanteel Ukrainas.' }],
      vehicles: ['fura'],
      faq: [
        { q: 'Kui palju maksab vedu Aasiast?', a: 'Iga saadetise arvutame eraldi: riigi, mahu, kaalu ja veoviisi järgi.' },
        { q: 'Millised dokumendid on nõutavad?', a: 'Arve ja kauba dokumendid; tollivormistuse teeb tolliagent.' },
      ],
    },
    {
      slug: 'usa',
      group: 'international',
      meta: {
        title: 'Kaubavedu USA – Ukraina',
        description: 'Kaup USA-st Ukrainasse ja USA-sse: merekonteinerid ja lennuvedu koos tollivormistusega.',
      },
      card: { icon: 'air', title: 'USA', text: 'Meri ja õhk, mõlemas suunas', price: 'päringu alusel' },
      h1: 'Kaubavedu USA – Ukraina',
      lead: 'Korraldame vedusid USA ja Ukraina vahel meritsi või õhu kaudu, uksest ukseni.',
      bullets: ['Meri: FCL-konteinerid ja LCL-saadetised', 'Õhk kiirele kaubale', 'Tollivormistus tolliagendi kaudu'],
      cargo: { title: 'Mida me veame', items: ['Ärikaup', 'Alused', 'Seadmed', 'Konteinerid'] },
      sections: [{ title: 'Kuidas me veame', text: 'Meritsi Euroopa sadamate kaudu või lennukiga, edasi maanteel teie aadressile.' }],
      vehicles: ['fura'],
      faq: [
        { q: 'Kui palju maksab vedu USA-st?', a: 'Iga saadetise arvutame eraldi: mahu, kaalu, linna ja veoviisi järgi.' },
        { q: 'Millised dokumendid on nõutavad?', a: 'Arve ja kauba dokumendid; tollivormistuse teeb tolliagent.' },
      ],
    },
    {
      slug: 'uae',
      group: 'international',
      meta: {
        title: 'Kaup Emiraatidest Ukrainasse ja tagasi',
        description:
          'Vedu AÜE – Ukraina: Dubai, Sharjah, Abu Dhabi. FCL- ja LCL-merekonteinerid Jebel Ali sadama kaudu, kiire kaup lennukiga, toll.',
      },
      card: { icon: 'sea', title: 'AÜE', text: 'Dubai, meri ja õhk', price: 'päringu alusel' },
      h1: 'Kaubavedu AÜE – Ukraina',
      lead: 'Võtame kauba tarnijalt vastu Dubais, Sharjahis või Abu Dhabis, toome meritsi või õhu kaudu, korraldame tolli ja toimetame teie lattu. Ka vastupidi: Ukrainast Emiraatidesse.',
      bullets: ['Dubai, Sharjah, Abu Dhabi', 'Meri FCL/LCL või õhk', 'Toll ja kohaletoimetamine ukseni'],
      priceFrom: 'päringu alusel',
      intro: {
        title: 'Import Emiraatidest täisteenusena',
        paragraphs: [
          'AÜE on üks maailma suurimaid kaubanduskeskusi. Läbi Dubai liigub kaup Aasiast, Lähis-Idast ja Aafrikast, seal tegutsevad tuhanded hulgimüüjad ja vabatsoonid.',
          'Võtame enda peale kogu ahela: vastuvõtu tarnijalt, veo meritsi või õhu kaudu, tolli ja tarne Ukrainas. Arvutame mõlemad variandid ja ütleme, kumb teie kaubale sobib.',
        ],
      },
      cargo: {
        title: 'Mida AÜE-st tuuakse',
        items: ['Elektroonika ja kodumasinad', 'Autoosad ja rehvid', 'Seadmed', 'Ehitusmaterjalid', 'Kaup e-kauplemisplatvormidele', 'Toit ja joogid', 'Kaup vabatsoonidest'],
      },
      sections: [
        {
          title: 'Veoviisid',
          items: [
            'Meri: põhivariant suurtele partiidele, konteinerid Jebel Ali sadamast (Dubai) Euroopa sadamate kaudu, edasi maanteel Ukrainasse',
            'Täiskonteiner (FCL) 20’ või 40’: maksate kogu konteineri eest',
            'Koondsaadetis (LCL): maksate ainult oma kuupmeetrite eest',
            'Õhk: kiirele, väärtuslikule ja kergele kaubale Dubai lennujaamade kaudu',
          ],
        },
        {
          title: 'Kuidas see käib',
          items: [
            'Saadate kaalu, mahu, kauba liigi, arve väärtuse ja tarnija aadressi',
            'Lepime kokku marsruudi, tähtaja ja hinna',
            'Võtame kauba tarnijalt või vabatsoonist ja valmistame saatmiseks ette',
            'Saadame meritsi või õhu kaudu',
            'Toll Ukrainas tolliagendi kaudu: deklaratsioon, kaubakoodid, maksud',
            'Toimetame teie lattu või aadressile',
          ],
        },
      ],
      prices: {
        title: 'Millest hind sõltub',
        rows: [
          { label: 'Kaal ja maht', value: 'kg või m³' },
          { label: 'Veoviis', value: 'meri / õhk' },
          { label: 'Kauba liik ja tollimaks', value: 'kaubakoodi järgi' },
          { label: 'Kindlustus ja pakend', value: 'soovi korral' },
        ],
        note: 'Hinna määrame pärast marsruudi arvutamist teie kaubale.',
      },
      vehicles: ['fura', 'bus'],
      faq: [
        { q: 'Kui palju maksab vedu AÜE-st?', a: 'Iga saadetise arvutame eraldi: kaalu, mahu, veoviisi ja maksude järgi. Kirjutage, mida veate, ja arvutame hinna.' },
        { q: 'Meri või õhk?', a: 'Meri sobib suurtele ja rasketele partiidele: odavam, kuid aeglasem. Õhk siis, kui kaupa on kiiresti vaja või see on väärtuslik ja kerge.' },
        { q: 'Kas aitate tollivormistusega?', a: 'Jah, see käib tolliagendi kaudu: deklaratsioon, kauba klassifitseerimine, maksude arvutamine ja tasumine.' },
        { q: 'Kas veate ka Ukrainast AÜE-sse?', a: 'Jah, korraldame ka vastassuuna meritsi või õhu kaudu koos ekspordivormistusega.' },
        { q: 'Millised dokumendid on nõutavad?', a: 'Arve, pakkeleht ja kauba dokumendid. Ülejäänud veo- ja tollidokumendid valmistame ette ise.' },
      ],
    },
    {
      slug: 'slovenia',
      group: 'international',
      meta: {
        title: 'Vedu Ukraina – Sloveenia',
        description: 'Vedu Sloveeniasse ja Sloveeniast: Ljubljana, Maribor, Koper. Eraldi sõiduk, osakoorem, kaup Koperi sadama kaudu.',
      },
      card: { icon: 'flag', title: 'Sloveenia', text: 'Ljubljana, Maribor, Koperi sadam', price: 'päringu alusel' },
      h1: 'Kaubavedu Ukraina – Sloveenia',
      lead: 'Meil on Sloveenias esindus, seega tunneme seda marsruuti hästi. Veame Ukraina ja Sloveenia vahel ning Sloveenia kaudu mujale Euroopasse.',
      bullets: ['Ljubljana, Maribor, Celje, Koper', 'Eraldi sõiduk või osakoorem', 'Kaup Koperi sadama kaudu'],
      cargo: {
        title: 'Mida me veame',
        items: ['Ärikaup', 'Alused', 'Seadmed', 'Kolimisasjad', 'Merekonteinerid Koperist'],
      },
      sections: [
        {
          title: 'Koperi sadam',
          text: 'Koper on Sloveenia meresadam Aadria mere ääres, mille kaudu liigub osa kaubast Aasiast Kesk-Euroopasse. Korraldame veo sadamast Ukrainasse või teistesse EL-i riikidesse.',
        },
        {
          title: 'Sloveenia kaudu',
          text: 'Sloveenia on mugav punkt reisideks Austriasse, Itaaliasse, Horvaatiasse ja Balkanile. Arvutame marsruudi teie aadressi järgi.',
        },
      ],
      vehicles: ['bus', 't5', 't10', 'fura', 'coupler', 'reefer', 'carrier', 'lowbed'],
      faq: [
        {
          q: 'Kui palju maksab vedu Sloveeniasse?',
          a: 'Arvutame marsruudi järgi: hind sõltub mahust, linnast ja viisist (eraldi sõiduk või osakoorem). Orienteeruvalt maksab poolhaagis Euroopas 1,5 €/km.',
        },
      ],
    },
  ],

  pricesPage: {
    meta: {
      title: 'Veohinnad km kohta Ukrainas ja Euroopas',
      description:
        'Orienteeruvad tariifid Ukrainas: kaubik alates 1,3 €/km, 5 t alates 1,7, 10 t alates 2,1, poolhaagis alates 1,5. Euroopa, laadijad, kolimine.',
    },
    h1: 'Kaubaveo hinnad',
    lead: 'Orienteeruvad tariifid eelarve planeerimiseks. Täpse hinna ütleb logistik pärast päringut ja kirjutab selle veotellimusse.',
    ukraineTitle: 'Ukrainas, eraldi sõiduk',
    ukraineRows: [
      { label: 'Kaubik kuni 2 t, kuni 20 m³', value: 'alates 1,3 €/km' },
      { label: 'Veoauto kuni 5 t', value: 'alates 1,7 €/km' },
      { label: 'Veoauto kuni 10 t', value: 'alates 2,1 €/km' },
      { label: 'Poolhaagis kuni 22 t', value: 'alates 1,5 €/km' },
      { label: 'Tandem kuni 120 m³', value: 'alates 1,7 €/km' },
      { label: 'Külmutuspoolhaagis 22 t', value: 'alates 1,7 €/km' },
      { label: 'Kallur / viljaveok', value: 'alates 2,1 €/km' },
      { label: 'Tsistern', value: 'alates 2,1 €/km' },
      { label: 'Autotreiler', value: 'alates 0,9 €/km' },
      { label: 'Kraanaga veoauto', value: 'alates 2,1 €/km' },
      { label: 'Madeltreiler (ülegabariidiline)', value: 'alates 2,1 €/km' },
      { label: 'Autokraana', value: 'päringu alusel' },
    ],
    extraTitle: 'Kolimine ja lisateenused',
    extraRows: [
      { label: 'Kolimine, eraldi sõiduk 15–20 m³', value: 'alates 1,3 €/km' },
      { label: 'Osakoorem Ukrainas', value: 'alates 0,4 €/km' },
      { label: 'Laadija', value: 'alates 6 €/h', note: 'vähemalt 2 tundi' },
    ],
    europeTitle: 'Euroopa',
    europeRows: [
      { label: 'Kaubik kuni 2 t', value: 'alates 1,2 €/km' },
      { label: 'Poolhaagis 22 t', value: 'alates 1,5 €/km' },
      { label: 'Alus kuni 300 kg (osakoorem)', value: 'alates 0,4 €/km' },
      { label: 'Ukraina – Poola, poolhaagis', value: 'alates 1 000 €' },
      { label: 'Ukraina – Saksamaa, poolhaagis', value: 'alates 2 000 €' },
    ],
    note: 'Hinnad on orienteeruvad ja võivad muutuda. Lõppsumma sõltub kaubast, marsruudist ja kuupäevast.',
    factorsTitle: 'Mis mõjutab hinda',
    factors: [
      'Vahemaa ja sõiduki tüüp',
      'Kauba kaal, maht ja eripära',
      'Peale- ja mahalaadimiskohtade arv',
      'Laadijad, tagaluuktõstuk, ootamine',
      'Vabad sõidukid piirkonnas ja tagasikoormad',
      'Kiireloomulisus',
    ],
    faq: [
      {
        q: 'Miks on hinnad märgitud sõnaga „alates“?',
        a: 'Tariif „alates“ on eraldi sõiduki miinimum nõutud marsruudil. Ilma tagasikoormata, mitme peatuse või laadijatega on hind kõrgem.',
      },
      {
        q: 'Kas hind võib pärast kokkulepet muutuda?',
        a: 'Ei, kui kauba andmed ja marsruut jäävad samaks: kirjutame hinna veotellimusse.',
      },
    ],
  },

  contactsPage: {
    meta: {
      title: 'Kontakt: telefon, Viber, Telegram, WhatsApp',
      description: 'GR Logisticsi telefon, Viber, Telegram, WhatsApp ja e-post. Kiiev, Ukraina, ja Sloveenia.',
    },
    h1: 'Kontakt',
    lead: 'Helistage või kirjutage oma lemmikrakenduses. Pakkumiseks märkige marsruut, kauba kaal ja maht.',
    aboutTitle: 'Meist',
    about: [
      'GR Logistics korraldab kaubavedu Ukrainas ja välismaale: maanteel, meritsi ja õhu kaudu. Sõiduki valime kauba järgi: kaubikust poolhaagise, madeltreileri, autotreileri või kraanaga veoautoni. Korraldame ka tollivormistuse Ukrainas ja Euroopas.',
      'Oleme esindatud Ukrainas, Poolas ja Sloveenias. Töötame ettevõtete ja eraisikutega.',
    ],
    hours: 'Veebilehe päringud jõuavad meile kohe Telegrami',
  },

  thanksPage: {
    meta: { title: 'Aitäh päringu eest', description: 'Päring on vastu võetud.' },
    h1: 'Aitäh, saime teie päringu kätte',
    lead: 'Logistik helistab teile, täpsustab üksikasjad ja ütleb hinna. Kui on kiire, helistage või kirjutage.',
    next: 'Mis saab edasi',
  },
}
