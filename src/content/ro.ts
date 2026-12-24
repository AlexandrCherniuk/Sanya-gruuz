// Versiunea în română. Aceeași structură și aceleași date ca în ua.ts, scrisă pentru cititori din
// România și Republica Moldova: firme și persoane care transportă marfă în Ucraina și înapoi, prin
// Europa sau în interiorul Ucrainei. Prețuri în EUR, aceleași tarife ca în sl.ts.
// Tarifele sunt orientative (de pe piață), Oleksandr le va ajusta.
import type { LangContent } from './types'

export const ro: LangContent = {
  ui: {
    skip: 'La formularul de cerere',
    menu: 'Meniu',
    nav: { services: 'Servicii', ukraine: 'În Ucraina', international: 'Internațional', prices: 'Prețuri', contacts: 'Contact' },
    menuGroups: { special: 'Utilaje speciale', cargo: 'Marfă și servicii', europe: 'Europa', overseas: 'Asia și SUA' },
    cta: 'Cere o ofertă',
    ctaShort: 'Cere ofertă',
    call: 'Sună',
    write: 'Scrie-ne',
    breadcrumbHome: 'Acasă',
    city: 'Kiev',
    location: 'Ucraina · Polonia · Slovenia',
    from: 'de la',
    more: 'Detalii',
    allServices: 'Toate serviciile',
    perKm: '€/km',
    orderVehicle: 'Comandă',
    footerAbout:
      'Transport de marfă în Ucraina și în străinătate: de la dubă la camion cu semiremorcă, transport agabaritic, platforme auto, macarale. Transport maritim și aerian din Asia și SUA.',
    footerNote: 'Prețurile de pe site sunt orientative. Prețul exact vi-l spune logisticianul după cerere și îl trece în comanda de transport.',
    rights: 'Toate drepturile rezervate.',
    notFound: {
      title: 'Pagina nu a fost găsită',
      text: 'Poate a fost mutată. Începeți de la pagina principală sau trimiteți-ne direct o cerere de transport.',
    },
    routesHead: { route: 'Ruta', km: 'Distanța', bus: 'Dubă până la 2 t', fura: 'Camion 22 t' },
    langSwitch: 'Limba site-ului',
    langNote: 'Managerii noștri vorbesc engleză, spaniolă, ucraineană și rusă.',
    prev: 'Înapoi',
    next: 'Înainte',
    theme: 'Temă întunecată',
    units: { km: 'km', uah: '€' },
  },

  blocks: {
    truck: 'Pornește camionul',
    trustStrip: [
      { title: 'De la dubă la trailer', text: 'Vehicul potrivit cu greutatea și volumul' },
      { title: 'Ucraina, Europa, Asia, SUA', text: 'Rutier, maritim și aerian' },
      { title: 'Prețul în comandă', text: 'Stabilit înainte de încărcare' },
      { title: 'Un singur logistician', text: 'De la cerere până la descărcare' },
    ],
    transport: {
      eyebrow: 'Vehicule',
      title: 'Vehiculul potrivit pentru marfa dvs.',
      sub: 'Dimensiuni tipice ale spațiului de încărcare. Pentru fiecare comandă alegem un vehicul cu sarcina utilă, volumul și tipul de încărcare de care aveți nevoie.',
    },
    steps: {
      eyebrow: 'Cum lucrăm',
      title: 'Patru pași până la livrare',
      sub: 'Un singur logistician se ocupă de transportul dvs., de la primul apel până la descărcare.',
      items: [
        { title: 'Cererea', text: 'Completați formularul, sunați sau scrieți-ne: de unde, unde și ce transportăm.' },
        { title: 'Oferta și comanda', text: 'Logisticianul alege vehiculul și ruta și vă spune prețul. Condițiile le trecem în comanda de transport.' },
        { title: 'Încărcarea', text: 'Vehiculul ajunge la încărcare la ora stabilită. Șoferul se asigură că marfa este bine fixată.' },
        { title: 'Livrarea', text: 'Vă ținem la curent unde se află marfa. Răspundem la orice oră, ca să rezolvăm repede orice situație de forță majoră sau problemă.' },
      ],
      note: 'Plata integrală se face înainte de începerea descărcării. Managerul poate cere un avans pentru rezervarea vehiculului.',
    },
    why: {
      eyebrow: 'De ce cu noi',
      title: 'Marfa dvs. sub control',
      sub: 'Fără promisiuni goale: iată ce facem concret pentru ca transportul să meargă bine.',
      items: [
        { icon: 'check', title: 'Rezolvăm orice problemă', text: 'Experiența ne ajută să rezolvăm majoritatea situațiilor de pe drum: documente, autorizații, întârzieri la frontieră și la vamă.' },
        { icon: 'contract', title: 'Prețul nu se schimbă pe drum', text: 'Ruta, termenele și prețul sunt trecute în comandă înainte de încărcare.' },
        { icon: 'chat', title: 'Logisticianul rămâne în legătură', text: 'Telefon, Viber, Telegram, WhatsApp. Vă spunem unde este vehiculul și când ajunge.' },
        { icon: 'clock', title: 'Vehicul imediat', text: 'La 95% dintre comenzile de grupaj, vehiculul ajunge la locul de încărcare în 2 ore. Puteți suna un logistician oricând: lucrăm 24/7.' },
        { icon: 'shield', title: 'Asigurarea mărfii', text: 'Asigurăm marfa împotriva deteriorării prin parteneri de încredere, cu acoperire până la 1.000.000 €.' },
        { icon: 'docs', title: 'Documente pentru transport internațional', text: 'CMR, documente de însoțire și vămuire prin comisionar vamal pe rutele internaționale.' },
      ],
    },
    routes: {
      eyebrow: 'Prețuri orientative',
      title: 'Rute populare din Kiev',
      sub: 'Calculat la tariful minim pentru un vehicul dedicat. Grupajul costă mai puțin.',
      note: 'Orientativ, după tariful „de la”. Prețul depinde de greutate, volum, încărcare și cererea de pe rută. Suma exactă v-o spune logisticianul.',
      list: [
        { from: 'Kiev', to: 'Liov', km: 540 },
        { from: 'Kiev', to: 'Odesa', km: 475 },
        { from: 'Kiev', to: 'Dnipro', km: 480 },
        { from: 'Kiev', to: 'Harkiv', km: 480 },
        { from: 'Kiev', to: 'Vinița', km: 270 },
        { from: 'Kiev', to: 'Rivne', km: 330 },
        { from: 'Kiev', to: 'Cernăuți', km: 530 },
        { from: 'Kiev', to: 'Ujhorod', km: 790 },
      ],
    },
    faq: { eyebrow: 'Întrebări', title: 'Întrebări frecvente' },
    clients: {
      eyebrow: 'Cu cine lucrăm',
      title: 'Ne încredințează marfa lor',
      sub: 'Transportăm pentru companii mari, firme mici și persoane fizice. Pentru fiecare marfă găsim vehiculul potrivit și ruta cea mai bună.',
      logosTitle: 'Printre clienții noștri',
      items: [
        { icon: 'business', title: 'Firme mici și mijlocii', text: 'Livrări regulate, marfă paletizată, transport la clienți în toată Ucraina.' },
        { icon: 'store', title: 'Întreprinzători și magazine online', text: 'Marfă din Asia, SUA și Europa, livrată la depozit sau direct la cumpărător.' },
        { icon: 'factory', title: 'Producători', text: 'Materii prime la fabrică, produse finite la distribuitor, echipamente.' },
        { icon: 'build', title: 'Firme de construcții', text: 'Materiale de construcții, utilaje pe trailer, camion cu macara și automacara pe șantier.' },
        { icon: 'agro', title: 'Agricultură', text: 'Utilaje agricole, cereale, îngrășăminte, marfă vrac cu basculante.' },
        { icon: 'home', title: 'Persoane fizice', text: 'Mutări, mobilă și electrocasnice, mașini din Europa.' },
      ],
    },
    cta: {
      title: 'Calculăm transportul pentru marfa dvs.',
      text: 'Lăsați numărul de telefon și ruta. Un logistician vă sună, alege vehiculul și vă spune prețul.',
      button: 'Cere o ofertă',
      or: 'sau scrieți-ne',
      orMobile: 'Scrieți-ne pe',
    },
    related: 'Alte servicii',
    cargoTitle: 'Ce transportăm',
    pricesTitle: 'Prețuri',
  },

  home: {
    meta: {
      title: 'Transport marfă România – Ucraina și Europa | GR Logistics',
      description:
        'Transport de marfă între România, Europa și Ucraina și în toată Ucraina: dubă, camion, agabaritic, platformă auto. Transport maritim și aerian din Asia și SUA.',
    },
    eyebrow: 'Rutier · Aerian · Maritim',
    h1: 'Transport de marfă',
    h1Accent: 'în Ucraina și în străinătate',
    lead: 'Alegem vehiculul potrivit pentru marfa dvs. și îl trimitem în 2 ore la locul de încărcare, oriunde s-ar afla. Transportăm în toată Ucraina și în Europa, aducem marfă pe mare și cu avionul din Asia și SUA și ne ocupăm de vămuire.',
    bullets: ['Dubă de la 1,2 €/km, camion de la 1,5 €/km în Europa', 'Vehicul dedicat sau grupaj în direcția dvs.', 'Logistician disponibil 24/7', 'Condiții trecute în comandă'],
    faq: [
      {
        q: 'Cum aflu prețul transportului?',
        a: 'Completați formularul sau sunați. Logisticianul verifică ruta, greutatea și volumul, alege vehiculul și vă spune prețul. După ce sunteți de acord, semnăm comanda de transport și rezervăm vehiculul pentru data dorită.',
      },
      {
        q: 'Cum se formează prețul?',
        a: 'La bază sunt distanța și tipul vehiculului. Contează și greutatea, volumul, particularitățile mărfii (fragilă, agabaritică), numărul punctelor de încărcare, hamalii și cererea de pe rută: o cursă fără marfă la retur costă mai mult.',
      },
      {
        q: 'Cum transport mai ieftin?',
        a: 'Dacă marfa ocupă doar o parte din vehicul, grupajul este mai avantajos: plătiți numai locul ocupat. În schimb, vă adaptați la programul cursei principale.',
      },
      {
        q: 'Cine răspunde de marfă pe drum?',
        a: 'Transportatorul răspunde de marfă conform comenzii. La încărcare, șoferul verifică starea și fixarea ei. La cursele internaționale se aplică asigurarea CMR, iar asigurarea extinsă este disponibilă la cerere.',
      },
      {
        q: 'Cum plătesc transportul?',
        a: 'Modalitatea de plată este stabilită în comanda de transport. Plata integrală se face înainte de începerea descărcării. Managerul poate cere un avans pentru rezervarea vehiculului.',
      },
      {
        q: 'Pot comanda și hamali?',
        a: 'Da. Asigurăm hamali pentru încărcare și descărcare, iar la mutări și demontarea mobilei și ambalarea.',
      },
      {
        q: 'Pot călători împreună cu marfa?',
        a: 'Da, dubele și camioanele au de obicei un loc pentru pasager. Menționați acest lucru în cerere, ca să alegem vehiculul potrivit.',
      },
      {
        q: 'Lucrați și în afara Ucrainei?',
        a: 'Da. Transportăm din Ucraina în țările europene și înapoi, în interiorul Europei și aducem marfă din Asia și SUA pe mare și cu avionul.',
      },
    ],
  },

  vehicles: [
    {
      id: 'bus',
      name: 'Dubă de marfă',
      use: 'Mutări, mobilă, electrocasnice, loturi mici',
      specs: [
        { label: 'Sarcină utilă', value: '1–2 t' },
        { label: 'Volum', value: 'până la 20 m³' },
        { label: 'Spațiu, L×l×H', value: 'până la 4,8×2,2×2,2 m' },
        { label: 'Paleți', value: 'până la 8–10' },
      ],
      price: 'de la 1,3 €/km',
    },
    {
      id: 't5',
      name: 'Camion 5 t',
      use: 'Marfă comercială, paleți, mutări de birouri',
      specs: [
        { label: 'Sarcină utilă', value: 'până la 5 t' },
        { label: 'Volum', value: 'până la 36–45 m³' },
        { label: 'Spațiu, L×l×H', value: 'până la 7,2×2,45×2,5 m' },
        { label: 'Paleți', value: 'până la 15–18' },
      ],
      price: 'de la 1,7 €/km',
    },
    {
      id: 't10',
      name: 'Camion 10 t',
      use: 'Materiale de construcții, echipamente, loturi mari',
      specs: [
        { label: 'Sarcină utilă', value: 'până la 10 t' },
        { label: 'Volum', value: 'până la 50 m³' },
        { label: 'Spațiu, L×l×H', value: 'până la 9×2,45×2,7 m' },
        { label: 'Paleți', value: 'până la 22' },
      ],
      price: 'de la 2,1 €/km',
    },
    {
      id: 'fura',
      name: 'Camion cu semiremorcă (prelată)',
      use: 'Încărcături complete în Ucraina și spre Europa',
      specs: [
        { label: 'Sarcină utilă', value: 'până la 22 t' },
        { label: 'Volum', value: '86–92 m³' },
        { label: 'Spațiu, L×l×H', value: '13,6×2,45×2,7 m' },
        { label: 'Paleți', value: 'până la 33–34' },
      ],
      price: 'de la 1,5 €/km',
    },
    {
      id: 'coupler',
      name: 'Camion cu remorcă (tandem)',
      use: 'Marfă ușoară și voluminoasă, unde contează metrii cubi',
      specs: [
        { label: 'Sarcină utilă', value: 'până la 22 t' },
        { label: 'Volum', value: '110–120 m³' },
        { label: 'Spațiu', value: '2 × 7,7 m' },
        { label: 'Paleți', value: 'până la 36–38' },
      ],
      price: 'de la 1,7 €/km',
    },
    {
      id: 'carrier',
      name: 'Platformă auto',
      use: 'Mașini noi și rulate, mai multe într-o cursă',
      specs: [
        { label: 'Capacitate', value: 'până la 8 autoturisme' },
        { label: 'Variante', value: 'autoplatformă, deschisă, închisă' },
        { label: 'De asemenea', value: 'motociclete, mașini avariate' },
      ],
      price: 'de la 0,9 €/km',
    },
    {
      id: 'lowbed',
      name: 'Trailer agabaritic',
      use: 'Utilaje de construcții și agricole, marfă agabaritică',
      specs: [
        { label: 'Sarcină utilă', value: 'până la 400 t' },
        { label: 'Platformă', value: 'joasă, extensibilă' },
        { label: 'Autorizații', value: 'le obținem pentru rută' },
      ],
      price: 'de la 2,1 €/km',
    },
    {
      id: 'manipulator',
      name: 'Camion cu macara',
      use: 'Încărcare fără automacara: blocuri, chioșcuri, echipamente',
      specs: [
        { label: 'Platformă', value: '6–8 m' },
        { label: 'Macara', value: 'de la 3 la 7 t' },
        { label: 'Transport', value: 'până la 10 t' },
      ],
      price: 'de la 2,1 €/km',
    },
    {
      id: 'reefer',
      name: 'Camion frigorific',
      use: 'Alimente, medicamente, flori la temperatura potrivită',
      specs: [
        { label: 'Sarcină utilă', value: 'de la 1,5 la 22 t' },
        { label: 'Temperatură', value: 'de la −20 la +20 °C' },
        { label: 'Paleți', value: 'până la 33' },
      ],
      price: 'de la 1,7 €/km',
    },
    {
      id: 'tipper',
      name: 'Basculantă / camion pentru cereale',
      use: 'Nisip, pietriș, pământ, cereale, îngrășăminte',
      specs: [
        { label: 'Volumul benei', value: '20–60 m³' },
        { label: 'Sarcină utilă', value: 'până la 25–40 t' },
        { label: 'Descărcare', value: 'prin basculare' },
      ],
      price: 'de la 2,1 €/km',
    },
    {
      id: 'tanker',
      name: 'Cisternă',
      use: 'Lichide alimentare și tehnice, ulei, combustibil',
      specs: [
        { label: 'Volum', value: '20–40 m³' },
        { label: 'Tipuri', value: 'alimentară, chimică, combustibil' },
      ],
      price: 'de la 2,1 €/km',
    },
    {
      id: 'crane',
      name: 'Automacara',
      use: 'Ridicarea și montarea sarcinilor grele la fața locului',
      specs: [
        { label: 'Capacitate de ridicare', value: '25–50 t' },
        { label: 'Tarifare', value: 'pe oră, durată minimă' },
      ],
      price: 'la cerere',
    },
  ],

  hubs: [
    {
      slug: 'ukraine',
      meta: {
        title: 'Transport de marfă în Ucraina',
        description:
          'Transport de marfă între orașele din Ucraina: dubă până la 2 t, camioane 5–10 t, camion 22 t, agabaritic. De la 1,3 €/km, vehicul dedicat sau grupaj.',
      },
      h1: 'Transport de marfă în Ucraina',
      lead: 'Transportăm între orice orașe și sate din Ucraina: de la câteva cutii în grupaj până la un camion complet sau marfă agabaritică pe trailer.',
      bullets: ['Dubă, camioane 5–10 t, camion 22 t', 'Vehicul dedicat sau grupaj', 'Hamali la nevoie'],
      sections: [
        {
          title: 'Ce facem',
          items: [
            'Transport între orașe: Kiev, Liov, Odesa, Dnipro, Harkiv, Vinița, Ujhorod și orice altă localitate',
            'Mutări complete de locuințe și birouri',
            'Marfă comercială: paleți, echipamente, materiale de construcții',
            'Grupaj pentru loturi mici',
            'Marfă agabaritică, utilaje, platforme auto, camioane cu macara, automacarale',
            'Camioane frigorifice, basculante și camioane pentru cereale, cisterne',
          ],
        },
        {
          title: 'Cum calculăm prețul',
          text: 'Tariful depinde de tipul vehiculului și de distanță. Suma mai depinde de greutate și volum, de numărul punctelor de încărcare, de nevoia de hamali și de cererea de pe rută. Tarifele „de la” de pe site sunt orientative, iar prețul exact vi-l spune logisticianul după cerere.',
        },
      ],
      faq: [
        {
          q: 'Cât costă transportul în Ucraina?',
          a: 'O dubă dedicată până la 2 t costă de la 1,3 €/km, un camion de 5 t de la 1,7, unul de 10 t de la 2,1, un camion de 22 t de la 1,5 €/km. Prețul exact depinde de marfă și de rută.',
        },
        {
          q: 'Cât de repede poate veni un vehicul?',
          a: 'Depinde de vehiculele disponibile în regiune. Adesea găsim unul pentru aceeași zi sau pentru a doua zi; pentru o dată fixă este mai bine să rezervați din timp.',
        },
        {
          q: 'Livrați și în localități mici și sate?',
          a: 'Da, adresa de încărcare și cea de descărcare pot fi oriunde, cu excepția zonelor cu lupte active.',
        },
        {
          q: 'Poate călători un însoțitor cu marfa?',
          a: 'Da, dubele și camioanele au de obicei un loc pentru însoțitor. Menționați acest lucru în cerere.',
        },
      ],
    },
    {
      slug: 'international',
      meta: {
        title: 'Transport internațional: Ucraina – Europa, Asia, SUA',
        description:
          'Transport din România și Europa în Ucraina și înapoi, curse în Europa, import din Asia și SUA pe mare și cu avionul. Vehicul dedicat, grupaj, containere.',
      },
      h1: 'Transport internațional de marfă',
      lead: 'Transportăm marfă din Ucraina în Europa și înapoi, în interiorul Europei și organizăm livrări din Asia și SUA pe mare sau cu avionul.',
      bullets: ['Ucraina ↔ Europa, curse în UE', 'Import din Asia și SUA: maritim, aerian', 'Documente și vămuire'],
      sections: [
        {
          title: 'Destinații',
          text: 'România, Polonia, Germania, Cehia, Slovacia, Ungaria, Bulgaria, Austria, Slovenia, Croația, Italia, Franța, Spania, Țările de Jos, Belgia, țările baltice și altele. Pentru fiecare rută alegem vehiculul și modul de livrare.',
        },
        {
          title: 'De la ușă la ușă',
          items: [
            'Vehicul ales după greutate, volum și tipul mărfii',
            'Încărcare la adresa expeditorului',
            'CMR și documente de însoțire, vămuire prin comisionar vamal',
            'Livrare până la ușa destinatarului',
          ],
        },
      ],
      faq: [
        {
          q: 'Cum se calculează un transport internațional?',
          a: 'Rutier, pe kilometru sau la preț fix pentru rută: dubă până la 2 t în jur de 1,2 €/km, camion 22 t 1,5 €/km, un palet în grupaj de la 0,4 €/km. Maritim și aerian, pe metru cub sau pe kilogram.',
        },
        {
          q: 'Cine se ocupă de vamă?',
          a: 'Vămuirea se face printr-un comisionar vamal partener. De la dvs. avem nevoie de factură, packing list și celelalte documente ale mărfii.',
        },
        {
          q: 'Pot trimite un lot mic?',
          a: 'Da, orice greutate în grupaj. Din China, în container de grupaj sau cu avionul.',
        },
      ],
    },
  ],

  services: [
    // ——— În Ucraina ———
    {
      slug: 'bus',
      group: 'ukraine',
      meta: {
        title: 'Transport cu duba până la 2 t în Ucraina de la 1,3 €/km',
        description:
          'Dubă de marfă până la 2 t și 20 m³ pentru mutări, mobilă și loturi mici. Vehicul dedicat sau grupaj, puteți călători cu marfa, hamali.',
      },
      card: { icon: 'bus', title: 'Dubă până la 2 t', text: 'Mutări, mobilă, electrocasnice, loturi mici', price: 'de la 1,3 €/km' },
      h1: 'Transport cu duba până la 2 tone',
      lead: 'O dubă de tip Sprinter, Crafter sau Master: încăpătoare, rapidă și avantajoasă pentru loturi mici în toată Ucraina.',
      bullets: ['Până la 2 t și până la 20 m³', 'Puteți călători cu marfa', 'Hamali la nevoie'],
      priceFrom: 'de la 1,3 €/km',
      intro: {
        title: 'O dubă pentru loturi mici',
        paragraphs: [
          'Duba este cea mai căutată variantă pentru marfă până la 2 tone. Merge repede pe șosea, intră ușor în curți și ajunge până la scară, iar cei până la 20 m³ ajung pentru mutarea unui apartament sau pentru un lot de marfă pentru magazin.',
          'Vehiculul vine la adresa dvs., șoferul fixează marfa cu chingi și pleacă direct la destinație, fără transbordare. La nevoie, un însoțitor călătorește în cabină, iar la încărcare vin hamali.',
        ],
      },
      cargo: {
        title: 'Ce transportăm cu duba',
        items: ['Bunuri și mobilă la mutare', 'Electrocasnice', 'Cutii, colete', 'Marfă pe 1–8 paleți', 'Piese de schimb', 'Echipamente pentru magazin sau birou'],
      },
      sections: [
        {
          title: 'Când ajunge o dubă',
          text: 'Duba este potrivită pentru un apartament cu una sau două camere, un birou mic sau un lot de marfă până la 2 tone. Dacă marfa ocupă mai puțin de jumătate din spațiu, vă propunem grupaj, care este mai ieftin.',
        },
        {
          title: 'Ce este inclus',
          items: ['Venirea vehiculului la adresă', 'Chingi pentru fixarea mărfii', 'Loc pentru însoțitor', 'Punct suplimentar de încărcare, la înțelegere'],
        },
      ],
      prices: {
        title: 'Prețuri dubă',
        rows: [
          { label: 'Dubă dedicată până la 2 t', value: 'de la 1,3 €/km' },
          { label: 'Bunuri și mobilă (mutare)', value: 'de la 1,3 €/km' },
          { label: 'Grupaj', value: 'de la 0,4 €/km' },
          { label: 'Hamal', value: 'de la 6 €/oră', note: 'minimum 2 ore' },
        ],
        note: 'Tarifele sunt orientative. Prețul exact vi-l spune logisticianul după cerere.',
      },
      vehicles: ['bus', 't5'],
      faq: [
        {
          q: 'Cât încape într-o dubă?',
          a: 'Un spațiu de până la 20 m³ înseamnă aproximativ conținutul unei garsoniere: dulap, canapea, pat, frigider, mașină de spălat și 15–20 de cutii.',
        },
        {
          q: 'Pot călători împreună cu marfa?',
          a: 'Da, în cabină sunt de obicei unul sau două locuri pentru pasageri. Menționați acest lucru în cerere.',
        },
        {
          q: 'Ajută șoferul la încărcare?',
          a: 'Șoferul fixează marfa în vehicul. Pentru cărat este mai bine să comandați hamali: îi organizăm la încărcare și la descărcare.',
        },
      ],
    },
    {
      slug: 'trucks',
      group: 'ukraine',
      meta: {
        title: 'Transport cu camion de 5 și 10 t în Ucraina de la 1,7 €/km',
        description:
          'Camioane de 5 t și 10 t pentru marfă comercială, paleți, echipamente și materiale de construcții. Prelată, izoterm, lift hidraulic. De la 1,7 €/km.',
      },
      card: { icon: 'truck', title: 'Camioane 5–10 t', text: 'Marfă comercială, paleți, echipamente', price: 'de la 1,7 €/km' },
      h1: 'Transport cu camion de 5 și 10 tone',
      lead: 'Camioane medii pentru firme: loturi de marfă, paleți, echipamente, materiale de construcții. Alegem caroseria după marfă și modul de încărcare.',
      bullets: ['Până la 10 t și până la 50 m³', 'Prelată, izoterm, lift hidraulic', 'Încărcare pe sus, lateral, prin spate'],
      priceFrom: 'de la 1,7 €/km',
      intro: {
        title: 'Camioane pentru firme',
        paragraphs: [
          'Camioanele de 5 și 10 tone acoperă majoritatea nevoilor unei firme: aprovizionarea depozitului, livrarea la clienți, transportul de echipamente și materiale de construcții. Ca preț și capacitate, se situează între dubă și camionul cu semiremorcă.',
          'Alegem caroseria după marfă: prelată, când se încarcă lateral sau pe sus; furgon închis, pentru marfa sensibilă la praf; izoterm sau frigorific, pentru alimente; lift hidraulic, când la fața locului nu există stivuitor.',
        ],
      },
      cargo: {
        title: 'Ce transportăm',
        items: ['Marfă paletizată', 'Materiale de construcții', 'Echipamente și mașini-unelte', 'Generatoare', 'Cabluri și laminate metalice', 'Mobilă și electrocasnice în loturi', 'Marfă în cutii, saci, big bag', 'Produse agricole'],
      },
      sections: [
        {
          title: 'Tipuri de caroserie',
          items: ['Prelată: versatilă, se deschide complet', 'Furgon metalic închis', 'Izoterm și frigorific pentru alimente', 'Lift hidraulic pentru încărcare fără stivuitor'],
        },
        {
          title: 'Pentru firme',
          text: 'Preluăm livrări regulate la depozite și magazine, transportul de la producător la client, mutări de birouri și depozite. Condițiile și modul de plată sunt trecute în contract.',
        },
      ],
      prices: {
        title: 'Prețuri camioane',
        rows: [
          { label: 'Camion până la 5 t', value: 'de la 1,7 €/km' },
          { label: 'Camion până la 10 t', value: 'de la 2,1 €/km' },
          { label: 'Grupaj', value: 'la înțelegere' },
        ],
        note: 'Tarifele sunt orientative. Prețul depinde de greutate, volum, tipul caroseriei și rută.',
      },
      vehicles: ['t5', 't10'],
      faq: [
        {
          q: 'Ce camion îmi trebuie: de 5 sau de 10 tone?',
          a: 'Orientați-vă după greutate și numărul de paleți: până la 15–18 paleți și 5 t, camionul de 5 tone; până la 22 de paleți și 10 t, cel de 10 tone. Logisticianul vă sfătuiește după datele mărfii.',
        },
        {
          q: 'Aveți camioane cu lift hidraulic?',
          a: 'Da, dacă la fața locului nu există stivuitor, găsim un camion cu lift. Menționați acest lucru în cerere.',
        },
        {
          q: 'Puteți transporta alimente?',
          a: 'Da, pentru alimente alegem un vehicul izoterm sau frigorific, cu temperatura potrivită.',
        },
      ],
    },
    {
      slug: 'fura',
      group: 'ukraine',
      meta: {
        title: 'Transport cu camion de 22 t în Ucraina de la 1,5 €/km',
        description:
          'Camion cu semiremorcă 22 t, 86–92 m³, 33 de paleți, plus tandem până la 120 m³. Încărcături complete în Ucraina și spre Europa. De la 1,5 €/km.',
      },
      card: { icon: 'trailer', title: 'Camion 22 t și tandem', text: 'Încărcături complete, până la 34 de paleți', price: 'de la 1,5 €/km' },
      h1: 'Transport cu camion de 22 de tone',
      lead: 'Semiremorci cu prelată și tandemuri pentru loturi mari: până la 22 de tone, până la 34 de paleți sau până la 120 m³ de marfă ușoară și voluminoasă.',
      bullets: ['Până la 22 t, 86–120 m³', 'Până la 33–38 de paleți', 'Prelata se deschide complet'],
      priceFrom: 'de la 1,5 €/km',
      intro: {
        title: 'O încărcătură completă într-un singur vehicul',
        paragraphs: [
          'Camionul cu semiremorcă este cel mai ieftin mod de a transporta un lot mare: calculat pe tonă sau pe palet, plătiți mai puțin decât la un camion mai mic.',
          'Mergem cu camioane în toată Ucraina și în țările europene. Pentru marfă ușoară, dar voluminoasă, oferim tandemuri până la 120 m³, iar pentru alimente, camioane frigorifice.',
        ],
      },
      cargo: {
        title: 'Ce transportăm cu camionul',
        items: ['Marfă paletizată', 'Materiale de construcții', 'Structuri metalice', 'Ambalaje', 'Mobilă', 'Cereale în big bag', 'Alimente (frigorific)', 'Marfă ușoară și voluminoasă (tandem)'],
      },
      sections: [
        {
          title: 'Semiremorcă sau tandem',
          text: 'O semiremorcă standard are 13,6 m lungime și 86–92 m³. Dacă marfa este ușoară, dar voluminoasă, tandemul este mai avantajos: două spații de câte 7,7 m dau până la 120 m³.',
        },
        {
          title: 'Moduri de încărcare',
          items: ['Prin spate, de la rampă', 'Lateral, cu prelata deschisă', 'Pe sus, fără stâlpi și traverse', 'Mai multe puncte de încărcare sau descărcare'],
        },
      ],
      prices: {
        title: 'Prețuri camion 22 t',
        rows: [
          { label: 'Camion 22 t (prelată)', value: 'de la 1,5 €/km' },
          { label: 'Tandem până la 120 m³', value: 'de la 1,7 €/km' },
          { label: 'Camion în Europa', value: 'de la 1,5 €/km' },
        ],
        note: 'Tarifele sunt orientative. Prețul depinde de rută, de sezon și de marfa la retur.',
      },
      vehicles: ['fura', 'coupler'],
      faq: [
        {
          q: 'Câți paleți încap într-un camion?',
          a: 'Într-o semiremorcă standard de 13,6 m încap 33–34 de europaleți, iar într-un tandem până la 36–38.',
        },
        {
          q: 'Pot încărca într-un loc și descărca în mai multe?',
          a: 'Da, ruta cu mai multe opriri o stabilim dinainte și o includem în preț.',
        },
        {
          q: 'Mergeți cu camionul și în străinătate?',
          a: 'Da, mergem în țările europene și înapoi. Tariful orientativ este de 1,5 €/km.',
        },
      ],
    },
    {
      slug: 'negabaryt',
      group: 'ukraine',
      meta: {
        title: 'Transport agabaritic cu trailer de la 2,1 €/km',
        description:
          'Marfă agabaritică și grea până la 400 t: utilaje de construcții și agricole, echipamente, construcții modulare. Trailere, platforme, autorizații și planul rutei.',
      },
      card: { icon: 'oversized', title: 'Transport agabaritic', text: 'Utilaje și echipamente până la 400 t', price: 'de la 2,1 €/km' },
      h1: 'Transport agabaritic',
      lead: 'Transportăm pe trailere și platforme ce nu încape într-un vehicul obișnuit: utilaje, echipamente, structuri, pale de turbine eoliene și transformatoare. În Ucraina și în străinătate. Obținem autorizațiile și planificăm ruta.',
      bullets: ['Până la 400 t', 'Trailere joase și extensibile', 'Autorizații și rută pentru marfa dvs.', 'În Ucraina și în străinătate'],
      priceFrom: 'de la 2,1 €/km',
      cargo: {
        title: 'Ce transportăm',
        items: ['Excavatoare, încărcătoare, buldozere', 'Tractoare și combine', 'Utilaje de drumuri', 'Echipamente și linii industriale', 'Structuri metalice, rezervoare', 'Chioșcuri, containere, construcții modulare', 'Elemente din beton, plăci', 'Pale de turbine eoliene', 'Transformatoare și echipamente energetice'],
      },
      sections: [
        {
          title: 'Cum decurge',
          items: [
            'Primim dimensiunile, greutatea și fotografiile mărfii',
            'Alegem trailerul sau platforma',
            'Planificăm ruta ținând cont de poduri, linii electrice și restricții',
            'Obținem autorizațiile pentru transport agabaritic',
            'La nevoie, organizăm însoțirea și o macara pentru încărcare',
          ],
        },
      ],
      prices: {
        title: 'Prețuri transport agabaritic',
        rows: [
          { label: 'Trailer în Ucraina', value: 'de la 2,1 €/km' },
          { label: 'Autorizații și însoțire', value: 'se calculează separat' },
        ],
        note: 'Calculăm fiecare transport separat: prețul depinde de dimensiuni, greutate și rută.',
      },
      vehicles: ['lowbed', 'manipulator', 'crane'],
      faq: [
        {
          q: 'Ce înseamnă marfă agabaritică?',
          a: 'Marfa mai lată de 2,6 m, mai înaltă de 4 m împreună cu vehiculul, mai lungă de 22 m sau mai grea decât sarcina admisă pe osie. Pentru ea sunt necesare autorizații și o rută aprobată.',
        },
        {
          q: 'Cât durează autorizațiile?',
          a: 'Depinde de dimensiuni și de rută. De aceea, pentru marfă agabaritică este bine să ne contactați din timp.',
        },
        {
          q: 'Puteți aduce utilaje din Europa?',
          a: 'Da, mergem cu trailere din Polonia, Germania și alte țări UE în Ucraina.',
        },
      ],
    },
    {
      slug: 'avtovoz',
      group: 'ukraine',
      meta: {
        title: 'Transport auto pe platformă: Ucraina și Europa',
        description:
          'Transport de mașini pe platformă și autoplatformă în Ucraina și din Europa: autoturisme, motociclete, mașini electrice, mașini avariate. Platforme deschise și închise.',
      },
      card: { icon: 'car', title: 'Transport auto', text: 'Mașini în Ucraina și din Europa', price: 'de la 0,9 €/km' },
      h1: 'Transport de mașini pe platformă',
      lead: 'Ducem o singură mașină pe autoplatformă sau mai multe pe un transportor auto: în Ucraina, din Europa în Ucraina și înapoi.',
      bullets: ['Autoplatformă pentru 1–2 mașini, transportor până la 8', 'Platforme deschise și închise', 'Mașini avariate și nefuncționale'],
      priceFrom: 'de la 0,9 €/km',
      cargo: {
        title: 'Ce transportăm',
        items: ['Autoturisme', 'SUV-uri și microbuze', 'Mașini electrice', 'Motociclete și ATV-uri', 'Mașini avariate', 'Mașini noi de la dealer'],
      },
      sections: [
        {
          title: 'Variante',
          items: ['Autoplatformă pentru una sau două mașini: rapid, fără să așteptați încărcarea completă', 'Transportor pentru până la 8 mașini: mai ieftin pe mașină', 'Platformă închisă pentru mașini scumpe și de epocă'],
        },
        {
          title: 'Din Europa',
          text: 'Aducem mașini din Lituania, Polonia, Germania și alte țări: de la licitație, de la dealer sau de la un vânzător particular. Vă ajutăm cu documentele pentru trecerea frontierei.',
        },
      ],
      prices: {
        title: 'Prețuri transport auto',
        rows: [
          { label: 'În Ucraina', value: 'de la 0,9 €/km' },
          { label: 'Din Lituania în Ucraina', value: 'de la 850 €' },
        ],
        note: 'Prețul depinde de model, greutate, rută și numărul de mașini.',
      },
      vehicles: ['carrier'],
      faq: [
        {
          q: 'Puteți transporta o mașină care nu merge?',
          a: 'Da, o încărcăm cu troliul. Descrieți starea mașinii în cerere.',
        },
        {
          q: 'Mașina este asigurată pe drum?',
          a: 'Transportatorul răspunde de mașină conform contractului. O asigurare suplimentară este disponibilă la cerere.',
        },
      ],
    },
    {
      slug: 'manipulator',
      group: 'ukraine',
      meta: {
        title: 'Camion cu macara în Kiev și în toată Ucraina',
        description:
          'Camion cu platformă de 6–8 m și macara până la 7 t: încărcarea și livrarea de blocuri, chioșcuri, echipamente și materiale, fără automacara separată.',
      },
      card: { icon: 'manipulator', title: 'Camion cu macara', text: 'Încarcă singur și livrează', price: 'de la 2,1 €/km' },
      h1: 'Camion cu macara',
      lead: 'Un camion cu macara proprie încarcă, transportă și descarcă singur marfa, acolo unde nu există stivuitor sau automacara.',
      bullets: ['Platformă de 6–8 m', 'Macara de la 3 la 7 t', 'Kiev, regiunea și toată Ucraina'],
      priceFrom: 'de la 2,1 €/km',
      cargo: {
        title: 'Ce transportăm',
        items: ['Materiale de construcții pe paleți', 'Tuburi, blocuri și plăci din beton', 'Chioșcuri, barăci de șantier', 'Generatoare, echipamente', 'Containere', 'Seifuri și obiecte grele'],
      },
      sections: [
        {
          title: 'De ce un camion cu macara',
          text: 'Nu trebuie să comandați separat macara și camion: un singur vehicul face totul. Pe șantierele mici, asta economisește timp și bani.',
        },
      ],
      prices: {
        title: 'Prețuri',
        rows: [
          { label: 'Camion cu macara (transport)', value: 'de la 2,1 €/km' },
          { label: 'Lucru în oraș', value: 'pe oră, la cerere' },
        ],
        note: 'Prețul depinde de capacitatea macaralei, de timpul de lucru și de distanță.',
      },
      vehicles: ['manipulator', 'crane'],
      faq: [
        {
          q: 'Cât ridică macaraua?',
          a: 'Depinde de macara și de deschiderea brațului: lângă camion până la 7 t, cu brațul întins mult mai puțin. Spuneți-ne greutatea și distanța de la camion până la locul de așezare, iar noi alegem vehiculul potrivit.',
        },
      ],
    },
    {
      slug: 'avtokran',
      group: 'ukraine',
      meta: {
        title: 'Închiriere automacara 25–50 t în Kiev și regiune',
        description:
          'Automacara pentru montaj, încărcare și ridicarea sarcinilor grele. Capacitate 25–50 t, tarif pe oră, se poate combina cu un trailer pentru transport.',
      },
      card: { icon: 'crane', title: 'Automacara', text: 'Ridicare și montaj până la 50 t', price: 'la cerere' },
      h1: 'Închiriere automacara',
      lead: 'Automacara de 25–50 de tone pentru încărcare, descărcare și montaj. O putem combina cu un trailer sau un camion pentru transport.',
      bullets: ['25–50 t', 'Tarif pe oră', 'Împreună cu transportul'],
      cargo: {
        title: 'Pentru ce se folosește',
        items: ['Încărcarea utilajelor pe trailer', 'Montarea structurilor metalice', 'Amplasarea echipamentelor', 'Descărcarea materialelor de construcții', 'Montarea construcțiilor modulare'],
      },
      sections: [
        {
          title: 'Ce ne trebuie pentru ofertă',
          items: ['Greutatea și dimensiunile sarcinii', 'Distanța de la macara la locul de montaj', 'Adresa și condițiile de acces', 'Timpul de lucru estimat'],
        },
      ],
      vehicles: ['crane', 'lowbed'],
      faq: [
        {
          q: 'Cum se tarifează automacaraua?',
          a: 'Pe oră, cu o durată minimă. Deplasarea la un șantier din afara orașului se calculează separat.',
        },
      ],
    },
    {
      slug: 'pereizd',
      group: 'ukraine',
      meta: {
        title: 'Mutări de locuințe și birouri în Ucraina și Europa',
        description:
          'Mutări complete: dubă 15–20 m³, hamali de la 6 €/oră, ambalare, mutare în alt oraș sau în altă țară. Vehicul dedicat de la 1,3 €/km.',
      },
      card: { icon: 'moving', title: 'Mutări', text: 'Locuință, birou, alt oraș sau altă țară', price: 'de la 1,3 €/km' },
      h1: 'Mutări de locuințe și birouri',
      lead: 'Ducem bunuri, mobilă și electrocasnice în alt oraș sau în altă țară. La cerere: hamali, ambalare și demontarea mobilei.',
      bullets: ['Vehicul dedicat de la 1,3 €/km', 'Hamali de la 6 €/oră', 'În Ucraina și în Europa'],
      priceFrom: 'de la 1,3 €/km',
      intro: {
        title: 'O mutare fără bătăi de cap',
        paragraphs: [
          'O mutare în alt oraș înseamnă mai mult decât un vehicul. Mobila trebuie demontată, bunurile ambalate, totul scos cu grijă și dus la fel de atent în noul loc. Preluăm cât doriți: de la un simplu vehicul până la mutarea completă.',
          'Alegem vehiculul după cantitate: pentru o garsonieră ajunge o dubă de 15–20 m³, pentru mai mult este nevoie de un camion. Puteți călători cu bunurile sau ne puteți lăsa totul nouă.',
        ],
      },
      cargo: {
        title: 'Ce mutăm',
        items: ['Mobilă', 'Electrocasnice', 'Bunuri personale în cutii', 'Mobilier și tehnică de birou', 'Documente și arhive', 'Plante de cameră'],
      },
      sections: [
        {
          title: 'Mutare completă',
          items: ['Vehicul ales după cantitate', 'Hamali la încărcare și descărcare', 'Demontarea și montarea mobilei', 'Materiale de ambalare', 'Urcarea la etaj'],
        },
        {
          title: 'Mutare în străinătate',
          text: 'Ducem bunuri în Polonia, Germania, Cehia, Slovenia și alte țări europene și vă ajutăm cu documentele pentru frontieră. Prețul se calculează individual: depinde de țară, de volum și de variantă, vehicul dedicat sau grupaj.',
        },
      ],
      prices: {
        title: 'Prețuri mutări',
        rows: [
          { label: 'Vehicul dedicat 15–20 m³', value: 'de la 1,3 €/km' },
          { label: 'Grupaj', value: 'de la 0,4 €/km' },
          { label: 'Hamal', value: 'de la 6 €/oră', note: 'minimum 2 ore' },
          { label: 'Mutare în Europa', value: 'de la 0,3 €/km' },
        ],
        note: 'Tarifele sunt orientative. Prețul exact vi-l spunem după ce aflăm volumul.',
      },
      vehicles: ['bus', 't5'],
      faq: [
        {
          q: 'Cum aflu ce vehicul îmi trebuie?',
          a: 'Enumerați obiectele mari (dulapuri, canapea, electrocasnice) și numărul aproximativ de cutii sau trimiteți fotografii pe messenger. Logisticianul alege vehiculul potrivit.',
        },
        {
          q: 'Mă pot muta mai ieftin?',
          a: 'Da, în grupaj: plătiți doar spațiul ocupat de bunurile dvs. Termenul depinde atunci de cursa principală.',
        },
        {
          q: 'Pot transporta și un animal de companie?',
          a: 'Discutați cu logisticianul: în unele vehicule este posibil, împreună cu un însoțitor.',
        },
      ],
    },
    {
      slug: 'zbirni',
      group: 'ukraine',
      meta: {
        title: 'Grupaj în Ucraina și spre Europa',
        description:
          'Grupaj pentru loturi mici: plătiți doar spațiul ocupat. În Ucraina de la 0,4 €/km, spre Europa de la 0,4 €/km pe palet.',
      },
      card: { icon: 'groupage', title: 'Grupaj', text: 'Plătiți doar spațiul ocupat', price: 'de la 0,4 €/km' },
      h1: 'Transport în regim de grupaj',
      lead: 'Un lot mic nu are nevoie de un vehicul întreg. Adăugăm marfa dvs. la o cursă în aceeași direcție și plătiți doar spațiul pe care îl ocupă.',
      bullets: ['Fără greutate minimă', 'În Ucraina și spre Europa', 'Mai ieftin decât un vehicul dedicat'],
      priceFrom: 'de la 0,4 €/km',
      sections: [
        {
          title: 'Pentru cine este potrivit',
          items: ['Câțiva paleți sau câteva cutii', 'O mutare mică', 'Livrări mici și regulate', 'Când termenul este flexibil'],
        },
        {
          title: 'De ce să țineți cont',
          text: 'Grupajul este mai ieftin, dar data încărcării depinde de cursa principală. Dacă marfa trebuie să ajungă într-o zi anume, este mai bun un vehicul dedicat.',
        },
      ],
      prices: {
        title: 'Prețuri grupaj',
        rows: [
          { label: 'Grupaj în Ucraina', value: 'de la 0,4 €/km' },
          { label: 'Palet până la 300 kg spre Europa', value: 'de la 0,4 €/km' },
        ],
        note: 'Tarifele sunt orientative și depind de rută și de volum.',
      },
      vehicles: ['bus', 'fura'],
      faq: [
        {
          q: 'Cu cât este mai ieftin grupajul?',
          a: 'Depinde de volum și de rută. Cu cât marfa ocupă mai puțin loc, cu atât economisiți mai mult față de un vehicul dedicat.',
        },
      ],
    },
    {
      slug: 'palety',
      group: 'ukraine',
      meta: {
        title: 'Transport paleți în Ucraina: de la 1 la 34 de paleți',
        description:
          'Transport de marfă paletizată: dubă până la 8–10 paleți, camioane până la 22, semiremorcă până la 34. Prelată, izoterm, lift hidraulic, încărcare laterală.',
      },
      card: { icon: 'pallet', title: 'Paleți', text: 'De la 1 la 34 de paleți pe cursă', price: 'de la 1,3 €/km' },
      h1: 'Transport de paleți',
      lead: 'De la un palet în grupaj până la un camion complet cu 34 de paleți. Alegem vehiculul după numărul de paleți, greutate și modul de încărcare.',
      bullets: ['1–34 de paleți', 'Lift hidraulic și prelată deschisă', 'Izoterm pentru alimente'],
      priceFrom: 'de la 1,3 €/km',
      cargo: {
        title: 'Ce transportăm pe paleți',
        items: ['Alimente și băuturi', 'Materiale de construcții', 'Electrocasnice', 'Marfă pentru lanțuri de magazine', 'Materiale electrice, cabluri', 'Materii prime și produse finite'],
      },
      sections: [
        {
          title: 'Câți paleți încap',
          items: ['Dubă: până la 8–10 paleți', 'Camion 5 t: până la 15–18 paleți', 'Camion 10 t: până la 22 de paleți', 'Semiremorcă: până la 33–34 de paleți'],
        },
      ],
      vehicles: ['bus', 't5', 't10', 'fura'],
      faq: [
        {
          q: 'Pot trimite un singur palet?',
          a: 'Da, în grupaj, cu un vehicul care merge în direcția dvs.',
        },
      ],
    },

    {
      slug: 'kyiv',
      group: 'ukraine',
      meta: {
        title: 'Transport de marfă în Kiev: oraș, regiune, Ucraina',
        description:
          'Transport de marfă în Kiev și regiune: dubă de la 8 €/oră, hamali, mutări. Din Kiev în toată Ucraina de la 1,3 €/km. Preluare din orice cartier.',
      },
      card: { icon: 'city', title: 'Transport în Kiev', text: 'Oraș, regiune și curse din Kiev', price: 'de la 8 €/oră' },
      h1: 'Transport de marfă în Kiev',
      lead: 'Transportăm în Kiev, în împrejurimi sau din Kiev în orice oraș din Ucraina. Dubă, camion, hamali: după nevoie.',
      bullets: ['Tarif pe oră în oraș', 'Regiunea Kiev și toată Ucraina', 'Hamali și mutări'],
      priceFrom: 'de la 8 €/oră',
      intro: {
        title: 'Dubă de marfă în Kiev',
        paragraphs: [
          'În oraș calculăm pe oră: comanda minimă este de 2 ore, apoi plătiți timpul efectiv. În afara orașului se aplică un tarif pe kilometru.',
          'Mergem pe ambele maluri ale Niprului și în Brovarî, Irpin, Bucea, Vîșneve, Borîspil și alte localități din regiune. Pentru cursele din Kiev în alte orașe se aplică tarifele obișnuite pentru Ucraina.',
        ],
      },
      cargo: {
        title: 'Ce transportăm în Kiev',
        items: ['Mutări de apartamente și birouri', 'Mobilă și electrocasnice din magazine', 'Materiale de construcții', 'Marfă la depozite și magazine', 'Ridicarea mobilei vechi', 'Echipamente'],
      },
      sections: [
        {
          title: 'Cum economisiți',
          items: [
            'Rezervați din timp, mai ales la sfârșit de lună și în weekend',
            'Indicați dimensiunile și greutatea exacte, ca să nu plătiți un vehicul mai mare decât trebuie',
            'Pregătiți totul înainte de sosirea vehiculului: și timpul de așteptare se plătește',
            'Păstrați ambalajul original la electrocasnice și obiecte sanitare',
          ],
        },
      ],
      prices: {
        title: 'Prețuri în Kiev',
        rows: [
          { label: 'Dubă în oraș', value: 'de la 8 €/oră', note: 'minimum 2 ore' },
          { label: 'Camion 3–5 t în oraș', value: 'de la 13 €/oră', note: 'minimum 2 ore' },
          { label: 'În afara orașului', value: 'de la 0,4 €/km' },
          { label: 'Hamal', value: 'de la 6 €/oră' },
          { label: 'Din Kiev în toată Ucraina', value: 'de la 1,3 €/km' },
        ],
        note: 'Tarifele sunt orientative. Prețul exact vi-l spune logisticianul după cerere.',
      },
      vehicles: ['bus', 't5', 'manipulator'],
      faq: [
        {
          q: 'Cum se calculează o cursă în oraș?',
          a: 'Pe oră: minimum 2 ore, apoi timpul efectiv. Dacă vehiculul iese din oraș, se adaugă un tarif pe kilometru.',
        },
        {
          q: 'Pot comanda un vehicul pentru astăzi?',
          a: 'Adesea da, dacă există unul liber. Ca să fiți sigur de ora dorită, rezervați din timp.',
        },
        {
          q: 'Lucrați și în regiunea Kiev?',
          a: 'Da: Brovarî, Borîspil, Irpin, Bucea, Vîșneve, Obuhiv, Bila Țerkva și alte localități.',
        },
      ],
    },
    {
      slug: 'refrigerator',
      group: 'ukraine',
      meta: {
        title: 'Transport frigorific în Ucraina și spre Europa',
        description:
          'Camioane frigorifice de la 1,5 la 22 t pentru alimente și marfă sensibilă la temperatură. De la −20 la +20 °C. În Ucraina de la 1,7 €/km.',
      },
      card: { icon: 'reefer', title: 'Transport frigorific', text: 'Alimente și marfă sensibilă la temperatură', price: 'de la 1,7 €/km' },
      h1: 'Transport frigorific',
      lead: 'Transportăm alimente, medicamente, flori și altă marfă care are nevoie de temperatură stabilă: în Ucraina și în țările europene.',
      bullets: ['De la 1,5 la 22 t', 'De la −20 la +20 °C', 'Răcit înainte de încărcare'],
      priceFrom: 'de la 1,7 €/km',
      cargo: {
        title: 'Ce transportăm',
        items: ['Carne și pește', 'Produse lactate', 'Fructe și legume', 'Produse congelate', 'Produse de cofetărie', 'Medicamente', 'Flori și plante', 'Băuturi'],
      },
      sections: [
        {
          title: 'Cum menținem temperatura',
          items: [
            'Stabilim temperatura înainte de încărcare și o trecem în comanda de transport',
            'Vehiculul vine deja răcit la temperatura necesară',
            'Temperatura se menține până la descărcare',
          ],
        },
        {
          title: 'Izoterm sau frigorific',
          text: 'Izotermul doar păstrează temperatura, deci este potrivit pentru curse scurte și marfă fără cerințe stricte. Camionul frigorific are agregat de răcire și menține temperatura setată și pe rute lungi.',
        },
      ],
      prices: {
        title: 'Prețuri transport frigorific',
        rows: [
          { label: 'Frigorific până la 5 t', value: 'de la 2,1 €/km' },
          { label: 'Frigorific 22 t', value: 'de la 1,7 €/km' },
        ],
        note: 'Tarifele sunt orientative și depind de temperatură și de rută.',
      },
      vehicles: ['reefer', 't5'],
      faq: [
        {
          q: 'Se pot transporta împreună alimente diferite?',
          a: 'Doar dacă au nevoie de aceeași temperatură și nu își transmit mirosul. Scrieți în cerere ce marfă este.',
        },
        {
          q: 'Sunt necesare documente pentru alimente?',
          a: 'Da, pentru alimente sunt necesare documente de însoțire de la expeditor. La cursele internaționale sunt mai multe, iar logisticianul vă spune care.',
        },
      ],
    },
    {
      slug: 'bulk',
      group: 'ukraine',
      meta: {
        title: 'Transport marfă vrac cu basculanta în Ucraina',
        description:
          'Nisip, pietriș, pământ, cereale, îngrășăminte: basculante și camioane pentru cereale de 20–60 m³ în toată Ucraina. De la 2,1 €/km, încărcături complete.',
      },
      card: { icon: 'bulk', title: 'Marfă vrac', text: 'Basculante și camioane pentru cereale 20–60 m³', price: 'de la 2,1 €/km' },
      h1: 'Transport de marfă vrac',
      lead: 'Basculante și camioane pentru materiale vrac, cereale și îngrășăminte. Încărcături complete la șantier, la siloz sau la depozit.',
      bullets: ['Benă de 20–60 m³', 'Basculante și camioane pentru cereale', 'În toată Ucraina'],
      priceFrom: 'de la 2,1 €/km',
      cargo: {
        title: 'Ce transportăm',
        items: ['Nisip, piatră spartă, criblură, pietriș', 'Pământ și cernoziom', 'Argilă expandată', 'Grâu, porumb, orz', 'Floarea-soarelui, rapiță, soia', 'Îngrășăminte minerale', 'Ciment, sare', 'Turbă, cărbune'],
      },
      sections: [
        {
          title: 'Vehicule',
          items: ['Basculantă: pentru materiale de construcții și pământ', 'Camion pentru cereale: pentru cereale, oleaginoase și îngrășăminte', 'Semiremorcă basculantă: pentru volume mari'],
        },
      ],
      prices: {
        title: 'Prețuri',
        rows: [{ label: 'Basculantă / camion pentru cereale', value: 'de la 2,1 €/km' }],
        note: 'Prețul depinde de volum, de distanță și de numărul de curse.',
      },
      vehicles: ['tipper'],
      faq: [
        {
          q: 'Pot comanda mai multe camioane odată?',
          a: 'Da, pentru volume mari trimitem mai multe camioane la același punct de încărcare. Indicați volumul în cerere.',
        },
      ],
    },
    {
      slug: 'liquid',
      group: 'ukraine',
      meta: {
        title: 'Transport de lichide cu cisterna',
        description:
          'Lichide alimentare și tehnice, ulei, apă, combustibil: cisterne de 20–40 m³ în Ucraina și spre Europa. Cisternă aleasă după marfă.',
      },
      card: { icon: 'liquid', title: 'Lichide', text: 'Cisterne 20–40 m³', price: 'de la 2,1 €/km' },
      h1: 'Transport de lichide',
      lead: 'Alegem cisterna după tipul lichidului, proprietăți și volum: alimentară, chimică sau pentru combustibil. Încărcături complete în Ucraina și spre UE.',
      bullets: ['Cisterne de 20–40 m³', 'Alimentare, chimice, combustibil', 'În Ucraina și spre Europa'],
      priceFrom: 'de la 2,1 €/km',
      cargo: {
        title: 'Ce transportăm',
        items: ['Ulei vegetal', 'Lapte și materii prime lactate', 'Melasă', 'Apă potabilă și tehnică', 'Lichide tehnice', 'Îngrășăminte lichide', 'Combustibil și produse petroliere', 'Bitum'],
      },
      sections: [
        {
          title: 'Tipuri de cisterne',
          items: ['Alimentară: din inox, pentru produse alimentare', 'Chimică: pentru lichide tehnice și îngrășăminte', 'Pentru combustibil: produse petroliere', 'Pentru bitum: încălzită'],
        },
      ],
      prices: {
        title: 'Prețuri',
        rows: [{ label: 'Cisternă', value: 'de la 2,1 €/km' }],
        note: 'Prețul depinde de tipul cisternei, de volum și de rută.',
      },
      vehicles: ['tanker'],
      faq: [
        {
          q: 'Trebuie spălată cisterna?',
          a: 'Pentru produse alimentare, cisterna trebuie să fie curată și pregătită pentru produs. Cerințele de spălare le stabilim dinainte.',
        },
      ],
    },

    // ——— Internațional ———
    {
      slug: 'europe',
      group: 'international',
      meta: {
        title: 'Transport de marfă între Ucraina și Europa',
        description:
          'Transport între Ucraina și România, Polonia, Germania, Cehia, Slovenia și alte țări UE. Dubă de la 1,2 €/km, camion de la 1,5 €/km, grupaj de orice greutate.',
      },
      card: { icon: 'europe', title: 'Europa', text: 'Ucraina ↔ UE și curse în Europa', price: 'de la 1,2 €/km' },
      h1: 'Transport de marfă Ucraina – Europa',
      lead: 'Transportăm marfă din Ucraina în țările UE și înapoi, precum și între țările europene. Cu vehicul dedicat sau în grupaj, orice greutate.',
      bullets: ['Dubă, camion, trailer, platformă auto', 'Grupaj de orice greutate', 'CMR și vămuire'],
      priceFrom: 'de la 1,2 €/km',
      intro: {
        title: 'Transport între Ucraina și UE',
        paragraphs: [
          'Transportăm marfă comercială, bunuri personale, utilaje și mașini din Ucraina în țările europene și înapoi. Vehiculul dedicat este potrivit când contează data, iar grupajul când lotul este mic și vreți să economisiți.',
          'Ne ocupăm de documentele pentru frontieră și de vămuire prin comisionar vamal. Predați marfa la locul de încărcare, iar destinatarul o primește la ușă.',
        ],
      },
      cargo: {
        title: 'Ce transportăm',
        items: ['Marfă comercială', 'Paleți și grupaj', 'Echipamente și utilaje', 'Bunuri personale la mutare', 'Mașini', 'Marfă agabaritică'],
      },
      sections: [
        {
          title: 'Țări',
          text: 'România, Polonia, Germania, Cehia, Slovacia, Ungaria, Austria, Slovenia, Croația, Italia, Franța, Spania, Țările de Jos, Belgia, Lituania, Letonia, Estonia, Bulgaria și altele.',
        },
        {
          title: 'De la ușă la ușă',
          items: ['Vehicul ales pentru marfa dvs.', 'Încărcare la adresa dvs.', 'CMR și documente de însoțire', 'Vămuire prin comisionar vamal', 'Livrare până la ușa destinatarului'],
        },
      ],
      prices: {
        title: 'Prețuri orientative',
        rows: [
          { label: 'Dubă până la 2 t', value: 'de la 1,2 €/km' },
          { label: 'Camion 22 t', value: 'de la 1,5 €/km' },
          { label: 'Palet până la 300 kg (grupaj)', value: 'de la 0,4 €/km' },
          { label: 'Ucraina – Polonia, camion', value: 'de la 1.000 €' },
          { label: 'Ucraina – Germania, camion', value: 'de la 2.000 €' },
        ],
        note: 'Prețurile sunt orientative: depind de volum, rută, sezon și de marfa la retur.',
      },
      vehicles: ['bus', 'fura', 'carrier', 'lowbed'],
      faq: [
        {
          q: 'Ce documente sunt necesare?',
          a: 'Pentru marfă comercială: factură, packing list și documentele mărfii, iar CMR-ul îl întocmim noi. Pentru bunuri personale lista este mai scurtă, iar logisticianul vă îndrumă.',
        },
        {
          q: 'Cât durează livrarea în Europa?',
          a: 'Depinde de țară și de așteptarea la frontieră. Logisticianul vă spune durata estimată pentru ruta dvs.',
        },
        {
          q: 'Transportați în Europa fără să treceți prin Ucraina?',
          a: 'Da, organizăm transport între țările UE.',
        },
      ],
    },
    {
      slug: 'china',
      group: 'international',
      meta: {
        title: 'Transport din China în Ucraina, maritim și aerian',
        description:
          'Livrare din China de la ușă la ușă: pe mare de la 55 de zile, cu avionul de la 14 zile. Containere complete și de grupaj, vămuire, livrare la adresă.',
      },
      card: { icon: 'china', title: 'Transport din China', text: 'Maritim și aerian, de la ușă la ușă', price: 'la cerere' },
      h1: 'Transport din China',
      lead: 'Preluăm marfa de la furnizorul din China, o aducem pe mare sau cu avionul prin Europa, facem vămuirea și o livrăm la depozitul dvs.',
      bullets: ['Orice greutate', 'Maritim de la 55 de zile, aerian de la 14', 'Vămuire și livrare până la ușă'],
      priceFrom: 'la cerere',
      intro: {
        title: 'Import din China de la ușă la ușă',
        paragraphs: [
          'China este principala sursă de marfă pentru marketplace-uri, magazine și producători. Organizăm tot lanțul: de la depozitul furnizorului din China până la depozitul dvs. din Ucraina.',
          'Alegerea depinde de urgență și de buget. Pe mare este mai ieftin, dar mai lent, cu avionul este rapid, dar mai scump. Calculăm ambele variante și vă spunem care este mai avantajoasă pentru marfa dvs.',
        ],
      },
      cargo: {
        title: 'Ce se aduce din China',
        items: ['Echipamente și mașini-unelte', 'Electronice', 'Materiale de construcții', 'Accesorii și piese auto', 'Mobilă și feronerie', 'Electrocasnice', 'Marfă pentru marketplace-uri'],
      },
      sections: [
        {
          title: 'Variante de transport',
          items: [
            'Maritim: cel mai ieftin, de la 55–60 de zile prin porturile europene (Gdańsk, Gdynia, Constanța), apoi rutier până în Ucraina',
            'Aerian: de la 14 zile până la Kiev, pentru marfă urgentă și valoroasă, de câteva ori mai scump decât pe mare',
            'Container complet (FCL) de 20’ sau 40’: plătiți tot containerul',
            'Container de grupaj (LCL): marfa dvs. călătorește cu a altora, plătiți metrii cubi ocupați',
          ],
        },
        {
          title: 'Cum decurge',
          items: [
            'Ne trimiteți greutatea, volumul, tipul mărfii, valoarea facturii și modul de transport dorit',
            'Stabilim ruta, termenul și prețul',
            'Preluăm marfa de la furnizor, o verificăm și, la nevoie, o consolidăm într-un depozit din China',
            'O expediem pe mare sau cu avionul',
            'Vămuire în Ucraina: declarație, coduri vamale, plata taxelor',
            'Livrăm la depozitul sau la adresa dvs., iar plata integrală se face înainte de descărcare',
          ],
        },
      ],
      prices: {
        title: 'De ce depinde prețul',
        rows: [
          { label: 'Greutate și volum', value: 'kg sau m³' },
          { label: 'Mod de transport', value: 'maritim / aerian' },
          { label: 'Tipul mărfii și taxe', value: 'după codul vamal' },
          { label: 'Asigurare și ambalare', value: 'la cerere' },
        ],
        note: 'Fixăm prețul după ce calculăm ruta pentru marfa dvs.',
      },
      vehicles: ['fura', 'bus'],
      faq: [
        {
          q: 'Care este lotul minim?',
          a: 'Orice greutate, în grupaj. Pentru loturi mari este mai avantajos un container complet.',
        },
        {
          q: 'Pe mare sau cu avionul?',
          a: 'Pe mare, pentru achiziții planificate și marfă grea: ieftin, dar de la 55 de zile. Cu avionul, când aveți nevoie repede de marfă sau când este scumpă și ușoară.',
        },
        {
          q: 'Ajutați cu vămuirea?',
          a: 'Da, vămuirea se face prin comisionar vamal: declarație, încadrarea mărfii, calculul și plata taxelor.',
        },
        {
          q: 'Transportați pe calea ferată?',
          a: 'Nu, nu oferim transport feroviar. Doar maritim, aerian și rutier.',
        },
      ],
    },
    {
      slug: 'sea',
      group: 'international',
      meta: {
        title: 'Transport maritim în containere: FCL și LCL',
        description:
          'Transport maritim în containere de 20’ și 40’ și în grupaj prin porturile europene, cu livrare mai departe în Ucraina. Vămuire de la ușă la ușă.',
      },
      card: { icon: 'sea', title: 'Transport maritim', text: 'Containere FCL și LCL', price: 'pe m³' },
      h1: 'Transport maritim în containere',
      lead: 'Loturi mari pe mare, în containere sau în grupaj, prin porturile europene, apoi rutier până la depozitul dvs.',
      bullets: ['Containere 20’, 40’, 40’ HC', 'Grupaj de la 1 m³', 'Din port la depozit, de la ușă la ușă'],
      cargo: {
        title: 'Ce se transportă pe mare',
        items: ['Loturi mari de marfă', 'Materii prime', 'Echipamente și mașini-unelte', 'Marfă agabaritică în containere open top', 'Alimente în containere frigorifice'],
      },
      sections: [
        {
          title: 'FCL sau LCL',
          items: [
            'FCL (full container load): tot containerul este al dvs., avantajos de la 15–20 m³',
            'LCL (less than container load): plătiți metrii cubi sau tonele dvs., restul este ocupat de marfa altor clienți',
          ],
        },
        {
          title: 'Tipuri de containere',
          items: ['20’: până la ~28 t, ~33 m³', '40’: până la ~27 t, ~67 m³', '40’ High Cube: ~76 m³', 'Open Top pentru marfă agabaritică, frigorifice pentru alimente'],
        },
      ],
      vehicles: ['fura'],
      faq: [
        {
          q: 'Cât durează transportul maritim?',
          a: 'Din China, de la 55–60 de zile până în Ucraina, inclusiv livrarea din portul european. Durata exactă depinde de portul de încărcare și de programul navelor.',
        },
        {
          q: 'Prin ce porturi lucrați?',
          a: 'Cel mai des prin Gdańsk, Gdynia și Constanța, apoi marfa merge rutier în Ucraina.',
        },
      ],
    },
    {
      slug: 'air',
      group: 'international',
      meta: {
        title: 'Transport aerian de marfă în Ucraina',
        description:
          'Transport aerian prin hub-uri europene, cu livrare rutieră în Ucraina. De la 14 zile din China, pentru marfă urgentă și valoroasă. Preț pe kg.',
      },
      card: { icon: 'air', title: 'Transport aerian', text: 'Marfă urgentă și valoroasă', price: 'pe kg' },
      h1: 'Transport aerian',
      lead: 'Când aveți nevoie repede de marfă. Cu avionul până la aeroporturile europene, apoi rutier până la frontieră, prin vamă și până la ușa dvs.',
      bullets: ['De la 14 zile din China', 'Preț pe kilogram', 'Vămuire'],
      cargo: {
        title: 'Ce se transportă cu avionul',
        items: ['Electronice', 'Piese de schimb', 'Mostre', 'Produse medicale', 'Îmbrăcăminte și accesorii', 'Componente urgente'],
      },
      sections: [
        {
          title: 'Când alegeți avionul',
          text: 'Transportul aerian costă de câteva ori mai mult decât cel maritim, dar este mult mai rapid. Este potrivit pentru marfă ușoară, valoroasă și urgentă, când o întârziere v-ar costa mai mult decât livrarea.',
        },
        {
          title: 'Cum se calculează greutatea',
          text: 'Prețul se calculează după cea mai mare dintre două greutăți: cea reală sau cea volumetrică (volumul mărfii transformat în kilograme). De aceea, cutiile ușoare, dar mari, costă mai mult.',
        },
      ],
      vehicles: ['bus'],
      faq: [
        {
          q: 'Ce nu se poate trimite cu avionul?',
          a: 'Pentru mărfurile periculoase, unele baterii și lichide se aplică reguli speciale sau nu sunt acceptate. Scrieți în cerere ce marfă este.',
        },
      ],
    },
    {
      slug: 'poland',
      group: 'international',
      meta: {
        title: 'Transport Ucraina – Polonia și Polonia – Ucraina',
        description:
          'Transport de marfă în și din Polonia: Varșovia, Wrocław, Poznań, Gdańsk, Lublin. Camion de la 1.000 €, dubă de la 400 €, grupaj de orice greutate.',
      },
      card: { icon: 'flag', title: 'Polonia', text: 'Cea mai cerută rută', price: 'de la 400 €' },
      h1: 'Transport de marfă Ucraina – Polonia',
      lead: 'Transportăm în și din Polonia în fiecare săptămână: cu duba, cu camionul sau în grupaj. Varșovia, Wrocław, Poznań, Cracovia, Gdańsk, Lublin și alte orașe.',
      bullets: ['Dubă de la 400 €, camion de la 1.000 €', 'Grupaj de orice greutate', 'CMR și vamă'],
      priceFrom: 'de la 400 €',
      cargo: {
        title: 'Ce transportăm',
        items: ['Marfă paletizată', 'Echipamente', 'Mobilă', 'Materiale de construcții', 'Bunuri personale', 'Mașini și utilaje'],
      },
      sections: [
        {
          title: 'Orașe',
          text: 'Varșovia, Cracovia, Wrocław, Poznań, Łódź, Gdańsk, Gdynia, Szczecin, Lublin, Rzeszów, Chełm, Katowice și orice altă adresă din Polonia.',
        },
        {
          title: 'Prin porturile poloneze',
          text: 'Gdańsk și Gdynia sunt principalele porți pentru containerele din China. Preluăm containerul din port și ducem marfa rutier în Ucraina.',
        },
      ],
      prices: {
        title: 'Prețuri orientative',
        rows: [
          { label: 'Dubă până la 2 t', value: 'de la 400 €' },
          { label: 'Camion 22 t', value: 'de la 1.000 €' },
          { label: 'Grupaj', value: 'de la 0,4 €/km pe palet' },
        ],
        note: 'Prețul depinde de oraș, de volum și de marfa la retur.',
      },
      vehicles: ['bus', 'fura'],
      faq: [
        {
          q: 'Cât durează livrarea în Polonia?',
          a: 'Depinde de oraș și de așteptarea la frontieră. Logisticianul vă spune durata estimată pentru ruta dvs.',
        },
      ],
    },
    {
      slug: 'customs',
      group: 'international',
      meta: {
        title: 'Vămuire și depozitare la frontiera poloneză',
        description: 'Vămuire la import și export, T1, EUR.1, TIR, depozitare și transbordare la frontiera Ucraina – Polonia.',
      },
      card: { icon: 'docs', title: 'Vamă și depozit', text: 'Vămuire, depozitare, transbordare', price: 'la cerere' },
      h1: 'Vămuire și depozitare la frontiera poloneză',
      lead: 'Împreună cu partenerii noștri de la frontiera poloneză, ne ocupăm de acte și depozităm marfa, ca să plece mai departe fără întârzieri.',
      bullets: ['Import, export, tranzit', 'T1, EUR.1, EX, TIR', 'Depozitare, transbordare, consolidare'],
      sections: [
        {
          title: 'Vămuire',
          items: [
            'Document T1: întocmirea și însoțirea tranzitului',
            'Import: vămuirea mărfurilor la intrarea în UE',
            'Document EX: exportul mărfurilor din UE',
            'Certificat de origine EUR.1',
            'Declarație de tranzit pentru marfă din țări din afara UE (China, SUA, Coreea de Sud și altele)',
            'Carnet TIR: întocmire și însoțire',
          ],
        },
        {
          title: 'Depozit și logistică',
          items: ['Depozitare', 'Transbordare', 'Consolidarea și deconsolidarea mărfii', 'Găsirea transportului', 'Preluarea mărfii din aeroporturi și porturi', 'Vânzarea mărfii în tranzit'],
        },
        {
          title: 'Documente și consultanță',
          items: ['Asistență completă pentru documente vamale și de transport', 'Consultanță privind procedurile vamale și comerțul exterior'],
        },
      ],
      vehicles: ['fura'],
      faq: [
        { q: 'Cât costă vămuirea?', a: 'Depinde de procedură și de marfă. Scrieți-ne ce transportați și unde, iar noi vă facem o ofertă.' },
        { q: 'Pot comanda doar vămuire sau depozitare, fără transport?', a: 'Da, vămuirea și depozitarea se pot comanda separat.' },
      ],
    },
    {
      slug: 'asia',
      group: 'international',
      meta: {
        title: 'Transport de marfă din Asia în Ucraina',
        description: 'Marfă din Asia: China, Turcia, India, Vietnam. Containere maritime și transport aerian, cu vămuire.',
      },
      card: { icon: 'china', title: 'Asia', text: 'China, Turcia, India și altele', price: 'la cerere' },
      h1: 'Transport de marfă din Asia în Ucraina',
      lead: 'Aducem marfă din țările asiatice pe mare sau cu avionul: de la preluarea de la furnizor până la depozitul dvs. din Ucraina.',
      bullets: ['China, Turcia, India, Vietnam', 'Maritim FCL/LCL sau aerian', 'Vămuire prin comisionar vamal'],
      cargo: { title: 'Ce transportăm', items: ['Marfă comercială', 'Paleți', 'Echipamente', 'Containere'] },
      sections: [{ title: 'Cum livrăm', text: 'Pe mare în containere complete sau de grupaj, cu avionul pentru marfă urgentă, apoi rutier prin Ucraina.' }],
      vehicles: ['fura'],
      faq: [
        { q: 'Cât costă transportul din Asia?', a: 'Calculăm fiecare transport separat: depinde de țară, volum, greutate și modul de livrare.' },
        { q: 'Ce documente sunt necesare?', a: 'Factura și documentele mărfii; de vămuire se ocupă un comisionar vamal.' },
      ],
    },
    {
      slug: 'usa',
      group: 'international',
      meta: {
        title: 'Transport de marfă SUA – Ucraina',
        description: 'Transport de marfă din SUA în Ucraina și spre SUA: containere maritime și transport aerian, cu vămuire.',
      },
      card: { icon: 'air', title: 'SUA', text: 'Maritim și aerian, în ambele sensuri', price: 'la cerere' },
      h1: 'Transport de marfă SUA – Ucraina',
      lead: 'Organizăm livrarea mărfii între SUA și Ucraina pe mare sau cu avionul, de la ușă la ușă.',
      bullets: ['Maritim: containere FCL și grupaj LCL', 'Aerian pentru marfă urgentă', 'Vămuire prin comisionar vamal'],
      cargo: { title: 'Ce transportăm', items: ['Marfă comercială', 'Paleți', 'Echipamente', 'Containere'] },
      sections: [{ title: 'Cum livrăm', text: 'Pe mare prin porturile europene sau cu avionul, apoi rutier până la adresa dvs.' }],
      vehicles: ['fura'],
      faq: [
        { q: 'Cât costă transportul din SUA?', a: 'Calculăm fiecare transport separat: depinde de volum, greutate, oraș și modul de livrare.' },
        { q: 'Ce documente sunt necesare?', a: 'Factura și documentele mărfii; de vămuire se ocupă un comisionar vamal.' },
      ],
    },
    {
      slug: 'uae',
      group: 'international',
      meta: {
        title: 'Transport de marfă din EAU în Ucraina și înapoi',
        description:
          'Transport EAU – Ucraina: Dubai, Sharjah, Abu Dhabi. Transport maritim în containere FCL și LCL prin portul Jebel Ali, aerian pentru marfă urgentă, vămuire.',
      },
      card: { icon: 'sea', title: 'EAU', text: 'Dubai, maritim și aerian', price: 'la cerere' },
      h1: 'Transport de marfă EAU – Ucraina',
      lead: 'Preluăm marfa de la furnizorul din Dubai, Sharjah sau Abu Dhabi, o aducem pe mare sau cu avionul, facem vămuirea și o livrăm la depozitul dvs. Transportăm și în sens invers: din Ucraina în Emirate.',
      bullets: ['Dubai, Sharjah, Abu Dhabi', 'Maritim FCL/LCL sau aerian', 'Vămuire și livrare până la ușă'],
      priceFrom: 'la cerere',
      intro: {
        title: 'Import din Emirate, la cheie',
        paragraphs: [
          'EAU este unul dintre cele mai mari centre comerciale din lume. Prin Dubai trece marfă din Asia, Orientul Mijlociu și Africa, iar aici se află mii de furnizori angro și zone economice libere.',
          'Ne ocupăm de tot lanțul: preluarea de la furnizor, transportul pe mare sau cu avionul, vămuirea și livrarea în Ucraina. Calculăm ambele variante și vă spunem care este mai avantajoasă pentru marfa dvs.',
        ],
      },
      cargo: {
        title: 'Ce se aduce din EAU',
        items: ['Electronice și electrocasnice', 'Piese auto și anvelope', 'Echipamente', 'Materiale de construcții', 'Marfă pentru marketplace-uri', 'Alimente și băuturi', 'Marfă din zone libere'],
      },
      sections: [
        {
          title: 'Variante de transport',
          items: [
            'Maritim: varianta principală pentru loturi mari, containere din portul Jebel Ali (Dubai) prin porturile europene, apoi rutier până în Ucraina',
            'Container complet (FCL) de 20’ sau 40’: plătiți tot containerul',
            'Grupaj (LCL): plătiți doar metrii cubi ocupați',
            'Aerian: pentru marfă urgentă, valoroasă și ușoară, prin aeroporturile din Dubai',
          ],
        },
        {
          title: 'Cum decurge',
          items: [
            'Ne trimiteți greutatea, volumul, tipul mărfii, valoarea facturii și adresa furnizorului',
            'Stabilim ruta, termenul și prețul',
            'Preluăm marfa de la furnizor sau din zona liberă și o pregătim de expediere',
            'O expediem pe mare sau cu avionul',
            'Vămuire în Ucraina prin comisionar vamal: declarație, coduri vamale, taxe',
            'Livrăm la depozitul sau la adresa dvs.',
          ],
        },
      ],
      prices: {
        title: 'De ce depinde prețul',
        rows: [
          { label: 'Greutate și volum', value: 'kg sau m³' },
          { label: 'Mod de transport', value: 'maritim / aerian' },
          { label: 'Tipul mărfii și taxe', value: 'după codul vamal' },
          { label: 'Asigurare și ambalare', value: 'la cerere' },
        ],
        note: 'Fixăm prețul după ce calculăm ruta pentru marfa dvs.',
      },
      vehicles: ['fura', 'bus'],
      faq: [
        { q: 'Cât costă transportul din EAU?', a: 'Calculăm fiecare transport separat: depinde de greutate, volum, modul de transport și taxele vamale. Scrieți-ne ce transportați și calculăm.' },
        { q: 'Pe mare sau cu avionul?', a: 'Pe mare, pentru loturi mari și grele: mai ieftin, dar mai lent. Cu avionul, când aveți nevoie repede de marfă sau când este valoroasă și ușoară.' },
        { q: 'Ajutați cu vămuirea?', a: 'Da, vămuirea se face prin comisionar vamal: declarație, încadrarea mărfii, calculul și plata taxelor.' },
        { q: 'Puteți trimite marfă din Ucraina în EAU?', a: 'Da, organizăm livrarea și în sens invers, pe mare sau cu avionul, cu formalitățile de export.' },
        { q: 'Ce documente sunt necesare?', a: 'Factura, packing list și documentele mărfii. Restul documentelor de transport și vamale le pregătim noi.' },
      ],
    },
    {
      slug: 'slovenia',
      group: 'international',
      meta: {
        title: 'Transport de marfă Ucraina – Slovenia',
        description: 'Transport de marfă în și din Slovenia: Ljubljana, Maribor, Koper. Vehicul dedicat, grupaj, marfă prin portul Koper.',
      },
      card: { icon: 'flag', title: 'Slovenia', text: 'Ljubljana, Maribor, portul Koper', price: 'la cerere' },
      h1: 'Transport de marfă Ucraina – Slovenia',
      lead: 'Suntem prezenți în Slovenia, așa că știm bine această rută. Transportăm între Ucraina și Slovenia și, prin Slovenia, mai departe în Europa.',
      bullets: ['Ljubljana, Maribor, Celje, Koper', 'Vehicul dedicat sau grupaj', 'Marfă prin portul Koper'],
      cargo: {
        title: 'Ce transportăm',
        items: ['Marfă comercială', 'Paleți', 'Echipamente', 'Bunuri personale la mutare', 'Containere maritime din Koper'],
      },
      sections: [
        {
          title: 'Portul Koper',
          text: 'Koper este portul maritim al Sloveniei la Marea Adriatică, iar prin el trece o parte din marfa din Asia spre Europa Centrală. Organizăm livrarea din port în Ucraina sau în alte țări UE.',
        },
        {
          title: 'Prin Slovenia',
          text: 'Slovenia este un punct convenabil pentru curse spre Austria, Italia, Croația și Balcani. Calculăm ruta pentru adresa dvs.',
        },
      ],
      vehicles: ['bus', 't5', 't10', 'fura', 'coupler', 'reefer', 'carrier', 'lowbed'],
      faq: [
        {
          q: 'Cât costă transportul în Slovenia?',
          a: 'Îl calculăm pentru rută: depinde de volum, de oraș și de variantă (vehicul dedicat sau grupaj). Orientativ, un camion în Europa costă 1,5 €/km.',
        },
      ],
    },
  ],

  pricesPage: {
    meta: {
      title: 'Prețuri transport marfă: tarife pe km, Ucraina și Europa',
      description:
        'Tarife orientative în Ucraina: dubă de la 1,3 €/km, 5 t de la 1,7, 10 t de la 2,1, camion de la 1,5. Prețuri pentru Europa, hamali și mutări.',
    },
    h1: 'Prețuri pentru transport de marfă',
    lead: 'Tarife orientative pentru a vă planifica bugetul. Prețul exact vi-l spune logisticianul după cerere și îl trece în comanda de transport.',
    ukraineTitle: 'În Ucraina, vehicul dedicat',
    ukraineRows: [
      { label: 'Dubă până la 2 t, până la 20 m³', value: 'de la 1,3 €/km' },
      { label: 'Camion până la 5 t', value: 'de la 1,7 €/km' },
      { label: 'Camion până la 10 t', value: 'de la 2,1 €/km' },
      { label: 'Camion până la 22 t', value: 'de la 1,5 €/km' },
      { label: 'Tandem până la 120 m³', value: 'de la 1,7 €/km' },
      { label: 'Frigorific 22 t', value: 'de la 1,7 €/km' },
      { label: 'Basculantă / camion pentru cereale', value: 'de la 2,1 €/km' },
      { label: 'Cisternă', value: 'de la 2,1 €/km' },
      { label: 'Platformă auto', value: 'de la 0,9 €/km' },
      { label: 'Camion cu macara', value: 'de la 2,1 €/km' },
      { label: 'Trailer (agabaritic)', value: 'de la 2,1 €/km' },
      { label: 'Automacara', value: 'la cerere' },
    ],
    extraTitle: 'Mutări și servicii suplimentare',
    extraRows: [
      { label: 'Mutare, vehicul dedicat 15–20 m³', value: 'de la 1,3 €/km' },
      { label: 'Grupaj în Ucraina', value: 'de la 0,4 €/km' },
      { label: 'Hamal', value: 'de la 6 €/oră', note: 'minimum 2 ore' },
    ],
    europeTitle: 'Europa',
    europeRows: [
      { label: 'Dubă până la 2 t', value: 'de la 1,2 €/km' },
      { label: 'Camion 22 t', value: 'de la 1,5 €/km' },
      { label: 'Palet până la 300 kg (grupaj)', value: 'de la 0,4 €/km' },
      { label: 'Ucraina – Polonia, camion', value: 'de la 1.000 €' },
      { label: 'Ucraina – Germania, camion', value: 'de la 2.000 €' },
    ],
    note: 'Prețurile sunt orientative și se pot schimba. Suma finală depinde de marfă, de rută și de dată.',
    factorsTitle: 'Ce influențează prețul',
    factors: [
      'Distanța și tipul vehiculului',
      'Greutatea, volumul și particularitățile mărfii',
      'Numărul punctelor de încărcare și descărcare',
      'Hamali, lift hidraulic, timp de așteptare',
      'Vehiculele disponibile în regiune și marfa la retur',
      'Urgența',
    ],
    faq: [
      {
        q: 'De ce apar prețurile cu „de la”?',
        a: 'Tariful „de la” este minimul pentru un vehicul dedicat pe o rută căutată. Fără marfă la retur, cu mai multe opriri sau cu hamali, costă mai mult.',
      },
      {
        q: 'Se poate schimba prețul după ce ne înțelegem?',
        a: 'Nu, cât timp datele mărfii și ruta rămân aceleași: prețul este trecut în comanda de transport.',
      },
    ],
  },

  contactsPage: {
    meta: {
      title: 'Contact: telefon, Viber, Telegram, WhatsApp',
      description: 'Telefon, Viber, Telegram, WhatsApp și e-mail GR Logistics. Kiev, Ucraina, și Slovenia.',
    },
    h1: 'Contact',
    lead: 'Sunați sau scrieți-ne pe messengerul preferat. Pentru o ofertă, spuneți-ne ruta, greutatea și volumul mărfii.',
    aboutTitle: 'Despre noi',
    about: [
      'GR Logistics organizează transport de marfă în Ucraina și în străinătate: rutier, maritim și aerian. Alegem vehiculul după marfă: de la dubă la camion cu semiremorcă, trailer, platformă auto sau camion cu macara. Ne ocupăm și de vămuire în Ucraina și în Europa.',
      'Suntem prezenți în Ucraina, Polonia și Slovenia. Lucrăm cu firme și cu persoane fizice.',
    ],
    hours: 'Cererile de pe site ajung la noi imediat, pe Telegram',
  },

  thanksPage: {
    meta: { title: 'Vă mulțumim pentru cerere', description: 'Cerere primită.' },
    h1: 'Vă mulțumim, am primit cererea',
    lead: 'Un logistician vă sună, clarifică detaliile și vă spune prețul. Dacă este urgent, sunați sau scrieți-ne.',
    next: 'Ce urmează',
  },
}
