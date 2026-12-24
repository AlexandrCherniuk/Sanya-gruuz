// Версия сайта: Nederlands. Та же структура и факты, что в ua.ts, цены в EUR те же, что в sl.ts.
// Перевод сделан Claude, носитель языка его пока не читал. Ставки ориентировочные, Александр их поправит.
import type { LangContent } from './types'

export const nl: LangContent = {
  ui: {
    skip: 'Naar het aanvraagformulier',
    menu: 'Menu',
    nav: { services: 'Diensten', ukraine: 'Binnen Oekraïne', international: 'Internationaal', prices: 'Tarieven', contacts: 'Contact' },
    menuGroups: { special: 'Speciale voertuigen', cargo: 'Lading en klussen', europe: 'Europa', overseas: 'Azië en VS' },
    cta: 'Prijs aanvragen',
    ctaShort: 'Offerte',
    call: 'Bellen',
    write: 'Schrijven',
    breadcrumbHome: 'Home',
    city: 'Kyiv',
    location: 'Oekraïne · Polen · Slovenië',
    from: 'vanaf',
    more: 'Meer',
    allServices: 'Alle diensten',
    perKm: '€/km',
    orderVehicle: 'Aanvragen',
    footerAbout:
      'Goederenvervoer binnen Oekraïne en naar het buitenland: van bestelbus tot trekker met oplegger, exceptioneel transport, autotransporters, kranen. Zee- en luchtvracht uit Azië en de VS.',
    footerNote: 'De prijzen op de site zijn richtprijzen. De exacte prijs krijgt u van onze logistiek medewerker na uw aanvraag; die staat in de transportopdracht.',
    rights: 'Alle rechten voorbehouden.',
    notFound: {
      title: 'Pagina niet gevonden',
      text: 'Misschien is ze verplaatst. Begin op de homepagina of stuur meteen een transportaanvraag.',
    },
    routesHead: { route: 'Route', km: 'Afstand', bus: 'Bestelbus tot 2 t', fura: 'Trekker met oplegger 22 t' },
    langSwitch: 'Taal van de site',
    langNote: 'Onze managers spreken Engels, Spaans, Oekraïens en Russisch.',
    prev: 'Terug',
    next: 'Verder',
    theme: 'Donker thema',
    units: { km: 'km', uah: '€' },
  },

  blocks: {
    truck: 'Laat de truck rijden',
    trustStrip: [
      { title: 'Van bestelbus tot dieplader', text: 'Voertuig naar gewicht en volume' },
      { title: 'Oekraïne, Europa, Azië, VS', text: 'Weg, zee, lucht' },
      { title: 'Prijs in de opdracht', text: 'Afgesproken vóór het laden' },
      { title: 'Eén logistiek medewerker', text: 'Van aanvraag tot lossen' },
    ],
    transport: {
      eyebrow: 'Voertuigen',
      title: 'Het juiste voertuig voor uw lading',
      sub: 'Gangbare maten van de laadruimtes. Voor elke opdracht kiezen we een voertuig met het juiste laadvermogen, volume en de juiste laadwijze.',
    },
    steps: {
      eyebrow: 'Zo werken we',
      title: 'Vier stappen tot de levering',
      sub: 'Eén logistiek medewerker begeleidt uw transport van het eerste telefoontje tot het lossen.',
      items: [
        { title: 'Aanvraag', text: 'Vul het formulier in, bel of schrijf: waarvandaan, waarheen en wat we vervoeren.' },
        { title: 'Offerte en opdracht', text: 'De logistiek medewerker kiest voertuig en route en noemt de prijs. De voorwaarden leggen we vast in de transportopdracht.' },
        { title: 'Laden', text: 'Het voertuig komt op de afgesproken tijd laden. De chauffeur zorgt dat de lading goed vastzit.' },
        { title: 'Levering', text: 'We laten u regelmatig weten waar de lading is. We zijn altijd bereikbaar om bij overmacht en elk probleem snel in te grijpen.' },
      ],
      note: 'U betaalt het volledige bedrag vóór het begin van het lossen. De manager kan om een aanbetaling vragen om het voertuig te reserveren.',
    },
    why: {
      eyebrow: 'Waarom wij',
      title: 'Uw lading onder controle',
      sub: 'Geen loze beloftes: dit doen we echt om het transport goed te laten verlopen.',
      items: [
        { icon: 'check', title: 'We lossen elk probleem op', text: 'Met onze ervaring lossen we de meeste situaties onderweg op: documenten, vergunningen, wachttijden aan de grens en bij de douane.' },
        { icon: 'contract', title: 'De prijs verandert onderweg niet', text: 'Route, termijnen en prijs staan al vóór het laden in de opdracht.' },
        { icon: 'chat', title: 'Altijd bereikbaar', text: 'Telefoon, Viber, Telegram, WhatsApp. We vertellen u waar het voertuig is en wanneer het aankomt.' },
        { icon: 'clock', title: 'Direct een voertuig', text: 'Bij 95% van de deelladingen staat het voertuig binnen 2 uur op de laadplaats. U kunt altijd bellen: we werken dag en nacht.' },
        { icon: 'shield', title: 'Verzekering van de lading', text: 'We verzekeren de lading tegen schade via betrouwbare partners, met een dekking tot 1.000.000 €.' },
        { icon: 'docs', title: 'Documenten voor internationaal vervoer', text: 'CMR, begeleidende documenten en inklaring via een douane-expediteur op internationale routes.' },
      ],
    },
    routes: {
      eyebrow: 'Richtprijzen',
      title: 'Populaire routes vanuit Kyiv',
      sub: 'Berekend tegen het minimumtarief voor een eigen voertuig. Een deellading is goedkoper.',
      note: 'Richtberekening tegen het minimumtarief. Gewicht, volume, laden en drukte op de route bepalen de prijs. Het exacte bedrag krijgt u van de logistiek medewerker.',
      list: [
        { from: 'Kyiv', to: 'Lviv', km: 540 },
        { from: 'Kyiv', to: 'Odesa', km: 475 },
        { from: 'Kyiv', to: 'Dnipro', km: 480 },
        { from: 'Kyiv', to: 'Charkiv', km: 480 },
        { from: 'Kyiv', to: 'Vinnytsja', km: 270 },
        { from: 'Kyiv', to: 'Rivne', km: 330 },
        { from: 'Kyiv', to: 'Tsjernivtsi', km: 530 },
        { from: 'Kyiv', to: 'Oezjhorod', km: 790 },
      ],
    },
    faq: { eyebrow: 'Vragen', title: 'Veelgestelde vragen' },
    clients: {
      eyebrow: 'Voor wie we rijden',
      title: 'Zij vertrouwen ons hun lading toe',
      sub: 'We rijden voor grote bedrijven, kleine ondernemingen en particulieren. Voor elke lading vinden we het juiste voertuig en de beste route.',
      logosTitle: 'Onder onze klanten',
      items: [
        { icon: 'business', title: 'Kleine en middelgrote bedrijven', text: 'Vaste leveringen, palletgoederen, distributie naar klanten in heel Oekraïne.' },
        { icon: 'store', title: 'Zelfstandigen en webshops', text: 'Zendingen uit Azië, de VS en Europa, levering in het magazijn of direct bij de koper.' },
        { icon: 'factory', title: 'Producenten', text: 'Grondstoffen naar de fabriek, eindproducten naar de distributeur, machines.' },
        { icon: 'build', title: 'Bouwbedrijven', text: 'Bouwmaterialen, machines op een dieplader, kraanwagen en mobiele kraan op de bouwplaats.' },
        { icon: 'agro', title: 'Landbouw', text: 'Landbouwmachines, graan, kunstmest, stortgoed met kippers.' },
        { icon: 'home', title: 'Particulieren', text: 'Verhuizing, meubels en huishoudelijke apparaten, auto\'s uit Europa.' },
      ],
    },
    cta: {
      title: 'We berekenen het vervoer van uw lading',
      text: 'Laat uw telefoonnummer en route achter. De logistiek medewerker belt u, kiest het voertuig en noemt de prijs.',
      button: 'Prijs aanvragen',
      or: 'of schrijf ons',
      orMobile: 'Schrijf ons via',
    },
    related: 'Meer diensten',
    cargoTitle: 'Wat we vervoeren',
    pricesTitle: 'Tarieven',
  },

  home: {
    meta: {
      title: 'Transport Nederland – Oekraïne en Europa | GR Logistics',
      description:
        'Goederenvervoer tussen Nederland, België, Europa en Oekraïne en in heel Oekraïne: bestelbus, trailer, exceptioneel transport. Zee- en luchtvracht.',
    },
    eyebrow: 'Weg · Lucht · Zee',
    h1: 'Goederenvervoer',
    h1Accent: 'binnen Oekraïne en naar het buitenland',
    lead: 'We vinden een voertuig voor uw lading en sturen het binnen 2 uur naar de laadplaats, waar die ook is. We rijden door heel Oekraïne en Europa, vervoeren over zee en door de lucht uit Azië en de VS en regelen de inklaring.',
    bullets: ['Bestelbus vanaf 1,2 €/km, trailer vanaf 1,5 €/km in Europa', 'Eigen voertuig of deellading in uw richting', '24 uur per dag bereikbaar', 'Voorwaarden vast in de opdracht'],
    faq: [
      {
        q: 'Hoe kom ik de transportprijs te weten?',
        a: 'Vul het formulier in of bel ons. De logistiek medewerker controleert route, gewicht en volume, kiest het voertuig en noemt de prijs. Na uw akkoord tekenen we de transportopdracht en reserveren we het voertuig op uw datum.',
      },
      {
        q: 'Waaruit bestaat de prijs?',
        a: 'De basis is de afstand en het type voertuig. Ook gewicht en volume, bijzonderheden (breekbaar, buitenmaats), het aantal laadadressen, sjouwers en drukte op de route tellen mee: een rit zonder retourlading kost meer.',
      },
      {
        q: 'Hoe kan ik goedkoper vervoeren?',
        a: 'Neemt uw lading maar een deel van het voertuig in, dan is een deellading voordelig: u betaalt alleen uw eigen plek. Daar staat tegenover dat u zich aan de datum van de hoofdrit aanpast.',
      },
      {
        q: 'Wie is onderweg verantwoordelijk voor de lading?',
        a: 'Volgens de opdracht is dat de vervoerder. Bij het laden controleert de chauffeur de staat en het vastzetten. Bij internationale ritten geldt de CMR-verzekering, een uitgebreide verzekering is op verzoek mogelijk.',
      },
      {
        q: 'Hoe betaal ik?',
        a: 'De betaalwijze leggen we vast in de transportopdracht. U betaalt het volledige bedrag vóór het begin van het lossen. De manager kan om een aanbetaling vragen om het voertuig te reserveren.',
      },
      {
        q: 'Kan ik ook sjouwers bestellen?',
        a: 'Ja. We regelen mensen voor laden en lossen, en bij verhuizingen ook voor het demonteren van meubels en het inpakken.',
      },
      {
        q: 'Kan ik met de lading meerijden?',
        a: 'Ja, in bestelbussen en vrachtwagens is er meestal een plaats voor een bijrijder. Vermeld het in de aanvraag, dan kiezen we het juiste voertuig.',
      },
      {
        q: 'Rijdt u ook buiten Oekraïne?',
        a: 'Ja. We rijden van Oekraïne naar Europese landen en terug, binnen Europa, en halen goederen uit Azië en de VS over zee en door de lucht.',
      },
    ],
  },

  vehicles: [
    {
      id: 'bus',
      name: 'Bestelbus',
      use: 'Verhuizing, meubels, apparaten, kleine partijen',
      specs: [
        { label: 'Laadvermogen', value: '1–2 t' },
        { label: 'Volume', value: 'tot 20 m³' },
        { label: 'Laadruimte, L×B×H', value: 'tot 4,8×2,2×2,2 m' },
        { label: 'Pallets', value: 'tot 8–10' },
      ],
      price: 'vanaf 1,3 €/km',
    },
    {
      id: 't5',
      name: 'Vrachtwagen 5 t',
      use: 'Commerciële lading, pallets, kantoorverhuizing',
      specs: [
        { label: 'Laadvermogen', value: 'tot 5 t' },
        { label: 'Volume', value: 'tot 36–45 m³' },
        { label: 'Laadruimte, L×B×H', value: 'tot 7,2×2,45×2,5 m' },
        { label: 'Pallets', value: 'tot 15–18' },
      ],
      price: 'vanaf 1,7 €/km',
    },
    {
      id: 't10',
      name: 'Vrachtwagen 10 t',
      use: 'Bouwmaterialen, machines, grotere partijen',
      specs: [
        { label: 'Laadvermogen', value: 'tot 10 t' },
        { label: 'Volume', value: 'tot 50 m³' },
        { label: 'Laadruimte, L×B×H', value: 'tot 9×2,45×2,7 m' },
        { label: 'Pallets', value: 'tot 22' },
      ],
      price: 'vanaf 2,1 €/km',
    },
    {
      id: 'fura',
      name: 'Trekker met oplegger (huif)',
      use: 'Complete ladingen in Oekraïne en naar Europa',
      specs: [
        { label: 'Laadvermogen', value: 'tot 22 t' },
        { label: 'Volume', value: '86–92 m³' },
        { label: 'Laadruimte, L×B×H', value: '13,6×2,45×2,7 m' },
        { label: 'Pallets', value: 'tot 33–34' },
      ],
      price: 'vanaf 1,5 €/km',
    },
    {
      id: 'coupler',
      name: 'Vrachtwagen met aanhanger (combi)',
      use: 'Lichte, volumineuze lading, als het om kuubs gaat',
      specs: [
        { label: 'Laadvermogen', value: 'tot 22 t' },
        { label: 'Volume', value: '110–120 m³' },
        { label: 'Laadruimte', value: '2 × 7,7 m' },
        { label: 'Pallets', value: 'tot 36–38' },
      ],
      price: 'vanaf 1,7 €/km',
    },
    {
      id: 'carrier',
      name: 'Autotransporter',
      use: 'Nieuwe en gebruikte auto\'s, meerdere per rit',
      specs: [
        { label: 'Capaciteit', value: 'tot 8 personenauto\'s' },
        { label: 'Uitvoeringen', value: 'bergingswagen, open, gesloten' },
        { label: 'Ook', value: 'motoren, schadeauto\'s' },
      ],
      price: 'vanaf 0,9 €/km',
    },
    {
      id: 'lowbed',
      name: 'Dieplader',
      use: 'Bouw- en landbouwmachines, buitenmaatse lading',
      specs: [
        { label: 'Laadvermogen', value: 'tot 400 t' },
        { label: 'Laadvloer', value: 'laag, uitschuifbaar' },
        { label: 'Vergunningen', value: 'regelen we voor de route' },
      ],
      price: 'vanaf 2,1 €/km',
    },
    {
      id: 'manipulator',
      name: 'Kraanwagen',
      use: 'Laden zonder mobiele kraan: blokken, kiosken, machines',
      specs: [
        { label: 'Laadvloer', value: '6–8 m' },
        { label: 'Kraan', value: '3 tot 7 t' },
        { label: 'Vervoer', value: 'tot 10 t' },
      ],
      price: 'vanaf 2,1 €/km',
    },
    {
      id: 'reefer',
      name: 'Koelwagen',
      use: 'Voedsel, medicijnen, bloemen op de juiste temperatuur',
      specs: [
        { label: 'Laadvermogen', value: '1,5 tot 22 t' },
        { label: 'Temperatuur', value: 'van −20 tot +20 °C' },
        { label: 'Pallets', value: 'tot 33' },
      ],
      price: 'vanaf 1,7 €/km',
    },
    {
      id: 'tipper',
      name: 'Kipper / graanwagen',
      use: 'Zand, grind, grond, graan, kunstmest',
      specs: [
        { label: 'Volume', value: '20–60 m³' },
        { label: 'Laadvermogen', value: 'tot 25–40 t' },
        { label: 'Lossen', value: 'door te kippen' },
      ],
      price: 'vanaf 2,1 €/km',
    },
    {
      id: 'tanker',
      name: 'Tankwagen',
      use: 'Vloeibare voeding, technische vloeistoffen, olie, brandstof',
      specs: [
        { label: 'Volume', value: '20–40 m³' },
        { label: 'Types', value: 'voeding, chemie, brandstof' },
      ],
      price: 'vanaf 2,1 €/km',
    },
    {
      id: 'crane',
      name: 'Mobiele kraan',
      use: 'Zware lasten hijsen en monteren op locatie',
      specs: [
        { label: 'Hijsvermogen', value: '25–50 t' },
        { label: 'Berekening', value: 'per uur, minimale tijd' },
      ],
      price: 'op aanvraag',
    },
  ],

  hubs: [
    {
      slug: 'ukraine',
      meta: {
        title: 'Goederenvervoer binnen Oekraïne',
        description:
          'Vervoer tussen steden in Oekraïne: bestelbus tot 2 t, vrachtwagen 5–10 t, trailer 22 t, buitenmaats. Vanaf 1,3 €/km, eigen voertuig of deellading.',
      },
      h1: 'Goederenvervoer binnen Oekraïne',
      lead: 'We rijden tussen alle steden en dorpen van Oekraïne: van een paar dozen als deellading tot een volle trailer of buitenmaatse lading op een dieplader.',
      bullets: ['Bestelbus, vrachtwagen 5–10 t, trailer 22 t', 'Eigen voertuig of deellading', 'Sjouwers indien nodig'],
      sections: [
        {
          title: 'Wat we doen',
          items: [
            'Vervoer tussen steden: Kyiv, Lviv, Odesa, Dnipro, Charkiv, Vinnytsja, Oezjhorod en elke andere plaats',
            'Complete verhuizing van woningen en kantoren',
            'Commerciële lading: pallets, machines, bouwmaterialen',
            'Deellading voor kleine partijen',
            'Buitenmaatse lading, machines, autotransporters, kraanwagens, mobiele kranen',
            'Koelwagens, kippers en graanwagens, tankwagens',
          ],
        },
        {
          title: 'Zo berekenen we de prijs',
          text: 'Het tarief hangt af van het type voertuig en de afstand. Ook gewicht en volume, het aantal laadadressen, de behoefte aan sjouwers en drukte op de route tellen mee. De vanaf-tarieven op de site zijn richtprijzen, de exacte prijs krijgt u van de logistiek medewerker na uw aanvraag.',
        },
      ],
      faq: [
        {
          q: 'Wat kost vervoer binnen Oekraïne?',
          a: 'Een eigen bestelbus tot 2 t kost vanaf 1,3 €/km, een vrachtwagen van 5 t vanaf 1,7, een van 10 t vanaf 2,1, een trailer van 22 t vanaf 1,5 €/km. De exacte prijs hangt af van lading en route.',
        },
        {
          q: 'Hoe snel kan er een voertuig zijn?',
          a: 'Dat hangt af van de vrije voertuigen in de regio. Vaak vinden we er een voor dezelfde of de volgende dag; voor een vaste datum kunt u beter vooraf reserveren.',
        },
        {
          q: 'Rijdt u ook naar kleine plaatsen en dorpen?',
          a: 'Ja, het laad- en losadres kan overal zijn, behalve in gebieden met actieve gevechten.',
        },
        {
          q: 'Kan er een begeleider met de lading meerijden?',
          a: 'Ja, in bestelbussen en vrachtwagens is er meestal plaats voor een begeleider. Vermeld het in de aanvraag.',
        },
      ],
    },
    {
      slug: 'international',
      meta: {
        title: 'Internationaal vervoer: Oekraïne – Europa, Azië, VS',
        description:
          'Vervoer van Nederland en Europa naar Oekraïne en terug, ritten in Europa, import uit Azië en de VS over zee en door de lucht. Deellading, containers.',
      },
      h1: 'Internationaal goederenvervoer',
      lead: 'We vervoeren van Oekraïne naar Europa en terug, binnen Europa, en regelen de aanvoer van goederen uit Azië en de VS over zee of door de lucht.',
      bullets: ['Oekraïne ↔ Europa, ritten binnen de EU', 'Import uit Azië en de VS: zee, lucht', 'Documenten en inklaring'],
      sections: [
        {
          title: 'Landen',
          text: 'Nederland, België, Polen, Duitsland, Tsjechië, Slowakije, Hongarije, Roemenië, Bulgarije, Oostenrijk, Slovenië, Kroatië, Italië, Frankrijk, Spanje, de Baltische staten en andere. Voor elke route kiezen we voertuig en vervoerswijze.',
        },
        {
          title: 'Van deur tot deur',
          items: [
            'Voertuig naar gewicht, volume en soort lading',
            'Laden op het adres van de afzender',
            'CMR en begeleidende documenten, inklaring via een douane-expediteur',
            'Levering tot aan de deur van de ontvanger',
          ],
        },
      ],
      faq: [
        {
          q: 'Hoe wordt de prijs van internationaal vervoer berekend?',
          a: 'Over de weg per kilometer of een vaste prijs per route: bestelbus tot 2 t circa 1,2 €/km, trailer 22 t 1,5 €/km, een pallet als deellading vanaf 0,4 €/km. Over zee en door de lucht per kubieke meter of kilogram.',
        },
        {
          q: 'Wie regelt de douane?',
          a: 'De inklaring loopt via een douane-expediteur, onze partner. Van u hebben we de factuur, de paklijst en andere documenten bij de goederen nodig.',
        },
        {
          q: 'Kan ik een kleine partij versturen?',
          a: 'Ja, elk gewicht als deellading. Uit China in een groepagecontainer of per vliegtuig.',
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
        title: 'Bestelbus tot 2 t in Oekraïne vanaf 1,3 €/km',
        description:
          'Bestelbus tot 2 t en 20 m³ voor verhuizing, meubels en kleine partijen. Eigen voertuig of deellading, meerijden mogelijk, sjouwers.',
      },
      card: { icon: 'bus', title: 'Bestelbus tot 2 t', text: 'Verhuizing, meubels, apparaten, kleine partijen', price: 'vanaf 1,3 €/km' },
      h1: 'Vervoer met bestelbus tot 2 ton',
      lead: 'Een bestelbus als Sprinter, Crafter of Master: ruim, snel en voordelig voor kleine ladingen in heel Oekraïne.',
      bullets: ['Tot 2 t en tot 20 m³', 'U kunt meerijden', 'Sjouwers indien nodig'],
      priceFrom: 'vanaf 1,3 €/km',
      intro: {
        title: 'Een bestelbus voor kleine ladingen',
        paragraphs: [
          'Voor lading tot 2 ton is de bestelbus de meest gekozen optie. Hij is snel op de weg, komt makkelijk op binnenplaatsen en bij de ingang, en 20 m³ is genoeg voor een appartement of een partij voor een winkel.',
          'Het voertuig komt naar uw adres, de chauffeur zet de lading vast met spanbanden en rijdt zonder overladen rechtstreeks naar de bestemming. Zo nodig rijdt er een begeleider mee in de cabine en komen er sjouwers laden.',
        ],
      },
      cargo: {
        title: 'Wat we met de bestelbus vervoeren',
        items: ['Spullen en meubels bij een verhuizing', 'Huishoudelijke apparaten', 'Dozen, pakketten', 'Goederen op 1–8 pallets', 'Onderdelen', 'Winkel- of kantoorinrichting'],
      },
      sections: [
        {
          title: 'Wanneer een bestelbus genoeg is',
          text: 'Een bestelbus past bij een een- of tweekamerwoning, een klein kantoor of een partij tot 2 ton. Neemt de lading minder dan de helft van de ruimte in, dan stellen we een deellading voor; die is goedkoper.',
        },
        {
          title: 'Wat bij de prijs hoort',
          items: ['Voorrijden op uw adres', 'Spanbanden om de lading vast te zetten', 'Plaats voor een begeleider', 'Extra laadadres in overleg'],
        },
      ],
      prices: {
        title: 'Tarieven bestelbus',
        rows: [
          { label: 'Eigen bestelbus tot 2 t', value: 'vanaf 1,3 €/km' },
          { label: 'Spullen en meubels (verhuizing)', value: 'vanaf 1,3 €/km' },
          { label: 'Deellading', value: 'vanaf 0,4 €/km' },
          { label: 'Sjouwer', value: 'vanaf 6 €/uur', note: 'minimaal 2 uur' },
        ],
        note: 'De tarieven zijn richtprijzen. De exacte prijs krijgt u van de logistiek medewerker na uw aanvraag.',
      },
      vehicles: ['bus', 't5'],
      faq: [
        {
          q: 'Hoeveel past er in een bestelbus?',
          a: 'Een laadruimte tot 20 m³ is ongeveer de inboedel van een studio: kast, bank, bed, koelkast, wasmachine en 15–20 dozen.',
        },
        {
          q: 'Kan ik met de lading meerijden?',
          a: 'Ja, in de cabine zijn meestal een of twee plaatsen voor bijrijders. Vermeld het in de aanvraag.',
        },
        {
          q: 'Helpt de chauffeur met laden?',
          a: 'De chauffeur zet de lading vast. Voor het tillen kunt u beter sjouwers bestellen: we regelen ze voor zowel laden als lossen.',
        },
      ],
    },
    {
      slug: 'trucks',
      group: 'ukraine',
      meta: {
        title: 'Vrachtwagen 5 en 10 t in Oekraïne vanaf 1,7 €/km',
        description:
          'Vrachtwagens van 5 t en 10 t voor commerciële lading, pallets, machines en bouwmaterialen. Huif, isotherm, laadklep. Vanaf 1,7 €/km.',
      },
      card: { icon: 'truck', title: 'Vrachtwagens 5–10 t', text: 'Commerciële lading, pallets, machines', price: 'vanaf 1,7 €/km' },
      h1: 'Vervoer met vrachtwagen van 5 en 10 ton',
      lead: 'Middelgrote vrachtwagens voor bedrijven: partijen goederen, pallets, machines, bouwmaterialen. De opbouw kiezen we naar lading en laadwijze.',
      bullets: ['Tot 10 t en tot 50 m³', 'Huif, isotherm, laadklep', 'Laden van boven, van opzij, van achteren'],
      priceFrom: 'vanaf 1,7 €/km',
      intro: {
        title: 'Vrachtwagens voor bedrijven',
        paragraphs: [
          'Vrachtwagens van 5 en 10 ton dekken de meeste behoeften van bedrijven: bevoorrading van het magazijn, levering aan klanten, vervoer van machines en bouwmaterialen. In prijs en capaciteit zitten ze tussen bestelbus en trailer in.',
          'De opbouw kiezen we naar de lading: huif als er van opzij of van boven wordt geladen, gesloten bak voor goederen die niet tegen stof kunnen, isotherm of koel voor voedsel, laadklep als er ter plaatse geen heftruck is.',
        ],
      },
      cargo: {
        title: 'Wat we vervoeren',
        items: ['Goederen op pallets', 'Bouwmaterialen', 'Machines en werktuigmachines', 'Generatoren', 'Kabels en staalproducten', 'Meubels en apparaten in grotere aantallen', 'Goederen in dozen, zakken, bigbags', 'Landbouwproducten'],
      },
      sections: [
        {
          title: 'Opbouwen',
          items: ['Huif: veelzijdig, volledig te openen', 'Gesloten metalen bak', 'Isotherm en koel voor voedsel', 'Laadklep om zonder heftruck te laden'],
        },
        {
          title: 'Voor bedrijven',
          text: 'We verzorgen vaste leveringen aan magazijnen en winkels, vervoer van producent naar klant en verhuizingen van kantoren en magazijnen. Voorwaarden en betaalwijze staan in het contract.',
        },
      ],
      prices: {
        title: 'Tarieven vrachtwagens',
        rows: [
          { label: 'Vrachtwagen tot 5 t', value: 'vanaf 1,7 €/km' },
          { label: 'Vrachtwagen tot 10 t', value: 'vanaf 2,1 €/km' },
          { label: 'Deellading', value: 'in overleg' },
        ],
        note: 'De tarieven zijn richtprijzen. De prijs hangt af van gewicht, volume, opbouw en route.',
      },
      vehicles: ['t5', 't10'],
      faq: [
        {
          q: 'Welke vrachtwagen heb ik nodig: 5 of 10 ton?',
          a: 'Ga uit van gewicht en aantal pallets: tot 15–18 pallets en 5 t de vijftonner, tot 22 pallets en 10 t de tientonner. De logistiek medewerker adviseert u op basis van de ladinggegevens.',
        },
        {
          q: 'Hebt u voertuigen met laadklep?',
          a: 'Ja, is er ter plaatse geen heftruck, dan vinden we een vrachtwagen met laadklep. Vermeld het in de aanvraag.',
        },
        {
          q: 'Kunt u voedsel vervoeren?',
          a: 'Ja, voor voedsel kiezen we een isotherm of gekoeld voertuig met de juiste temperatuur.',
        },
      ],
    },
    {
      slug: 'fura',
      group: 'ukraine',
      meta: {
        title: 'Trailer 22 t: complete ladingen vanaf 1,5 €/km',
        description:
          'Trailer 22 t, 86–92 m³, 33 pallets, en combi\'s tot 120 m³. Complete ladingen in Oekraïne en naar Europa. Vanaf 1,5 €/km.',
      },
      card: { icon: 'trailer', title: 'Trailer 22 t en combi', text: 'Complete ladingen, tot 34 pallets', price: 'vanaf 1,5 €/km' },
      h1: 'Complete ladingen per trailer, 22 ton',
      lead: 'Huifopleggers en combi\'s voor grote partijen: tot 22 ton, tot 34 pallets of tot 120 m³ lichte, volumineuze lading.',
      bullets: ['Tot 22 t, 86–120 m³', 'Tot 33–38 pallets', 'Huif volledig te openen'],
      priceFrom: 'vanaf 1,5 €/km',
      intro: {
        title: 'Een complete lading in één voertuig',
        paragraphs: [
          'Een trailer is de goedkoopste manier om een grote partij te vervoeren: per ton of per pallet betaalt u minder dan met een kleinere vrachtwagen.',
          'Met trailers rijden we door heel Oekraïne en naar Europese landen. Voor lichte maar volumineuze lading bieden we combi\'s tot 120 m³, voor voedsel koelwagens.',
        ],
      },
      cargo: {
        title: 'Wat we per trailer vervoeren',
        items: ['Goederen op pallets', 'Bouwmaterialen', 'Staalconstructies', 'Verpakkingen', 'Meubels', 'Graan in bigbags', 'Voedsel (gekoeld)', 'Lichte, volumineuze lading (combi)'],
      },
      sections: [
        {
          title: 'Oplegger of combi',
          text: 'Een standaardoplegger is 13,6 m lang en biedt 86–92 m³. Is de lading licht maar volumineus, dan is een combi voordeliger: twee laadruimtes van 7,7 m geven tot 120 m³.',
        },
        {
          title: 'Manieren van laden',
          items: ['Van achteren, aan het dock', 'Van opzij, met open huif', 'Van boven, zonder rongen en dwarsbalken', 'Meerdere laad- of losadressen'],
        },
      ],
      prices: {
        title: 'Tarieven trailer',
        rows: [
          { label: 'Trailer 22 t (huif)', value: 'vanaf 1,5 €/km' },
          { label: 'Combi tot 120 m³', value: 'vanaf 1,7 €/km' },
          { label: 'Trailer in Europa', value: 'vanaf 1,5 €/km' },
        ],
        note: 'De tarieven zijn richtprijzen. De prijs hangt af van route, seizoen en retourlading.',
      },
      vehicles: ['fura', 'coupler'],
      faq: [
        {
          q: 'Hoeveel pallets passen er in een trailer?',
          a: 'In een standaardoplegger van 13,6 m passen 33–34 europallets, in een combi tot 36–38.',
        },
        {
          q: 'Kan ik op één plek laden en op meerdere lossen?',
          a: 'Ja, een route met meerdere stops spreken we vooraf af en nemen we op in de prijs.',
        },
        {
          q: 'Rijdt u met trailers naar het buitenland?',
          a: 'Ja, we rijden naar Europese landen en terug. Het richttarief is 1,5 €/km.',
        },
      ],
    },
    {
      slug: 'negabaryt',
      group: 'ukraine',
      meta: {
        title: 'Exceptioneel transport met dieplader vanaf 2,1 €/km',
        description:
          'Buitenmaatse en zware lading tot 400 t: bouw- en landbouwmachines, installaties, modulaire gebouwen. Diepladers, vergunningen, routeplan.',
      },
      card: { icon: 'oversized', title: 'Exceptioneel transport', text: 'Machines en installaties tot 400 t', price: 'vanaf 2,1 €/km' },
      h1: 'Vervoer van buitenmaatse lading',
      lead: 'Op diepladers en platte wagens vervoeren we wat niet in een gewoon voertuig past: machines, installaties, constructies, windturbinebladen en transformatoren. In Oekraïne en naar het buitenland. We regelen vergunningen en plannen de route.',
      bullets: ['Tot 400 t', 'Diepladers en uitschuifbare opleggers', 'Vergunningen en route voor uw lading', 'In Oekraïne en naar het buitenland'],
      priceFrom: 'vanaf 2,1 €/km',
      cargo: {
        title: 'Wat we vervoeren',
        items: ['Graafmachines, laders, bulldozers', 'Tractoren en maaidorsers', 'Wegenbouwmachines', 'Industriële installaties en productielijnen', 'Staalconstructies, tanks', 'Kiosken, units, modulaire gebouwen', 'Betonelementen, platen', 'Windturbinebladen', 'Transformatoren en energie-installaties'],
      },
      sections: [
        {
          title: 'Zo gaat het',
          items: [
            'U stuurt afmetingen, gewicht en foto\'s van de lading',
            'We kiezen de dieplader of platte wagen',
            'We plannen de route op bruggen, leidingen en beperkingen',
            'We regelen de vergunningen voor het transport',
            'Zo nodig regelen we begeleiding en een kraan voor het laden',
          ],
        },
      ],
      prices: {
        title: 'Tarieven exceptioneel transport',
        rows: [
          { label: 'Dieplader in Oekraïne', value: 'vanaf 2,1 €/km' },
          { label: 'Vergunningen en begeleiding', value: 'apart berekend' },
        ],
        note: 'Elk transport berekenen we apart: de prijs hangt af van afmetingen, gewicht en route.',
      },
      vehicles: ['lowbed', 'manipulator', 'crane'],
      faq: [
        {
          q: 'Wat is buitenmaatse lading?',
          a: 'Lading breder dan 2,6 m, met voertuig hoger dan 4 m, langer dan 22 m of zwaarder dan de toegestane aslast. Daarvoor zijn vergunningen en een goedgekeurde route nodig.',
        },
        {
          q: 'Hoe lang duren de vergunningen?',
          a: 'Dat hangt af van afmetingen en route. Neem daarom liever op tijd contact op.',
        },
        {
          q: 'Kunt u machines uit Europa halen?',
          a: 'Ja, met diepladers rijden we van Nederland, België, Polen, Duitsland en andere EU-landen naar Oekraïne.',
        },
      ],
    },
    {
      slug: 'avtovoz',
      group: 'ukraine',
      meta: {
        title: 'Autotransport naar en binnen Oekraïne',
        description:
          'Autotransport met autotransporter en bergingswagen in Oekraïne en uit Europa: auto\'s, motoren, elektrische auto\'s, schadeauto\'s. Open en gesloten.',
      },
      card: { icon: 'car', title: 'Autotransporter', text: 'Auto\'s in Oekraïne en uit Europa', price: 'vanaf 0,9 €/km' },
      h1: 'Autotransport',
      lead: 'Eén auto brengen we op een bergingswagen, meerdere op een autotransporter: binnen Oekraïne, van Europa naar Oekraïne en terug.',
      bullets: ['Bergingswagen voor 1–2 auto\'s, transporter tot 8', 'Open en gesloten transporters', 'Schadeauto\'s en niet-rijdende auto\'s'],
      priceFrom: 'vanaf 0,9 €/km',
      cargo: {
        title: 'Wat we vervoeren',
        items: ['Personenauto\'s', 'SUV\'s en minivans', 'Elektrische auto\'s', 'Motoren en quads', 'Schadeauto\'s', 'Nieuwe auto\'s van dealers'],
      },
      sections: [
        {
          title: 'Uitvoeringen',
          items: ['Bergingswagen voor een of twee auto\'s: snel, zonder te wachten op een volle lading', 'Transporter tot 8 auto\'s: goedkoper per auto', 'Gesloten transporter voor dure auto\'s en oldtimers'],
        },
        {
          title: 'Uit Europa',
          text: 'We halen auto\'s uit Nederland, België, Litouwen, Polen, Duitsland en andere landen: van de veiling, de dealer of een particulier. We helpen met de documenten voor de grens.',
        },
      ],
      prices: {
        title: 'Tarieven autotransport',
        rows: [
          { label: 'Binnen Oekraïne', value: 'vanaf 0,9 €/km' },
          { label: 'Van Litouwen naar Oekraïne', value: 'vanaf 850 €' },
        ],
        note: 'De prijs hangt af van model, gewicht, route en aantal auto\'s.',
      },
      vehicles: ['carrier'],
      faq: [
        {
          q: 'Vervoert u een auto die niet rijdt?',
          a: 'Ja, we laden hem met een lier. Beschrijf de staat van de auto in de aanvraag.',
        },
        {
          q: 'Is de auto onderweg verzekerd?',
          a: 'Volgens het contract is de vervoerder verantwoordelijk. Een extra verzekering is op verzoek mogelijk.',
        },
      ],
    },
    {
      slug: 'manipulator',
      group: 'ukraine',
      meta: {
        title: 'Kraanwagen in Kyiv en heel Oekraïne',
        description:
          'Vrachtwagen met laadvloer van 6–8 m en kraan tot 7 t: laden en vervoeren van blokken, kiosken, machines en bouwmaterialen zonder aparte kraan.',
      },
      card: { icon: 'manipulator', title: 'Kraanwagen', text: 'Laadt en vervoert zelf', price: 'vanaf 2,1 €/km' },
      h1: 'Kraanwagen',
      lead: 'Een vrachtwagen met eigen kraan laadt, vervoert en lost de lading zelf, ook waar geen heftruck of mobiele kraan is.',
      bullets: ['Laadvloer 6–8 m', 'Kraan 3 tot 7 t', 'Kyiv, omgeving en heel Oekraïne'],
      priceFrom: 'vanaf 2,1 €/km',
      cargo: {
        title: 'Wat we vervoeren',
        items: ['Bouwmaterialen op pallets', 'Betonringen, blokken, platen', 'Kiosken, bouwketen', 'Generatoren, machines', 'Containers', 'Kluizen en zware voorwerpen'],
      },
      sections: [
        {
          title: 'Waarom een kraanwagen',
          text: 'U hoeft kraan en vrachtwagen niet apart te bestellen: één voertuig doet alles. Op kleine bouwplaatsen scheelt dat tijd en geld.',
        },
      ],
      prices: {
        title: 'Tarieven',
        rows: [
          { label: 'Kraanwagen (vervoer)', value: 'vanaf 2,1 €/km' },
          { label: 'Werk in de stad', value: 'per uur, op aanvraag' },
        ],
        note: 'De prijs hangt af van het hijsvermogen, de werktijd en de afstand.',
      },
      vehicles: ['manipulator', 'crane'],
      faq: [
        {
          q: 'Hoeveel tilt de kraan?',
          a: 'Dat hangt af van de kraan en de reikwijdte: vlak naast de wagen tot 7 t, met uitgeschoven giek veel minder. Geef het gewicht en de afstand van de wagen tot de losplek door, dan kiezen we het juiste voertuig.',
        },
      ],
    },
    {
      slug: 'avtokran',
      group: 'ukraine',
      meta: {
        title: 'Mobiele kraan huren 25–50 t in Kyiv en omgeving',
        description:
          'Mobiele kraan voor montage, laden en hijsen van zware lasten. Hijsvermogen 25–50 t, berekening per uur, te combineren met een dieplader.',
      },
      card: { icon: 'crane', title: 'Mobiele kraan', text: 'Hijsen en monteren tot 50 t', price: 'op aanvraag' },
      h1: 'Mobiele kraan huren',
      lead: 'Mobiele kraan met 25–50 ton hijsvermogen voor laden, lossen en montage. Te combineren met een dieplader of trailer voor het vervoer.',
      bullets: ['25–50 t', 'Berekening per uur', 'Samen met het vervoer'],
      cargo: {
        title: 'Waarvoor',
        items: ['Machines op een dieplader laden', 'Staalconstructies monteren', 'Installaties plaatsen', 'Bouwmaterialen lossen', 'Modulaire gebouwen monteren'],
      },
      sections: [
        {
          title: 'Wat we nodig hebben voor de offerte',
          items: ['Gewicht en afmetingen van de last', 'Afstand van de kraan tot de montageplek', 'Adres en toegang', 'Geschatte werktijd'],
        },
      ],
      vehicles: ['crane', 'lowbed'],
      faq: [
        {
          q: 'Hoe wordt een mobiele kraan berekend?',
          a: 'Per uur, met een minimale tijd. Voorrijden buiten de stad berekenen we apart.',
        },
      ],
    },
    {
      slug: 'pereizd',
      group: 'ukraine',
      meta: {
        title: 'Verhuizen binnen Oekraïne en naar Europa',
        description:
          'Complete verhuizing: bestelbus 15–20 m³, sjouwers vanaf 6 €/uur, inpakken, naar een andere stad of het buitenland. Eigen voertuig vanaf 1,3 €/km.',
      },
      card: { icon: 'moving', title: 'Verhuizing', text: 'Woning, kantoor, andere stad of buitenland', price: 'vanaf 1,3 €/km' },
      h1: 'Verhuizing van woningen en kantoren',
      lead: 'We brengen uw spullen, meubels en apparaten naar een andere stad of een ander land. Op verzoek sjouwers, inpakken en demontage van meubels.',
      bullets: ['Eigen voertuig vanaf 1,3 €/km', 'Sjouwers vanaf 6 €/uur', 'Binnen Oekraïne en naar Europa'],
      priceFrom: 'vanaf 1,3 €/km',
      intro: {
        title: 'Verhuizen zonder zorgen',
        paragraphs: [
          'Verhuizen naar een andere stad is meer dan alleen een voertuig. Meubels moeten uit elkaar, spullen ingepakt, alles naar buiten en op de nieuwe plek net zo zorgvuldig weer naar binnen. We doen zoveel als u wilt: van alleen een voertuig tot de complete verhuizing.',
          'We kiezen het voertuig naar de hoeveelheid: voor een studio is een bestelbus van 15–20 m³ genoeg, voor meer is een vrachtwagen nodig. U kunt met uw spullen meerijden of alles aan ons overlaten.',
        ],
      },
      cargo: {
        title: 'Wat we verhuizen',
        items: ['Meubels', 'Huishoudelijke apparaten', 'Persoonlijke spullen in dozen', 'Kantoormeubels en apparatuur', 'Documenten en archieven', 'Kamerplanten'],
      },
      sections: [
        {
          title: 'Complete verhuizing',
          items: ['Voertuig naar de hoeveelheid', 'Mensen voor laden en lossen', 'Meubels demonteren en monteren', 'Verpakkingsmateriaal', 'Naar boven dragen'],
        },
        {
          title: 'Verhuizen naar het buitenland',
          text: 'We brengen spullen naar Nederland, België, Polen, Duitsland, Slovenië en andere Europese landen en helpen met de documenten voor de grens. De prijs berekenen we per geval: naar land, volume en wijze, eigen voertuig of deellading.',
        },
      ],
      prices: {
        title: 'Tarieven verhuizing',
        rows: [
          { label: 'Eigen voertuig 15–20 m³', value: 'vanaf 1,3 €/km' },
          { label: 'Deellading', value: 'vanaf 0,4 €/km' },
          { label: 'Sjouwer', value: 'vanaf 6 €/uur', note: 'minimaal 2 uur' },
          { label: 'Verhuizing naar Europa', value: 'vanaf 0,3 €/km' },
        ],
        note: 'De tarieven zijn richtprijzen. De exacte prijs noemen we zodra we het volume kennen.',
      },
      vehicles: ['bus', 't5'],
      faq: [
        {
          q: 'Hoe weet ik welk voertuig ik nodig heb?',
          a: 'Noem de grote stukken (kasten, bank, apparaten) en het aantal dozen bij benadering, of stuur foto\'s via een berichtenapp. De logistiek medewerker kiest het passende voertuig.',
        },
        {
          q: 'Kan het goedkoper?',
          a: 'Ja, als deellading: u betaalt alleen de plek die uw spullen innemen. De datum hangt dan af van de hoofdrit.',
        },
        {
          q: 'Mag er een huisdier mee?',
          a: 'Overleg met de logistiek medewerker: in sommige voertuigen kan het, met een begeleider.',
        },
      ],
    },
    {
      slug: 'zbirni',
      group: 'ukraine',
      meta: {
        title: 'Deellading binnen Oekraïne en naar Europa',
        description:
          'Deellading voor kleine partijen: u betaalt alleen uw eigen plek. In Oekraïne vanaf 0,4 €/km, naar Europa vanaf 0,4 €/km per pallet.',
      },
      card: { icon: 'groupage', title: 'Deellading', text: 'U betaalt alleen uw eigen plek', price: 'vanaf 0,4 €/km' },
      h1: 'Vervoer als deellading',
      lead: 'Een kleine partij heeft geen eigen voertuig nodig. We voegen uw lading toe aan een rit in dezelfde richting en u betaalt alleen de plek die ze inneemt.',
      bullets: ['Geen minimumgewicht', 'Binnen Oekraïne en naar Europa', 'Goedkoper dan een eigen voertuig'],
      priceFrom: 'vanaf 0,4 €/km',
      sections: [
        {
          title: 'Voor wie',
          items: ['Een paar pallets of dozen', 'Kleine verhuizing', 'Vaste kleine leveringen', 'Als de datum niet dringt'],
        },
        {
          title: 'Waar u rekening mee houdt',
          text: 'Een deellading is goedkoper, maar de laaddatum hangt af van de hoofdrit. Moet de lading op een vaste dag aankomen, dan is een eigen voertuig beter.',
        },
      ],
      prices: {
        title: 'Tarieven deellading',
        rows: [
          { label: 'Deellading in Oekraïne', value: 'vanaf 0,4 €/km' },
          { label: 'Pallet tot 300 kg naar Europa', value: 'vanaf 0,4 €/km' },
        ],
        note: 'De tarieven zijn richtprijzen en hangen af van route en volume.',
      },
      vehicles: ['bus', 'fura'],
      faq: [
        {
          q: 'Hoeveel goedkoper is een deellading?',
          a: 'Dat hangt af van volume en route. Hoe minder plek uw lading inneemt, hoe meer u bespaart ten opzichte van een eigen voertuig.',
        },
      ],
    },
    {
      slug: 'palety',
      group: 'ukraine',
      meta: {
        title: 'Palletvervoer in Oekraïne: 1 tot 34 pallets',
        description:
          'Vervoer van goederen op pallets: bestelbus tot 8–10 pallets, vrachtwagen tot 22, trailer tot 34. Huif, isotherm, laadklep, zijdelings laden.',
      },
      card: { icon: 'pallet', title: 'Pallets', text: '1 tot 34 pallets per rit', price: 'vanaf 1,3 €/km' },
      h1: 'Palletvervoer',
      lead: 'Van één pallet als deellading tot een volle trailer met 34 pallets. Het voertuig kiezen we naar aantal pallets, gewicht en laadwijze.',
      bullets: ['1–34 pallets', 'Laadklep en open huif', 'Isotherm voor voedsel'],
      priceFrom: 'vanaf 1,3 €/km',
      cargo: {
        title: 'Wat we op pallets vervoeren',
        items: ['Voedsel en dranken', 'Bouwmaterialen', 'Huishoudelijke apparaten', 'Goederen voor winkelketens', 'Elektromateriaal, kabels', 'Grondstoffen en eindproducten'],
      },
      sections: [
        {
          title: 'Hoeveel pallets passen erin',
          items: ['Bestelbus: tot 8–10 pallets', 'Vrachtwagen 5 t: tot 15–18 pallets', 'Vrachtwagen 10 t: tot 22 pallets', 'Trailer: tot 33–34 pallets'],
        },
      ],
      vehicles: ['bus', 't5', 't10', 'fura'],
      faq: [
        {
          q: 'Kan ik één pallet versturen?',
          a: 'Ja, als deellading met een voertuig dat uw kant op rijdt.',
        },
      ],
    },

    {
      slug: 'kyiv',
      group: 'ukraine',
      meta: {
        title: 'Goederenvervoer in Kyiv: stad, regio, Oekraïne',
        description:
          'Vervoer in Kyiv en omgeving: bestelbus vanaf 8 €/uur, sjouwers, verhuizing. Van Kyiv naar heel Oekraïne vanaf 1,3 €/km. Ophalen in elke wijk.',
      },
      card: { icon: 'city', title: 'Vervoer in Kyiv', text: 'Stad, omgeving en ritten vanuit Kyiv', price: 'vanaf 8 €/uur' },
      h1: 'Goederenvervoer in Kyiv',
      lead: 'We vervoeren in Kyiv, naar de omgeving of van Kyiv naar elke stad in Oekraïne. Bestelbus, vrachtwagen, sjouwers: wat de klus vraagt.',
      bullets: ['In de stad per uur', 'Regio Kyiv en heel Oekraïne', 'Sjouwers en verhuizing'],
      priceFrom: 'vanaf 8 €/uur',
      intro: {
        title: 'Bestelbus in Kyiv',
        paragraphs: [
          'In de stad rekenen we per uur: minimaal 2 uur, daarna betaalt u de werkelijke tijd. Buiten de stad geldt het kilometertarief.',
          'We rijden op beide oevers van de Dnipro en naar Brovary, Irpin, Boetsja, Vysjneve, Boryspil en andere plaatsen in de regio. Voor ritten van Kyiv naar andere steden gelden onze gewone tarieven voor Oekraïne.',
        ],
      },
      cargo: {
        title: 'Wat we in Kyiv vervoeren',
        items: ['Verhuizing van woningen en kantoren', 'Meubels en apparaten uit winkels', 'Bouwmaterialen', 'Goederen naar magazijnen en winkels', 'Afvoer van oude meubels', 'Machines'],
      },
      sections: [
        {
          title: 'Zo bespaart u',
          items: [
            'Reserveer vooraf, vooral voor eind van de maand en weekends',
            'Geef de juiste afmetingen en het juiste gewicht op, dan betaalt u niet voor te veel ruimte',
            'Zet alles klaar voordat het voertuig komt: ook wachten kost geld',
            'Laat apparaten en sanitair in de originele verpakking',
          ],
        },
      ],
      prices: {
        title: 'Tarieven in Kyiv',
        rows: [
          { label: 'Bestelbus in de stad', value: 'vanaf 8 €/uur', note: 'minimaal 2 uur' },
          { label: 'Vrachtwagen 3–5 t in de stad', value: 'vanaf 13 €/uur', note: 'minimaal 2 uur' },
          { label: 'Buiten de stad', value: 'vanaf 0,4 €/km' },
          { label: 'Sjouwer', value: 'vanaf 6 €/uur' },
          { label: 'Van Kyiv naar heel Oekraïne', value: 'vanaf 1,3 €/km' },
        ],
        note: 'De tarieven zijn richtprijzen. De exacte prijs krijgt u van de logistiek medewerker na uw aanvraag.',
      },
      vehicles: ['bus', 't5', 'manipulator'],
      faq: [
        {
          q: 'Hoe wordt een rit in de stad berekend?',
          a: 'Per uur: minimaal 2 uur, daarna de werkelijke tijd. Rijdt het voertuig de stad uit, dan komt het kilometertarief erbij.',
        },
        {
          q: 'Kan ik vandaag nog een voertuig krijgen?',
          a: 'Vaak wel, als er een vrij is. Wilt u zeker zijn van de tijd, reserveer dan vooraf.',
        },
        {
          q: 'Werkt u ook in de regio Kyiv?',
          a: 'Ja: Brovary, Boryspil, Irpin, Boetsja, Vysjneve, Oboechiv, Bila Tserkva en andere plaatsen.',
        },
      ],
    },
    {
      slug: 'refrigerator',
      group: 'ukraine',
      meta: {
        title: 'Koeltransport binnen Oekraïne en naar Europa',
        description:
          'Koelwagens van 1,5 tot 22 t voor voedsel en temperatuurgevoelige lading. Van −20 tot +20 °C. In Oekraïne vanaf 1,7 €/km.',
      },
      card: { icon: 'reefer', title: 'Koeltransport', text: 'Voedsel en temperatuurgevoelige lading', price: 'vanaf 1,7 €/km' },
      h1: 'Koeltransport',
      lead: 'We vervoeren voedsel, medicijnen, bloemen en andere lading die een vaste temperatuur nodig heeft: binnen Oekraïne en naar Europese landen.',
      bullets: ['1,5 tot 22 t', 'van −20 tot +20 °C', 'Voorgekoeld vóór het laden'],
      priceFrom: 'vanaf 1,7 €/km',
      cargo: {
        title: 'Wat we vervoeren',
        items: ['Vlees en vis', 'Zuivel', 'Groente en fruit', 'Diepvries', 'Zoetwaren', 'Medicijnen', 'Bloemen en planten', 'Dranken'],
      },
      sections: [
        {
          title: 'Zo houden we de temperatuur vast',
          items: [
            'De temperatuur spreken we vóór het laden af en zetten we in de transportopdracht',
            'Het voertuig komt al gekoeld op de gewenste temperatuur aan',
            'De temperatuur blijft op peil tot het lossen',
          ],
        },
        {
          title: 'Isotherm of koelwagen',
          text: 'Isotherm houdt de temperatuur alleen vast en past dus bij korte ritten en lading zonder strenge eisen. Een koelwagen heeft een koelaggregaat en houdt de ingestelde temperatuur ook op lange afstanden.',
        },
      ],
      prices: {
        title: 'Tarieven koeltransport',
        rows: [
          { label: 'Koelwagen tot 5 t', value: 'vanaf 2,1 €/km' },
          { label: 'Koeltrailer 22 t', value: 'vanaf 1,7 €/km' },
        ],
        note: 'De tarieven zijn richtprijzen en hangen af van temperatuur en route.',
      },
      vehicles: ['reefer', 't5'],
      faq: [
        {
          q: 'Kan verschillend voedsel samen worden vervoerd?',
          a: 'Alleen als het dezelfde temperatuur nodig heeft en geen geur overdraagt. Vermeld in de aanvraag om welke goederen het gaat.',
        },
        {
          q: 'Zijn er documenten nodig voor voedsel?',
          a: 'Ja, voor voedsel zijn begeleidende documenten van de afzender nodig. Bij internationale ritten zijn het er meer, de logistiek medewerker vertelt u welke.',
        },
      ],
    },
    {
      slug: 'bulk',
      group: 'ukraine',
      meta: {
        title: 'Vervoer van stortgoed met kippers',
        description:
          'Zand, grind, grond, graan, kunstmest: kippers en graanwagens van 20–60 m³ in heel Oekraïne. Vanaf 2,1 €/km, volle ladingen.',
      },
      card: { icon: 'bulk', title: 'Stortgoed', text: 'Kippers en graanwagens 20–60 m³', price: 'vanaf 2,1 €/km' },
      h1: 'Vervoer van stortgoed',
      lead: 'Kippers en graanwagens voor los bouwmateriaal, graan en kunstmest. Volle ladingen naar de bouwplaats, de silo of het magazijn.',
      bullets: ['Laadbak 20–60 m³', 'Kippers en graanwagens', 'In heel Oekraïne'],
      priceFrom: 'vanaf 2,1 €/km',
      cargo: {
        title: 'Wat we vervoeren',
        items: ['Zand, split, steenslag, grind', 'Grond en teelaarde', 'Geëxpandeerde klei', 'Tarwe, mais, gerst', 'Zonnebloem, koolzaad, soja', 'Minerale meststoffen', 'Cement, zout', 'Turf, kolen'],
      },
      sections: [
        {
          title: 'Voertuigen',
          items: ['Kipper: voor bouwmateriaal en grond', 'Graanwagen: voor graan, oliezaden en kunstmest', 'Kipoplegger: voor grote volumes'],
        },
      ],
      prices: {
        title: 'Tarieven',
        rows: [{ label: 'Kipper / graanwagen', value: 'vanaf 2,1 €/km' }],
        note: 'De prijs hangt af van volume, afstand en aantal ritten.',
      },
      vehicles: ['tipper'],
      faq: [
        {
          q: 'Kan ik meerdere voertuigen tegelijk bestellen?',
          a: 'Ja, bij grote volumes sturen we meerdere voertuigen naar één laadplaats. Vermeld het volume in de aanvraag.',
        },
      ],
    },
    {
      slug: 'liquid',
      group: 'ukraine',
      meta: {
        title: 'Vloeistoftransport per tankwagen',
        description:
          'Vloeibare voeding en technische vloeistoffen, olie, water, brandstof: tankwagens van 20–40 m³ in Oekraïne en naar Europa. Tank naar lading.',
      },
      card: { icon: 'liquid', title: 'Vloeistoffen', text: 'Tankwagens 20–40 m³', price: 'vanaf 2,1 €/km' },
      h1: 'Vervoer van vloeistoffen',
      lead: 'De tank kiezen we naar soort, eigenschappen en volume van de vloeistof: voeding, chemie of brandstof. Volle ladingen in Oekraïne en naar de EU.',
      bullets: ['Tankwagens 20–40 m³', 'voeding, chemie, brandstof', 'Binnen Oekraïne en naar Europa'],
      priceFrom: 'vanaf 2,1 €/km',
      cargo: {
        title: 'Wat we vervoeren',
        items: ['Plantaardige olie', 'Melk en zuivelgrondstoffen', 'Melasse', 'Drink- en proceswater', 'Technische vloeistoffen', 'Vloeibare meststoffen', 'Brandstof en olieproducten', 'Bitumen'],
      },
      sections: [
        {
          title: 'Types tankwagens',
          items: ['Voeding: roestvrij staal, voor voedsel', 'Chemie: voor technische vloeistoffen en meststoffen', 'Brandstof: voor olieproducten', 'Bitumen: verwarmd'],
        },
      ],
      prices: {
        title: 'Tarieven',
        rows: [{ label: 'Tankwagen', value: 'vanaf 2,1 €/km' }],
        note: 'De prijs hangt af van type tank, volume en route.',
      },
      vehicles: ['tanker'],
      faq: [
        {
          q: 'Moet de tank worden gereinigd?',
          a: 'Voor voedsel moet de tank schoon zijn en voorbereid op het product. De reinigingseisen spreken we vooraf af.',
        },
      ],
    },

    // ——— International ———
    {
      slug: 'europe',
      group: 'international',
      meta: {
        title: 'Vervoer tussen Oekraïne en Europa',
        description:
          'Vervoer tussen Oekraïne en Nederland, België, Polen, Duitsland en andere EU-landen. Bestelbus vanaf 1,2 €/km, trailer vanaf 1,5 €/km, deellading.',
      },
      card: { icon: 'europe', title: 'Europa', text: 'Oekraïne ↔ EU en ritten in Europa', price: 'vanaf 1,2 €/km' },
      h1: 'Goederenvervoer Oekraïne – Europa',
      lead: 'We vervoeren van Oekraïne naar EU-landen en terug, en ook tussen Europese landen. Met een eigen voertuig of als deellading van elk gewicht.',
      bullets: ['Bestelbus, trailer, dieplader, autotransporter', 'Deellading van elk gewicht', 'CMR en inklaring'],
      priceFrom: 'vanaf 1,2 €/km',
      intro: {
        title: 'Vervoer tussen Oekraïne en de EU',
        paragraphs: [
          'We vervoeren commerciële lading, persoonlijke spullen, machines en auto\'s van Oekraïne naar Europese landen en terug. Een eigen voertuig past als de datum telt; een deellading als de partij klein is en u wilt besparen.',
          'Wij regelen de grensdocumenten en de inklaring via een douane-expediteur. U geeft de lading af op de laadplaats en de ontvanger krijgt ze aan de deur.',
        ],
      },
      cargo: {
        title: 'Wat we vervoeren',
        items: ['Commerciële lading', 'Pallets en deellading', 'Installaties en machines', 'Verhuisgoederen', 'Auto\'s', 'Buitenmaatse lading'],
      },
      sections: [
        {
          title: 'Landen',
          text: 'Nederland, België, Duitsland, Oostenrijk, Polen, Tsjechië, Slowakije, Hongarije, Slovenië, Kroatië, Italië, Frankrijk, Spanje, Litouwen, Letland, Estland, Roemenië, Bulgarije en andere.',
        },
        {
          title: 'Van deur tot deur',
          items: ['Voertuig dat bij uw lading past', 'Laden op uw adres', 'CMR en begeleidende documenten', 'Inklaring via een douane-expediteur', 'Levering tot aan de deur van de ontvanger'],
        },
      ],
      prices: {
        title: 'Richtprijzen',
        rows: [
          { label: 'Bestelbus tot 2 t', value: 'vanaf 1,2 €/km' },
          { label: 'Trekker met oplegger 22 t', value: 'vanaf 1,5 €/km' },
          { label: 'Pallet tot 300 kg (deellading)', value: 'vanaf 0,4 €/km' },
          { label: 'Oekraïne – Polen, trailer', value: 'vanaf 1.000 €' },
          { label: 'Oekraïne – Duitsland, trailer', value: 'vanaf 2.000 €' },
        ],
        note: 'De prijzen zijn richtprijzen: ze hangen af van volume, route, seizoen en retourlading.',
      },
      vehicles: ['bus', 'fura', 'carrier', 'lowbed'],
      faq: [
        {
          q: 'Welke documenten zijn nodig?',
          a: 'Voor commerciële lading: factuur, paklijst en documenten bij de goederen; de CMR maken wij op. Voor persoonlijke spullen is de lijst korter, de logistiek medewerker helpt u.',
        },
        {
          q: 'Hoe lang duurt levering naar Europa?',
          a: 'Dat hangt af van het land en de wachttijd aan de grens. De logistiek medewerker noemt de verwachte tijd voor uw route.',
        },
        {
          q: 'Rijdt u ook in Europa zonder Oekraïne aan te doen?',
          a: 'Ja, we regelen ook vervoer tussen EU-landen.',
        },
      ],
    },
    {
      slug: 'china',
      group: 'international',
      meta: {
        title: 'Vracht van China naar Oekraïne over zee en per lucht',
        description:
          'Uit China van deur tot deur: zee vanaf 55 dagen, lucht vanaf 14 dagen. Groepage en volle containers, inklaring, levering aan de deur.',
      },
      card: { icon: 'china', title: 'Vracht uit China', text: 'Zee en lucht, van deur tot deur', price: 'op aanvraag' },
      h1: 'Vracht uit China',
      lead: 'We halen de goederen op bij de leverancier in China, brengen ze over zee of door de lucht via Europa, klaren ze in en leveren ze in uw magazijn.',
      bullets: ['Elk gewicht', 'Zee vanaf 55 dagen, lucht vanaf 14', 'Inklaring en levering aan de deur'],
      priceFrom: 'op aanvraag',
      intro: {
        title: 'Import uit China van deur tot deur',
        paragraphs: [
          'China is de belangrijkste bron voor marktplaatsen, winkels en producenten. We regelen de hele keten: van het magazijn van de leverancier in China tot uw magazijn in Oekraïne.',
          'De keuze hangt af van spoed en budget. Zee is goedkoper maar langzamer, lucht is snel maar duurder. We berekenen beide opties en zeggen welke bij uw goederen past.',
        ],
      },
      cargo: {
        title: 'Wat er uit China komt',
        items: ['Machines en werktuigmachines', 'Elektronica', 'Bouwmaterialen', 'Autoaccessoires en onderdelen', 'Meubels en beslag', 'Huishoudelijke apparaten', 'Goederen voor online marktplaatsen'],
      },
      sections: [
        {
          title: 'Vervoerswijzen',
          items: [
            'Zee: het goedkoopst, vanaf 55–60 dagen via Europese havens (Gdańsk, Gdynia, Constanța), daarna over de weg naar Oekraïne',
            'Lucht: vanaf 14 dagen tot Kyiv, voor spoed en waardevolle lading, een paar keer duurder dan zee',
            'Volle container (FCL) 20’ of 40’: u betaalt de hele container',
            'Groepagecontainer (LCL): uw goederen reizen met andere mee, u betaalt uw eigen kuubs',
          ],
        },
        {
          title: 'Zo gaat het',
          items: [
            'U geeft gewicht, volume, soort goederen, factuurwaarde en gewenste vervoerswijze door',
            'We spreken route, termijn en prijs af',
            'We halen de goederen op bij de leverancier, controleren ze en bundelen ze zo nodig in een magazijn in China',
            'We versturen over zee of door de lucht',
            'Inklaring in Oekraïne: aangifte, goederencodes, betaling van de heffingen',
            'We leveren in uw magazijn of op uw adres, volledige betaling vóór het lossen',
          ],
        },
      ],
      prices: {
        title: 'Waar de prijs van afhangt',
        rows: [
          { label: 'Gewicht en volume', value: 'kg of m³' },
          { label: 'Vervoerswijze', value: 'zee / lucht' },
          { label: 'Soort goederen en heffingen', value: 'volgens de goederencode' },
          { label: 'Verzekering en verpakking', value: 'op verzoek' },
        ],
        note: 'De prijs stellen we vast na berekening van de route voor uw goederen.',
      },
      vehicles: ['fura', 'bus'],
      faq: [
        {
          q: 'Wat is de kleinste zending?',
          a: 'Elk gewicht, als groepage. Bij grote hoeveelheden is een volle container voordeliger.',
        },
        {
          q: 'Zee of lucht?',
          a: 'Zee is voor geplande inkoop en zware lading: goedkoop, maar vanaf 55 dagen. Lucht als de goederen snel nodig zijn, of duur en licht.',
        },
        {
          q: 'Helpt u met de inklaring?',
          a: 'Ja, dat loopt via een douane-expediteur: aangifte, indeling van de goederen, berekening en betaling van de heffingen.',
        },
        {
          q: 'Vervoert u per spoor?',
          a: 'Nee, spoorvervoer bieden we niet aan. Alleen zee, lucht en weg.',
        },
      ],
    },
    {
      slug: 'sea',
      group: 'international',
      meta: {
        title: 'Containervervoer over zee: FCL en LCL',
        description:
          'Zeevracht in 20’- en 40’-containers en als groepage via Europese havens met levering in Oekraïne. Inklaring van deur tot deur.',
      },
      card: { icon: 'sea', title: 'Zeevracht', text: 'FCL-containers en LCL', price: 'per m³' },
      h1: 'Containervervoer over zee',
      lead: 'Grote partijen over zee in containers of als groepage via Europese havens, daarna over de weg naar uw magazijn.',
      bullets: ['Containers 20’, 40’, 40’ HC', 'Groepage vanaf 1 m³', 'Van haven tot magazijn, van deur tot deur'],
      cargo: {
        title: 'Wat er over zee gaat',
        items: ['Grote partijen goederen', 'Grondstoffen', 'Machines en werktuigmachines', 'Buitenmaatse lading in opentopcontainers', 'Voedsel in koelcontainers'],
      },
      sections: [
        {
          title: 'FCL of LCL',
          items: [
            'FCL (full container load): de hele container is van u, voordelig vanaf 15–20 m³',
            'LCL (less than container load): u betaalt uw eigen kuubs of tonnen, de rest vullen andere klanten',
          ],
        },
        {
          title: 'Containertypes',
          items: ['20’: tot ~28 t, ~33 m³', '40’: tot ~27 t, ~67 m³', '40’ High Cube: ~76 m³', 'Open Top voor buitenmaatse lading, koelcontainers voor voedsel'],
        },
      ],
      vehicles: ['fura'],
      faq: [
        {
          q: 'Hoe lang duurt zeevracht?',
          a: 'Uit China vanaf 55–60 dagen tot in Oekraïne, inclusief levering vanaf de Europese haven. De exacte tijd hangt af van de laadhaven en de vaarschema\'s.',
        },
        {
          q: 'Welke havens gebruikt u?',
          a: 'Meestal Gdańsk, Gdynia en Constanța, daarna gaat de lading over de weg naar Oekraïne.',
        },
      ],
    },
    {
      slug: 'air',
      group: 'international',
      meta: {
        title: 'Luchtvracht naar Oekraïne',
        description:
          'Luchtvracht via Europese luchthavens, daarna over de weg naar Oekraïne. Vanaf 14 dagen uit China, voor spoed en waardevolle lading. Prijs per kg.',
      },
      card: { icon: 'air', title: 'Luchtvracht', text: 'Spoed en waardevolle lading', price: 'per kg' },
      h1: 'Luchtvracht',
      lead: 'Als u de goederen snel nodig hebt. Per vliegtuig naar Europese luchthavens, daarna over de weg naar de grens, langs de douane en tot aan uw deur.',
      bullets: ['Vanaf 14 dagen uit China', 'Prijs per kilogram', 'Inklaring'],
      cargo: {
        title: 'Wat er door de lucht gaat',
        items: ['Elektronica', 'Onderdelen', 'Monsters', 'Medische producten', 'Kleding en accessoires', 'Dringende onderdelen'],
      },
      sections: [
        {
          title: 'Wanneer lucht kiezen',
          text: 'Luchtvracht is een paar keer duurder dan zeevracht, maar veel sneller. Het past bij lichte, waardevolle en dringende lading, als stilstand meer zou kosten dan het vervoer.',
        },
        {
          title: 'Hoe het gewicht wordt berekend',
          text: 'Het hoogste van twee gewichten telt: het werkelijke of het volumegewicht (volume omgerekend naar kilogram). Daarom zijn lichte maar grote dozen duurder.',
        },
      ],
      vehicles: ['bus'],
      faq: [
        {
          q: 'Wat mag niet door de lucht?',
          a: 'Voor gevaarlijke stoffen, sommige batterijen en vloeistoffen gelden aparte regels of ze worden niet aangenomen. Vermeld in de aanvraag om welke goederen het gaat.',
        },
      ],
    },
    {
      slug: 'poland',
      group: 'international',
      meta: {
        title: 'Vervoer Oekraïne – Polen en Polen – Oekraïne',
        description:
          'Vervoer naar en van Polen: Warschau, Wrocław, Poznań, Gdańsk, Lublin. Trailer vanaf 1.000 €, bestelbus vanaf 400 €, deellading van elk gewicht.',
      },
      card: { icon: 'flag', title: 'Polen', text: 'Onze meest gevraagde route', price: 'vanaf 400 €' },
      h1: 'Goederenvervoer Oekraïne – Polen',
      lead: 'We rijden elke week naar Polen en terug: bestelbus, trailer of deellading. Warschau, Wrocław, Poznań, Krakau, Gdańsk, Lublin en andere steden.',
      bullets: ['Bestelbus vanaf 400 €, trailer vanaf 1.000 €', 'Deellading van elk gewicht', 'CMR en douane'],
      priceFrom: 'vanaf 400 €',
      cargo: {
        title: 'Wat we vervoeren',
        items: ['Goederen op pallets', 'Apparatuur', 'Meubels', 'Bouwmaterialen', 'Persoonlijke spullen', 'Auto\'s en machines'],
      },
      sections: [
        {
          title: 'Steden',
          text: 'Warschau, Krakau, Wrocław, Poznań, Łódź, Gdańsk, Gdynia, Szczecin, Lublin, Rzeszów, Chełm, Katowice en elk ander adres in Polen.',
        },
        {
          title: 'Via Poolse havens',
          text: 'Gdańsk en Gdynia zijn de belangrijkste toegangspoorten voor zeecontainers uit China. We halen de container in de haven op en brengen de lading over de weg naar Oekraïne.',
        },
      ],
      prices: {
        title: 'Richtprijzen',
        rows: [
          { label: 'Bestelbus tot 2 t', value: 'vanaf 400 €' },
          { label: 'Trekker met oplegger 22 t', value: 'vanaf 1.000 €' },
          { label: 'Deellading', value: 'vanaf 0,4 €/km per pallet' },
        ],
        note: 'De prijs hangt af van stad, volume en retourlading.',
      },
      vehicles: ['bus', 'fura'],
      faq: [
        {
          q: 'Hoe lang duurt levering naar Polen?',
          a: 'Dat hangt af van de stad en de wachttijd aan de grens. De logistiek medewerker noemt de verwachte tijd voor uw route.',
        },
      ],
    },
    {
      slug: 'customs',
      group: 'international',
      meta: {
        title: 'Inklaring en magazijn aan de Poolse grens',
        description: 'In- en uitklaring, T1, EUR.1, TIR, opslag en overslag aan de grens tussen Oekraïne en Polen.',
      },
      card: { icon: 'docs', title: 'Douane en magazijn', text: 'Inklaring, opslag, overslag', price: 'op aanvraag' },
      h1: 'Inklaring en magazijn aan de Poolse grens',
      lead: 'Met partners aan de Poolse grens regelen we de documenten en slaan we de lading op, zodat ze zonder vertraging verder kan.',
      bullets: ['Import, export, transit', 'T1, EUR.1, EX, TIR', 'Opslag, overslag, consolidatie'],
      sections: [
        {
          title: 'Inklaring',
          items: [
            'T1-document: transit opmaken en begeleiden',
            'Import: inklaring bij binnenkomst in de EU',
            'EX-document: uitvoer van goederen uit de EU',
            'Oorsprongscertificaat EUR.1',
            'Transitaangifte voor lading van buiten de EU (China, VS, Zuid-Korea en andere)',
            'TIR-carnet: opmaken en begeleiden',
          ],
        },
        {
          title: 'Magazijn en logistiek',
          items: ['Opslag', 'Overslag', 'Zendingen bundelen en splitsen', 'Vervoer zoeken', 'Lading ophalen op luchthavens en in havens', 'Verkoop van goederen in transit'],
        },
        {
          title: 'Documenten en advies',
          items: ['Volledige verzorging van douane- en transportdocumenten', 'Advies over douaneprocedures en buitenlandse handel'],
        },
      ],
      vehicles: ['fura'],
      faq: [
        { q: 'Wat kost inklaring?', a: 'Dat hangt af van de procedure en de lading. Schrijf ons wat u waarheen vervoert, dan noemen we de prijs.' },
        { q: 'Kan ik alleen douane of opslag bestellen, zonder vervoer?', a: 'Ja, inklaring en opslag zijn ook los te bestellen.' },
      ],
    },
    {
      slug: 'asia',
      group: 'international',
      meta: {
        title: 'Goederenvervoer van Azië naar Oekraïne',
        description: 'Lading uit Azië: China, Turkije, India, Vietnam. Zeecontainers en luchtvracht met inklaring.',
      },
      card: { icon: 'china', title: 'Azië', text: 'China, Turkije, India en andere', price: 'op aanvraag' },
      h1: 'Goederenvervoer van Azië naar Oekraïne',
      lead: 'We brengen goederen uit Aziatische landen over zee of door de lucht: van ophalen bij de leverancier tot uw magazijn in Oekraïne.',
      bullets: ['China, Turkije, India, Vietnam', 'Zee FCL/LCL of lucht', 'Inklaring via een douane-expediteur'],
      cargo: { title: 'Wat we vervoeren', items: ['Commerciële lading', 'Pallets', 'Machines', 'Containers'] },
      sections: [{ title: 'Hoe we vervoeren', text: 'Over zee in volle of groepagecontainers, door de lucht bij spoed, daarna over de weg in Oekraïne.' }],
      vehicles: ['fura'],
      faq: [
        { q: 'Wat kost vervoer uit Azië?', a: 'Elke zending berekenen we apart: naar land, volume, gewicht en vervoerswijze.' },
        { q: 'Welke documenten zijn vereist?', a: 'Factuur en documenten bij de goederen; de inklaring doet de douane-expediteur.' },
      ],
    },
    {
      slug: 'usa',
      group: 'international',
      meta: {
        title: 'Goederenvervoer VS – Oekraïne',
        description: 'Lading uit de VS naar Oekraïne en naar de VS: zeecontainers en luchtvracht met inklaring.',
      },
      card: { icon: 'air', title: 'VS', text: 'Zee en lucht, in beide richtingen', price: 'op aanvraag' },
      h1: 'Goederenvervoer VS – Oekraïne',
      lead: 'We regelen vervoer tussen de VS en Oekraïne over zee of door de lucht, van deur tot deur.',
      bullets: ['Zee: FCL-containers en LCL-groepage', 'Lucht voor spoedlading', 'Inklaring via een douane-expediteur'],
      cargo: { title: 'Wat we vervoeren', items: ['Commerciële lading', 'Pallets', 'Machines', 'Containers'] },
      sections: [{ title: 'Hoe we vervoeren', text: 'Over zee via Europese havens of door de lucht, daarna over de weg naar uw adres.' }],
      vehicles: ['fura'],
      faq: [
        { q: 'Wat kost vervoer uit de VS?', a: 'Elke zending berekenen we apart: naar volume, gewicht, stad en vervoerswijze.' },
        { q: 'Welke documenten zijn vereist?', a: 'Factuur en documenten bij de goederen; de inklaring doet de douane-expediteur.' },
      ],
    },
    {
      slug: 'uae',
      group: 'international',
      meta: {
        title: 'Lading uit de Emiraten naar Oekraïne en terug',
        description:
          'Vervoer VAE – Oekraïne: Dubai, Sharjah, Abu Dhabi. FCL- en LCL-containers via de haven van Jebel Ali, spoed door de lucht, inklaring.',
      },
      card: { icon: 'sea', title: 'VAE', text: 'Dubai, zee en lucht', price: 'op aanvraag' },
      h1: 'Goederenvervoer VAE – Oekraïne',
      lead: 'We halen de goederen op bij de leverancier in Dubai, Sharjah of Abu Dhabi, brengen ze over zee of door de lucht, klaren ze in en leveren ze in uw magazijn. Ook andersom: van Oekraïne naar de Emiraten.',
      bullets: ['Dubai, Sharjah, Abu Dhabi', 'Zee FCL/LCL of lucht', 'Inklaring en levering aan de deur'],
      priceFrom: 'op aanvraag',
      intro: {
        title: 'Import uit de Emiraten, compleet geregeld',
        paragraphs: [
          'De VAE zijn een van de grootste handelsknooppunten ter wereld. Via Dubai gaan goederen uit Azië, het Midden-Oosten en Afrika, met duizenden groothandels en vrijhandelszones.',
          'We nemen de hele keten over: ophalen bij de leverancier, vervoer over zee of door de lucht, inklaring en levering in Oekraïne. We berekenen beide opties en zeggen welke bij uw goederen past.',
        ],
      },
      cargo: {
        title: 'Wat er uit de VAE komt',
        items: ['Elektronica en huishoudelijke apparaten', 'Auto-onderdelen en banden', 'Machines', 'Bouwmaterialen', 'Goederen voor online marktplaatsen', 'Voedsel en dranken', 'Lading uit vrijhandelszones'],
      },
      sections: [
        {
          title: 'Vervoerswijzen',
          items: [
            'Zee: de belangrijkste optie voor grote partijen, containers uit de haven van Jebel Ali (Dubai) via Europese havens, daarna over de weg naar Oekraïne',
            'Volle container (FCL) 20’ of 40’: u betaalt de hele container',
            'Groepage (LCL): u betaalt alleen uw eigen kuubs',
            'Lucht: voor spoed, waardevolle en lichte lading via de luchthavens van Dubai',
          ],
        },
        {
          title: 'Zo gaat het',
          items: [
            'U geeft gewicht, volume, soort goederen, factuurwaarde en adres van de leverancier door',
            'We spreken route, termijn en prijs af',
            'We halen de goederen op bij de leverancier of in de vrijhandelszone en maken ze klaar voor verzending',
            'We versturen over zee of door de lucht',
            'Inklaring in Oekraïne via een douane-expediteur: aangifte, goederencodes, heffingen',
            'We leveren in uw magazijn of op uw adres',
          ],
        },
      ],
      prices: {
        title: 'Waar de prijs van afhangt',
        rows: [
          { label: 'Gewicht en volume', value: 'kg of m³' },
          { label: 'Vervoerswijze', value: 'zee / lucht' },
          { label: 'Soort goederen en heffingen', value: 'volgens de goederencode' },
          { label: 'Verzekering en verpakking', value: 'op verzoek' },
        ],
        note: 'De prijs stellen we vast na berekening van de route voor uw goederen.',
      },
      vehicles: ['fura', 'bus'],
      faq: [
        { q: 'Wat kost vervoer uit de VAE?', a: 'Elke zending berekenen we apart: naar gewicht, volume, vervoerswijze en heffingen. Schrijf ons wat u vervoert, dan rekenen we het uit.' },
        { q: 'Zee of lucht?', a: 'Zee is voor grote en zware partijen: goedkoper, maar langzamer. Lucht als de goederen snel nodig zijn, of waardevol en licht.' },
        { q: 'Helpt u met de inklaring?', a: 'Ja, dat loopt via een douane-expediteur: aangifte, indeling van de goederen, berekening en betaling van de heffingen.' },
        { q: 'Vervoert u ook van Oekraïne naar de VAE?', a: 'Ja, we regelen ook de andere richting over zee of door de lucht, met uitklaring.' },
        { q: 'Welke documenten zijn vereist?', a: 'Factuur, paklijst en documenten bij de goederen. De overige transport- en douanedocumenten maken wij op.' },
      ],
    },
    {
      slug: 'slovenia',
      group: 'international',
      meta: {
        title: 'Vervoer Oekraïne – Slovenië',
        description: 'Vervoer naar en van Slovenië: Ljubljana, Maribor, Koper. Eigen voertuig, deellading, lading via de haven van Koper.',
      },
      card: { icon: 'flag', title: 'Slovenië', text: 'Ljubljana, Maribor, haven van Koper', price: 'op aanvraag' },
      h1: 'Goederenvervoer Oekraïne – Slovenië',
      lead: 'We hebben een vertegenwoordiging in Slovenië en kennen deze route dus goed. We rijden tussen Oekraïne en Slovenië en via Slovenië naar de rest van Europa.',
      bullets: ['Ljubljana, Maribor, Celje, Koper', 'Eigen voertuig of deellading', 'Lading via de haven van Koper'],
      cargo: {
        title: 'Wat we vervoeren',
        items: ['Commerciële lading', 'Pallets', 'Machines', 'Verhuisgoederen', 'Zeecontainers uit Koper'],
      },
      sections: [
        {
          title: 'Haven van Koper',
          text: 'Koper is de Sloveense zeehaven aan de Adriatische Zee, waar een deel van de lading uit Azië naar Midden-Europa langskomt. We regelen vervoer van de haven naar Oekraïne of andere EU-landen.',
        },
        {
          title: 'Via Slovenië',
          text: 'Slovenië is een handig punt voor ritten naar Oostenrijk, Italië, Kroatië en de Balkan. We berekenen de route naar uw adres.',
        },
      ],
      vehicles: ['bus', 't5', 't10', 'fura', 'coupler', 'reefer', 'carrier', 'lowbed'],
      faq: [
        {
          q: 'Wat kost vervoer naar Slovenië?',
          a: 'We berekenen het per route: het hangt af van volume, stad en wijze (eigen voertuig of deellading). Ter indicatie: een trailer in Europa kost 1,5 €/km.',
        },
      ],
    },
  ],

  pricesPage: {
    meta: {
      title: 'Transporttarieven per km in Oekraïne en Europa',
      description:
        'Richttarieven in Oekraïne: bestelbus vanaf 1,3 €/km, 5 t vanaf 1,7, 10 t vanaf 2,1, trailer vanaf 1,5. Prijzen voor Europa, sjouwers, verhuizing.',
    },
    h1: 'Tarieven goederenvervoer',
    lead: 'Richttarieven om uw budget te plannen. De exacte prijs krijgt u van de logistiek medewerker na uw aanvraag; die staat in de transportopdracht.',
    ukraineTitle: 'In Oekraïne, eigen voertuig',
    ukraineRows: [
      { label: 'Bestelbus tot 2 t, tot 20 m³', value: 'vanaf 1,3 €/km' },
      { label: 'Vrachtwagen tot 5 t', value: 'vanaf 1,7 €/km' },
      { label: 'Vrachtwagen tot 10 t', value: 'vanaf 2,1 €/km' },
      { label: 'Trailer tot 22 t', value: 'vanaf 1,5 €/km' },
      { label: 'Combi tot 120 m³', value: 'vanaf 1,7 €/km' },
      { label: 'Koeltrailer 22 t', value: 'vanaf 1,7 €/km' },
      { label: 'Kipper / graanwagen', value: 'vanaf 2,1 €/km' },
      { label: 'Tankwagen', value: 'vanaf 2,1 €/km' },
      { label: 'Autotransporter', value: 'vanaf 0,9 €/km' },
      { label: 'Kraanwagen', value: 'vanaf 2,1 €/km' },
      { label: 'Dieplader (buitenmaatse lading)', value: 'vanaf 2,1 €/km' },
      { label: 'Mobiele kraan', value: 'op aanvraag' },
    ],
    extraTitle: 'Verhuizing en extra diensten',
    extraRows: [
      { label: 'Verhuizing, eigen voertuig 15–20 m³', value: 'vanaf 1,3 €/km' },
      { label: 'Deellading in Oekraïne', value: 'vanaf 0,4 €/km' },
      { label: 'Sjouwer', value: 'vanaf 6 €/uur', note: 'minimaal 2 uur' },
    ],
    europeTitle: 'Europa',
    europeRows: [
      { label: 'Bestelbus tot 2 t', value: 'vanaf 1,2 €/km' },
      { label: 'Trekker met oplegger 22 t', value: 'vanaf 1,5 €/km' },
      { label: 'Pallet tot 300 kg (deellading)', value: 'vanaf 0,4 €/km' },
      { label: 'Oekraïne – Polen, trailer', value: 'vanaf 1.000 €' },
      { label: 'Oekraïne – Duitsland, trailer', value: 'vanaf 2.000 €' },
    ],
    note: 'De prijzen zijn richtprijzen en kunnen veranderen. Het eindbedrag hangt af van lading, route en datum.',
    factorsTitle: 'Wat de prijs bepaalt',
    factors: [
      'Afstand en type voertuig',
      'Gewicht, volume en bijzonderheden van de lading',
      'Aantal laad- en losadressen',
      'Sjouwers, laadklep, wachttijd',
      'Vrije voertuigen in de regio en retourladingen',
      'Spoed',
    ],
    faq: [
      {
        q: 'Waarom staan er ‘vanaf’-prijzen?',
        a: 'Het vanaf-tarief is het minimum voor een eigen voertuig op een veelgevraagde route. Zonder retourlading, met meerdere stops of sjouwers wordt het duurder.',
      },
      {
        q: 'Kan de prijs na de afspraak nog veranderen?',
        a: 'Nee, zolang de ladinggegevens en de route gelijk blijven: we zetten de prijs in de transportopdracht.',
      },
    ],
  },

  contactsPage: {
    meta: {
      title: 'Contact: telefoon, Viber, Telegram, WhatsApp',
      description: 'Telefoon, Viber, Telegram, WhatsApp en e-mail van GR Logistics. Kyiv, Oekraïne, en Slovenië.',
    },
    h1: 'Contact',
    lead: 'Bel of schrijf ons via uw favoriete app. Geef voor een offerte de route, het gewicht en het volume van de lading door.',
    aboutTitle: 'Over ons',
    about: [
      'GR Logistics regelt goederenvervoer binnen Oekraïne en naar het buitenland: over de weg, over zee en door de lucht. We kiezen het voertuig naar de lading: van bestelbus tot trailer, dieplader, autotransporter of kraanwagen. Ook de inklaring in Oekraïne en Europa regelen we.',
      'We zijn aanwezig in Oekraïne, Polen en Slovenië. We werken met bedrijven en particulieren.',
    ],
    hours: 'Aanvragen van de site komen direct bij ons binnen via Telegram',
  },

  thanksPage: {
    meta: { title: 'Bedankt voor uw aanvraag', description: 'Aanvraag ontvangen.' },
    h1: 'Bedankt, we hebben uw aanvraag ontvangen',
    lead: 'De logistiek medewerker belt u, bespreekt de details en noemt de prijs. Is het dringend, bel of schrijf dan.',
    next: 'Wat er nu gebeurt',
  },
}
