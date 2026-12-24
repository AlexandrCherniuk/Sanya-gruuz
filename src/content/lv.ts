// Версия сайта: latviešu. Та же структура и факты, что в ua.ts, цены в EUR те же, что в sl.ts.
// Перевод сделан Claude, носитель языка его пока не читал. Ставки ориентировочные, Александр их поправит.
import type { LangContent } from './types'

export const lv: LangContent = {
  ui: {
    skip: 'Uz pieprasījuma formu',
    menu: 'Izvēlne',
    nav: { services: 'Pakalpojumi', ukraine: 'Ukrainā', international: 'Starptautiski', prices: 'Cenas', contacts: 'Kontakti' },
    menuGroups: { special: 'Speciālā tehnika', cargo: 'Kravas un uzdevumi', europe: 'Eiropa', overseas: 'Āzija un ASV' },
    cta: 'Uzzināt cenu',
    ctaShort: 'Piedāvājums',
    call: 'Zvanīt',
    write: 'Rakstīt',
    breadcrumbHome: 'Sākums',
    city: 'Kijiva',
    location: 'Ukraina · Polija · Slovēnija',
    from: 'no',
    more: 'Vairāk',
    allServices: 'Visi pakalpojumi',
    perKm: '€/km',
    orderVehicle: 'Pieteikt',
    footerAbout:
      'Kravu pārvadājumi Ukrainā un uz ārzemēm: no furgona līdz vilcējam ar puspiekabi, negabarīta kravas, autovedēji, celtņi. Jūras un gaisa pārvadājumi no Āzijas un ASV.',
    footerNote: 'Cenas vietnē ir orientējošas. Precīzu cenu loģistikas speciālists nosauc pēc pieprasījuma un ieraksta pārvadājuma pasūtījumā.',
    rights: 'Visas tiesības aizsargātas.',
    notFound: {
      title: 'Lapa nav atrasta',
      text: 'Iespējams, tā ir pārvietota. Sāciet no sākumlapas vai uzreiz nosūtiet pārvadājuma pieprasījumu.',
    },
    routesHead: { route: 'Maršruts', km: 'Attālums', bus: 'Furgons līdz 2 t', fura: 'Vilcējs 22 t' },
    langSwitch: 'Vietnes valoda',
    langNote: 'Mūsu menedžeri runā angļu, spāņu, ukraiņu un krievu valodā.',
    prev: 'Atpakaļ',
    next: 'Tālāk',
    theme: 'Tumšais režīms',
    units: { km: 'km', uah: '€' },
  },

  blocks: {
    truck: 'Iedarbināt kravas auto',
    trustStrip: [
      { title: 'No furgona līdz zemajai platformai', text: 'Transports pēc svara un tilpuma' },
      { title: 'Ukraina, Eiropa, Āzija, ASV', text: 'Pa ceļu, jūru, gaisu' },
      { title: 'Cena pasūtījumā', text: 'Saskaņota pirms iekraušanas' },
      { title: 'Viens speciālists', text: 'No pieprasījuma līdz izkraušanai' },
    ],
    transport: {
      eyebrow: 'Transports',
      title: 'Piemērots transports jūsu kravai',
      sub: 'Tipiski kravas telpu izmēri. Katram pasūtījumam izvēlamies transportu ar vajadzīgo kravnesību, tilpumu un iekraušanas veidu.',
    },
    steps: {
      eyebrow: 'Kā mēs strādājam',
      title: 'Četri soļi līdz piegādei',
      sub: 'Jūsu pārvadājumu no pirmā zvana līdz izkraušanai vada viens loģistikas speciālists.',
      items: [
        { title: 'Pieprasījums', text: 'Aizpildiet formu, zvaniet vai rakstiet: no kurienes, uz kurieni un ko vedam.' },
        { title: 'Piedāvājums un pasūtījums', text: 'Speciālists izvēlas transportu un maršrutu un nosauc cenu. Nosacījumus ierakstām pārvadājuma pasūtījumā.' },
        { title: 'Iekraušana', text: 'Transports ierodas uz iekraušanu norunātajā laikā. Šoferis parūpējas, lai krava būtu droši nostiprināta.' },
        { title: 'Piegāde', text: 'Regulāri informējam, kur atrodas krava. Esam vienmēr sasniedzami, lai ātri atrisinātu nepārvaramas varas gadījumus un jebkuru problēmu.' },
      ],
      note: 'Visa summa jāsamaksā pirms izkraušanas sākuma. Menedžeris var lūgt priekšapmaksu par transporta rezervēšanu.',
    },
    why: {
      eyebrow: 'Kāpēc mēs',
      title: 'Jūsu krava ir uzraudzībā',
      sub: 'Bez tukšiem solījumiem: lūk, ko mēs patiešām darām, lai pārvadājums noritētu gludi.',
      items: [
        { icon: 'check', title: 'Atrisinām katru problēmu', text: 'Ar savu pieredzi atrisinām lielāko daļu situāciju ceļā: dokumenti, atļaujas, kavēšanās uz robežas un muitā.' },
        { icon: 'contract', title: 'Cena ceļā nemainās', text: 'Maršruts, termiņi un cena ir pasūtījumā jau pirms iekraušanas.' },
        { icon: 'chat', title: 'Speciālists vienmēr sasniedzams', text: 'Tālrunis, Viber, Telegram, WhatsApp. Pateiksim, kur ir transports un kad tas ieradīsies.' },
        { icon: 'clock', title: 'Transports uzreiz', text: '95 % daļējo kravu gadījumu transports iekraušanas vietā ir 2 stundu laikā. Speciālistam varat zvanīt jebkurā laikā: strādājam dienu un nakti.' },
        { icon: 'shield', title: 'Kravas apdrošināšana', text: 'Apdrošinām kravu pret bojājumiem pie uzticamiem partneriem ar segumu līdz 1 000 000 €.' },
        { icon: 'docs', title: 'Dokumenti starptautiskiem pārvadājumiem', text: 'CMR, pavaddokumenti un muitošana ar muitas brokeri starptautiskajos maršrutos.' },
      ],
    },
    routes: {
      eyebrow: 'Orientējošas cenas',
      title: 'Populāri maršruti no Kijivas',
      sub: 'Aprēķins pēc minimālā tarifa atsevišķam transportam. Daļēja krava maksā mazāk.',
      note: 'Orientējošs aprēķins pēc minimālā tarifa. Cenu ietekmē svars, tilpums, iekraušana un maršruta noslodze. Precīzu summu nosauks speciālists.',
      list: [
        { from: 'Kijiva', to: 'Ļviva', km: 540 },
        { from: 'Kijiva', to: 'Odesa', km: 475 },
        { from: 'Kijiva', to: 'Dnipro', km: 480 },
        { from: 'Kijiva', to: 'Harkiva', km: 480 },
        { from: 'Kijiva', to: 'Vinnica', km: 270 },
        { from: 'Kijiva', to: 'Rivne', km: 330 },
        { from: 'Kijiva', to: 'Černivci', km: 530 },
        { from: 'Kijiva', to: 'Užhoroda', km: 790 },
      ],
    },
    faq: { eyebrow: 'Jautājumi', title: 'Biežāk uzdotie jautājumi' },
    clients: {
      eyebrow: 'Kam mēs vedam',
      title: 'Mums uztic savas kravas',
      sub: 'Vedam lieliem uzņēmumiem, mazajam biznesam un privātpersonām. Katrai kravai atrodam piemērotu transportu un labāko maršrutu.',
      logosTitle: 'Mūsu klientu vidū',
      items: [
        { icon: 'business', title: 'Mazie un vidējie uzņēmumi', text: 'Regulāras piegādes, preces uz paletēm, izvadāšana klientiem visā Ukrainā.' },
        { icon: 'store', title: 'Pašnodarbinātie un interneta veikali', text: 'Sūtījumi no Āzijas, ASV un Eiropas, piegāde uz noliktavu vai tieši pircējam.' },
        { icon: 'factory', title: 'Ražotāji', text: 'Izejvielas uz rūpnīcu, gatavā produkcija izplatītājam, iekārtas.' },
        { icon: 'build', title: 'Būvuzņēmumi', text: 'Būvmateriāli, tehnika uz zemās platformas, manipulators un autoceltnis būvlaukumā.' },
        { icon: 'agro', title: 'Lauksaimniecība', text: 'Lauksaimniecības tehnika, graudi, mēslojums, beramkravas pašizgāzējos.' },
        { icon: 'home', title: 'Privātpersonas', text: 'Pārvākšanās, mēbeles un sadzīves tehnika, auto no Eiropas.' },
      ],
    },
    cta: {
      title: 'Aprēķināsim jūsu kravas pārvadājumu',
      text: 'Atstājiet tālruni un maršrutu. Speciālists jums piezvanīs, izvēlēsies transportu un nosauks cenu.',
      button: 'Uzzināt cenu',
      or: 'vai rakstiet mums',
      orMobile: 'Rakstiet mums',
    },
    related: 'Citi pakalpojumi',
    cargoTitle: 'Ko mēs vedam',
    pricesTitle: 'Cenas',
  },

  home: {
    meta: {
      title: 'Kravu pārvadājumi Latvija – Ukraina un Eiropa | GR Logistics',
      description:
        'Kravu pārvadājumi starp Latviju, Eiropu un Ukrainu un visā Ukrainā: furgons, vilcējs, negabarīts, autovedējs. Jūras un gaisa pārvadājumi.',
    },
    eyebrow: 'Pa ceļu · Pa gaisu · Pa jūru',
    h1: 'Kravu pārvadājumi',
    h1Accent: 'Ukrainā un uz ārzemēm',
    lead: 'Atradīsim transportu jūsu kravai un 2 stundu laikā nosūtīsim to uz iekraušanas vietu, lai kur tā atrastos. Braucam pa visu Ukrainu un Eiropu, pa jūru un gaisu vedam no Āzijas un ASV un nokārtojam muitu.',
    bullets: ['Furgons no 1,2 €/km, vilcējs no 1,5 €/km Eiropā', 'Atsevišķs transports vai daļēja krava jūsu virzienā', 'Speciālists sasniedzams 24 stundas diennaktī', 'Nosacījumi ierakstīti pasūtījumā'],
    faq: [
      {
        q: 'Kā uzzināt pārvadājuma cenu?',
        a: 'Aizpildiet formu vai piezvaniet. Speciālists pārbauda maršrutu, svaru un tilpumu, izvēlas transportu un nosauc cenu. Pēc jūsu piekrišanas parakstām pārvadājuma pasūtījumu un rezervējam transportu jūsu datumam.',
      },
      {
        q: 'No kā veidojas cena?',
        a: 'Pamatā ir attālums un transporta veids. Ietekmē arī svars un tilpums, kravas īpatnības (trausla, negabarīta), iekraušanas vietu skaits, krāvēji un maršruta noslodze: reiss bez atpakaļkravas maksā vairāk.',
      },
      {
        q: 'Kā pārvadāt lētāk?',
        a: 'Ja krava aizņem tikai daļu transporta, izdevīga ir daļēja krava: maksājat tikai par savu vietu. Toties jāpielāgojas galvenā reisa datumam.',
      },
      {
        q: 'Kas atbild par kravu ceļā?',
        a: 'Saskaņā ar pasūtījumu atbild pārvadātājs. Iekraujot šoferis pārbauda kravas stāvokli un nostiprinājumu. Starptautiskajos reisos darbojas CMR apdrošināšana, paplašināta apdrošināšana iespējama pēc vēlēšanās.',
      },
      {
        q: 'Kā notiek apmaksa?',
        a: 'Apmaksas veids ir norādīts pārvadājuma pasūtījumā. Visa summa jāsamaksā pirms izkraušanas sākuma. Menedžeris var lūgt priekšapmaksu par transporta rezervēšanu.',
      },
      {
        q: 'Vai varu pasūtīt arī krāvējus?',
        a: 'Jā. Nodrošinām cilvēkus iekraušanai un izkraušanai, bet, pārvācoties, arī mēbeļu izjaukšanai un iesaiņošanai.',
      },
      {
        q: 'Vai varu braukt kopā ar kravu?',
        a: 'Jā, furgonos un kravas auto parasti ir vieta pasažierim. Norādiet to pieprasījumā, lai varētu izvēlēties piemērotu transportu.',
      },
      {
        q: 'Vai braucat arī ārpus Ukrainas?',
        a: 'Jā. Vedam no Ukrainas uz Eiropas valstīm un atpakaļ, pa Eiropu, bet no Āzijas un ASV kravas atvedam pa jūru un gaisu.',
      },
    ],
  },

  vehicles: [
    {
      id: 'bus',
      name: 'Furgons',
      use: 'Pārvākšanās, mēbeles, sadzīves tehnika, mazas partijas',
      specs: [
        { label: 'Kravnesība', value: '1–2 t' },
        { label: 'Tilpums', value: 'līdz 20 m³' },
        { label: 'Kravas telpa, G×P×A', value: 'līdz 4,8×2,2×2,2 m' },
        { label: 'Paletes', value: 'līdz 8–10' },
      ],
      price: 'no 1,3 €/km',
    },
    {
      id: 't5',
      name: 'Kravas auto 5 t',
      use: 'Komerckravas, paletes, biroju pārvākšana',
      specs: [
        { label: 'Kravnesība', value: 'līdz 5 t' },
        { label: 'Tilpums', value: 'līdz 36–45 m³' },
        { label: 'Kravas telpa, G×P×A', value: 'līdz 7,2×2,45×2,5 m' },
        { label: 'Paletes', value: 'līdz 15–18' },
      ],
      price: 'no 1,7 €/km',
    },
    {
      id: 't10',
      name: 'Kravas auto 10 t',
      use: 'Būvmateriāli, iekārtas, lielākas partijas',
      specs: [
        { label: 'Kravnesība', value: 'līdz 10 t' },
        { label: 'Tilpums', value: 'līdz 50 m³' },
        { label: 'Kravas telpa, G×P×A', value: 'līdz 9×2,45×2,7 m' },
        { label: 'Paletes', value: 'līdz 22' },
      ],
      price: 'no 2,1 €/km',
    },
    {
      id: 'fura',
      name: 'Vilcējs ar puspiekabi (tents)',
      use: 'Pilnas kravas Ukrainā un uz Eiropu',
      specs: [
        { label: 'Kravnesība', value: 'līdz 22 t' },
        { label: 'Tilpums', value: '86–92 m³' },
        { label: 'Kravas telpa, G×P×A', value: '13,6×2,45×2,7 m' },
        { label: 'Paletes', value: 'līdz 33–34' },
      ],
      price: 'no 1,5 €/km',
    },
    {
      id: 'coupler',
      name: 'Auto ar piekabi (tandēms)',
      use: 'Viegla, apjomīga krava, kad svarīgi kubikmetri',
      specs: [
        { label: 'Kravnesība', value: 'līdz 22 t' },
        { label: 'Tilpums', value: '110–120 m³' },
        { label: 'Kravas telpa', value: '2 × 7,7 m' },
        { label: 'Paletes', value: 'līdz 36–38' },
      ],
      price: 'no 1,7 €/km',
    },
    {
      id: 'carrier',
      name: 'Autovedējs',
      use: 'Jauni un lietoti auto, vairāki vienā reisā',
      specs: [
        { label: 'Ietilpība', value: 'līdz 8 vieglajiem auto' },
        { label: 'Varianti', value: 'evakuators, atvērts, slēgts' },
        { label: 'Arī', value: 'motocikli, avarējuši auto' },
      ],
      price: 'no 0,9 €/km',
    },
    {
      id: 'lowbed',
      name: 'Zemā platforma',
      use: 'Būvtehnika un lauksaimniecības tehnika, negabarīts',
      specs: [
        { label: 'Kravnesība', value: 'līdz 400 t' },
        { label: 'Platforma', value: 'zema, izbīdāma' },
        { label: 'Atļaujas', value: 'saņemam maršrutam' },
      ],
      price: 'no 2,1 €/km',
    },
    {
      id: 'manipulator',
      name: 'Manipulators',
      use: 'Iekraušana bez autoceltņa: bloki, kioski, iekārtas',
      specs: [
        { label: 'Platforma', value: '6–8 m' },
        { label: 'Celtnis', value: 'no 3 līdz 7 t' },
        { label: 'Pārvadāšana', value: 'līdz 10 t' },
      ],
      price: 'no 2,1 €/km',
    },
    {
      id: 'reefer',
      name: 'Refrižerators',
      use: 'Pārtika, zāles, ziedi pareizā temperatūrā',
      specs: [
        { label: 'Kravnesība', value: 'no 1,5 līdz 22 t' },
        { label: 'Temperatūra', value: 'no −20 līdz +20 °C' },
        { label: 'Paletes', value: 'līdz 33' },
      ],
      price: 'no 1,7 €/km',
    },
    {
      id: 'tipper',
      name: 'Pašizgāzējs / graudu vedējs',
      use: 'Smiltis, šķembas, zeme, graudi, mēslojums',
      specs: [
        { label: 'Tilpums', value: '20–60 m³' },
        { label: 'Kravnesība', value: 'līdz 25–40 t' },
        { label: 'Izkraušana', value: 'izgāžot' },
      ],
      price: 'no 2,1 €/km',
    },
    {
      id: 'tanker',
      name: 'Cisterna',
      use: 'Pārtikas un tehniskie šķidrumi, eļļa, degviela',
      specs: [
        { label: 'Tilpums', value: '20–40 m³' },
        { label: 'Veidi', value: 'pārtikas, ķīmiskā, degvielas' },
      ],
      price: 'no 2,1 €/km',
    },
    {
      id: 'crane',
      name: 'Autoceltnis',
      use: 'Smagu kravu celšana un montāža uz vietas',
      specs: [
        { label: 'Celtņa celtspēja', value: '25–50 t' },
        { label: 'Apmaksa', value: 'pa stundām, minimālais laiks' },
      ],
      price: 'pēc pieprasījuma',
    },
  ],

  hubs: [
    {
      slug: 'ukraine',
      meta: {
        title: 'Kravu pārvadājumi Ukrainā',
        description:
          'Pārvadājumi starp Ukrainas pilsētām: furgons līdz 2 t, kravas auto 5–10 t, vilcējs 22 t, negabarīts. No 1,3 €/km, atsevišķi vai daļēja krava.',
      },
      h1: 'Kravu pārvadājumi Ukrainā',
      lead: 'Braucam starp visām Ukrainas pilsētām un ciemiem: no dažām kastēm daļējā kravā līdz pilnam vilcējam vai negabarīta kravai uz zemās platformas.',
      bullets: ['Furgons, kravas auto 5–10 t, vilcējs 22 t', 'Atsevišķs transports vai daļēja krava', 'Krāvēji pēc vajadzības'],
      sections: [
        {
          title: 'Ko mēs darām',
          items: [
            'Pārvadājumi starp pilsētām: Kijiva, Ļviva, Odesa, Dnipro, Harkiva, Vinnica, Užhoroda un jebkura cita vieta',
            'Dzīvokļu un biroju pārvākšana pilnā apjomā',
            'Komerckravas: paletes, iekārtas, būvmateriāli',
            'Daļēja krava mazām partijām',
            'Negabarīts, tehnika, autovedēji, manipulatori, autoceltņi',
            'Refrižeratori, pašizgāzēji un graudu vedēji, cisternas',
          ],
        },
        {
          title: 'Kā mēs aprēķinām cenu',
          text: 'Tarifs atkarīgs no transporta veida un attāluma. Summu ietekmē arī svars un tilpums, iekraušanas vietu skaits, krāvēju nepieciešamība un maršruta noslodze. Tarifi „no“ vietnē ir orientējoši, precīzu cenu speciālists nosauc pēc pieprasījuma.',
        },
      ],
      faq: [
        {
          q: 'Cik maksā pārvadājums Ukrainā?',
          a: 'Atsevišķs furgons līdz 2 t maksā no 1,3 €/km, 5 t kravas auto no 1,7, 10 t auto no 2,1, 22 t vilcējs no 1,5 €/km. Precīza cena atkarīga no kravas un maršruta.',
        },
        {
          q: 'Cik ātri var ierasties transports?',
          a: 'Atkarīgs no brīvā transporta reģionā. Bieži atrodam tajā pašā vai nākamajā dienā; konkrētam datumam labāk rezervēt iepriekš.',
        },
        {
          q: 'Vai braucat arī uz mazām apdzīvotām vietām un ciemiem?',
          a: 'Jā, iekraušanas un izkraušanas adrese var būt jebkur, izņemot aktīvas karadarbības zonas.',
        },
        {
          q: 'Vai kopā ar kravu var braukt pavadonis?',
          a: 'Jā, furgonos un kravas auto parasti ir vieta pavadonim. Norādiet to pieprasījumā.',
        },
      ],
    },
    {
      slug: 'international',
      meta: {
        title: 'Starptautiski pārvadājumi: Ukraina – Eiropa, Āzija, ASV',
        description:
          'Pārvadājumi no Latvijas un Eiropas uz Ukrainu un atpakaļ, reisi Eiropā, imports no Āzijas un ASV pa jūru un gaisu. Daļējas kravas, konteineri.',
      },
      h1: 'Starptautiski kravu pārvadājumi',
      lead: 'Vedam kravas no Ukrainas uz Eiropu un atpakaļ, pa Eiropu un organizējam preču piegādi no Āzijas un ASV pa jūru vai gaisu.',
      bullets: ['Ukraina ↔ Eiropa, reisi ES robežās', 'Imports no Āzijas un ASV: jūra, gaiss', 'Dokumenti un muita'],
      sections: [
        {
          title: 'Valstis',
          text: 'Latvija, Lietuva, Igaunija, Polija, Vācija, Čehija, Slovākija, Ungārija, Rumānija, Bulgārija, Austrija, Slovēnija, Horvātija, Itālija, Francija, Spānija, Nīderlande, Beļģija un citas. Katram maršrutam izvēlamies transportu un pārvadāšanas veidu.',
        },
        {
          title: 'No durvīm līdz durvīm',
          items: [
            'Transports pēc svara, tilpuma un kravas veida',
            'Iekraušana sūtītāja adresē',
            'CMR un pavaddokumenti, muitošana ar muitas brokeri',
            'Piegāde līdz saņēmēja durvīm',
          ],
        },
      ],
      faq: [
        {
          q: 'Kā aprēķina starptautiska pārvadājuma cenu?',
          a: 'Pa ceļu par kilometru vai fiksēta cena par maršrutu: furgons līdz 2 t ap 1,2 €/km, vilcējs 22 t 1,5 €/km, palete daļējā kravā no 0,4 €/km. Pa jūru un gaisu par kubikmetru vai kilogramu.',
        },
        {
          q: 'Kas kārto muitu?',
          a: 'Muitošanu veic mūsu partneris, muitas brokeris. No jums vajadzīgs rēķins, iepakojuma saraksts un citi preču dokumenti.',
        },
        {
          q: 'Vai varu nosūtīt mazu partiju?',
          a: 'Jā, jebkuru svaru daļējā kravā. No Ķīnas konsolidētā konteinerā vai pa gaisu.',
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
        title: 'Furgons līdz 2 t Ukrainā no 1,3 €/km',
        description:
          'Furgons līdz 2 t un 20 m³ pārvākšanai, mēbelēm un mazām partijām. Atsevišķi vai daļēja krava, iespēja braukt līdzi, krāvēji.',
      },
      card: { icon: 'bus', title: 'Furgons līdz 2 t', text: 'Pārvākšanās, mēbeles, sadzīves tehnika, mazas partijas', price: 'no 1,3 €/km' },
      h1: 'Pārvadājumi ar furgonu līdz 2 tonnām',
      lead: 'Sprinter, Crafter vai Master tipa furgons: ietilpīgs, ātrs un izdevīgs nelielām kravām visā Ukrainā.',
      bullets: ['Līdz 2 t un līdz 20 m³', 'Varat braukt līdzi', 'Krāvēji pēc vajadzības'],
      priceFrom: 'no 1,3 €/km',
      intro: {
        title: 'Furgons nelielām kravām',
        paragraphs: [
          'Kravām līdz 2 tonnām furgonu izvēlas visbiežāk. Tas ir ātrs uz ceļa, viegli iebrauc pagalmā un piebrauc pie ieejas, un ar 20 m³ pietiek dzīvokļa pārvākšanai vai preču partijai veikalam.',
          'Transports ierodas jūsu adresē, šoferis nostiprina kravu ar siksnām un bez pārkraušanas brauc tieši uz galamērķi. Ja vajag, kabīnē brauc pavadonis, bet uz iekraušanu ierodas krāvēji.',
        ],
      },
      cargo: {
        title: 'Ko vedam ar furgonu',
        items: ['Mantas un mēbeles pārvācoties', 'Sadzīves tehnika', 'Kastes, pakas', 'Preces uz 1–8 paletēm', 'Rezerves daļas', 'Veikala vai biroja aprīkojums'],
      },
      sections: [
        {
          title: 'Kad pietiek ar furgonu',
          text: 'Furgons der vienas vai divu istabu dzīvoklim, nelielam birojam vai partijai līdz 2 tonnām. Ja krava aizņem mazāk nekā pusi vietas, piedāvāsim daļēju kravu, kas ir lētāka.',
        },
        {
          title: 'Kas iekļauts cenā',
          items: ['Ierašanās jūsu adresē', 'Siksnas kravas nostiprināšanai', 'Vieta pavadonim', 'Papildu iekraušanas vieta pēc vienošanās'],
        },
      ],
      prices: {
        title: 'Furgona cenas',
        rows: [
          { label: 'Atsevišķs furgons līdz 2 t', value: 'no 1,3 €/km' },
          { label: 'Mantas un mēbeles (pārvākšanās)', value: 'no 1,3 €/km' },
          { label: 'Daļēja krava', value: 'no 0,4 €/km' },
          { label: 'Krāvējs', value: 'no 6 €/h', note: 'vismaz 2 stundas' },
        ],
        note: 'Tarifi ir orientējoši. Precīzu cenu speciālists nosauc pēc pieprasījuma.',
      },
      vehicles: ['bus', 't5'],
      faq: [
        {
          q: 'Cik daudz ietilpst furgonā?',
          a: 'Kravas telpa līdz 20 m³ ir aptuveni vienistabas dzīvokļa saturs: skapis, dīvāns, gulta, ledusskapis, veļas mašīna un 15–20 kastes.',
        },
        {
          q: 'Vai varu braukt kopā ar kravu?',
          a: 'Jā, kabīnē parasti ir viena vai divas vietas pasažieriem. Norādiet to pieprasījumā.',
        },
        {
          q: 'Vai šoferis palīdz iekraut?',
          a: 'Šoferis nostiprina kravu. Nešanai labāk pasūtīt krāvējus: nodrošinām tos gan iekraušanai, gan izkraušanai.',
        },
      ],
    },
    {
      slug: 'trucks',
      group: 'ukraine',
      meta: {
        title: 'Pārvadājumi ar 5 un 10 t auto Ukrainā no 1,7 €/km',
        description:
          '5 t un 10 t kravas auto komerckravām, paletēm, iekārtām un būvmateriāliem. Tents, izotermisks, hidrolifts. No 1,7 €/km.',
      },
      card: { icon: 'truck', title: 'Kravas auto 5–10 t', text: 'Komerckravas, paletes, iekārtas', price: 'no 1,7 €/km' },
      h1: 'Pārvadājumi ar 5 un 10 tonnu kravas auto',
      lead: 'Vidējas kravnesības auto uzņēmumiem: preču partijas, paletes, iekārtas, būvmateriāli. Virsbūvi izvēlamies pēc kravas un iekraušanas veida.',
      bullets: ['Līdz 10 t un līdz 50 m³', 'Tents, izotermisks, hidrolifts', 'Iekraušana no augšas, sāna, aizmugures'],
      priceFrom: 'no 1,7 €/km',
      intro: {
        title: 'Kravas auto uzņēmumiem',
        paragraphs: [
          '5 un 10 tonnu auto sedz lielāko daļu uzņēmumu vajadzību: noliktavas apgāde, izvadāšana klientiem, iekārtu un būvmateriālu pārvadāšana. Pēc cenas un ietilpības tie ir starp furgonu un vilcēju.',
          'Virsbūvi izvēlamies pēc kravas: tentu, ja krauj no sāna vai augšas, slēgtu, ja prece baidās putekļu, izotermisku vai refrižeratoru pārtikai, ar hidroliftu, ja uz vietas nav iekrāvēja.',
        ],
      },
      cargo: {
        title: 'Ko mēs vedam',
        items: ['Preces uz paletēm', 'Būvmateriāli', 'Iekārtas un darbgaldi', 'Ģeneratori', 'Kabeļi un metāla izstrādājumi', 'Mēbeles un sadzīves tehnika lielā daudzumā', 'Preces kastēs, maisos, big bag maisos', 'Lauksaimniecības produkcija'],
      },
      sections: [
        {
          title: 'Virsbūves',
          items: ['Tents: universāls, pilnībā atverams', 'Slēgta metāla virsbūve', 'Izotermiska un refrižerators pārtikai', 'Hidrolifts iekraušanai bez iekrāvēja'],
        },
        {
          title: 'Uzņēmumiem',
          text: 'Uzņemamies regulāras piegādes uz noliktavām un veikaliem, pārvadājumus no ražotāja klientam, biroju un noliktavu pārvākšanu. Nosacījumi un apmaksas veids ir līgumā.',
        },
      ],
      prices: {
        title: 'Kravas auto cenas',
        rows: [
          { label: 'Kravas auto līdz 5 t', value: 'no 1,7 €/km' },
          { label: 'Kravas auto līdz 10 t', value: 'no 2,1 €/km' },
          { label: 'Daļēja krava', value: 'pēc vienošanās' },
        ],
        note: 'Tarifi ir orientējoši. Cena atkarīga no svara, tilpuma, virsbūves un maršruta.',
      },
      vehicles: ['t5', 't10'],
      faq: [
        {
          q: 'Kāds auto vajadzīgs: 5 vai 10 tonnas?',
          a: 'Vērtējiet svaru un palešu skaitu: līdz 15–18 paletēm un 5 t der piectonnīgais, līdz 22 paletēm un 10 t desmittonnīgais. Speciālists ieteiks pēc kravas datiem.',
        },
        {
          q: 'Vai ir transports ar hidroliftu?',
          a: 'Jā, ja uz vietas nav iekrāvēja, atradīsim auto ar hidroliftu. Norādiet to pieprasījumā.',
        },
        {
          q: 'Vai varat vest pārtiku?',
          a: 'Jā, pārtikai izvēlamies izotermisku transportu vai refrižeratoru ar pareizo temperatūru.',
        },
      ],
    },
    {
      slug: 'fura',
      group: 'ukraine',
      meta: {
        title: 'Vilcējs 22 t: pilnas kravas Ukrainā no 1,5 €/km',
        description:
          'Vilcējs 22 t, 86–92 m³, 33 paletes, kā arī tandēmi līdz 120 m³. Pilnas kravas Ukrainā un uz Eiropu. No 1,5 €/km.',
      },
      card: { icon: 'trailer', title: 'Vilcējs 22 t un tandēms', text: 'Pilnas kravas, līdz 34 paletēm', price: 'no 1,5 €/km' },
      h1: 'Pilnu kravu pārvadājumi, 22 tonnas',
      lead: 'Tenta puspiekabes un tandēmi lielām partijām: līdz 22 tonnām, līdz 34 paletēm vai līdz 120 m³ vieglas, apjomīgas kravas.',
      bullets: ['Līdz 22 t, 86–120 m³', 'Līdz 33–38 paletēm', 'Tents pilnībā atverams'],
      priceFrom: 'no 1,5 €/km',
      intro: {
        title: 'Pilna krava vienā transportā',
        paragraphs: [
          'Vilcējs ar puspiekabi ir lētākais veids, kā pārvadāt lielu partiju: rēķinot uz tonnu vai paleti, maksājat mazāk nekā par mazāku auto.',
          'Ar vilcējiem braucam pa visu Ukrainu un uz Eiropas valstīm. Vieglai, bet apjomīgai kravai piedāvājam tandēmus līdz 120 m³, pārtikai refrižeratorus.',
        ],
      },
      cargo: {
        title: 'Ko vedam ar vilcēju',
        items: ['Preces uz paletēm', 'Būvmateriāli', 'Tērauda konstrukcijas', 'Iepakojums', 'Mēbeles', 'Graudi big bag maisos', 'Pārtika (dzesēta)', 'Viegla, apjomīga krava (tandēms)'],
      },
      sections: [
        {
          title: 'Puspiekabe vai tandēms',
          text: 'Standarta puspiekabe ir 13,6 m gara, un tajā ietilpst 86–92 m³. Ja krava ir viegla, bet apjomīga, izdevīgāks ir tandēms: divas 7,7 m kravas telpas dod līdz 120 m³.',
        },
        {
          title: 'Iekraušanas veidi',
          items: ['No aizmugures, no rampas', 'No sāna, ar atvērtu tentu', 'No augšas, bez statņiem un šķērssijām', 'Vairākas iekraušanas vai izkraušanas vietas'],
        },
      ],
      prices: {
        title: 'Vilcēja cenas',
        rows: [
          { label: 'Vilcējs 22 t (tents)', value: 'no 1,5 €/km' },
          { label: 'Tandēms līdz 120 m³', value: 'no 1,7 €/km' },
          { label: 'Vilcējs Eiropā', value: 'no 1,5 €/km' },
        ],
        note: 'Tarifi ir orientējoši. Cena atkarīga no maršruta, sezonas un atpakaļkravas.',
      },
      vehicles: ['fura', 'coupler'],
      faq: [
        {
          q: 'Cik palešu ietilpst puspiekabē?',
          a: 'Standarta 13,6 m puspiekabē ietilpst 33–34 eiropaletes, tandēmā līdz 36–38.',
        },
        {
          q: 'Vai varu iekraut vienā vietā un izkraut vairākās?',
          a: 'Jā, maršrutu ar vairākām pieturām saskaņojam iepriekš un iekļaujam cenā.',
        },
        {
          q: 'Vai ar vilcējiem braucat uz ārzemēm?',
          a: 'Jā, braucam uz Eiropas valstīm un atpakaļ. Orientējošais tarifs ir 1,5 €/km.',
        },
      ],
    },
    {
      slug: 'negabaryt',
      group: 'ukraine',
      meta: {
        title: 'Negabarīta pārvadājumi ar zemo platformu no 2,1 €/km',
        description:
          'Negabarīta un smagas kravas līdz 400 t: būvtehnika un lauksaimniecības tehnika, iekārtas, moduļi. Zemās platformas, atļaujas, maršruts.',
      },
      card: { icon: 'oversized', title: 'Negabarīta kravas', text: 'Tehnika un iekārtas līdz 400 t', price: 'no 2,1 €/km' },
      h1: 'Negabarīta kravu pārvadājumi',
      lead: 'Uz zemajām platformām vedam to, kas neietilpst parastā transportā: tehniku, iekārtas, konstrukcijas, vēja turbīnu spārnus un transformatorus. Ukrainā un uz ārzemēm. Saņemam atļaujas un izplānojam maršrutu.',
      bullets: ['Līdz 400 t', 'Zemās platformas un izbīdāmas piekabes', 'Atļaujas un maršruts jūsu kravai', 'Ukrainā un uz ārzemēm'],
      priceFrom: 'no 2,1 €/km',
      cargo: {
        title: 'Ko mēs vedam',
        items: ['Ekskavatori, iekrāvēji, buldozeri', 'Traktori un kombaini', 'Ceļu tehnika', 'Rūpnieciskās iekārtas un ražošanas līnijas', 'Tērauda konstrukcijas, tvertnes', 'Kioski, vagoniņi, moduļu ēkas', 'Betona elementi, plātnes', 'Vēja turbīnu spārni', 'Transformatori un enerģētikas iekārtas'],
      },
      sections: [
        {
          title: 'Kā tas notiek',
          items: [
            'Atsūtāt kravas izmērus, svaru un fotogrāfijas',
            'Izvēlamies zemo platformu',
            'Plānojam maršrutu pēc tiltiem, līnijām un ierobežojumiem',
            'Saņemam pārvadājuma atļaujas',
            'Ja vajag, organizējam eskortu un celtni iekraušanai',
          ],
        },
      ],
      prices: {
        title: 'Negabarīta pārvadājumu cenas',
        rows: [
          { label: 'Zemā platforma Ukrainā', value: 'no 2,1 €/km' },
          { label: 'Atļaujas un eskorts', value: 'aprēķina atsevišķi' },
        ],
        note: 'Katru pārvadājumu aprēķinām atsevišķi: cena atkarīga no izmēriem, svara un maršruta.',
      },
      vehicles: ['lowbed', 'manipulator', 'crane'],
      faq: [
        {
          q: 'Kas ir negabarīta krava?',
          a: 'Krava, kas platāka par 2,6 m, kopā ar transportu augstāka par 4 m, garāka par 22 m vai pārsniedz atļauto ass slodzi. Tai vajadzīgas atļaujas un saskaņots maršruts.',
        },
        {
          q: 'Cik ilgi kārto atļaujas?',
          a: 'Atkarīgs no izmēriem un maršruta. Tāpēc labāk sazinieties laikus.',
        },
        {
          q: 'Vai varat atvest tehniku no Eiropas?',
          a: 'Jā, ar zemajām platformām braucam no Latvijas, Polijas, Vācijas un citām ES valstīm uz Ukrainu.',
        },
      ],
    },
    {
      slug: 'avtovoz',
      group: 'ukraine',
      meta: {
        title: 'Auto pārvadājumi uz Ukrainu un Ukrainā',
        description:
          'Auto pārvadājumi ar autovedēju un evakuatoru Ukrainā un no Eiropas: vieglie auto, motocikli, elektroauto, avarējuši auto. Atvērti un slēgti.',
      },
      card: { icon: 'car', title: 'Autovedējs', text: 'Auto Ukrainā un no Eiropas', price: 'no 0,9 €/km' },
      h1: 'Auto pārvadājumi',
      lead: 'Vienu auto vedam ar evakuatoru, vairākus ar autovedēju: Ukrainā, no Eiropas uz Ukrainu un atpakaļ.',
      bullets: ['Evakuators 1–2 auto, autovedējs līdz 8', 'Atvērti un slēgti autovedēji', 'Avarējuši un nebraucoši auto'],
      priceFrom: 'no 0,9 €/km',
      cargo: {
        title: 'Ko mēs vedam',
        items: ['Vieglie auto', 'Apvidus auto un minivēni', 'Elektroauto', 'Motocikli un kvadricikli', 'Avarējuši auto', 'Jauni auto no tirgotājiem'],
      },
      sections: [
        {
          title: 'Varianti',
          items: ['Evakuators vienam vai diviem auto: ātri, negaidot pilnu kravu', 'Autovedējs līdz 8 auto: lētāk par vienu auto', 'Slēgts autovedējs dārgiem un seniem auto'],
        },
        {
          title: 'No Eiropas',
          text: 'Atvedam auto no Latvijas, Lietuvas, Polijas, Vācijas un citām valstīm: no izsoles, tirgotāja vai privātpersonas. Palīdzam ar dokumentiem robežas šķērsošanai.',
        },
      ],
      prices: {
        title: 'Auto pārvadājumu cenas',
        rows: [
          { label: 'Ukrainā', value: 'no 0,9 €/km' },
          { label: 'No Lietuvas uz Ukrainu', value: 'no 850 €' },
        ],
        note: 'Cena atkarīga no modeļa, svara, maršruta un auto skaita.',
      },
      vehicles: ['carrier'],
      faq: [
        {
          q: 'Vai pārvadājat auto, kas nebrauc?',
          a: 'Jā, uzkraujam ar vinču. Auto stāvokli aprakstiet pieprasījumā.',
        },
        {
          q: 'Vai auto ceļā ir apdrošināts?',
          a: 'Saskaņā ar līgumu par auto atbild pārvadātājs. Papildu apdrošināšana iespējama pēc vēlēšanās.',
        },
      ],
    },
    {
      slug: 'manipulator',
      group: 'ukraine',
      meta: {
        title: 'Manipulators Kijivā un visā Ukrainā',
        description:
          'Kravas auto ar 6–8 m platformu un celtni līdz 7 t: bloku, kiosku, iekārtu un būvmateriālu iekraušana un pārvadāšana bez atsevišķa celtņa.',
      },
      card: { icon: 'manipulator', title: 'Manipulators', text: 'Pats iekrauj un atved', price: 'no 2,1 €/km' },
      h1: 'Manipulators',
      lead: 'Auto ar savu celtni pats iekrauj, atved un izkrauj kravu arī tur, kur nav iekrāvēja vai autoceltņa.',
      bullets: ['Platforma 6–8 m', 'Celtnis no 3 līdz 7 t', 'Kijiva, apkārtne un visa Ukraina'],
      priceFrom: 'no 2,1 €/km',
      cargo: {
        title: 'Ko mēs vedam',
        items: ['Būvmateriāli uz paletēm', 'Betona grodi, bloki, plātnes', 'Kioski, būvvagoniņi', 'Ģeneratori, iekārtas', 'Konteineri', 'Seifi un smagi priekšmeti'],
      },
      sections: [
        {
          title: 'Kāpēc manipulators',
          text: 'Celtnis un kravas auto nav jāpasūta atsevišķi: visu izdara viens transports. Mazos būvlaukumos tas ietaupa laiku un naudu.',
        },
      ],
      prices: {
        title: 'Cenas',
        rows: [
          { label: 'Manipulators (pārvadāšana)', value: 'no 2,1 €/km' },
          { label: 'Darbs pilsētā', value: 'pa stundām, pēc pieprasījuma' },
        ],
        note: 'Cena atkarīga no celtņa celtspējas, darba laika un attāluma.',
      },
      vehicles: ['manipulator', 'crane'],
      faq: [
        {
          q: 'Cik daudz celtnis pacel?',
          a: 'Atkarīgs no celtņa un izlices: tieši pie auto līdz 7 t, ar izstieptu izlici daudz mazāk. Pasakiet svaru un attālumu no auto līdz novietošanas vietai, un izvēlēsimies piemērotu transportu.',
        },
      ],
    },
    {
      slug: 'avtokran',
      group: 'ukraine',
      meta: {
        title: 'Autoceltņa noma 25–50 t Kijivā un apkārtnē',
        description:
          'Autoceltnis montāžai, iekraušanai un smagu kravu celšanai. Celtspēja 25–50 t, apmaksa pa stundām, var kombinēt ar zemo platformu.',
      },
      card: { icon: 'crane', title: 'Autoceltnis', text: 'Celšana un montāža līdz 50 t', price: 'pēc pieprasījuma' },
      h1: 'Autoceltņa noma',
      lead: 'Autoceltnis ar 25–50 tonnu celtspēju iekraušanai, izkraušanai un montāžai. Pārvadāšanai var kombinēt ar zemo platformu vai vilcēju.',
      bullets: ['25–50 t', 'Apmaksa pa stundām', 'Kopā ar pārvadājumu'],
      cargo: {
        title: 'Kam izmanto',
        items: ['Tehnikas iekraušana uz zemās platformas', 'Tērauda konstrukciju montāža', 'Iekārtu uzstādīšana', 'Būvmateriālu izkraušana', 'Moduļu ēku montāža'],
      },
      sections: [
        {
          title: 'Kas vajadzīgs piedāvājumam',
          items: ['Kravas svars un izmēri', 'Attālums no celtņa līdz montāžas vietai', 'Adrese un piebraukšana', 'Paredzamais darba laiks'],
        },
      ],
      vehicles: ['crane', 'lowbed'],
      faq: [
        {
          q: 'Kā aprēķina autoceltņa cenu?',
          a: 'Pa stundām, ar minimālo laiku. Izbraukumu ārpus pilsētas aprēķinām atsevišķi.',
        },
      ],
    },
    {
      slug: 'pereizd',
      group: 'ukraine',
      meta: {
        title: 'Pārvākšanās Ukrainā un uz Eiropu',
        description:
          'Pārvākšanās pilnā apjomā: furgons 15–20 m³, krāvēji no 6 €/st., iesaiņošana, cita pilsēta vai ārzemes. Atsevišķs transports no 1,3 €/km.',
      },
      card: { icon: 'moving', title: 'Pārvākšanās', text: 'Dzīvoklis, birojs, cita pilsēta vai ārzemes', price: 'no 1,3 €/km' },
      h1: 'Dzīvokļu un biroju pārvākšana',
      lead: 'Mantas, mēbeles un sadzīves tehniku aizvedīsim uz citu pilsētu vai valsti. Pēc vēlēšanās krāvēji, iesaiņošana un mēbeļu izjaukšana.',
      bullets: ['Atsevišķs transports no 1,3 €/km', 'Krāvēji no 6 €/st.', 'Ukrainā un uz Eiropu'],
      priceFrom: 'no 1,3 €/km',
      intro: {
        title: 'Pārvākšanās bez raizēm',
        paragraphs: [
          'Pārvākties uz citu pilsētu nozīmē vairāk nekā tikai transportu. Mēbeles jāizjauc, mantas jāiesaiņo, viss jāiznes un jaunajā vietā tikpat rūpīgi jāienes. Izdarīsim tik, cik vēlaties: no transporta vien līdz pilnai pārvākšanai.',
          'Transportu izvēlamies pēc mantu daudzuma: vienistabas dzīvoklim pietiek ar 15–20 m³ furgonu, lielākam vajag kravas auto. Varat braukt līdzi vai visu uzticēt mums.',
        ],
      },
      cargo: {
        title: 'Ko pārvācam',
        items: ['Mēbeles', 'Sadzīves tehnika', 'Personīgās mantas kastēs', 'Biroja mēbeles un tehnika', 'Dokumenti un arhīvi', 'Istabas augi'],
      },
      sections: [
        {
          title: 'Pārvākšanās pilnā apjomā',
          items: ['Transports pēc mantu daudzuma', 'Cilvēki iekraušanai un izkraušanai', 'Mēbeļu izjaukšana un salikšana', 'Iesaiņojuma materiāli', 'Uznešana stāvā'],
        },
        {
          title: 'Pārvākšanās uz ārzemēm',
          text: 'Vedam mantas uz Latviju, Lietuvu, Poliju, Vāciju, Slovēniju un citām Eiropas valstīm un palīdzam ar dokumentiem uz robežas. Cenu aprēķinām individuāli: pēc valsts, tilpuma un veida, atsevišķs transports vai daļēja krava.',
        },
      ],
      prices: {
        title: 'Pārvākšanās cenas',
        rows: [
          { label: 'Atsevišķs transports 15–20 m³', value: 'no 1,3 €/km' },
          { label: 'Daļēja krava', value: 'no 0,4 €/km' },
          { label: 'Krāvējs', value: 'no 6 €/h', note: 'vismaz 2 stundas' },
          { label: 'Pārvākšanās uz Eiropu', value: 'no 0,3 €/km' },
        ],
        note: 'Tarifi ir orientējoši. Precīzu cenu nosauksim, kad zināsim tilpumu.',
      },
      vehicles: ['bus', 't5'],
      faq: [
        {
          q: 'Kā uzzināt, kāds transports vajadzīgs?',
          a: 'Uzrakstiet lielās mantas (skapji, dīvāns, tehnika) un aptuveno kastu skaitu vai atsūtiet fotogrāfijas ziņapmaiņas lietotnē. Speciālists izvēlēsies piemērotu transportu.',
        },
        {
          q: 'Vai var pārvākties lētāk?',
          a: 'Jā, daļējā kravā: maksājat tikai par vietu, ko aizņem mantas. Tad datums atkarīgs no galvenā reisa.',
        },
        {
          q: 'Vai līdzi var braukt mājdzīvnieks?',
          a: 'Vienojieties ar speciālistu: dažos transportos tas ir iespējams kopā ar pavadoni.',
        },
      ],
    },
    {
      slug: 'zbirni',
      group: 'ukraine',
      meta: {
        title: 'Daļējas kravas Ukrainā un uz Eiropu',
        description:
          'Daļēja krava mazām partijām: maksājat tikai par savu vietu. Ukrainā no 0,4 €/km, uz Eiropu no 0,4 €/km par paleti.',
      },
      card: { icon: 'groupage', title: 'Daļēja krava', text: 'Maksājat tikai par savu vietu', price: 'no 0,4 €/km' },
      h1: 'Daļēju kravu pārvadājumi',
      lead: 'Mazai partijai nevajag atsevišķu transportu. Pievienosim jūsu kravu reisam tajā pašā virzienā, un maksāsiet tikai par vietu, ko tā aizņem.',
      bullets: ['Bez minimālā svara', 'Ukrainā un uz Eiropu', 'Lētāk nekā atsevišķs transports'],
      priceFrom: 'no 0,4 €/km',
      sections: [
        {
          title: 'Kam tas der',
          items: ['Dažas paletes vai kastes', 'Neliela pārvākšanās', 'Regulāras mazas piegādes', 'Ja datums nav steidzams'],
        },
        {
          title: 'Kas jāņem vērā',
          text: 'Daļēja krava ir lētāka, bet iekraušanas datums atkarīgs no galvenā reisa. Ja kravai jāierodas precīzā dienā, labāks ir atsevišķs transports.',
        },
      ],
      prices: {
        title: 'Daļēju kravu cenas',
        rows: [
          { label: 'Daļēja krava Ukrainā', value: 'no 0,4 €/km' },
          { label: 'Palete līdz 300 kg uz Eiropu', value: 'no 0,4 €/km' },
        ],
        note: 'Tarifi ir orientējoši un atkarīgi no maršruta un tilpuma.',
      },
      vehicles: ['bus', 'fura'],
      faq: [
        {
          q: 'Cik daudz lētāka ir daļēja krava?',
          a: 'Atkarīgs no tilpuma un maršruta. Jo mazāk vietas aizņem krava, jo vairāk ietaupāt salīdzinājumā ar atsevišķu transportu.',
        },
      ],
    },
    {
      slug: 'palety',
      group: 'ukraine',
      meta: {
        title: 'Palešu pārvadājumi Ukrainā: no 1 līdz 34 paletēm',
        description:
          'Preču pārvadājumi uz paletēm: furgons līdz 8–10 paletēm, kravas auto līdz 22, vilcējs līdz 34. Tents, izotermisks, hidrolifts, sānu iekraušana.',
      },
      card: { icon: 'pallet', title: 'Paletes', text: 'No 1 līdz 34 paletēm vienā reisā', price: 'no 1,3 €/km' },
      h1: 'Palešu pārvadājumi',
      lead: 'No vienas paletes daļējā kravā līdz pilnam vilcējam ar 34 paletēm. Transportu izvēlamies pēc palešu skaita, svara un iekraušanas veida.',
      bullets: ['1–34 paletes', 'Hidrolifts un atverams tents', 'Izotermisks pārtikai'],
      priceFrom: 'no 1,3 €/km',
      cargo: {
        title: 'Ko vedam uz paletēm',
        items: ['Pārtika un dzērieni', 'Būvmateriāli', 'Sadzīves tehnika', 'Preces tirdzniecības tīkliem', 'Elektromateriāli, kabeļi', 'Izejvielas un gatavā produkcija'],
      },
      sections: [
        {
          title: 'Cik palešu ietilpst',
          items: ['Furgons: līdz 8–10 paletēm', 'Kravas auto 5 t: līdz 15–18 paletēm', 'Kravas auto 10 t: līdz 22 paletēm', 'Vilcējs: līdz 33–34 paletēm'],
        },
      ],
      vehicles: ['bus', 't5', 't10', 'fura'],
      faq: [
        {
          q: 'Vai varu nosūtīt vienu paleti?',
          a: 'Jā, daļējā kravā ar transportu, kas brauc jūsu virzienā.',
        },
      ],
    },

    {
      slug: 'kyiv',
      group: 'ukraine',
      meta: {
        title: 'Kravu pārvadājumi Kijivā: pilsēta, apgabals, Ukraina',
        description:
          'Pārvadājumi Kijivā un apkārtnē: furgons no 8 €/st., krāvēji, pārvākšanās. No Kijivas pa visu Ukrainu no 1,3 €/km. Paņemam jebkurā rajonā.',
      },
      card: { icon: 'city', title: 'Pārvadājumi Kijivā', text: 'Pilsēta, apkārtne un reisi no Kijivas', price: 'no 8 €/h' },
      h1: 'Kravu pārvadājumi Kijivā',
      lead: 'Vedam pa Kijivu, uz apkārtni vai no Kijivas uz jebkuru Ukrainas pilsētu. Furgons, kravas auto, krāvēji: atkarībā no uzdevuma.',
      bullets: ['Pilsētā apmaksa pa stundām', 'Kijivas apgabals un visa Ukraina', 'Krāvēji un pārvākšanās'],
      priceFrom: 'no 8 €/h',
      intro: {
        title: 'Furgons Kijivā',
        paragraphs: [
          'Pilsētā rēķinām pa stundām: vismaz 2 stundas, tālāk maksājat par faktisko laiku. Ārpus pilsētas ir spēkā kilometru tarifs.',
          'Braucam uz abiem Dņepras krastiem, kā arī uz Brovariem, Irpiņu, Buču, Višņevi, Borispiļu un citām apgabala vietām. Reisiem no Kijivas uz citām pilsētām ir spēkā mūsu parastie tarifi Ukrainā.',
        ],
      },
      cargo: {
        title: 'Ko vedam Kijivā',
        items: ['Dzīvokļu un biroju pārvākšana', 'Mēbeles un tehnika no veikaliem', 'Būvmateriāli', 'Preces uz noliktavām un veikaliem', 'Vecu mēbeļu izvešana', 'Iekārtas'],
      },
      sections: [
        {
          title: 'Kā ietaupīt',
          items: [
            'Rezervējiet iepriekš, īpaši mēneša beigām un nedēļas nogalēm',
            'Norādiet precīzus izmērus un svaru, lai nemaksātu par pārāk lielu transportu',
            'Visu sagatavojiet pirms transporta ierašanās: arī gaidīšana ir par maksu',
            'Tehniku un santehniku atstājiet oriģinālajā iepakojumā',
          ],
        },
      ],
      prices: {
        title: 'Cenas Kijivā',
        rows: [
          { label: 'Furgons pilsētā', value: 'no 8 €/h', note: 'vismaz 2 stundas' },
          { label: 'Kravas auto 3–5 t pilsētā', value: 'no 13 €/h', note: 'vismaz 2 stundas' },
          { label: 'Ārpus pilsētas', value: 'no 0,4 €/km' },
          { label: 'Krāvējs', value: 'no 6 €/h' },
          { label: 'No Kijivas pa visu Ukrainu', value: 'no 1,3 €/km' },
        ],
        note: 'Tarifi ir orientējoši. Precīzu cenu speciālists nosauc pēc pieprasījuma.',
      },
      vehicles: ['bus', 't5', 'manipulator'],
      faq: [
        {
          q: 'Kā aprēķina reisu pilsētā?',
          a: 'Pa stundām: vismaz 2 stundas, tālāk faktiskais laiks. Ja transports izbrauc no pilsētas, pieskaita kilometru tarifu.',
        },
        {
          q: 'Vai varu dabūt transportu šodien?',
          a: 'Bieži jā, ja ir kāds brīvs. Lai būtu droši par vajadzīgo laiku, rezervējiet iepriekš.',
        },
        {
          q: 'Vai strādājat arī Kijivas apgabalā?',
          a: 'Jā: Brovari, Borispiļa, Irpiņa, Buča, Višņeve, Obuhiva, Bila Cerkva un citas vietas.',
        },
      ],
    },
    {
      slug: 'refrigerator',
      group: 'ukraine',
      meta: {
        title: 'Refrižeratoru pārvadājumi Ukrainā un uz Eiropu',
        description:
          'Refrižeratori no 1,5 līdz 22 t pārtikai un temperatūras jutīgām kravām. No −20 līdz +20 °C. Ukrainā no 1,7 €/km.',
      },
      card: { icon: 'reefer', title: 'Refrižeratoru pārvadājumi', text: 'Pārtika un temperatūras jutīgas kravas', price: 'no 1,7 €/km' },
      h1: 'Refrižeratoru pārvadājumi',
      lead: 'Vedam pārtiku, zāles, ziedus un citas kravas, kam vajadzīga nemainīga temperatūra: Ukrainā un uz Eiropas valstīm.',
      bullets: ['no 1,5 līdz 22 t', 'no −20 līdz +20 °C', 'Atdzesēts pirms iekraušanas'],
      priceFrom: 'no 1,7 €/km',
      cargo: {
        title: 'Ko mēs vedam',
        items: ['Gaļa un zivis', 'Piena produkti', 'Augļi un dārzeņi', 'Saldēti produkti', 'Konditorejas izstrādājumi', 'Zāles', 'Ziedi un augi', 'Dzērieni'],
      },
      sections: [
        {
          title: 'Kā uzturam temperatūru',
          items: [
            'Temperatūru saskaņojam pirms iekraušanas un ierakstām pārvadājuma pasūtījumā',
            'Transports ierodas jau atdzesēts līdz vajadzīgajai temperatūrai',
            'Temperatūra tiek uzturēta līdz izkraušanai',
          ],
        },
        {
          title: 'Izotermisks vai refrižerators',
          text: 'Izotermiska virsbūve temperatūru tikai saglabā, tāpēc der īsiem reisiem un kravām bez stingrām prasībām. Refrižeratoram ir dzesēšanas iekārta, un tas uztur iestatīto temperatūru arī garos reisos.',
        },
      ],
      prices: {
        title: 'Refrižeratoru pārvadājumu cenas',
        rows: [
          { label: 'Refrižerators līdz 5 t', value: 'no 2,1 €/km' },
          { label: 'Puspiekabe refrižerators 22 t', value: 'no 1,7 €/km' },
        ],
        note: 'Tarifi ir orientējoši un atkarīgi no temperatūras un maršruta.',
      },
      vehicles: ['reefer', 't5'],
      faq: [
        {
          q: 'Vai dažādus pārtikas produktus var vest kopā?',
          a: 'Tikai tad, ja tiem vajadzīga vienāda temperatūra un nepārņem cits cita smaržas. Pieprasījumā norādiet, kādas ir preces.',
        },
        {
          q: 'Vai pārtikai vajadzīgi dokumenti?',
          a: 'Jā, pārtikai vajadzīgi sūtītāja pavaddokumenti. Starptautiskajos reisos to ir vairāk, speciālists pateiks, kādi.',
        },
      ],
    },
    {
      slug: 'bulk',
      group: 'ukraine',
      meta: {
        title: 'Beramkravu pārvadājumi ar pašizgāzējiem',
        description:
          'Smiltis, šķembas, zeme, graudi, mēslojums: 20–60 m³ pašizgāzēji un graudu vedēji visā Ukrainā. No 2,1 €/km, pilnas kravas.',
      },
      card: { icon: 'bulk', title: 'Beramkravas', text: 'Pašizgāzēji un graudu vedēji 20–60 m³', price: 'no 2,1 €/km' },
      h1: 'Beramkravu pārvadājumi',
      lead: 'Pašizgāzēji un graudu vedēji birstošiem būvmateriāliem, graudiem un mēslojumam. Pilnas kravas uz būvlaukumu, elevatoru vai noliktavu.',
      bullets: ['Kravas kaste 20–60 m³', 'Pašizgāzēji un graudu vedēji', 'Visā Ukrainā'],
      priceFrom: 'no 2,1 €/km',
      cargo: {
        title: 'Ko mēs vedam',
        items: ['Smiltis, šķembas, atsijas, grants', 'Zeme un melnzeme', 'Keramzīts', 'Kvieši, kukurūza, mieži', 'Saulespuķes, rapsis, soja', 'Minerālmēsli', 'Cements, sāls', 'Kūdra, ogles'],
      },
      sections: [
        {
          title: 'Transports',
          items: ['Pašizgāzējs: būvmateriāliem un zemei', 'Graudu vedējs: graudiem, eļļas augiem un mēslojumam', 'Pašizgāzēja puspiekabe: lieliem apjomiem'],
        },
      ],
      prices: {
        title: 'Cenas',
        rows: [{ label: 'Pašizgāzējs / graudu vedējs', value: 'no 2,1 €/km' }],
        note: 'Cena atkarīga no apjoma, attāluma un reisu skaita.',
      },
      vehicles: ['tipper'],
      faq: [
        {
          q: 'Vai varu pasūtīt vairākus auto uzreiz?',
          a: 'Jā, lieliem apjomiem nosūtām vairākus auto uz vienu iekraušanas vietu. Apjomu norādiet pieprasījumā.',
        },
      ],
    },
    {
      slug: 'liquid',
      group: 'ukraine',
      meta: {
        title: 'Šķidrumu pārvadājumi ar cisternu',
        description:
          'Pārtikas un tehniskie šķidrumi, eļļa, ūdens, degviela: 20–40 m³ cisternas Ukrainā un uz Eiropu. Cisterna atbilstoši kravai.',
      },
      card: { icon: 'liquid', title: 'Šķidrās kravas', text: 'Cisternas 20–40 m³', price: 'no 2,1 €/km' },
      h1: 'Šķidro kravu pārvadājumi',
      lead: 'Cisternu izvēlamies pēc šķidruma veida, īpašībām un apjoma: pārtikas, ķīmisko vai degvielas. Pilnas kravas Ukrainā un uz ES.',
      bullets: ['Cisternas 20–40 m³', 'pārtikas, ķīmiskā, degvielas', 'Ukrainā un uz Eiropu'],
      priceFrom: 'no 2,1 €/km',
      cargo: {
        title: 'Ko mēs vedam',
        items: ['Augu eļļa', 'Piens un piena izejvielas', 'Melase', 'Dzeramais un tehniskais ūdens', 'Tehniskie šķidrumi', 'Šķidrais mēslojums', 'Degviela un naftas produkti', 'Bitums'],
      },
      sections: [
        {
          title: 'Cisternu veidi',
          items: ['Pārtikas: nerūsējošais tērauds, pārtikai', 'Ķīmiskā: tehniskajiem šķidrumiem un mēslojumam', 'Degvielas: naftas produktiem', 'Bituma: apsildāma'],
        },
      ],
      prices: {
        title: 'Cenas',
        rows: [{ label: 'Cisterna', value: 'no 2,1 €/km' }],
        note: 'Cena atkarīga no cisternas veida, apjoma un maršruta.',
      },
      vehicles: ['tanker'],
      faq: [
        {
          q: 'Vai cisterna jāmazgā?',
          a: 'Pārtikai cisternai jābūt tīrai un sagatavotai konkrētajam produktam. Mazgāšanas prasības saskaņojam iepriekš.',
        },
      ],
    },

    // ——— International ———
    {
      slug: 'europe',
      group: 'international',
      meta: {
        title: 'Pārvadājumi starp Ukrainu un Eiropu',
        description:
          'Pārvadājumi starp Ukrainu un Latviju, Poliju, Vāciju, Čehiju, Slovēniju un citām valstīm. Furgons no 1,2 €/km, vilcējs no 1,5 €/km.',
      },
      card: { icon: 'europe', title: 'Eiropa', text: 'Ukraina ↔ ES un reisi Eiropā', price: 'no 1,2 €/km' },
      h1: 'Kravu pārvadājumi Ukraina – Eiropa',
      lead: 'Vedam kravas no Ukrainas uz ES valstīm un atpakaļ, kā arī starp Eiropas valstīm. Ar atsevišķu transportu vai jebkura svara daļējā kravā.',
      bullets: ['Furgons, vilcējs, zemā platforma, autovedējs', 'Jebkura svara daļēja krava', 'CMR un muitošana'],
      priceFrom: 'no 1,2 €/km',
      intro: {
        title: 'Pārvadājumi starp Ukrainu un ES',
        paragraphs: [
          'Vedam komerckravas, personīgās mantas, tehniku un auto no Ukrainas uz Eiropas valstīm un atpakaļ. Atsevišķs transports der, ja svarīgs datums; daļēja krava, ja partija ir maza un vēlaties ietaupīt.',
          'Parūpējamies par robežas dokumentiem un muitošanu ar muitas brokeri. Jūs nododat kravu iekraušanas vietā, un saņēmējs to saņem pie durvīm.',
        ],
      },
      cargo: {
        title: 'Ko mēs vedam',
        items: ['Komerckravas', 'Paletes un daļējas kravas', 'Iekārtas un tehnika', 'Mantas pārvācoties', 'Auto', 'Negabarīta kravas'],
      },
      sections: [
        {
          title: 'Valstis',
          text: 'Latvija, Lietuva, Igaunija, Vācija, Austrija, Polija, Čehija, Slovākija, Ungārija, Slovēnija, Horvātija, Itālija, Francija, Spānija, Nīderlande, Beļģija, Rumānija, Bulgārija un citas.',
        },
        {
          title: 'No durvīm līdz durvīm',
          items: ['Transports jūsu kravai', 'Iekraušana jūsu adresē', 'CMR un pavaddokumenti', 'Muitošana ar muitas brokeri', 'Piegāde līdz saņēmēja durvīm'],
        },
      ],
      prices: {
        title: 'Orientējošas cenas',
        rows: [
          { label: 'Furgons līdz 2 t', value: 'no 1,2 €/km' },
          { label: 'Vilcējs 22 t', value: 'no 1,5 €/km' },
          { label: 'Palete līdz 300 kg (daļēja krava)', value: 'no 0,4 €/km' },
          { label: 'Ukraina – Polija, vilcējs', value: 'no 1 000 €' },
          { label: 'Ukraina – Vācija, vilcējs', value: 'no 2 000 €' },
        ],
        note: 'Cenas ir orientējošas: atkarīgas no tilpuma, maršruta, sezonas un atpakaļkravas.',
      },
      vehicles: ['bus', 'fura', 'carrier', 'lowbed'],
      faq: [
        {
          q: 'Kādi dokumenti vajadzīgi?',
          a: 'Komerckravai: rēķins, iepakojuma saraksts un preču dokumenti, CMR noformējam mēs. Personīgām mantām saraksts ir īsāks, speciālists palīdzēs.',
        },
        {
          q: 'Cik ilgi notiek piegāde uz Eiropu?',
          a: 'Atkarīgs no valsts un gaidīšanas uz robežas. Speciālists nosauks paredzamo laiku jūsu maršrutam.',
        },
        {
          q: 'Vai vedat arī Eiropā, neiebraucot Ukrainā?',
          a: 'Jā, organizējam pārvadājumus arī starp ES valstīm.',
        },
      ],
    },
    {
      slug: 'china',
      group: 'international',
      meta: {
        title: 'Piegāde no Ķīnas uz Ukrainu pa jūru un gaisu',
        description:
          'No Ķīnas no durvīm līdz durvīm: pa jūru no 55 dienām, pa gaisu no 14 dienām. Konsolidēti un pilni konteineri, muita, piegāde līdz durvīm.',
      },
      card: { icon: 'china', title: 'Piegāde no Ķīnas', text: 'Jūra un gaiss, no durvīm līdz durvīm', price: 'pēc pieprasījuma' },
      h1: 'Piegāde no Ķīnas',
      lead: 'Paņemam preces pie piegādātāja Ķīnā, atvedam pa jūru vai gaisu caur Eiropu, nokārtojam muitu un piegādājam jūsu noliktavā.',
      bullets: ['Jebkurš svars', 'Pa jūru no 55 dienām, pa gaisu no 14', 'Muita un piegāde līdz durvīm'],
      priceFrom: 'pēc pieprasījuma',
      intro: {
        title: 'Imports no Ķīnas no durvīm līdz durvīm',
        paragraphs: [
          'Ķīna ir galvenais preču avots tirdzniecības platformām, veikaliem un ražotājiem. Organizējam visu ķēdi: no piegādātāja noliktavas Ķīnā līdz jūsu noliktavai Ukrainā.',
          'Izvēle atkarīga no steidzamības un budžeta. Jūra ir lētāka, bet lēnāka, gaiss ātrs, bet dārgāks. Aprēķinām abus variantus un pasakām, kurš der jūsu precēm.',
        ],
      },
      cargo: {
        title: 'Ko ved no Ķīnas',
        items: ['Iekārtas un darbgaldi', 'Elektronika', 'Būvmateriāli', 'Auto piederumi un rezerves daļas', 'Mēbeles un furnitūra', 'Sadzīves tehnika', 'Preces interneta tirdzniecības platformām'],
      },
      sections: [
        {
          title: 'Pārvadāšanas veidi',
          items: [
            'Jūra: lētākais variants, no 55–60 dienām caur Eiropas ostām (Gdaņska, Gdiņa, Konstanca), tālāk pa ceļu uz Ukrainu',
            'Gaiss: no 14 dienām līdz Kijivai, steidzamām un vērtīgām kravām, vairākas reizes dārgāk nekā jūra',
            'Pilns konteiners (FCL) 20’ vai 40’: maksājat par visu konteineru',
            'Konsolidēts konteiners (LCL): jūsu preces ceļo kopā ar citām, maksājat par saviem kubikmetriem',
          ],
        },
        {
          title: 'Kā tas notiek',
          items: [
            'Nosūtāt svaru, tilpumu, preču veidu, rēķina vērtību un vēlamo pārvadāšanas veidu',
            'Saskaņojam maršrutu, termiņu un cenu',
            'Paņemam preces pie piegādātāja, pārbaudām un, ja vajag, apvienojam noliktavā Ķīnā',
            'Nosūtām pa jūru vai gaisu',
            'Muita Ukrainā: deklarācija, preču kodi, nodokļu samaksa',
            'Piegādājam jūsu noliktavā vai adresē, visa summa jāsamaksā pirms izkraušanas sākuma',
          ],
        },
      ],
      prices: {
        title: 'No kā atkarīga cena',
        rows: [
          { label: 'Svars un tilpums', value: 'kg vai m³' },
          { label: 'Pārvadāšanas veids', value: 'jūra / gaiss' },
          { label: 'Preču veids un muitas nodoklis', value: 'pēc preču koda' },
          { label: 'Apdrošināšana un iepakojums', value: 'pēc izvēles' },
        ],
        note: 'Cenu nosakām pēc maršruta aprēķina jūsu precēm.',
      },
      vehicles: ['fura', 'bus'],
      faq: [
        {
          q: 'Kāds ir mazākais sūtījums?',
          a: 'Jebkurš svars, konsolidētā sūtījumā. Lieliem daudzumiem izdevīgāks ir pilns konteiners.',
        },
        {
          q: 'Jūra vai gaiss?',
          a: 'Jūra der plānotiem iepirkumiem un smagām kravām: lēti, bet no 55 dienām. Gaiss, ja preces vajag ātri vai tās ir dārgas un vieglas.',
        },
        {
          q: 'Vai palīdzat ar muitošanu?',
          a: 'Jā, to veic muitas brokeris: deklarācija, preču klasifikācija, nodokļu aprēķins un samaksa.',
        },
        {
          q: 'Vai vedat pa dzelzceļu?',
          a: 'Nē, dzelzceļa pārvadājumus nepiedāvājam. Tikai jūra, gaiss un ceļš.',
        },
      ],
    },
    {
      slug: 'sea',
      group: 'international',
      meta: {
        title: 'Jūras konteineru pārvadājumi: FCL un LCL',
        description:
          'Jūras pārvadājumi 20’ un 40’ konteineros un konsolidētos sūtījumos caur Eiropas ostām ar piegādi Ukrainā. Muita no durvīm līdz durvīm.',
      },
      card: { icon: 'sea', title: 'Jūras pārvadājumi', text: 'FCL konteineri un LCL', price: 'par m³' },
      h1: 'Jūras konteineru pārvadājumi',
      lead: 'Lielas partijas pa jūru konteineros vai konsolidēti caur Eiropas ostām, tālāk pa ceļu līdz jūsu noliktavai.',
      bullets: ['Konteineri 20’, 40’, 40’ HC', 'Konsolidēti sūtījumi no 1 m³', 'No ostas līdz noliktavai, no durvīm līdz durvīm'],
      cargo: {
        title: 'Ko ved pa jūru',
        items: ['Lielas preču partijas', 'Izejvielas', 'Iekārtas un darbgaldi', 'Negabarīts open top konteineros', 'Pārtika refrižeratoru konteineros'],
      },
      sections: [
        {
          title: 'FCL vai LCL',
          items: [
            'FCL (full container load): viss konteiners ir jūsu, izdevīgi no 15–20 m³',
            'LCL (less than container load): maksājat par saviem kubikmetriem vai tonnām, pārējo aizpilda citu klientu kravas',
          ],
        },
        {
          title: 'Konteineru veidi',
          items: ['20’: līdz ~28 t, ~33 m³', '40’: līdz ~27 t, ~67 m³', '40’ High Cube: ~76 m³', 'Open Top negabarītam, refrižeratoru konteineri pārtikai'],
        },
      ],
      vehicles: ['fura'],
      faq: [
        {
          q: 'Cik ilgi notiek jūras pārvadājums?',
          a: 'No Ķīnas uz Ukrainu no 55–60 dienām, ieskaitot piegādi no Eiropas ostas. Precīzs laiks atkarīgs no iekraušanas ostas un kuģu grafika.',
        },
        {
          q: 'Kuras ostas izmantojat?',
          a: 'Visbiežāk Gdaņsku, Gdiņu un Konstancu, tālāk krava dodas pa ceļu uz Ukrainu.',
        },
      ],
    },
    {
      slug: 'air',
      group: 'international',
      meta: {
        title: 'Gaisa pārvadājumi uz Ukrainu',
        description:
          'Gaisa pārvadājumi caur Eiropas lidostām, tālāk pa ceļu uz Ukrainu. No 14 dienām no Ķīnas, steidzamām un vērtīgām kravām. Cena par kg.',
      },
      card: { icon: 'air', title: 'Gaisa pārvadājumi', text: 'Steidzamas un vērtīgas kravas', price: 'par kg' },
      h1: 'Gaisa pārvadājumi',
      lead: 'Kad preces vajag ātri. Ar lidmašīnu uz Eiropas lidostām, tālāk pa ceļu līdz robežai, caur muitu un līdz jūsu durvīm.',
      bullets: ['No 14 dienām no Ķīnas', 'Cena par kilogramu', 'Muitošana'],
      cargo: {
        title: 'Ko ved pa gaisu',
        items: ['Elektronika', 'Rezerves daļas', 'Preču paraugi', 'Medicīnas preces', 'Apģērbs un aksesuāri', 'Steidzamas detaļas'],
      },
      sections: [
        {
          title: 'Kad izvēlēties gaisa transportu',
          text: 'Gaisa pārvadājums ir vairākas reizes dārgāks nekā jūras, bet daudz ātrāks. Der vieglām, vērtīgām un steidzamām kravām, kad dīkstāve maksātu vairāk nekā piegāde.',
        },
        {
          title: 'Kā aprēķina svaru',
          text: 'Ņem lielāko no diviem svariem: faktisko vai tilpuma (tilpums, pārrēķināts kilogramos). Tāpēc vieglas, bet lielas kastes maksā vairāk.',
        },
      ],
      vehicles: ['bus'],
      faq: [
        {
          q: 'Ko nedrīkst sūtīt pa gaisu?',
          a: 'Bīstamām vielām, dažām baterijām un šķidrumiem ir īpaši noteikumi, vai arī tos nepieņem. Pieprasījumā norādiet, kādas ir preces.',
        },
      ],
    },
    {
      slug: 'poland',
      group: 'international',
      meta: {
        title: 'Pārvadājumi Ukraina – Polija un Polija – Ukraina',
        description:
          'Pārvadājumi uz Poliju un no tās: Varšava, Vroclava, Poznaņa, Gdaņska, Ļubļina. Vilcējs no 1 000 €, furgons no 400 €, daļēja krava.',
      },
      card: { icon: 'flag', title: 'Polija', text: 'Mūsu populārākais maršruts', price: 'no 400 €' },
      h1: 'Kravu pārvadājumi Ukraina – Polija',
      lead: 'Uz Poliju un atpakaļ braucam katru nedēļu: ar furgonu, vilcēju vai daļējā kravā. Varšava, Vroclava, Poznaņa, Krakova, Gdaņska, Ļubļina un citas pilsētas.',
      bullets: ['Furgons no 400 €, vilcējs no 1 000 €', 'Jebkura svara daļēja krava', 'CMR un muita'],
      priceFrom: 'no 400 €',
      cargo: {
        title: 'Ko mēs vedam',
        items: ['Preces uz paletēm', 'Iekārtas', 'Mēbeles', 'Būvmateriāli', 'Personīgās mantas', 'Auto un tehnika'],
      },
      sections: [
        {
          title: 'Pilsētas',
          text: 'Varšava, Krakova, Vroclava, Poznaņa, Lodza, Gdaņska, Gdiņa, Ščecina, Ļubļina, Žešuva, Helma, Katovice un jebkura cita adrese Polijā.',
        },
        {
          title: 'Caur Polijas ostām',
          text: 'Gdaņska un Gdiņa ir galvenie vārti jūras konteineriem no Ķīnas. Paņemam konteineru ostā un vedam kravu pa ceļu uz Ukrainu.',
        },
      ],
      prices: {
        title: 'Orientējošas cenas',
        rows: [
          { label: 'Furgons līdz 2 t', value: 'no 400 €' },
          { label: 'Vilcējs 22 t', value: 'no 1 000 €' },
          { label: 'Daļēja krava', value: 'no 0,4 €/km par paleti' },
        ],
        note: 'Cena atkarīga no pilsētas, tilpuma un atpakaļkravas.',
      },
      vehicles: ['bus', 'fura'],
      faq: [
        {
          q: 'Cik ilgi notiek piegāde uz Poliju?',
          a: 'Atkarīgs no pilsētas un gaidīšanas uz robežas. Speciālists nosauks paredzamo laiku jūsu maršrutam.',
        },
      ],
    },
    {
      slug: 'customs',
      group: 'international',
      meta: {
        title: 'Muitošana un noliktava uz Polijas robežas',
        description: 'Importa un eksporta muitošana, T1, EUR.1, TIR, uzglabāšana un pārkraušana uz Ukrainas un Polijas robežas.',
      },
      card: { icon: 'docs', title: 'Muita un noliktava', text: 'Muitošana, uzglabāšana, pārkraušana', price: 'pēc pieprasījuma' },
      h1: 'Muitošana un noliktava uz Polijas robežas',
      lead: 'Kopā ar partneriem uz Polijas robežas nokārtojam dokumentus un uzglabājam kravu, lai tā bez kavēšanās dotos tālāk.',
      bullets: ['Imports, eksports, tranzīts', 'T1, EUR.1, EX, TIR', 'Uzglabāšana, pārkraušana, konsolidācija'],
      sections: [
        {
          title: 'Muitošana',
          items: [
            'T1 dokuments: tranzīta noformēšana un pavadīšana',
            'Imports: preču muitošana, ievedot ES',
            'EX dokuments: preču eksports no ES',
            'Izcelsmes sertifikāts EUR.1',
            'Tranzīta deklarācija kravām no valstīm ārpus ES (Ķīna, ASV, Dienvidkoreja un citas)',
            'TIR karnete: noformēšana un pavadīšana',
          ],
        },
        {
          title: 'Noliktava un loģistika',
          items: ['Uzglabāšana', 'Pārkraušana', 'Kravu apvienošana un sadalīšana', 'Transporta meklēšana', 'Kravu saņemšana lidostās un ostās', 'Tranzīta preču pārdošana'],
        },
        {
          title: 'Dokumenti un konsultācijas',
          items: ['Pilns atbalsts ar muitas un transporta dokumentiem', 'Konsultācijas par muitas procedūrām un ārējo tirdzniecību'],
        },
      ],
      vehicles: ['fura'],
      faq: [
        { q: 'Cik maksā muitošana?', a: 'Atkarīgs no procedūras un kravas. Uzrakstiet, ko un kurp vedat, un nosauksim cenu.' },
        { q: 'Vai varu pasūtīt tikai muitu vai noliktavu bez pārvadājuma?', a: 'Jā, muitošanu un uzglabāšanu var pasūtīt atsevišķi.' },
      ],
    },
    {
      slug: 'asia',
      group: 'international',
      meta: {
        title: 'Kravu pārvadājumi no Āzijas uz Ukrainu',
        description: 'Kravas no Āzijas: Ķīna, Turcija, Indija, Vjetnama. Jūras konteineri un gaisa pārvadājumi ar muitošanu.',
      },
      card: { icon: 'china', title: 'Āzija', text: 'Ķīna, Turcija, Indija un citas', price: 'pēc pieprasījuma' },
      h1: 'Kravu pārvadājumi no Āzijas uz Ukrainu',
      lead: 'Vedam preces no Āzijas valstīm pa jūru vai gaisu: no saņemšanas pie piegādātāja līdz jūsu noliktavai Ukrainā.',
      bullets: ['Ķīna, Turcija, Indija, Vjetnama', 'Jūra FCL/LCL vai gaiss', 'Muitošana ar muitas brokeri'],
      cargo: { title: 'Ko mēs vedam', items: ['Komerckravas', 'Paletes', 'Iekārtas', 'Konteineri'] },
      sections: [{ title: 'Kā mēs vedam', text: 'Pa jūru pilnos vai konsolidētos konteineros, steidzamas kravas pa gaisu, tālāk pa ceļu Ukrainā.' }],
      vehicles: ['fura'],
      faq: [
        { q: 'Cik maksā piegāde no Āzijas?', a: 'Katru sūtījumu aprēķinām atsevišķi: pēc valsts, tilpuma, svara un pārvadāšanas veida.' },
        { q: 'Kādi dokumenti ir nepieciešami?', a: 'Rēķins un preču dokumenti; muitošanu veic muitas brokeris.' },
      ],
    },
    {
      slug: 'usa',
      group: 'international',
      meta: {
        title: 'Kravu pārvadājumi ASV – Ukraina',
        description: 'Kravas no ASV uz Ukrainu un uz ASV: jūras konteineri un gaisa pārvadājumi ar muitošanu.',
      },
      card: { icon: 'air', title: 'ASV', text: 'Jūra un gaiss, abos virzienos', price: 'pēc pieprasījuma' },
      h1: 'Kravu pārvadājumi ASV – Ukraina',
      lead: 'Organizējam pārvadājumus starp ASV un Ukrainu pa jūru vai gaisu, no durvīm līdz durvīm.',
      bullets: ['Jūra: FCL konteineri un LCL sūtījumi', 'Gaiss steidzamām kravām', 'Muitošana ar muitas brokeri'],
      cargo: { title: 'Ko mēs vedam', items: ['Komerckravas', 'Paletes', 'Iekārtas', 'Konteineri'] },
      sections: [{ title: 'Kā mēs vedam', text: 'Pa jūru caur Eiropas ostām vai pa gaisu, tālāk pa ceļu līdz jūsu adresei.' }],
      vehicles: ['fura'],
      faq: [
        { q: 'Cik maksā piegāde no ASV?', a: 'Katru sūtījumu aprēķinām atsevišķi: pēc tilpuma, svara, pilsētas un pārvadāšanas veida.' },
        { q: 'Kādi dokumenti ir nepieciešami?', a: 'Rēķins un preču dokumenti; muitošanu veic muitas brokeris.' },
      ],
    },
    {
      slug: 'uae',
      group: 'international',
      meta: {
        title: 'Kravas no AAE uz Ukrainu un atpakaļ',
        description:
          'Pārvadājumi AAE – Ukraina: Dubaija, Šārdža, Abū Dabī. Jūras FCL un LCL konteineri caur Džebel Ali ostu, steidzamas kravas pa gaisu, muita.',
      },
      card: { icon: 'sea', title: 'AAE', text: 'Dubaija, jūra un gaiss', price: 'pēc pieprasījuma' },
      h1: 'Kravu pārvadājumi AAE – Ukraina',
      lead: 'Paņemam preces pie piegādātāja Dubaijā, Šārdžā vai Abū Dabī, atvedam pa jūru vai gaisu, nokārtojam muitu un piegādājam jūsu noliktavā. Arī pretējā virzienā: no Ukrainas uz Emirātiem.',
      bullets: ['Dubaija, Šārdža, Abū Dabī', 'Jūra FCL/LCL vai gaiss', 'Muita un piegāde līdz durvīm'],
      priceFrom: 'pēc pieprasījuma',
      intro: {
        title: 'Imports no Emirātiem pilnā apjomā',
        paragraphs: [
          'AAE ir viens no lielākajiem tirdzniecības centriem pasaulē. Caur Dubaiju iet preces no Āzijas, Tuvajiem Austrumiem un Āfrikas, tur ir tūkstošiem vairumtirgotāju un brīvās zonas.',
          'Uzņemamies visu ķēdi: saņemšanu pie piegādātāja, pārvadājumu pa jūru vai gaisu, muitošanu un piegādi Ukrainā. Aprēķinām abus variantus un pasakām, kurš der jūsu precēm.',
        ],
      },
      cargo: {
        title: 'Ko ved no AAE',
        items: ['Elektronika un sadzīves tehnika', 'Auto detaļas un riepas', 'Iekārtas', 'Būvmateriāli', 'Preces interneta tirdzniecības platformām', 'Pārtika un dzērieni', 'Kravas no brīvajām zonām'],
      },
      sections: [
        {
          title: 'Pārvadāšanas veidi',
          items: [
            'Jūra: galvenais variants lielām partijām, konteineri no Džebel Ali ostas (Dubaija) caur Eiropas ostām, tālāk pa ceļu uz Ukrainu',
            'Pilns konteiners (FCL) 20’ vai 40’: maksājat par visu konteineru',
            'Konsolidēts sūtījums (LCL): maksājat tikai par saviem kubikmetriem',
            'Gaiss: steidzamām, vērtīgām un vieglām kravām caur Dubaijas lidostām',
          ],
        },
        {
          title: 'Kā tas notiek',
          items: [
            'Nosūtāt svaru, tilpumu, preču veidu, rēķina vērtību un piegādātāja adresi',
            'Saskaņojam maršrutu, termiņu un cenu',
            'Paņemam preces pie piegādātāja vai brīvajā zonā un sagatavojam nosūtīšanai',
            'Nosūtām pa jūru vai gaisu',
            'Muita Ukrainā ar muitas brokeri: deklarācija, preču kodi, nodokļi',
            'Piegādājam jūsu noliktavā vai adresē',
          ],
        },
      ],
      prices: {
        title: 'No kā atkarīga cena',
        rows: [
          { label: 'Svars un tilpums', value: 'kg vai m³' },
          { label: 'Pārvadāšanas veids', value: 'jūra / gaiss' },
          { label: 'Preču veids un muitas nodoklis', value: 'pēc preču koda' },
          { label: 'Apdrošināšana un iepakojums', value: 'pēc izvēles' },
        ],
        note: 'Cenu nosakām pēc maršruta aprēķina jūsu precēm.',
      },
      vehicles: ['fura', 'bus'],
      faq: [
        { q: 'Cik maksā piegāde no AAE?', a: 'Katru sūtījumu aprēķinām atsevišķi: pēc svara, tilpuma, pārvadāšanas veida un nodokļiem. Uzrakstiet, ko vedat, un aprēķināsim.' },
        { q: 'Jūra vai gaiss?', a: 'Jūra der lielām un smagām partijām: lētāk, bet lēnāk. Gaiss, ja preces vajag ātri vai tās ir vērtīgas un vieglas.' },
        { q: 'Vai palīdzat ar muitošanu?', a: 'Jā, to veic muitas brokeris: deklarācija, preču klasifikācija, nodokļu aprēķins un samaksa.' },
        { q: 'Vai vedat arī no Ukrainas uz AAE?', a: 'Jā, organizējam arī pretējo virzienu pa jūru vai gaisu, ar eksporta noformēšanu.' },
        { q: 'Kādi dokumenti ir nepieciešami?', a: 'Rēķins, iepakojuma saraksts un preču dokumenti. Pārējos transporta un muitas dokumentus sagatavojam paši.' },
      ],
    },
    {
      slug: 'slovenia',
      group: 'international',
      meta: {
        title: 'Pārvadājumi Ukraina – Slovēnija',
        description: 'Pārvadājumi uz Slovēniju un no tās: Ļubļana, Maribora, Kopera. Atsevišķs transports, daļēja krava, kravas caur Koperas ostu.',
      },
      card: { icon: 'flag', title: 'Slovēnija', text: 'Ļubļana, Maribora, Koperas osta', price: 'pēc pieprasījuma' },
      h1: 'Kravu pārvadājumi Ukraina – Slovēnija',
      lead: 'Slovēnijā mums ir pārstāvniecība, tāpēc šo maršrutu labi pazīstam. Vedam starp Ukrainu un Slovēniju un caur Slovēniju uz pārējo Eiropu.',
      bullets: ['Ļubļana, Maribora, Celje, Kopera', 'Atsevišķs transports vai daļēja krava', 'Kravas caur Koperas ostu'],
      cargo: {
        title: 'Ko mēs vedam',
        items: ['Komerckravas', 'Paletes', 'Iekārtas', 'Mantas pārvācoties', 'Jūras konteineri no Koperas'],
      },
      sections: [
        {
          title: 'Koperas osta',
          text: 'Kopera ir Slovēnijas jūras osta pie Adrijas jūras, caur kuru iet daļa kravu no Āzijas uz Viduseiropu. Organizējam pārvadājumus no ostas uz Ukrainu vai citām ES valstīm.',
        },
        {
          title: 'Caur Slovēniju',
          text: 'Slovēnija ir ērts punkts reisiem uz Austriju, Itāliju, Horvātiju un Balkāniem. Maršrutu aprēķinām jūsu adresei.',
        },
      ],
      vehicles: ['bus', 't5', 't10', 'fura', 'coupler', 'reefer', 'carrier', 'lowbed'],
      faq: [
        {
          q: 'Cik maksā pārvadājums uz Slovēniju?',
          a: 'Aprēķinām pēc maršruta: atkarīgs no tilpuma, pilsētas un veida (atsevišķs transports vai daļēja krava). Orientējoši vilcējs Eiropā maksā 1,5 €/km.',
        },
      ],
    },
  ],

  pricesPage: {
    meta: {
      title: 'Pārvadājumu cenas par km Ukrainā un Eiropā',
      description:
        'Orientējoši tarifi Ukrainā: furgons no 1,3 €/km, 5 t no 1,7, 10 t no 2,1, vilcējs no 1,5. Cenas Eiropai, krāvējiem un pārvākšanai.',
    },
    h1: 'Kravu pārvadājumu cenas',
    lead: 'Orientējoši tarifi budžeta plānošanai. Precīzu cenu speciālists nosauc pēc pieprasījuma un ieraksta pārvadājuma pasūtījumā.',
    ukraineTitle: 'Ukrainā, atsevišķs transports',
    ukraineRows: [
      { label: 'Furgons līdz 2 t, līdz 20 m³', value: 'no 1,3 €/km' },
      { label: 'Kravas auto līdz 5 t', value: 'no 1,7 €/km' },
      { label: 'Kravas auto līdz 10 t', value: 'no 2,1 €/km' },
      { label: 'Vilcējs līdz 22 t', value: 'no 1,5 €/km' },
      { label: 'Tandēms līdz 120 m³', value: 'no 1,7 €/km' },
      { label: 'Puspiekabe refrižerators 22 t', value: 'no 1,7 €/km' },
      { label: 'Pašizgāzējs / graudu vedējs', value: 'no 2,1 €/km' },
      { label: 'Cisterna', value: 'no 2,1 €/km' },
      { label: 'Autovedējs', value: 'no 0,9 €/km' },
      { label: 'Manipulators', value: 'no 2,1 €/km' },
      { label: 'Zemā platforma (negabarīts)', value: 'no 2,1 €/km' },
      { label: 'Autoceltnis', value: 'pēc pieprasījuma' },
    ],
    extraTitle: 'Pārvākšanās un papildu pakalpojumi',
    extraRows: [
      { label: 'Pārvākšanās, atsevišķs transports 15–20 m³', value: 'no 1,3 €/km' },
      { label: 'Daļēja krava Ukrainā', value: 'no 0,4 €/km' },
      { label: 'Krāvējs', value: 'no 6 €/h', note: 'vismaz 2 stundas' },
    ],
    europeTitle: 'Eiropa',
    europeRows: [
      { label: 'Furgons līdz 2 t', value: 'no 1,2 €/km' },
      { label: 'Vilcējs 22 t', value: 'no 1,5 €/km' },
      { label: 'Palete līdz 300 kg (daļēja krava)', value: 'no 0,4 €/km' },
      { label: 'Ukraina – Polija, vilcējs', value: 'no 1 000 €' },
      { label: 'Ukraina – Vācija, vilcējs', value: 'no 2 000 €' },
    ],
    note: 'Cenas ir orientējošas un var mainīties. Galīgā summa atkarīga no kravas, maršruta un datuma.',
    factorsTitle: 'Kas ietekmē cenu',
    factors: [
      'Attālums un transporta veids',
      'Kravas svars, tilpums un īpatnības',
      'Iekraušanas un izkraušanas vietu skaits',
      'Krāvēji, hidrolifts, gaidīšana',
      'Brīvais transports reģionā un atpakaļkravas',
      'Steidzamība',
    ],
    faq: [
      {
        q: 'Kāpēc cenas norādītas ar „no“?',
        a: 'Tarifs „no“ ir minimums par atsevišķu transportu pieprasītā maršrutā. Bez atpakaļkravas, ar vairākām pieturām vai krāvējiem būs dārgāk.',
      },
      {
        q: 'Vai cena pēc vienošanās var mainīties?',
        a: 'Nē, ja kravas dati un maršruts paliek tādi paši: cenu ierakstām pārvadājuma pasūtījumā.',
      },
    ],
  },

  contactsPage: {
    meta: {
      title: 'Kontakti: tālrunis, Viber, Telegram, WhatsApp',
      description: 'GR Logistics tālrunis, Viber, Telegram, WhatsApp un e-pasts. Kijiva, Ukraina, un Slovēnija.',
    },
    h1: 'Kontakti',
    lead: 'Zvaniet vai rakstiet savā iecienītajā lietotnē. Piedāvājumam norādiet maršrutu, kravas svaru un tilpumu.',
    aboutTitle: 'Par mums',
    about: [
      'GR Logistics organizē kravu pārvadājumus Ukrainā un uz ārzemēm: pa ceļu, jūru un gaisu. Transportu izvēlamies pēc kravas: no furgona līdz vilcējam, zemajai platformai, autovedējam vai manipulatoram. Nokārtojam arī muitu Ukrainā un Eiropā.',
      'Esam pārstāvēti Ukrainā, Polijā un Slovēnijā. Strādājam ar uzņēmumiem un privātpersonām.',
    ],
    hours: 'Pieprasījumus no vietnes uzreiz saņemam Telegram',
  },

  thanksPage: {
    meta: { title: 'Paldies par pieprasījumu', description: 'Pieprasījums saņemts.' },
    h1: 'Paldies, esam saņēmuši jūsu pieprasījumu',
    lead: 'Speciālists jums piezvanīs, precizēs detaļas un nosauks cenu. Ja steidzami, zvaniet vai rakstiet.',
    next: 'Kas notiks tālāk',
  },
}
