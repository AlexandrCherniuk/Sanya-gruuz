// Deutsche Version. Gleiche Struktur und Fakten wie ua.ts, geschrieben für Leser in Deutschland,
// Österreich und der Schweiz: Firmen und Privatkunden, die in die Ukraine und zurück, durch Europa
// oder innerhalb der Ukraine transportieren. Preise in EUR, dieselben Sätze wie in sl.ts.
// Die Sätze sind Richtwerte (vom Markt), Oleksandr passt sie an.
import type { LangContent } from './types'

export const de: LangContent = {
  ui: {
    skip: 'Zum Anfrageformular',
    menu: 'Menü',
    nav: { services: 'Leistungen', ukraine: 'In der Ukraine', international: 'International', prices: 'Preise', contacts: 'Kontakt' },
    menuGroups: { special: 'Spezialfahrzeuge', cargo: 'Fracht und Aufgaben', europe: 'Europa', overseas: 'Asien und USA' },
    cta: 'Preis anfragen',
    ctaShort: 'Angebot',
    call: 'Anrufen',
    write: 'Schreiben',
    breadcrumbHome: 'Startseite',
    city: 'Kyjiw',
    location: 'Ukraine · Polen · Slowenien',
    from: 'ab',
    more: 'Mehr',
    allServices: 'Alle Leistungen',
    perKm: '€/km',
    orderVehicle: 'Anfragen',
    footerAbout:
      'Gütertransporte in der Ukraine und ins Ausland: vom Transporter bis zum Sattelzug, Schwertransporte, Autotransporter, Krane. See- und Luftfracht aus Asien und den USA.',
    footerNote: 'Die Preise auf der Website sind Richtwerte. Den genauen Preis nennt Ihnen der Logistiker nach der Anfrage und hält ihn im Transportauftrag fest.',
    rights: 'Alle Rechte vorbehalten.',
    notFound: {
      title: 'Seite nicht gefunden',
      text: 'Vielleicht wurde sie verschoben. Beginnen Sie auf der Startseite oder senden Sie uns gleich eine Transportanfrage.',
    },
    routesHead: { route: 'Strecke', km: 'Entfernung', bus: 'Transporter bis 2 t', fura: 'Sattelzug 22 t' },
    langSwitch: 'Sprache der Website',
    langNote: 'Unsere Manager sprechen Englisch, Spanisch, Ukrainisch und Russisch.',
    prev: 'Zurück',
    next: 'Weiter',
    theme: 'Dunkles Design',
    units: { km: 'km', uah: '€' },
  },

  blocks: {
    truck: 'LKW fahren lassen',
    trustStrip: [
      { title: 'Vom Transporter bis zum Tieflader', text: 'Fahrzeug passend zu Gewicht und Volumen' },
      { title: 'Ukraine, Europa, Asien, USA', text: 'Straße, See und Luft' },
      { title: 'Preis im Auftrag', text: 'Vor dem Beladen vereinbart' },
      { title: 'Ein Ansprechpartner', text: 'Von der Anfrage bis zur Entladung' },
    ],
    transport: {
      eyebrow: 'Fahrzeuge',
      title: 'Das passende Fahrzeug für Ihre Fracht',
      sub: 'Typische Maße der Aufbauten. Für jeden Auftrag wählen wir ein Fahrzeug mit passender Nutzlast, passendem Volumen und der richtigen Beladeart.',
    },
    steps: {
      eyebrow: 'So arbeiten wir',
      title: 'In vier Schritten zur Lieferung',
      sub: 'Ein Logistiker betreut Ihren Transport vom ersten Anruf bis zur Entladung.',
      items: [
        { title: 'Anfrage', text: 'Füllen Sie das Formular aus, rufen Sie an oder schreiben Sie uns: von wo, wohin und was transportiert wird.' },
        { title: 'Angebot und Auftrag', text: 'Der Logistiker wählt Fahrzeug und Route und nennt den Preis. Die Bedingungen halten wir im Transportauftrag fest.' },
        { title: 'Abholung', text: 'Das Fahrzeug kommt zur vereinbarten Zeit zum Beladen. Der Fahrer sorgt für eine zuverlässige Ladungssicherung.' },
        { title: 'Lieferung', text: 'Wir informieren Sie regelmäßig, wo Ihre Fracht ist. Wir sind jederzeit erreichbar, um bei höherer Gewalt und jedem Problem schnell zu reagieren.' },
      ],
      note: 'Die vollständige Zahlung ist vor Beginn der Entladung fällig. Der Manager kann eine Anzahlung für die Reservierung des Fahrzeugs verlangen.',
    },
    why: {
      eyebrow: 'Warum mit uns',
      title: 'Ihre Fracht unter Kontrolle',
      sub: 'Keine leeren Versprechen: Das tun wir konkret, damit Ihr Transport reibungslos läuft.',
      items: [
        { icon: 'check', title: 'Wir lösen jedes Problem', text: 'Mit unserer Erfahrung klären wir die meisten Fragen, die unterwegs auftauchen: Dokumente, Genehmigungen, Verzögerungen an der Grenze und beim Zoll.' },
        { icon: 'contract', title: 'Keine Preisänderung unterwegs', text: 'Route, Termine und Preis stehen vor dem Beladen im Transportauftrag.' },
        { icon: 'chat', title: 'Ihr Logistiker bleibt erreichbar', text: 'Telefon, Viber, Telegram, WhatsApp. Wir sagen Ihnen, wo das Fahrzeug ist und wann es ankommt.' },
        { icon: 'clock', title: 'Fahrzeug sofort', text: 'Bei 95 % der Beiladungen ist das Fahrzeug innerhalb von 2 Stunden am Abholort. Einen Logistiker erreichen Sie jederzeit: Wir arbeiten rund um die Uhr.' },
        { icon: 'shield', title: 'Frachtversicherung', text: 'Wir versichern Ihre Fracht über zuverlässige Partner gegen Schäden, mit einer Deckung bis 1.000.000 €.' },
        { icon: 'docs', title: 'Dokumente für internationale Transporte', text: 'CMR, Begleitpapiere und Zollabfertigung über einen Zollagenten auf internationalen Strecken.' },
      ],
    },
    routes: {
      eyebrow: 'Richtpreise',
      title: 'Beliebte Strecken ab Kyjiw',
      sub: 'Berechnet zum Mindestsatz für ein eigenes Fahrzeug. Eine Beiladung ist günstiger.',
      note: 'Richtwert nach dem „ab“-Satz. Der Preis hängt von Gewicht, Volumen, Beladung und Auslastung der Strecke ab. Den genauen Betrag nennt Ihnen der Logistiker.',
      list: [
        { from: 'Kyjiw', to: 'Lwiw', km: 540 },
        { from: 'Kyjiw', to: 'Odesa', km: 475 },
        { from: 'Kyjiw', to: 'Dnipro', km: 480 },
        { from: 'Kyjiw', to: 'Charkiw', km: 480 },
        { from: 'Kyjiw', to: 'Winnyzja', km: 270 },
        { from: 'Kyjiw', to: 'Riwne', km: 330 },
        { from: 'Kyjiw', to: 'Tscherniwzi', km: 530 },
        { from: 'Kyjiw', to: 'Uschhorod', km: 790 },
      ],
    },
    faq: { eyebrow: 'Fragen', title: 'Häufige Fragen' },
    clients: {
      eyebrow: 'Für wen wir fahren',
      title: 'Sie vertrauen uns ihre Fracht an',
      sub: 'Wir fahren für große Unternehmen, kleine Betriebe und Privatkunden. Für jede Fracht finden wir das passende Fahrzeug und die beste Route.',
      logosTitle: 'Zu unseren Kunden gehören',
      items: [
        { icon: 'business', title: 'Kleine und mittlere Unternehmen', text: 'Regelmäßige Lieferungen, Palettenware, Zustellung an Kunden in der ganzen Ukraine.' },
        { icon: 'store', title: 'Selbstständige und Onlineshops', text: 'Sendungen aus Asien, den USA und Europa, Lieferung ans Lager oder direkt an den Käufer.' },
        { icon: 'factory', title: 'Hersteller', text: 'Rohstoffe ins Werk, Fertigware zum Händler, Anlagen und Ausrüstung.' },
        { icon: 'build', title: 'Bauunternehmen', text: 'Baustoffe, Maschinen auf dem Tieflader, LKW mit Ladekran und Autokran auf der Baustelle.' },
        { icon: 'agro', title: 'Landwirtschaft', text: 'Landmaschinen, Getreide, Dünger, Schüttgut mit Kippern.' },
        { icon: 'home', title: 'Privatkunden', text: 'Umzüge, Möbel und Haushaltsgeräte, Autos aus Europa.' },
      ],
    },
    cta: {
      title: 'Wir berechnen den Transport Ihrer Fracht',
      text: 'Hinterlassen Sie Telefonnummer und Strecke. Ein Logistiker ruft Sie zurück, wählt das Fahrzeug und nennt den Preis.',
      button: 'Preis anfragen',
      or: 'oder schreiben Sie uns',
      orMobile: 'Schreiben Sie uns per',
    },
    related: 'Weitere Leistungen',
    cargoTitle: 'Was wir transportieren',
    pricesTitle: 'Preise',
  },

  home: {
    meta: {
      title: 'Gütertransport Deutschland – Ukraine und innerhalb der Ukraine | GR Logistics',
      description:
        'Gütertransporte zwischen Deutschland, Europa und der Ukraine sowie innerhalb der Ukraine: Transporter, Sattelzug, Schwertransport, Autotransporter. See- und Luftfracht.',
    },
    eyebrow: 'Straße · Luft · See',
    h1: 'Gütertransporte',
    h1Accent: 'in der Ukraine und ins Ausland',
    lead: 'Wir finden das passende Fahrzeug für Ihre Fracht und stellen es innerhalb von 2 Stunden an jedem Ladeort bereit. Wir fahren in der ganzen Ukraine und in Europa, liefern per See- und Luftfracht aus Asien und den USA und übernehmen die Zollabfertigung.',
    bullets: ['Transporter ab 1,2 €/km, Sattelzug ab 1,5 €/km in Europa', 'Eigenes Fahrzeug oder Beiladung in Ihre Richtung', 'Logistiker rund um die Uhr erreichbar', 'Bedingungen im Auftrag festgehalten'],
    faq: [
      {
        q: 'Wie erfahre ich den Preis?',
        a: 'Füllen Sie das Formular aus oder rufen Sie an. Der Logistiker prüft Strecke, Gewicht und Volumen, wählt das Fahrzeug und nennt den Preis. Nach Ihrer Zusage unterschreiben wir den Transportauftrag und reservieren das Fahrzeug für Ihren Termin.',
      },
      {
        q: 'Wie setzt sich der Preis zusammen?',
        a: 'Grundlage sind Entfernung und Fahrzeugtyp. Dazu kommen Gewicht und Volumen, Besonderheiten der Fracht (zerbrechlich, übergroß), die Zahl der Ladestellen, Ladehelfer und die Auslastung der Strecke: Eine Fahrt ohne Rückladung kostet mehr.',
      },
      {
        q: 'Wie transportiere ich günstiger?',
        a: 'Wenn Ihre Fracht nur einen Teil des Fahrzeugs füllt, ist eine Beiladung günstiger: Sie zahlen nur für Ihren Platz. Dafür richten Sie sich nach dem Termin der Hauptfahrt.',
      },
      {
        q: 'Wer haftet unterwegs für die Fracht?',
        a: 'Der Frachtführer haftet laut Auftrag für die Fracht. Der Fahrer prüft beim Beladen Zustand und Sicherung. Bei internationalen Fahrten gilt die CMR-Versicherung, eine erweiterte Versicherung ist auf Wunsch möglich.',
      },
      {
        q: 'Wie bezahle ich?',
        a: 'Die Zahlungsart legen wir im Transportauftrag fest. Die vollständige Zahlung ist vor Beginn der Entladung fällig. Der Manager kann eine Anzahlung für die Reservierung des Fahrzeugs verlangen.',
      },
      {
        q: 'Kann ich Ladehelfer dazubuchen?',
        a: 'Ja. Wir organisieren Helfer zum Be- und Entladen, bei Umzügen auch Möbeldemontage und Verpackung.',
      },
      {
        q: 'Kann ich mit meiner Fracht mitfahren?',
        a: 'Ja, in Transportern und LKW gibt es meist einen Beifahrersitz. Erwähnen Sie es in der Anfrage, damit wir das richtige Fahrzeug wählen.',
      },
      {
        q: 'Fahren Sie auch außerhalb der Ukraine?',
        a: 'Ja. Wir fahren aus der Ukraine in europäische Länder und zurück, innerhalb Europas und liefern Fracht aus Asien und den USA per See und Luft.',
      },
    ],
  },

  vehicles: [
    {
      id: 'bus',
      name: 'Transporter',
      use: 'Umzüge, Möbel, Haushaltsgeräte, kleine Sendungen',
      specs: [
        { label: 'Nutzlast', value: '1–2 t' },
        { label: 'Volumen', value: 'bis 20 m³' },
        { label: 'Laderaum, L×B×H', value: 'bis 4,8×2,2×2,2 m' },
        { label: 'Paletten', value: 'bis 8–10' },
      ],
      price: 'ab 1,3 €/km',
    },
    {
      id: 't5',
      name: 'LKW 5 t',
      use: 'Gewerbliche Fracht, Paletten, Büroumzüge',
      specs: [
        { label: 'Nutzlast', value: 'bis 5 t' },
        { label: 'Volumen', value: 'bis 36–45 m³' },
        { label: 'Laderaum, L×B×H', value: 'bis 7,2×2,45×2,5 m' },
        { label: 'Paletten', value: 'bis 15–18' },
      ],
      price: 'ab 1,7 €/km',
    },
    {
      id: 't10',
      name: 'LKW 10 t',
      use: 'Baustoffe, Ausrüstung, größere Sendungen',
      specs: [
        { label: 'Nutzlast', value: 'bis 10 t' },
        { label: 'Volumen', value: 'bis 50 m³' },
        { label: 'Laderaum, L×B×H', value: 'bis 9×2,45×2,7 m' },
        { label: 'Paletten', value: 'bis 22' },
      ],
      price: 'ab 2,1 €/km',
    },
    {
      id: 'fura',
      name: 'Sattelzug (Plane)',
      use: 'Komplettladungen in der Ukraine und nach Europa',
      specs: [
        { label: 'Nutzlast', value: 'bis 22 t' },
        { label: 'Volumen', value: '86–92 m³' },
        { label: 'Laderaum, L×B×H', value: '13,6×2,45×2,7 m' },
        { label: 'Paletten', value: 'bis 33–34' },
      ],
      price: 'ab 1,5 €/km',
    },
    {
      id: 'coupler',
      name: 'Gliederzug (Tandem)',
      use: 'Leichte, sperrige Fracht, bei der Kubikmeter zählen',
      specs: [
        { label: 'Nutzlast', value: 'bis 22 t' },
        { label: 'Volumen', value: '110–120 m³' },
        { label: 'Laderaum', value: '2 × 7,7 m' },
        { label: 'Paletten', value: 'bis 36–38' },
      ],
      price: 'ab 1,7 €/km',
    },
    {
      id: 'carrier',
      name: 'Autotransporter',
      use: 'Neu- und Gebrauchtwagen, mehrere Autos pro Fahrt',
      specs: [
        { label: 'Kapazität', value: 'bis 8 PKW' },
        { label: 'Varianten', value: 'Abschleppwagen, offen, geschlossen' },
        { label: 'Auch', value: 'Motorräder, Unfallwagen' },
      ],
      price: 'ab 0,9 €/km',
    },
    {
      id: 'lowbed',
      name: 'Tieflader',
      use: 'Bau- und Landmaschinen, übergroße Fracht',
      specs: [
        { label: 'Nutzlast', value: 'bis 400 t' },
        { label: 'Ladefläche', value: 'tief, ausziehbar' },
        { label: 'Genehmigungen', value: 'holen wir für die Route ein' },
      ],
      price: 'ab 2,1 €/km',
    },
    {
      id: 'manipulator',
      name: 'LKW mit Ladekran',
      use: 'Beladen ohne Autokran: Blöcke, Kioske, Ausrüstung',
      specs: [
        { label: 'Ladefläche', value: '6–8 m' },
        { label: 'Kran', value: '3 bis 7 t' },
        { label: 'Transport', value: 'bis 10 t' },
      ],
      price: 'ab 2,1 €/km',
    },
    {
      id: 'reefer',
      name: 'Kühlfahrzeug',
      use: 'Lebensmittel, Medikamente, Blumen bei richtiger Temperatur',
      specs: [
        { label: 'Nutzlast', value: '1,5 bis 22 t' },
        { label: 'Temperatur', value: '−20 bis +20 °C' },
        { label: 'Paletten', value: 'bis 33' },
      ],
      price: 'ab 1,7 €/km',
    },
    {
      id: 'tipper',
      name: 'Kipper / Getreide-LKW',
      use: 'Sand, Schotter, Erde, Getreide, Dünger',
      specs: [
        { label: 'Volumen', value: '20–60 m³' },
        { label: 'Nutzlast', value: 'bis 25–40 t' },
        { label: 'Entladung', value: 'durch Kippen' },
      ],
      price: 'ab 2,1 €/km',
    },
    {
      id: 'tanker',
      name: 'Tankwagen',
      use: 'Lebensmittel- und technische Flüssigkeiten, Öl, Kraftstoff',
      specs: [
        { label: 'Volumen', value: '20–40 m³' },
        { label: 'Typen', value: 'Lebensmittel, Chemie, Kraftstoff' },
      ],
      price: 'ab 2,1 €/km',
    },
    {
      id: 'crane',
      name: 'Autokran',
      use: 'Heben und Montieren schwerer Lasten vor Ort',
      specs: [
        { label: 'Tragkraft', value: '25–50 t' },
        { label: 'Abrechnung', value: 'pro Stunde, Mindesteinsatz' },
      ],
      price: 'auf Anfrage',
    },
  ],

  hubs: [
    {
      slug: 'ukraine',
      meta: {
        title: 'Gütertransporte in der Ukraine',
        description:
          'Transporte zwischen Städten in der Ukraine: Transporter bis 2 t, LKW 5–10 t, Sattelzug 22 t, Schwertransporte. Ab 1,3 €/km, eigenes Fahrzeug oder Beiladung.',
      },
      h1: 'Gütertransporte in der Ukraine',
      lead: 'Wir fahren zwischen allen Städten und Dörfern der Ukraine: von wenigen Kartons als Beiladung bis zum vollen Sattelzug oder zur übergroßen Fracht auf dem Tieflader.',
      bullets: ['Transporter, LKW 5–10 t, Sattelzug 22 t', 'Eigenes Fahrzeug oder Beiladung', 'Ladehelfer bei Bedarf'],
      sections: [
        {
          title: 'Was wir machen',
          items: [
            'Transporte zwischen Städten: Kyjiw, Lwiw, Odesa, Dnipro, Charkiw, Winnyzja, Uschhorod und jeder andere Ort',
            'Wohnungs- und Büroumzüge komplett aus einer Hand',
            'Gewerbliche Fracht: Paletten, Ausrüstung, Baustoffe',
            'Beiladung für kleine Sendungen',
            'Übergroße Fracht, Maschinen, Autotransporter, LKW mit Ladekran, Autokrane',
            'Kühlfahrzeuge, Kipper und Getreide-LKW, Tankwagen',
          ],
        },
        {
          title: 'So berechnen wir den Preis',
          text: 'Der Satz hängt von Fahrzeugtyp und Entfernung ab. Den Betrag beeinflussen auch Gewicht und Volumen, die Zahl der Ladestellen, der Bedarf an Ladehelfern und die Auslastung der Strecke. Die „ab“-Sätze auf der Website sind Richtwerte, den genauen Preis nennt Ihnen der Logistiker nach der Anfrage.',
        },
      ],
      faq: [
        {
          q: 'Was kostet ein Transport in der Ukraine?',
          a: 'Ein eigener Transporter bis 2 t kostet ab 1,3 €/km, ein LKW 5 t ab 1,7, ein LKW 10 t ab 2,1, ein Sattelzug 22 t ab 1,5 €/km. Der genaue Preis hängt von Fracht und Strecke ab.',
        },
        {
          q: 'Wie schnell kann ein Fahrzeug kommen?',
          a: 'Das hängt von den verfügbaren Fahrzeugen in der Region ab. Oft finden wir eines für denselben oder den nächsten Tag; für einen festen Termin buchen Sie besser im Voraus.',
        },
        {
          q: 'Fahren Sie auch in kleine Orte und Dörfer?',
          a: 'Ja, Be- und Entladeadresse können überall liegen, außer in Gebieten mit aktiven Kampfhandlungen.',
        },
        {
          q: 'Kann eine Person mit der Fracht mitfahren?',
          a: 'Ja, in Transportern und LKW gibt es meist Platz für eine Begleitperson. Erwähnen Sie es in der Anfrage.',
        },
      ],
    },
    {
      slug: 'international',
      meta: {
        title: 'Internationale Transporte: Ukraine – Europa, Asien, USA',
        description:
          'Transporte aus Deutschland und Europa in die Ukraine und zurück, innerhalb Europas, Importe aus Asien und den USA per See und Luft. Eigenes Fahrzeug, Beiladung, Container.',
      },
      h1: 'Internationale Gütertransporte',
      lead: 'Wir transportieren Fracht aus der Ukraine nach Europa und zurück, innerhalb Europas und organisieren Lieferungen aus Asien und den USA per See oder Luft.',
      bullets: ['Ukraine ↔ Europa, Fahrten innerhalb der EU', 'Importe aus Asien und den USA: See, Luft', 'Dokumente und Zollabfertigung'],
      sections: [
        {
          title: 'Länder',
          text: 'Polen, Deutschland, Tschechien, Slowakei, Ungarn, Rumänien, Bulgarien, Österreich, Slowenien, Kroatien, Italien, Frankreich, Spanien, Niederlande, Belgien, das Baltikum und weitere. Für jede Strecke wählen wir Fahrzeug und Lieferweg.',
        },
        {
          title: 'Von Tür zu Tür',
          items: [
            'Fahrzeug passend zu Gewicht, Volumen und Art der Fracht',
            'Beladung an der Adresse des Absenders',
            'CMR und Begleitpapiere, Zollabfertigung über einen Zollagenten',
            'Lieferung bis zur Tür des Empfängers',
          ],
        },
      ],
      faq: [
        {
          q: 'Wie wird ein internationaler Transport berechnet?',
          a: 'Auf der Straße pro Kilometer oder als Festpreis für die Strecke: Transporter bis 2 t etwa 1,2 €/km, Sattelzug 22 t 1,5 €/km, eine Palette als Beiladung ab 0,4 €/km. See- und Luftfracht pro Kubikmeter oder Kilogramm.',
        },
        {
          q: 'Wer kümmert sich um den Zoll?',
          a: 'Die Zollabfertigung läuft über einen Partner, einen Zollagenten. Von Ihnen brauchen wir Rechnung, Packliste und weitere Unterlagen zur Ware.',
        },
        {
          q: 'Kann ich eine kleine Sendung schicken?',
          a: 'Ja, jedes Gewicht als Beiladung. Aus China im Sammelcontainer oder per Luftfracht.',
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
        title: 'Transporter bis 2 t in der Ukraine ab 1,3 €/km',
        description:
          'Transporter bis 2 t und 20 m³ für Umzüge, Möbel und kleine Sendungen. Eigenes Fahrzeug oder Beiladung, Mitfahrt möglich, Ladehelfer.',
      },
      card: { icon: 'bus', title: 'Transporter bis 2 t', text: 'Umzüge, Möbel, Geräte, kleine Sendungen', price: 'ab 1,3 €/km' },
      h1: 'Transporte mit dem Transporter bis 2 Tonnen',
      lead: 'Ein Transporter wie Sprinter, Crafter oder Master: geräumig, schnell und günstig für kleine Fracht in der ganzen Ukraine.',
      bullets: ['Bis 2 t und bis 20 m³', 'Sie können mitfahren', 'Ladehelfer bei Bedarf'],
      priceFrom: 'ab 1,3 €/km',
      intro: {
        title: 'Ein Transporter für kleine Fracht',
        paragraphs: [
          'Der Transporter ist die häufigste Wahl für Fracht bis 2 Tonnen. Er ist auf der Fernstraße schnell, kommt leicht in Höfe und bis vor den Eingang, und 20 m³ Laderaum reichen für einen Wohnungsumzug oder eine Warenlieferung für einen Laden.',
          'Das Fahrzeug kommt zu Ihrer Adresse, der Fahrer sichert die Fracht mit Gurten und fährt ohne Umladen direkt ans Ziel. Bei Bedarf fährt eine Begleitperson mit, und zum Beladen kommen Helfer.',
        ],
      },
      cargo: {
        title: 'Was wir im Transporter fahren',
        items: ['Hausrat und Möbel beim Umzug', 'Haushaltsgeräte', 'Kartons, Pakete', 'Ware auf 1–8 Paletten', 'Ersatzteile', 'Laden- oder Büroausstattung'],
      },
      sections: [
        {
          title: 'Wann ein Transporter reicht',
          text: 'Ein Transporter passt für eine Ein- oder Zweizimmerwohnung, ein kleines Büro oder eine Warensendung bis 2 Tonnen. Füllt die Fracht weniger als die Hälfte des Laderaums, schlagen wir eine Beiladung vor, das ist günstiger.',
        },
        {
          title: 'Was enthalten ist',
          items: ['Anfahrt zu Ihrer Adresse', 'Gurte zur Ladungssicherung', 'Sitzplatz für eine Begleitperson', 'Zusätzliche Ladestelle nach Absprache'],
        },
      ],
      prices: {
        title: 'Preise Transporter',
        rows: [
          { label: 'Eigener Transporter bis 2 t', value: 'ab 1,3 €/km' },
          { label: 'Hausrat und Möbel (Umzug)', value: 'ab 1,3 €/km' },
          { label: 'Beiladung', value: 'ab 0,4 €/km' },
          { label: 'Ladehelfer', value: 'ab 6 €/Std.', note: 'mindestens 2 Stunden' },
        ],
        note: 'Die Sätze sind Richtwerte. Den genauen Preis nennt Ihnen der Logistiker nach der Anfrage.',
      },
      vehicles: ['bus', 't5'],
      faq: [
        {
          q: 'Wie viel passt in einen Transporter?',
          a: 'Bis 20 m³ entsprechen etwa dem Inhalt einer Einzimmerwohnung: Schrank, Sofa, Bett, Kühlschrank, Waschmaschine und 15–20 Kartons.',
        },
        {
          q: 'Kann ich mit meiner Fracht mitfahren?',
          a: 'Ja, in der Kabine gibt es meist ein oder zwei Beifahrersitze. Erwähnen Sie es in der Anfrage.',
        },
        {
          q: 'Hilft der Fahrer beim Beladen?',
          a: 'Der Fahrer sichert die Fracht im Laderaum. Zum Tragen buchen Sie besser Ladehelfer: Wir organisieren sie für das Be- und Entladen.',
        },
      ],
    },
    {
      slug: 'trucks',
      group: 'ukraine',
      meta: {
        title: 'LKW-Transporte 5 und 10 t in der Ukraine ab 1,7 €/km',
        description:
          'LKW 5 t und 10 t für gewerbliche Fracht, Paletten, Ausrüstung und Baustoffe. Plane, Isolieraufbau, Ladebordwand. Ab 1,7 €/km.',
      },
      card: { icon: 'truck', title: 'LKW 5–10 t', text: 'Gewerbliche Fracht, Paletten, Ausrüstung', price: 'ab 1,7 €/km' },
      h1: 'LKW-Transporte mit 5 und 10 Tonnen',
      lead: 'Mittelgroße LKW für Unternehmen: Warensendungen, Paletten, Ausrüstung, Baustoffe. Den Aufbau wählen wir nach Fracht und Beladeart.',
      bullets: ['Bis 10 t und bis 50 m³', 'Plane, Isolieraufbau, Ladebordwand', 'Beladung von oben, seitlich, hinten'],
      priceFrom: 'ab 1,7 €/km',
      intro: {
        title: 'LKW für Unternehmen',
        paragraphs: [
          'LKW mit 5 und 10 Tonnen decken den Großteil des gewerblichen Bedarfs ab: Lieferungen ans Lager, Zustellung an Kunden, Transport von Ausrüstung und Baustoffen. Bei Preis und Kapazität liegen sie zwischen Transporter und Sattelzug.',
          'Den Aufbau wählen wir passend zur Fracht: Plane, wenn seitlich oder von oben geladen wird, Koffer für Ware, die keinen Staub verträgt, Isolier- oder Kühlaufbau für Lebensmittel und eine Ladebordwand, wenn es vor Ort keinen Stapler gibt.',
        ],
      },
      cargo: {
        title: 'Was wir transportieren',
        items: ['Palettenware', 'Baustoffe', 'Ausrüstung und Werkzeugmaschinen', 'Generatoren', 'Kabel und Walzstahl', 'Möbel und Geräte in größeren Mengen', 'Ware in Kartons, Säcken, Big Bags', 'Landwirtschaftliche Erzeugnisse'],
      },
      sections: [
        {
          title: 'Aufbauten',
          items: ['Plane: vielseitig, vollständig zu öffnen', 'Geschlossener Kofferaufbau aus Metall', 'Isolier- und Kühlaufbau für Lebensmittel', 'Ladebordwand zum Beladen ohne Stapler'],
        },
        {
          title: 'Für Unternehmen',
          text: 'Wir übernehmen regelmäßige Lieferungen an Lager und Geschäfte, die Zustellung vom Hersteller zum Kunden sowie Büro- und Lagerumzüge. Bedingungen und Zahlungsweise stehen im Vertrag.',
        },
      ],
      prices: {
        title: 'Preise LKW',
        rows: [
          { label: 'LKW bis 5 t', value: 'ab 1,7 €/km' },
          { label: 'LKW bis 10 t', value: 'ab 2,1 €/km' },
          { label: 'Beiladung', value: 'nach Absprache' },
        ],
        note: 'Die Sätze sind Richtwerte. Der Preis hängt von Gewicht, Volumen, Aufbau und Strecke ab.',
      },
      vehicles: ['t5', 't10'],
      faq: [
        {
          q: 'Welchen LKW brauche ich: 5 oder 10 Tonnen?',
          a: 'Richten Sie sich nach Gewicht und Palettenzahl: bis 15–18 Paletten und 5 t der Fünftonner, bis 22 Paletten und 10 t der Zehntonner. Der Logistiker berät Sie anhand Ihrer Frachtdaten.',
        },
        {
          q: 'Haben Sie Fahrzeuge mit Ladebordwand?',
          a: 'Ja, wenn es vor Ort keinen Stapler gibt, finden wir einen LKW mit Ladebordwand. Erwähnen Sie es in der Anfrage.',
        },
        {
          q: 'Können Sie Lebensmittel transportieren?',
          a: 'Ja, für Lebensmittel wählen wir ein Isolier- oder Kühlfahrzeug mit der richtigen Temperatur.',
        },
      ],
    },
    {
      slug: 'fura',
      group: 'ukraine',
      meta: {
        title: 'Sattelzug 22 t: Komplettladungen in der Ukraine ab 1,5 €/km',
        description:
          'Sattelzug 22 t, 86–92 m³, 33 Paletten, dazu Gliederzüge bis 120 m³. Komplettladungen in der Ukraine und nach Europa. Ab 1,5 €/km.',
      },
      card: { icon: 'trailer', title: 'Sattelzug 22 t und Gliederzug', text: 'Komplettladungen, bis 34 Paletten', price: 'ab 1,5 €/km' },
      h1: 'Komplettladungen mit dem Sattelzug, 22 Tonnen',
      lead: 'Planenauflieger und Gliederzüge für große Sendungen: bis 22 Tonnen, bis 34 Paletten oder bis 120 m³ leichte, sperrige Fracht.',
      bullets: ['Bis 22 t, 86–120 m³', 'Bis 33–38 Paletten', 'Plane vollständig zu öffnen'],
      priceFrom: 'ab 1,5 €/km',
      intro: {
        title: 'Eine Komplettladung in einem Fahrzeug',
        paragraphs: [
          'Der Sattelzug ist der günstigste Weg, eine große Sendung zu transportieren: Auf die Tonne oder Palette gerechnet zahlen Sie weniger als bei einem kleineren LKW.',
          'Wir fahren mit Sattelzügen in der ganzen Ukraine und in europäische Länder. Für leichte, aber sperrige Fracht bieten wir Gliederzüge bis 120 m³ an, für Lebensmittel Kühlfahrzeuge.',
        ],
      },
      cargo: {
        title: 'Was wir im Sattelzug fahren',
        items: ['Palettenware', 'Baustoffe', 'Stahlkonstruktionen', 'Verpackungen', 'Möbel', 'Getreide in Big Bags', 'Lebensmittel (gekühlt)', 'Leichte, sperrige Fracht (Gliederzug)'],
      },
      sections: [
        {
          title: 'Sattelzug oder Gliederzug',
          text: 'Ein Standardauflieger ist 13,6 m lang und fasst 86–92 m³. Ist die Fracht leicht, aber sperrig, lohnt sich ein Gliederzug: Zwei Laderäume von je 7,7 m ergeben bis 120 m³.',
        },
        {
          title: 'Beladearten',
          items: ['Von hinten an der Rampe', 'Seitlich bei geöffneter Plane', 'Von oben, ohne Rungen und Querträger', 'Mehrere Be- oder Entladestellen'],
        },
      ],
      prices: {
        title: 'Preise Sattelzug',
        rows: [
          { label: 'Sattelzug 22 t (Plane)', value: 'ab 1,5 €/km' },
          { label: 'Gliederzug bis 120 m³', value: 'ab 1,7 €/km' },
          { label: 'Sattelzug in Europa', value: 'ab 1,5 €/km' },
        ],
        note: 'Die Sätze sind Richtwerte. Der Preis hängt von Strecke, Saison und Rückladung ab.',
      },
      vehicles: ['fura', 'coupler'],
      faq: [
        {
          q: 'Wie viele Paletten passen in einen Sattelzug?',
          a: 'In einen Standardauflieger mit 13,6 m passen 33–34 Europaletten, in einen Gliederzug bis 36–38.',
        },
        {
          q: 'Kann ich an einer Stelle laden und an mehreren entladen?',
          a: 'Ja, eine Route mit mehreren Stopps vereinbaren wir im Voraus und berücksichtigen sie im Preis.',
        },
        {
          q: 'Fahren Ihre Sattelzüge ins Ausland?',
          a: 'Ja, wir fahren in europäische Länder und zurück. Der Richtwert liegt bei 1,5 €/km.',
        },
      ],
    },
    {
      slug: 'negabaryt',
      group: 'ukraine',
      meta: {
        title: 'Schwertransporte mit dem Tieflader ab 2,1 €/km',
        description:
          'Übergroße und schwere Fracht bis 400 t: Bau- und Landmaschinen, Anlagen, Modulbauten. Tieflader, Plattformen, Genehmigungen und Routenplanung.',
      },
      card: { icon: 'oversized', title: 'Schwertransporte', text: 'Maschinen und Anlagen bis 400 t', price: 'ab 2,1 €/km' },
      h1: 'Schwer- und Großraumtransporte',
      lead: 'Mit Tiefladern und Plattformen transportieren wir, was in kein normales Fahrzeug passt: Maschinen, Anlagen, Konstruktionen, Rotorblätter von Windrädern und Transformatoren. In der Ukraine und ins Ausland. Wir holen die Genehmigungen ein und planen die Route.',
      bullets: ['Bis 400 t', 'Tieflader und ausziehbare Auflieger', 'Genehmigungen und Route für Ihre Fracht', 'In der Ukraine und ins Ausland'],
      priceFrom: 'ab 2,1 €/km',
      cargo: {
        title: 'Was wir transportieren',
        items: ['Bagger, Lader, Bulldozer', 'Traktoren und Mähdrescher', 'Straßenbaumaschinen', 'Industrieanlagen und Produktionslinien', 'Stahlkonstruktionen, Tanks', 'Kioske, Container, Modulbauten', 'Betonteile, Platten', 'Rotorblätter von Windrädern', 'Transformatoren und Energietechnik'],
      },
      sections: [
        {
          title: 'So läuft es ab',
          items: [
            'Sie senden uns Maße, Gewicht und Fotos der Fracht',
            'Wir wählen Tieflader oder Plattform',
            'Wir planen die Route mit Blick auf Brücken, Stromleitungen und Beschränkungen',
            'Wir holen die Genehmigungen für den Transport ein',
            'Bei Bedarf organisieren wir Begleitung und einen Kran zum Beladen',
          ],
        },
      ],
      prices: {
        title: 'Preise Schwertransport',
        rows: [
          { label: 'Tieflader in der Ukraine', value: 'ab 2,1 €/km' },
          { label: 'Genehmigungen und Begleitung', value: 'gesondert berechnet' },
        ],
        note: 'Wir berechnen jeden Transport einzeln: Der Preis hängt von Maßen, Gewicht und Route ab.',
      },
      vehicles: ['lowbed', 'manipulator', 'crane'],
      faq: [
        {
          q: 'Was gilt als übergroße Fracht?',
          a: 'Fracht, die breiter als 2,6 m, samt Fahrzeug höher als 4 m, länger als 22 m oder schwerer als die zulässige Achslast ist. Dafür braucht es Genehmigungen und eine abgestimmte Route.',
        },
        {
          q: 'Wie lange dauern die Genehmigungen?',
          a: 'Das hängt von Maßen und Route ab. Melden Sie sich bei übergroßer Fracht deshalb am besten frühzeitig.',
        },
        {
          q: 'Können Sie Maschinen aus Europa bringen?',
          a: 'Ja, wir fahren mit Tiefladern aus Deutschland, Polen und anderen EU-Ländern in die Ukraine.',
        },
      ],
    },
    {
      slug: 'avtovoz',
      group: 'ukraine',
      meta: {
        title: 'Autotransport in die Ukraine und innerhalb der Ukraine',
        description:
          'Autotransport per Autotransporter und Abschleppwagen in der Ukraine und aus Europa: PKW, Motorräder, Elektroautos, Unfallwagen. Offen oder geschlossen.',
      },
      card: { icon: 'car', title: 'Autotransporter', text: 'Autos in der Ukraine und aus Europa', price: 'ab 0,9 €/km' },
      h1: 'Autotransport',
      lead: 'Wir bringen ein einzelnes Auto auf dem Abschleppwagen oder mehrere auf dem Autotransporter: in der Ukraine, aus Europa in die Ukraine und zurück.',
      bullets: ['Abschleppwagen für 1–2 Autos, Transporter bis 8', 'Offene und geschlossene Transporter', 'Unfallwagen und nicht fahrbereite Autos'],
      priceFrom: 'ab 0,9 €/km',
      cargo: {
        title: 'Was wir transportieren',
        items: ['PKW', 'SUV und Kleinbusse', 'Elektroautos', 'Motorräder und Quads', 'Unfallwagen', 'Neuwagen vom Händler'],
      },
      sections: [
        {
          title: 'Varianten',
          items: ['Abschleppwagen für ein oder zwei Autos: schnell, ohne Warten auf volle Ladung', 'Transporter für bis zu 8 Autos: günstiger pro Auto', 'Geschlossener Transporter für teure Autos und Oldtimer'],
        },
        {
          title: 'Aus Europa',
          text: 'Wir holen Autos aus Deutschland, Litauen, Polen und anderen Ländern: von der Auktion, vom Händler oder vom Privatverkäufer. Bei den Papieren für den Grenzübertritt helfen wir.',
        },
      ],
      prices: {
        title: 'Preise Autotransport',
        rows: [
          { label: 'In der Ukraine', value: 'ab 0,9 €/km' },
          { label: 'Aus Litauen in die Ukraine', value: 'ab 850 €' },
        ],
        note: 'Der Preis hängt von Modell, Gewicht, Strecke und Zahl der Autos ab.',
      },
      vehicles: ['carrier'],
      faq: [
        {
          q: 'Transportieren Sie ein Auto, das nicht fährt?',
          a: 'Ja, wir laden es mit einer Winde. Beschreiben Sie den Zustand des Autos in der Anfrage.',
        },
        {
          q: 'Ist das Auto unterwegs versichert?',
          a: 'Der Frachtführer haftet laut Vertrag für das Auto. Eine zusätzliche Versicherung ist auf Wunsch möglich.',
        },
      ],
    },
    {
      slug: 'manipulator',
      group: 'ukraine',
      meta: {
        title: 'LKW mit Ladekran in Kyjiw und der Ukraine',
        description:
          'LKW mit 6–8 m Ladefläche und Kran bis 7 t: Verladen und Liefern von Blöcken, Kiosken, Ausrüstung und Baustoffen ohne separaten Autokran.',
      },
      card: { icon: 'manipulator', title: 'LKW mit Ladekran', text: 'Lädt selbst und liefert', price: 'ab 2,1 €/km' },
      h1: 'LKW mit Ladekran',
      lead: 'Ein LKW mit eigenem Kran lädt, liefert und entlädt Ihre Fracht selbst, auch dort, wo es weder Stapler noch Autokran gibt.',
      bullets: ['Ladefläche 6–8 m', 'Kran von 3 bis 7 t', 'Kyjiw, Umland und ganze Ukraine'],
      priceFrom: 'ab 2,1 €/km',
      cargo: {
        title: 'Was wir transportieren',
        items: ['Baustoffe auf Paletten', 'Betonringe, Blöcke, Platten', 'Kioske, Baucontainer', 'Generatoren, Ausrüstung', 'Container', 'Tresore und schwere Gegenstände'],
      },
      sections: [
        {
          title: 'Warum ein LKW mit Ladekran',
          text: 'Sie müssen Kran und LKW nicht getrennt bestellen: Ein Fahrzeug erledigt alles. Das spart auf kleinen Baustellen Zeit und Geld.',
        },
      ],
      prices: {
        title: 'Preise',
        rows: [
          { label: 'LKW mit Ladekran (Transport)', value: 'ab 2,1 €/km' },
          { label: 'Einsatz in der Stadt', value: 'pro Stunde, auf Anfrage' },
        ],
        note: 'Der Preis hängt von Tragkraft, Einsatzzeit und Entfernung ab.',
      },
      vehicles: ['manipulator', 'crane'],
      faq: [
        {
          q: 'Wie viel hebt der Ladekran?',
          a: 'Das hängt von Kran und Ausladung ab: direkt am LKW bis 7 t, bei voller Ausladung deutlich weniger. Nennen Sie uns das Gewicht und den Abstand vom LKW zum Abstellort, dann wählen wir das richtige Fahrzeug.',
        },
      ],
    },
    {
      slug: 'avtokran',
      group: 'ukraine',
      meta: {
        title: 'Autokran 25–50 t in Kyjiw und Umland mieten',
        description:
          'Autokran für Montage, Verladung und das Heben schwerer Lasten. Tragkraft 25–50 t, Abrechnung pro Stunde, auf Wunsch mit Tieflader.',
      },
      card: { icon: 'crane', title: 'Autokran', text: 'Heben und Montage bis 50 t', price: 'auf Anfrage' },
      h1: 'Autokran mieten',
      lead: 'Autokran mit 25–50 Tonnen Tragkraft zum Beladen, Entladen und Montieren. Auf Wunsch zusammen mit Tieflader oder Sattelzug für den Transport.',
      bullets: ['25–50 t', 'Abrechnung pro Stunde', 'Zusammen mit dem Transport'],
      cargo: {
        title: 'Wofür er eingesetzt wird',
        items: ['Maschinen auf den Tieflader laden', 'Montage von Stahlkonstruktionen', 'Aufstellen von Anlagen', 'Entladen von Baustoffen', 'Aufstellen von Modulbauten'],
      },
      sections: [
        {
          title: 'Was wir für das Angebot brauchen',
          items: ['Gewicht und Maße der Last', 'Abstand vom Kran zum Montageort', 'Adresse und Zufahrt', 'Geschätzte Einsatzzeit'],
        },
      ],
      vehicles: ['crane', 'lowbed'],
      faq: [
        {
          q: 'Wie wird ein Autokran abgerechnet?',
          a: 'Pro Stunde, mit einem Mindesteinsatz. Die Anfahrt zu einem Einsatzort außerhalb der Stadt berechnen wir gesondert.',
        },
      ],
    },
    {
      slug: 'pereizd',
      group: 'ukraine',
      meta: {
        title: 'Umzug in der Ukraine und nach Europa',
        description:
          'Umzüge komplett: Transporter 15–20 m³, Ladehelfer ab 6 €/Std., Verpackung, Umzug in eine andere Stadt oder ins Ausland. Eigenes Fahrzeug ab 1,3 €/km.',
      },
      card: { icon: 'moving', title: 'Umzüge', text: 'Wohnung, Büro, andere Stadt oder Ausland', price: 'ab 1,3 €/km' },
      h1: 'Wohnungs- und Büroumzüge',
      lead: 'Wir bringen Hausrat, Möbel und Geräte in eine andere Stadt oder ein anderes Land. Ladehelfer, Verpackung und Möbeldemontage sind möglich.',
      bullets: ['Eigenes Fahrzeug ab 1,3 €/km', 'Ladehelfer ab 6 €/Std.', 'In der Ukraine und nach Europa'],
      priceFrom: 'ab 1,3 €/km',
      intro: {
        title: 'Umziehen ohne Stress',
        paragraphs: [
          'Ein Umzug in eine andere Stadt ist mehr als ein Fahrzeug. Möbel müssen zerlegt, Sachen verpackt, alles hinausgetragen und am neuen Ort ebenso sorgfältig hineingetragen werden. Wir übernehmen so viel, wie Sie möchten: vom einzelnen Fahrzeug bis zum kompletten Umzug.',
          'Das Fahrzeug wählen wir nach der Menge: Für eine Einzimmerwohnung reicht ein Transporter mit 15–20 m³, für mehr braucht es einen LKW. Sie können mitfahren oder uns alles überlassen.',
        ],
      },
      cargo: {
        title: 'Was wir umziehen',
        items: ['Möbel', 'Haushaltsgeräte', 'Persönliche Sachen in Kartons', 'Büromöbel und Technik', 'Dokumente und Archive', 'Zimmerpflanzen'],
      },
      sections: [
        {
          title: 'Umzug komplett',
          items: ['Fahrzeug passend zur Menge', 'Helfer zum Be- und Entladen', 'Ab- und Aufbau der Möbel', 'Verpackungsmaterial', 'Tragen bis in die Etage'],
        },
        {
          title: 'Umzug ins Ausland',
          text: 'Wir bringen Ihre Sachen nach Deutschland, Polen, Tschechien, Slowenien und in andere europäische Länder und helfen bei den Papieren für die Grenze. Den Preis berechnen wir individuell: nach Land, Volumen und Art des Transports, eigenes Fahrzeug oder Beiladung.',
        },
      ],
      prices: {
        title: 'Preise Umzug',
        rows: [
          { label: 'Eigenes Fahrzeug 15–20 m³', value: 'ab 1,3 €/km' },
          { label: 'Beiladung', value: 'ab 0,4 €/km' },
          { label: 'Ladehelfer', value: 'ab 6 €/Std.', note: 'mindestens 2 Stunden' },
          { label: 'Umzug nach Europa', value: 'ab 0,3 €/km' },
        ],
        note: 'Die Sätze sind Richtwerte. Den genauen Preis nennen wir, sobald wir das Volumen kennen.',
      },
      vehicles: ['bus', 't5'],
      faq: [
        {
          q: 'Woher weiß ich, welches Fahrzeug ich brauche?',
          a: 'Nennen Sie uns die großen Stücke (Schränke, Sofa, Geräte) und die ungefähre Zahl der Kartons oder schicken Sie Fotos per Messenger. Der Logistiker wählt das passende Fahrzeug.',
        },
        {
          q: 'Geht ein Umzug günstiger?',
          a: 'Ja, als Beiladung: Sie zahlen nur für den Platz Ihrer Sachen. Der Termin richtet sich dann nach der Hauptfahrt.',
        },
        {
          q: 'Kann ein Haustier mitfahren?',
          a: 'Klären Sie das mit dem Logistiker: In manchen Fahrzeugen geht es mit einer Begleitperson.',
        },
      ],
    },
    {
      slug: 'zbirni',
      group: 'ukraine',
      meta: {
        title: 'Beiladung und Teilladung in der Ukraine und nach Europa',
        description:
          'Beiladung für kleine Sendungen: Sie zahlen nur für Ihren Platz. In der Ukraine ab 0,4 €/km, nach Europa ab 0,4 €/km pro Palette.',
      },
      card: { icon: 'groupage', title: 'Beiladung', text: 'Nur für den eigenen Platz zahlen', price: 'ab 0,4 €/km' },
      h1: 'Beiladung und Teilladung',
      lead: 'Eine kleine Sendung braucht kein eigenes Fahrzeug. Wir laden Ihre Fracht auf einer passenden Fahrt mit, und Sie zahlen nur für den Platz, den sie einnimmt.',
      bullets: ['Kein Mindestgewicht', 'In der Ukraine und nach Europa', 'Günstiger als ein eigenes Fahrzeug'],
      priceFrom: 'ab 0,4 €/km',
      sections: [
        {
          title: 'Für wen es passt',
          items: ['Einige Paletten oder Kartons', 'Ein kleiner Umzug', 'Regelmäßige kleine Lieferungen', 'Wenn der Termin flexibel ist'],
        },
        {
          title: 'Was Sie beachten sollten',
          text: 'Eine Beiladung ist günstiger, aber der Ladetermin hängt von der Hauptfahrt ab. Muss die Lieferung an einem bestimmten Tag ankommen, ist ein eigenes Fahrzeug besser.',
        },
      ],
      prices: {
        title: 'Preise Beiladung',
        rows: [
          { label: 'Beiladung in der Ukraine', value: 'ab 0,4 €/km' },
          { label: 'Palette bis 300 kg nach Europa', value: 'ab 0,4 €/km' },
        ],
        note: 'Die Sätze sind Richtwerte und hängen von Strecke und Volumen ab.',
      },
      vehicles: ['bus', 'fura'],
      faq: [
        {
          q: 'Wie viel spare ich mit einer Beiladung?',
          a: 'Das hängt von Volumen und Strecke ab. Je weniger Platz Ihre Fracht braucht, desto mehr sparen Sie gegenüber einem eigenen Fahrzeug.',
        },
      ],
    },
    {
      slug: 'palety',
      group: 'ukraine',
      meta: {
        title: 'Palettentransport in der Ukraine: 1 bis 34 Paletten',
        description:
          'Transport von Palettenware: Transporter bis 8–10 Paletten, LKW bis 22, Sattelzug bis 34. Plane, Isolieraufbau, Ladebordwand, seitliche Beladung.',
      },
      card: { icon: 'pallet', title: 'Paletten', text: '1 bis 34 Paletten pro Fahrt', price: 'ab 1,3 €/km' },
      h1: 'Palettentransport',
      lead: 'Von einer Palette als Beiladung bis zum vollen Sattelzug mit 34 Paletten. Das Fahrzeug wählen wir nach Palettenzahl, Gewicht und Beladeart.',
      bullets: ['1–34 Paletten', 'Ladebordwand und offene Plane', 'Isolieraufbau für Lebensmittel'],
      priceFrom: 'ab 1,3 €/km',
      cargo: {
        title: 'Was wir auf Paletten fahren',
        items: ['Lebensmittel und Getränke', 'Baustoffe', 'Haushaltsgeräte', 'Ware für Handelsketten', 'Elektromaterial, Kabel', 'Rohstoffe und Fertigware'],
      },
      sections: [
        {
          title: 'Wie viele Paletten passen',
          items: ['Transporter: bis 8–10 Paletten', 'LKW 5 t: bis 15–18 Paletten', 'LKW 10 t: bis 22 Paletten', 'Sattelzug: bis 33–34 Paletten'],
        },
      ],
      vehicles: ['bus', 't5', 't10', 'fura'],
      faq: [
        {
          q: 'Kann ich eine einzelne Palette schicken?',
          a: 'Ja, als Beiladung in einem Fahrzeug, das in Ihre Richtung fährt.',
        },
      ],
    },

    {
      slug: 'kyiv',
      group: 'ukraine',
      meta: {
        title: 'Transporte in Kyjiw: Stadt, Umland, ganze Ukraine',
        description:
          'Transporte in Kyjiw und Umgebung: Transporter ab 8 €/Std., Ladehelfer, Umzüge. Ab Kyjiw in die ganze Ukraine ab 1,3 €/km. Abholung in jedem Stadtteil.',
      },
      card: { icon: 'city', title: 'Transporte in Kyjiw', text: 'Stadt, Umland und Fahrten ab Kyjiw', price: 'ab 8 €/Std.' },
      h1: 'Gütertransporte in Kyjiw',
      lead: 'Wir fahren innerhalb von Kyjiw, ins Umland oder von Kyjiw in jede Stadt der Ukraine. Transporter, LKW, Ladehelfer: je nach Aufgabe.',
      bullets: ['Abrechnung pro Stunde in der Stadt', 'Gebiet Kyjiw und ganze Ukraine', 'Ladehelfer und Umzüge'],
      priceFrom: 'ab 8 €/Std.',
      intro: {
        title: 'Transporter in Kyjiw',
        paragraphs: [
          'In der Stadt rechnen wir pro Stunde ab: Mindestens 2 Stunden, danach zahlen Sie die tatsächliche Zeit. Außerhalb der Stadt gilt ein Kilometersatz.',
          'Wir fahren auf beiden Seiten des Dnipro sowie nach Browary, Irpin, Butscha, Wyschnewe, Boryspil und in andere Orte des Gebiets. Für Fahrten von Kyjiw in andere Städte gelten unsere üblichen Sätze für die Ukraine.',
        ],
      },
      cargo: {
        title: 'Was wir in Kyjiw fahren',
        items: ['Wohnungs- und Büroumzüge', 'Möbel und Geräte aus Geschäften', 'Baustoffe', 'Ware für Lager und Läden', 'Abtransport alter Möbel', 'Ausrüstung'],
      },
      sections: [
        {
          title: 'So sparen Sie',
          items: [
            'Buchen Sie im Voraus, besonders zum Monatsende und am Wochenende',
            'Nennen Sie genaue Maße und Gewichte, damit Sie keinen unnötig großen Laderaum bezahlen',
            'Bereiten Sie alles vor, bevor das Fahrzeug kommt: Auch Wartezeit kostet',
            'Lassen Sie Geräte und Sanitärware in der Originalverpackung',
          ],
        },
      ],
      prices: {
        title: 'Preise in Kyjiw',
        rows: [
          { label: 'Transporter in der Stadt', value: 'ab 8 €/Std.', note: 'mindestens 2 Stunden' },
          { label: 'LKW 3–5 t in der Stadt', value: 'ab 13 €/Std.', note: 'mindestens 2 Stunden' },
          { label: 'Außerhalb der Stadt', value: 'ab 0,4 €/km' },
          { label: 'Ladehelfer', value: 'ab 6 €/Std.' },
          { label: 'Ab Kyjiw in die ganze Ukraine', value: 'ab 1,3 €/km' },
        ],
        note: 'Die Sätze sind Richtwerte. Den genauen Preis nennt Ihnen der Logistiker nach der Anfrage.',
      },
      vehicles: ['bus', 't5', 'manipulator'],
      faq: [
        {
          q: 'Wie wird eine Fahrt in der Stadt berechnet?',
          a: 'Pro Stunde: mindestens 2 Stunden, danach die tatsächliche Zeit. Fährt das Fahrzeug aus der Stadt hinaus, kommt ein Kilometersatz dazu.',
        },
        {
          q: 'Bekomme ich noch heute ein Fahrzeug?',
          a: 'Oft ja, wenn eines frei ist. Damit es sicher zur gewünschten Zeit klappt, buchen Sie im Voraus.',
        },
        {
          q: 'Fahren Sie auch im Gebiet Kyjiw?',
          a: 'Ja: Browary, Boryspil, Irpin, Butscha, Wyschnewe, Obuchiw, Bila Zerkwa und andere Orte.',
        },
      ],
    },
    {
      slug: 'refrigerator',
      group: 'ukraine',
      meta: {
        title: 'Kühltransporte in der Ukraine und nach Europa',
        description:
          'Kühlfahrzeuge von 1,5 bis 22 t für Lebensmittel und temperaturempfindliche Fracht. −20 bis +20 °C. In der Ukraine ab 1,7 €/km.',
      },
      card: { icon: 'reefer', title: 'Kühltransporte', text: 'Lebensmittel und temperaturempfindliche Fracht', price: 'ab 1,7 €/km' },
      h1: 'Kühltransporte',
      lead: 'Wir transportieren Lebensmittel, Medikamente, Blumen und andere Fracht, die eine stabile Temperatur braucht: in der Ukraine und in europäische Länder.',
      bullets: ['1,5 bis 22 t', '−20 bis +20 °C', 'Vor dem Beladen vorgekühlt'],
      priceFrom: 'ab 1,7 €/km',
      cargo: {
        title: 'Was wir transportieren',
        items: ['Fleisch und Fisch', 'Milchprodukte', 'Obst und Gemüse', 'Tiefkühlware', 'Süßwaren', 'Medikamente', 'Blumen und Pflanzen', 'Getränke'],
      },
      sections: [
        {
          title: 'So halten wir die Temperatur',
          items: [
            'Die Temperatur vereinbaren wir vor dem Beladen und schreiben sie in den Transportauftrag',
            'Das Fahrzeug kommt bereits auf die nötige Temperatur gekühlt',
            'Die Temperatur wird bis zur Entladung gehalten',
          ],
        },
        {
          title: 'Isolierfahrzeug oder Kühlfahrzeug',
          text: 'Ein Isolieraufbau hält die Temperatur nur und passt für kurze Fahrten und Fracht ohne strenge Vorgaben. Ein Kühlfahrzeug hat ein Kühlaggregat und hält die eingestellte Temperatur auch auf langen Strecken.',
        },
      ],
      prices: {
        title: 'Preise Kühltransport',
        rows: [
          { label: 'Kühlfahrzeug bis 5 t', value: 'ab 2,1 €/km' },
          { label: 'Kühlsattelzug 22 t', value: 'ab 1,7 €/km' },
        ],
        note: 'Die Sätze sind Richtwerte und hängen von Temperatur und Strecke ab.',
      },
      vehicles: ['reefer', 't5'],
      faq: [
        {
          q: 'Kann man verschiedene Lebensmittel zusammen transportieren?',
          a: 'Nur, wenn sie dieselbe Temperatur brauchen und keine Gerüche aneinander abgeben. Schreiben Sie in der Anfrage, um welche Ware es geht.',
        },
        {
          q: 'Braucht man Papiere für Lebensmittel?',
          a: 'Ja, für Lebensmittel braucht es Begleitpapiere des Absenders. Bei internationalen Fahrten sind es mehr, der Logistiker sagt Ihnen, welche.',
        },
      ],
    },
    {
      slug: 'bulk',
      group: 'ukraine',
      meta: {
        title: 'Schüttguttransporte mit Kipper und Getreide-LKW',
        description:
          'Sand, Schotter, Erde, Getreide, Dünger: Kipper und Getreide-LKW mit 20–60 m³ in der ganzen Ukraine. Ab 2,1 €/km, Komplettladungen.',
      },
      card: { icon: 'bulk', title: 'Schüttgut', text: 'Kipper und Getreide-LKW 20–60 m³', price: 'ab 2,1 €/km' },
      h1: 'Schüttguttransporte',
      lead: 'Kipper und Getreide-LKW für lose Baustoffe, Getreide und Dünger. Komplettladungen zur Baustelle, zum Getreidesilo oder ans Lager.',
      bullets: ['Laderaum 20–60 m³', 'Kipper und Getreide-LKW', 'In der ganzen Ukraine'],
      priceFrom: 'ab 2,1 €/km',
      cargo: {
        title: 'Was wir transportieren',
        items: ['Sand, Schotter, Splitt, Kies', 'Erde und Schwarzerde', 'Blähton', 'Weizen, Mais, Gerste', 'Sonnenblumen, Raps, Soja', 'Mineraldünger', 'Zement, Salz', 'Torf, Kohle'],
      },
      sections: [
        {
          title: 'Fahrzeuge',
          items: ['Kipper: für Baustoffe und Erde', 'Getreide-LKW: für Getreide, Ölsaaten und Dünger', 'Kippauflieger: für große Mengen'],
        },
      ],
      prices: {
        title: 'Preise',
        rows: [{ label: 'Kipper / Getreide-LKW', value: 'ab 2,1 €/km' }],
        note: 'Der Preis hängt von Volumen, Entfernung und Zahl der Fahrten ab.',
      },
      vehicles: ['tipper'],
      faq: [
        {
          q: 'Kann ich mehrere Fahrzeuge gleichzeitig bestellen?',
          a: 'Ja, bei großen Mengen schicken wir mehrere Fahrzeuge zu einer Ladestelle. Geben Sie die Menge in der Anfrage an.',
        },
      ],
    },
    {
      slug: 'liquid',
      group: 'ukraine',
      meta: {
        title: 'Flüssigkeitstransporte mit dem Tankwagen',
        description:
          'Lebensmittel- und technische Flüssigkeiten, Öl, Wasser, Kraftstoff: Tankwagen mit 20–40 m³ in der Ukraine und nach Europa. Tank passend zur Fracht.',
      },
      card: { icon: 'liquid', title: 'Flüssigkeiten', text: 'Tankwagen 20–40 m³', price: 'ab 2,1 €/km' },
      h1: 'Transport von Flüssigkeiten',
      lead: 'Den Tankwagen wählen wir nach Art, Eigenschaften und Menge der Flüssigkeit: für Lebensmittel, Chemie oder Kraftstoff. Komplettladungen in der Ukraine und in die EU.',
      bullets: ['Tankwagen 20–40 m³', 'Lebensmittel, Chemie, Kraftstoff', 'In der Ukraine und nach Europa'],
      priceFrom: 'ab 2,1 €/km',
      cargo: {
        title: 'Was wir transportieren',
        items: ['Pflanzenöl', 'Milch und Milchrohstoffe', 'Melasse', 'Trink- und Brauchwasser', 'Technische Flüssigkeiten', 'Flüssigdünger', 'Kraftstoff und Mineralölprodukte', 'Bitumen'],
      },
      sections: [
        {
          title: 'Tanktypen',
          items: ['Lebensmitteltank: Edelstahl, für Lebensmittel', 'Chemietank: für technische Flüssigkeiten und Dünger', 'Kraftstofftank: für Mineralölprodukte', 'Bitumentank: beheizt'],
        },
      ],
      prices: {
        title: 'Preise',
        rows: [{ label: 'Tankwagen', value: 'ab 2,1 €/km' }],
        note: 'Der Preis hängt von Tanktyp, Menge und Strecke ab.',
      },
      vehicles: ['tanker'],
      faq: [
        {
          q: 'Muss der Tank gereinigt werden?',
          a: 'Für Lebensmittel muss der Tank sauber und für das Produkt vorbereitet sein. Die Anforderungen an die Reinigung klären wir im Voraus.',
        },
      ],
    },

    // ——— International ———
    {
      slug: 'europe',
      group: 'international',
      meta: {
        title: 'Transporte zwischen der Ukraine und Europa',
        description:
          'Transporte zwischen der Ukraine und Deutschland, Polen, Tschechien, Slowenien und anderen EU-Ländern. Transporter ab 1,2 €/km, Sattelzug ab 1,5 €/km, Beiladung.',
      },
      card: { icon: 'europe', title: 'Europa', text: 'Ukraine ↔ EU und Fahrten in Europa', price: 'ab 1,2 €/km' },
      h1: 'Gütertransporte Ukraine – Europa',
      lead: 'Wir transportieren Fracht aus der Ukraine in EU-Länder und zurück sowie zwischen europäischen Ländern. Mit eigenem Fahrzeug oder als Beiladung mit jedem Gewicht.',
      bullets: ['Transporter, Sattelzug, Tieflader, Autotransporter', 'Beiladung mit jedem Gewicht', 'CMR und Zollabfertigung'],
      priceFrom: 'ab 1,2 €/km',
      intro: {
        title: 'Transporte zwischen der Ukraine und der EU',
        paragraphs: [
          'Wir fahren gewerbliche Fracht, persönliche Sachen, Maschinen und Autos aus der Ukraine in europäische Länder und zurück. Ein eigenes Fahrzeug passt, wenn der Termin wichtig ist; eine Beiladung, wenn die Sendung klein ist und Sie sparen möchten.',
          'Um die Grenzpapiere und die Zollabfertigung über einen Zollagenten kümmern wir uns. Sie übergeben die Fracht am Ladeort, der Empfänger bekommt sie an die Tür.',
        ],
      },
      cargo: {
        title: 'Was wir transportieren',
        items: ['Gewerbliche Fracht', 'Paletten und Beiladungen', 'Ausrüstung und Maschinen', 'Umzugsgut', 'Autos', 'Übergroße Fracht'],
      },
      sections: [
        {
          title: 'Länder',
          text: 'Deutschland, Österreich, Polen, Tschechien, Slowakei, Ungarn, Slowenien, Kroatien, Italien, Frankreich, Spanien, Niederlande, Belgien, Litauen, Lettland, Estland, Rumänien, Bulgarien und weitere.',
        },
        {
          title: 'Von Tür zu Tür',
          items: ['Fahrzeug passend zur Fracht', 'Beladung an Ihrer Adresse', 'CMR und Begleitpapiere', 'Zollabfertigung über einen Zollagenten', 'Lieferung bis zur Tür des Empfängers'],
        },
      ],
      prices: {
        title: 'Richtpreise',
        rows: [
          { label: 'Transporter bis 2 t', value: 'ab 1,2 €/km' },
          { label: 'Sattelzug 22 t', value: 'ab 1,5 €/km' },
          { label: 'Palette bis 300 kg (Beiladung)', value: 'ab 0,4 €/km' },
          { label: 'Ukraine – Polen, Sattelzug', value: 'ab 1.000 €' },
          { label: 'Ukraine – Deutschland, Sattelzug', value: 'ab 2.000 €' },
        ],
        note: 'Die Preise sind Richtwerte: Sie hängen von Volumen, Strecke, Saison und Rückladung ab.',
      },
      vehicles: ['bus', 'fura', 'carrier', 'lowbed'],
      faq: [
        {
          q: 'Welche Dokumente brauche ich?',
          a: 'Für gewerbliche Fracht: Rechnung, Packliste und Unterlagen zur Ware, den CMR-Frachtbrief stellen wir aus. Für persönliche Sachen ist die Liste kürzer, der Logistiker hilft Ihnen.',
        },
        {
          q: 'Wie lange dauert die Lieferung nach Europa?',
          a: 'Das hängt vom Land und von den Wartezeiten an der Grenze ab. Der Logistiker nennt Ihnen die voraussichtliche Dauer für Ihre Strecke.',
        },
        {
          q: 'Fahren Sie innerhalb Europas, ohne durch die Ukraine zu fahren?',
          a: 'Ja, wir organisieren Transporte zwischen EU-Ländern.',
        },
      ],
    },
    {
      slug: 'china',
      group: 'international',
      meta: {
        title: 'Fracht aus China in die Ukraine per See und Luft',
        description:
          'Lieferung aus China von Tür zu Tür: per See ab 55 Tagen, per Luft ab 14 Tagen. Sammel- und Vollcontainer, Zollabfertigung, Zustellung bis zur Tür.',
      },
      card: { icon: 'china', title: 'Fracht aus China', text: 'See und Luft, von Tür zu Tür', price: 'auf Anfrage' },
      h1: 'Fracht aus China',
      lead: 'Wir holen die Ware beim Lieferanten in China ab, bringen sie per See oder Luft über Europa, erledigen den Zoll und liefern an Ihr Lager.',
      bullets: ['Jedes Gewicht', 'See ab 55 Tagen, Luft ab 14 Tagen', 'Zollabfertigung und Lieferung bis zur Tür'],
      priceFrom: 'auf Anfrage',
      intro: {
        title: 'Import aus China von Tür zu Tür',
        paragraphs: [
          'China ist die wichtigste Bezugsquelle für Marktplätze, Geschäfte und Hersteller. Wir organisieren die ganze Kette: vom Lager des Lieferanten in China bis zu Ihrem Lager in der Ukraine.',
          'Welcher Weg passt, hängt von Eile und Budget ab. Seefracht ist günstiger, aber langsamer, Luftfracht schnell, aber teurer. Wir berechnen beide Varianten und sagen Ihnen, welche sich für Ihre Ware lohnt.',
        ],
      },
      cargo: {
        title: 'Was aus China geliefert wird',
        items: ['Ausrüstung und Werkzeugmaschinen', 'Elektronik', 'Baustoffe', 'Autozubehör und Ersatzteile', 'Möbel und Beschläge', 'Haushaltsgeräte', 'Ware für Marktplätze'],
      },
      sections: [
        {
          title: 'Transportwege',
          items: [
            'See: am günstigsten, ab 55–60 Tagen über europäische Häfen (Danzig, Gdynia, Constanța), dann per LKW in die Ukraine',
            'Luft: ab 14 Tagen bis Kyjiw, für eilige und wertvolle Fracht, um ein Mehrfaches teurer als See',
            'Vollcontainer (FCL) 20’ oder 40’: Sie zahlen für den ganzen Container',
            'Sammelcontainer (LCL): Ihre Ware reist mit anderer, Sie zahlen für Ihre Kubikmeter',
          ],
        },
        {
          title: 'So läuft es ab',
          items: [
            'Sie nennen uns Gewicht, Volumen, Art der Ware, Rechnungswert und gewünschten Transportweg',
            'Wir stimmen Route, Dauer und Preis ab',
            'Wir holen die Ware beim Lieferanten ab, prüfen sie und fassen sie bei Bedarf in einem Lager in China zusammen',
            'Wir verschicken per See oder Luft',
            'Zollabfertigung in der Ukraine: Anmeldung, Zolltarifnummern, Abgaben',
            'Wir liefern an Ihr Lager oder Ihre Adresse, die vollständige Zahlung erfolgt vor Beginn der Entladung',
          ],
        },
      ],
      prices: {
        title: 'Wovon der Preis abhängt',
        rows: [
          { label: 'Gewicht und Volumen', value: 'kg oder m³' },
          { label: 'Transportweg', value: 'See / Luft' },
          { label: 'Art der Ware und Zoll', value: 'nach Zolltarifnummer' },
          { label: 'Versicherung und Verpackung', value: 'auf Wunsch' },
        ],
        note: 'Den Preis legen wir fest, nachdem wir die Route für Ihre Ware berechnet haben.',
      },
      vehicles: ['fura', 'bus'],
      faq: [
        {
          q: 'Was ist die Mindestmenge?',
          a: 'Jedes Gewicht, als Sammelfracht. Bei großen Mengen lohnt sich ein eigener Container.',
        },
        {
          q: 'See oder Luft?',
          a: 'See passt für geplante Einkäufe und schwere Fracht: günstig, aber ab 55 Tagen. Luft passt, wenn Sie die Ware schnell brauchen oder sie teuer und leicht ist.',
        },
        {
          q: 'Helfen Sie bei der Zollabfertigung?',
          a: 'Ja, die Abfertigung läuft über einen Zollagenten: Anmeldung, Einreihung der Ware, Berechnung und Zahlung der Abgaben.',
        },
        {
          q: 'Liefern Sie per Bahn?',
          a: 'Nein, Bahnfracht bieten wir nicht an. Nur See, Luft und Straße.',
        },
      ],
    },
    {
      slug: 'sea',
      group: 'international',
      meta: {
        title: 'Seefracht im Container: FCL und LCL',
        description:
          'Seefracht in 20’- und 40’-Containern und als Sammelfracht über europäische Häfen, mit Weitertransport in die Ukraine. Zollabfertigung von Tür zu Tür.',
      },
      card: { icon: 'sea', title: 'Seefracht', text: 'FCL-Container und LCL', price: 'pro m³' },
      h1: 'Seefracht im Container',
      lead: 'Große Sendungen per See im Container oder als Sammelfracht über europäische Häfen, dann per LKW an Ihr Lager.',
      bullets: ['Container 20’, 40’, 40’ HC', 'Sammelfracht ab 1 m³', 'Hafen bis Lager, von Tür zu Tür'],
      cargo: {
        title: 'Was per See geht',
        items: ['Große Warensendungen', 'Rohstoffe', 'Ausrüstung und Werkzeugmaschinen', 'Übergroße Fracht im Open-Top-Container', 'Lebensmittel im Kühlcontainer'],
      },
      sections: [
        {
          title: 'FCL oder LCL',
          items: [
            'FCL (full container load): Der ganze Container gehört Ihnen, lohnt sich ab 15–20 m³',
            'LCL (less than container load): Sie zahlen für Ihre Kubikmeter oder Tonnen, den Rest füllt Fracht anderer Kunden',
          ],
        },
        {
          title: 'Containertypen',
          items: ['20’: bis ~28 t, ~33 m³', '40’: bis ~27 t, ~67 m³', '40’ High Cube: ~76 m³', 'Open Top für übergroße Fracht, Kühlcontainer für Lebensmittel'],
        },
      ],
      vehicles: ['fura'],
      faq: [
        {
          q: 'Wie lange dauert Seefracht?',
          a: 'Aus China ab 55–60 Tagen bis in die Ukraine, inklusive Weitertransport vom europäischen Hafen. Die genaue Dauer hängt vom Ladehafen und vom Fahrplan der Schiffe ab.',
        },
        {
          q: 'Welche Häfen nutzen Sie?',
          a: 'Meist Danzig, Gdynia und Constanța, danach geht die Fracht per LKW in die Ukraine.',
        },
      ],
    },
    {
      slug: 'air',
      group: 'international',
      meta: {
        title: 'Luftfracht in die Ukraine',
        description:
          'Luftfracht über europäische Drehkreuze mit Weitertransport per LKW in die Ukraine. Ab 14 Tagen aus China, für eilige und wertvolle Fracht. Preis pro kg.',
      },
      card: { icon: 'air', title: 'Luftfracht', text: 'Eilige und wertvolle Fracht', price: 'pro kg' },
      h1: 'Luftfracht',
      lead: 'Wenn die Ware schnell da sein muss. Per Flugzeug zu europäischen Flughäfen, dann per LKW zur Grenze, durch den Zoll und bis zu Ihrer Tür.',
      bullets: ['Ab 14 Tagen aus China', 'Preis pro Kilogramm', 'Zollabfertigung'],
      cargo: {
        title: 'Was per Luft geht',
        items: ['Elektronik', 'Ersatzteile', 'Warenmuster', 'Medizinprodukte', 'Kleidung und Accessoires', 'Eilige Bauteile'],
      },
      sections: [
        {
          title: 'Wann sich Luftfracht lohnt',
          text: 'Luftfracht kostet ein Mehrfaches der Seefracht, ist aber viel schneller. Sie passt für leichte, wertvolle und eilige Fracht, wenn ein Stillstand teurer wäre als die Lieferung.',
        },
        {
          title: 'Wie das Gewicht berechnet wird',
          text: 'Es zählt das höhere von zwei Gewichten: das tatsächliche oder das Volumengewicht (das in Kilogramm umgerechnete Volumen). Deshalb kosten leichte, aber große Kartons mehr.',
        },
      ],
      vehicles: ['bus'],
      faq: [
        {
          q: 'Was darf nicht per Luft verschickt werden?',
          a: 'Für gefährliche Stoffe, manche Batterien und Flüssigkeiten gelten besondere Regeln, oder sie werden nicht angenommen. Schreiben Sie in der Anfrage, um welche Ware es geht.',
        },
      ],
    },
    {
      slug: 'poland',
      group: 'international',
      meta: {
        title: 'Transporte Ukraine – Polen und Polen – Ukraine',
        description:
          'Transporte nach und aus Polen: Warschau, Breslau, Posen, Danzig, Lublin. Sattelzug ab 1.000 €, Transporter ab 400 €, Beiladung mit jedem Gewicht.',
      },
      card: { icon: 'flag', title: 'Polen', text: 'Unsere beliebteste Strecke', price: 'ab 400 €' },
      h1: 'Gütertransporte Ukraine – Polen',
      lead: 'Wir fahren jede Woche nach und aus Polen: mit Transporter, Sattelzug oder als Beiladung. Warschau, Breslau, Posen, Krakau, Danzig, Lublin und andere Städte.',
      bullets: ['Transporter ab 400 €, Sattelzug ab 1.000 €', 'Beiladung mit jedem Gewicht', 'CMR und Zoll'],
      priceFrom: 'ab 400 €',
      cargo: {
        title: 'Was wir transportieren',
        items: ['Palettenware', 'Ausrüstung', 'Möbel', 'Baustoffe', 'Persönliche Sachen', 'Autos und Maschinen'],
      },
      sections: [
        {
          title: 'Städte',
          text: 'Warschau, Krakau, Breslau, Posen, Łódź, Danzig, Gdynia, Stettin, Lublin, Rzeszów, Chełm, Kattowitz und jede andere Adresse in Polen.',
        },
        {
          title: 'Über polnische Häfen',
          text: 'Danzig und Gdynia sind die wichtigsten Tore für Seecontainer aus China. Wir holen den Container im Hafen ab und bringen die Fracht per LKW in die Ukraine.',
        },
      ],
      prices: {
        title: 'Richtpreise',
        rows: [
          { label: 'Transporter bis 2 t', value: 'ab 400 €' },
          { label: 'Sattelzug 22 t', value: 'ab 1.000 €' },
          { label: 'Beiladung', value: 'ab 0,4 €/km pro Palette' },
        ],
        note: 'Der Preis hängt von Stadt, Volumen und Rückladung ab.',
      },
      vehicles: ['bus', 'fura'],
      faq: [
        {
          q: 'Wie lange dauert die Lieferung nach Polen?',
          a: 'Das hängt von der Stadt und den Wartezeiten an der Grenze ab. Der Logistiker nennt Ihnen die voraussichtliche Dauer für Ihre Strecke.',
        },
      ],
    },
    {
      slug: 'customs',
      group: 'international',
      meta: {
        title: 'Zollabfertigung und Lager an der polnischen Grenze',
        description: 'Import- und Exportabfertigung, T1, EUR.1, TIR, Lagerung und Umladung an der Grenze zwischen der Ukraine und Polen.',
      },
      card: { icon: 'docs', title: 'Zoll und Lager', text: 'Zollabfertigung, Lagerung, Umladung', price: 'auf Anfrage' },
      h1: 'Zollabfertigung und Lager an der polnischen Grenze',
      lead: 'Gemeinsam mit Partnern an der polnischen Grenze erledigen wir die Papiere und lagern Ihre Fracht, damit sie ohne Verzögerung weiterfährt.',
      bullets: ['Import, Export, Transit', 'T1, EUR.1, EX, TIR', 'Lagerung, Umladung, Konsolidierung'],
      sections: [
        {
          title: 'Zollabfertigung',
          items: [
            'T1-Dokument: Abfertigung und Begleitung des Transits',
            'Import: Zollabfertigung von Waren bei der Einfuhr in die EU',
            'EX-Dokument: Ausfuhr von Waren aus der EU',
            'Warenverkehrsbescheinigung EUR.1',
            'Transitanmeldung für Fracht aus Nicht-EU-Ländern (China, USA, Südkorea und andere)',
            'Carnet TIR: Ausstellung und Begleitung',
          ],
        },
        {
          title: 'Lager und Logistik',
          items: ['Lagerung', 'Umladung', 'Zusammenfassen und Aufteilen von Sendungen', 'Suche nach Transportkapazität', 'Abholung an Flug- und Seehäfen', 'Verkauf von Ware im Transit'],
        },
        {
          title: 'Dokumente und Beratung',
          items: ['Volle Begleitung bei Zoll- und Transportdokumenten', 'Beratung zu Zollverfahren und Außenhandel'],
        },
      ],
      vehicles: ['fura'],
      faq: [
        { q: 'Was kostet die Zollabfertigung?', a: 'Das hängt vom Verfahren und von der Fracht ab. Schreiben Sie uns, was Sie wohin transportieren, und wir nennen Ihnen den Preis.' },
        { q: 'Kann ich nur Zoll oder Lager ohne Transport buchen?', a: 'Ja, Zollabfertigung und Lagerung können Sie einzeln buchen.' },
      ],
    },
    {
      slug: 'asia',
      group: 'international',
      meta: {
        title: 'Fracht aus Asien in die Ukraine',
        description: 'Fracht aus Asien: China, Türkei, Indien, Vietnam. Seecontainer und Luftfracht, mit Zollabfertigung.',
      },
      card: { icon: 'china', title: 'Asien', text: 'China, Türkei, Indien und weitere', price: 'auf Anfrage' },
      h1: 'Fracht aus Asien in die Ukraine',
      lead: 'Wir liefern Ware aus asiatischen Ländern per See oder Luft: von der Abholung beim Lieferanten bis zu Ihrem Lager in der Ukraine.',
      bullets: ['China, Türkei, Indien, Vietnam', 'See FCL/LCL oder Luft', 'Zollabfertigung über einen Zollagenten'],
      cargo: { title: 'Was wir transportieren', items: ['Gewerbliche Fracht', 'Paletten', 'Ausrüstung', 'Container'] },
      sections: [{ title: 'So liefern wir', text: 'Per See im Voll- oder Sammelcontainer, per Luft bei eiliger Fracht, danach per LKW durch die Ukraine.' }],
      vehicles: ['fura'],
      faq: [
        { q: 'Was kostet die Lieferung aus Asien?', a: 'Wir berechnen jede Sendung einzeln: nach Land, Volumen, Gewicht und Transportweg.' },
        { q: 'Welche Dokumente braucht es?', a: 'Rechnung und Unterlagen zur Ware; die Zollabfertigung übernimmt ein Zollagent.' },
      ],
    },
    {
      slug: 'usa',
      group: 'international',
      meta: {
        title: 'Fracht USA – Ukraine',
        description: 'Fracht aus den USA in die Ukraine und in die USA: Seecontainer und Luftfracht, mit Zollabfertigung.',
      },
      card: { icon: 'air', title: 'USA', text: 'See und Luft, in beide Richtungen', price: 'auf Anfrage' },
      h1: 'Fracht USA – Ukraine',
      lead: 'Wir organisieren Lieferungen zwischen den USA und der Ukraine per See oder Luft, von Tür zu Tür.',
      bullets: ['See: FCL-Container und LCL-Sammelfracht', 'Luft für eilige Fracht', 'Zollabfertigung über einen Zollagenten'],
      cargo: { title: 'Was wir transportieren', items: ['Gewerbliche Fracht', 'Paletten', 'Ausrüstung', 'Container'] },
      sections: [{ title: 'So liefern wir', text: 'Per See über europäische Häfen oder per Luft, danach per LKW an Ihre Adresse.' }],
      vehicles: ['fura'],
      faq: [
        { q: 'Was kostet die Lieferung aus den USA?', a: 'Wir berechnen jede Sendung einzeln: nach Volumen, Gewicht, Stadt und Transportweg.' },
        { q: 'Welche Dokumente braucht es?', a: 'Rechnung und Unterlagen zur Ware; die Zollabfertigung übernimmt ein Zollagent.' },
      ],
    },
    {
      slug: 'uae',
      group: 'international',
      meta: {
        title: 'Fracht aus den VAE in die Ukraine und zurück',
        description:
          'Fracht VAE – Ukraine: Dubai, Schardscha, Abu Dhabi. Seefracht in FCL- und LCL-Containern über den Hafen Jebel Ali, Luftfracht für Eiliges, Zollabfertigung.',
      },
      card: { icon: 'sea', title: 'VAE', text: 'Dubai, See und Luft', price: 'auf Anfrage' },
      h1: 'Fracht VAE – Ukraine',
      lead: 'Wir holen die Ware beim Lieferanten in Dubai, Schardscha oder Abu Dhabi ab, bringen sie per See oder Luft, erledigen den Zoll und liefern an Ihr Lager. Auch in die Gegenrichtung: aus der Ukraine in die Emirate.',
      bullets: ['Dubai, Schardscha, Abu Dhabi', 'See FCL/LCL oder Luft', 'Zollabfertigung und Lieferung bis zur Tür'],
      priceFrom: 'auf Anfrage',
      intro: {
        title: 'Import aus den Emiraten aus einer Hand',
        paragraphs: [
          'Die VAE gehören zu den größten Handelsdrehkreuzen der Welt. Über Dubai läuft Ware aus Asien, dem Nahen Osten und Afrika, dort sitzen Tausende Großhändler und mehrere Freihandelszonen.',
          'Wir übernehmen die ganze Kette: Abholung beim Lieferanten, Transport per See oder Luft, Zollabfertigung und Lieferung in der Ukraine. Wir berechnen beide Varianten und sagen Ihnen, welche sich für Ihre Ware lohnt.',
        ],
      },
      cargo: {
        title: 'Was aus den VAE geliefert wird',
        items: ['Elektronik und Geräte', 'Autoteile und Reifen', 'Ausrüstung', 'Baustoffe', 'Ware für Marktplätze', 'Lebensmittel und Getränke', 'Fracht aus Freihandelszonen'],
      },
      sections: [
        {
          title: 'Transportwege',
          items: [
            'See: der übliche Weg für große Sendungen, Container ab Hafen Jebel Ali (Dubai) über europäische Häfen, dann per LKW in die Ukraine',
            'Vollcontainer (FCL) 20’ oder 40’: Sie zahlen für den ganzen Container',
            'Sammelfracht (LCL): Sie zahlen nur für Ihre Kubikmeter',
            'Luft: für eilige, wertvolle und leichte Fracht über die Flughäfen von Dubai',
          ],
        },
        {
          title: 'So läuft es ab',
          items: [
            'Sie nennen uns Gewicht, Volumen, Art der Ware, Rechnungswert und Adresse des Lieferanten',
            'Wir stimmen Route, Dauer und Preis ab',
            'Wir holen die Ware beim Lieferanten oder in der Freihandelszone ab und bereiten sie für den Versand vor',
            'Wir verschicken per See oder Luft',
            'Zollabfertigung in der Ukraine über einen Zollagenten: Anmeldung, Zolltarifnummern, Abgaben',
            'Wir liefern an Ihr Lager oder Ihre Adresse',
          ],
        },
      ],
      prices: {
        title: 'Wovon der Preis abhängt',
        rows: [
          { label: 'Gewicht und Volumen', value: 'kg oder m³' },
          { label: 'Transportweg', value: 'See / Luft' },
          { label: 'Art der Ware und Zoll', value: 'nach Zolltarifnummer' },
          { label: 'Versicherung und Verpackung', value: 'auf Wunsch' },
        ],
        note: 'Den Preis legen wir fest, nachdem wir die Route für Ihre Ware berechnet haben.',
      },
      vehicles: ['fura', 'bus'],
      faq: [
        { q: 'Was kostet die Lieferung aus den VAE?', a: 'Wir berechnen jede Sendung einzeln: nach Gewicht, Volumen, Transportweg und Zollabgaben. Schreiben Sie uns, was Sie transportieren, und wir rechnen.' },
        { q: 'See oder Luft?', a: 'See passt für große und schwere Sendungen: günstiger, aber langsamer. Luft passt, wenn Sie die Ware schnell brauchen oder sie wertvoll und leicht ist.' },
        { q: 'Helfen Sie bei der Zollabfertigung?', a: 'Ja, die Abfertigung läuft über einen Zollagenten: Anmeldung, Einreihung der Ware, Berechnung und Zahlung der Abgaben.' },
        { q: 'Liefern Sie auch aus der Ukraine in die VAE?', a: 'Ja, wir organisieren auch die Gegenrichtung per See oder Luft, mit Exportabfertigung.' },
        { q: 'Welche Dokumente braucht es?', a: 'Rechnung, Packliste und Unterlagen zur Ware. Die übrigen Transport- und Zolldokumente bereiten wir vor.' },
      ],
    },
    {
      slug: 'slovenia',
      group: 'international',
      meta: {
        title: 'Transporte Ukraine – Slowenien',
        description: 'Transporte nach und aus Slowenien: Ljubljana, Maribor, Koper. Eigenes Fahrzeug, Beiladung, Fracht über den Hafen Koper.',
      },
      card: { icon: 'flag', title: 'Slowenien', text: 'Ljubljana, Maribor, Hafen Koper', price: 'auf Anfrage' },
      h1: 'Gütertransporte Ukraine – Slowenien',
      lead: 'Wir sind in Slowenien vertreten und kennen diese Strecke aus eigener Erfahrung. Wir fahren zwischen der Ukraine und Slowenien und durch Slowenien weiter nach Europa.',
      bullets: ['Ljubljana, Maribor, Celje, Koper', 'Eigenes Fahrzeug oder Beiladung', 'Fracht über den Hafen Koper'],
      cargo: {
        title: 'Was wir transportieren',
        items: ['Gewerbliche Fracht', 'Paletten', 'Ausrüstung', 'Umzugsgut', 'Seecontainer aus Koper'],
      },
      sections: [
        {
          title: 'Hafen Koper',
          text: 'Koper ist der slowenische Seehafen an der Adria, über ihn läuft ein Teil der Fracht aus Asien nach Mitteleuropa. Wir organisieren den Transport vom Hafen in die Ukraine oder in andere EU-Länder.',
        },
        {
          title: 'Durch Slowenien',
          text: 'Slowenien liegt günstig für Fahrten nach Österreich, Italien, Kroatien und auf den Balkan. Wir berechnen die Route für Ihre Adresse.',
        },
      ],
      vehicles: ['bus', 't5', 't10', 'fura', 'coupler', 'reefer', 'carrier', 'lowbed'],
      faq: [
        {
          q: 'Was kostet ein Transport nach Slowenien?',
          a: 'Wir berechnen ihn für die Strecke: nach Volumen, Stadt und Art des Transports (eigenes Fahrzeug oder Beiladung). Richtwert für einen Sattelzug in Europa: 1,5 €/km.',
        },
      ],
    },
  ],

  pricesPage: {
    meta: {
      title: 'Transportpreise pro km in der Ukraine und Europa',
      description:
        'Richtpreise für Transporte in der Ukraine: Transporter ab 1,3 €/km, 5 t ab 1,7, 10 t ab 2,1, Sattelzug ab 1,5. Preise für Europa, Ladehelfer und Umzüge.',
    },
    h1: 'Preise für Gütertransporte',
    lead: 'Richtwerte für Ihre Budgetplanung. Den genauen Preis nennt Ihnen der Logistiker nach der Anfrage und hält ihn im Transportauftrag fest.',
    ukraineTitle: 'In der Ukraine, eigenes Fahrzeug',
    ukraineRows: [
      { label: 'Transporter bis 2 t, bis 20 m³', value: 'ab 1,3 €/km' },
      { label: 'LKW bis 5 t', value: 'ab 1,7 €/km' },
      { label: 'LKW bis 10 t', value: 'ab 2,1 €/km' },
      { label: 'Sattelzug bis 22 t', value: 'ab 1,5 €/km' },
      { label: 'Gliederzug bis 120 m³', value: 'ab 1,7 €/km' },
      { label: 'Kühlsattelzug 22 t', value: 'ab 1,7 €/km' },
      { label: 'Kipper / Getreide-LKW', value: 'ab 2,1 €/km' },
      { label: 'Tankwagen', value: 'ab 2,1 €/km' },
      { label: 'Autotransporter', value: 'ab 0,9 €/km' },
      { label: 'LKW mit Ladekran', value: 'ab 2,1 €/km' },
      { label: 'Tieflader (Schwertransport)', value: 'ab 2,1 €/km' },
      { label: 'Autokran', value: 'auf Anfrage' },
    ],
    extraTitle: 'Umzüge und Zusatzleistungen',
    extraRows: [
      { label: 'Umzug, eigenes Fahrzeug 15–20 m³', value: 'ab 1,3 €/km' },
      { label: 'Beiladung in der Ukraine', value: 'ab 0,4 €/km' },
      { label: 'Ladehelfer', value: 'ab 6 €/Std.', note: 'mindestens 2 Stunden' },
    ],
    europeTitle: 'Europa',
    europeRows: [
      { label: 'Transporter bis 2 t', value: 'ab 1,2 €/km' },
      { label: 'Sattelzug 22 t', value: 'ab 1,5 €/km' },
      { label: 'Palette bis 300 kg (Beiladung)', value: 'ab 0,4 €/km' },
      { label: 'Ukraine – Polen, Sattelzug', value: 'ab 1.000 €' },
      { label: 'Ukraine – Deutschland, Sattelzug', value: 'ab 2.000 €' },
    ],
    note: 'Die Preise sind Richtwerte und können sich ändern. Der Endbetrag hängt von Fracht, Strecke und Termin ab.',
    factorsTitle: 'Was den Preis beeinflusst',
    factors: [
      'Entfernung und Fahrzeugtyp',
      'Gewicht, Volumen und Besonderheiten der Fracht',
      'Zahl der Be- und Entladestellen',
      'Ladehelfer, Ladebordwand, Wartezeit',
      'Verfügbare Fahrzeuge in der Region und Rückladungen',
      'Dringlichkeit',
    ],
    faq: [
      {
        q: 'Warum stehen die Preise mit „ab“?',
        a: 'Der „ab“-Satz ist der Mindestpreis für ein eigenes Fahrzeug auf einer gefragten Strecke. Ohne Rückladung, mit mehreren Stopps oder Ladehelfern wird es teurer.',
      },
      {
        q: 'Kann sich der Preis nach der Zusage ändern?',
        a: 'Nein, solange Frachtdaten und Strecke gleich bleiben: Den Preis halten wir im Transportauftrag fest.',
      },
    ],
  },

  contactsPage: {
    meta: {
      title: 'Kontakt: Telefon, Viber, Telegram, WhatsApp',
      description: 'Telefon, Viber, Telegram, WhatsApp und E-Mail von GR Logistics. Kyjiw, Ukraine, und Slowenien.',
    },
    h1: 'Kontakt',
    lead: 'Rufen Sie an oder schreiben Sie uns in Ihrem Messenger. Für ein Angebot nennen Sie uns Strecke, Gewicht und Volumen der Fracht.',
    aboutTitle: 'Über uns',
    about: [
      'GR Logistics organisiert Gütertransporte in der Ukraine und ins Ausland: auf der Straße, per See und per Luft. Das Fahrzeug wählen wir passend zur Fracht: vom Transporter bis zum Sattelzug, Tieflader, Autotransporter oder LKW mit Ladekran. Wir übernehmen auch die Zollabfertigung in der Ukraine und in Europa.',
      'Wir sind in der Ukraine, in Polen und in Slowenien vertreten. Wir arbeiten mit Unternehmen und Privatkunden.',
    ],
    hours: 'Anfragen von der Website erreichen uns sofort in Telegram',
  },

  thanksPage: {
    meta: { title: 'Danke für Ihre Anfrage', description: 'Anfrage erhalten.' },
    h1: 'Danke, wir haben Ihre Anfrage erhalten',
    lead: 'Ein Logistiker ruft Sie an, klärt die Details und nennt den Preis. Wenn es eilt, rufen Sie an oder schreiben Sie uns.',
    next: 'Wie es weitergeht',
  },
}
