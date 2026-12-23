// Версия сайта: italiano. Та же структура и факты, что в ua.ts, цены в EUR те же, что в sl.ts.
// Перевод сделан Claude, носитель языка его пока не читал. Ставки ориентировочные, Александр их поправит.
import type { LangContent } from './types'

export const it: LangContent = {
  ui: {
    skip: 'Vai al modulo di richiesta',
    menu: 'Menu',
    nav: { services: 'Servizi', ukraine: 'In Ucraina', international: 'Internazionale', prices: 'Prezzi', contacts: 'Contatti' },
    menuGroups: { special: 'Mezzi speciali', cargo: 'Merci e attività', europe: 'Europa', overseas: 'Asia e USA' },
    cta: 'Richiedi preventivo',
    ctaShort: 'Preventivo',
    call: 'Chiama',
    write: 'Scrivi',
    breadcrumbHome: 'Home',
    city: 'Kiev',
    location: 'Ucraina · Polonia · Slovenia',
    from: 'da',
    more: 'Scopri',
    allServices: 'Tutti i servizi',
    perKm: '€/km',
    orderVehicle: 'Invia richiesta',
    footerAbout:
      'Trasporto merci in Ucraina e all\'estero: dal furgone al bilico, carichi eccezionali, bisarche, gru. Trasporto marittimo e aereo da Asia e USA.',
    footerNote: 'I prezzi sul sito sono indicativi. Il prezzo esatto lo comunica il nostro logista dopo la richiesta e lo scrive nell\'ordine di trasporto.',
    rights: 'Tutti i diritti riservati.',
    notFound: {
      title: 'Pagina non trovata',
      text: 'Forse è stata spostata. Riparta dalla home o invii subito una richiesta di trasporto.',
    },
    routesHead: { route: 'Tratta', km: 'Distanza', bus: 'Furgone fino a 2 t', fura: 'Bilico 22 t' },
    langSwitch: 'Lingua del sito',
    langNote: 'I nostri manager parlano inglese, spagnolo, ucraino e russo.',
    prev: 'Indietro',
    next: 'Avanti',
    theme: 'Tema scuro',
    units: { km: 'km', uah: '€' },
  },

  blocks: {
    truck: 'Fai partire il camion',
    trustStrip: [
      { title: 'Dal furgone al carrellone', text: 'Mezzo in base a peso e volume' },
      { title: 'Ucraina, Europa, Asia, USA', text: 'Strada, mare, aereo' },
      { title: 'Prezzo nell\'ordine', text: 'Concordato prima del carico' },
      { title: 'Un solo logista', text: 'Dalla richiesta allo scarico' },
    ],
    transport: {
      eyebrow: 'Mezzi',
      title: 'Il mezzo giusto per la sua merce',
      sub: 'Misure tipiche degli allestimenti. Per ogni ordine scegliamo un mezzo con portata, volume e tipo di carico adatti.',
    },
    steps: {
      eyebrow: 'Come lavoriamo',
      title: 'Quattro passi fino alla consegna',
      sub: 'Un solo logista segue il trasporto dalla prima chiamata allo scarico.',
      items: [
        { title: 'Richiesta', text: 'Compili il modulo, chiami o scriva: da dove, verso dove e che cosa trasportiamo.' },
        { title: 'Preventivo e ordine', text: 'Il logista sceglie mezzo e percorso e comunica il prezzo. Mettiamo le condizioni nell\'ordine di trasporto.' },
        { title: 'Carico', text: 'Il mezzo arriva al carico all\'ora concordata. L\'autista provvede a fissare la merce in modo sicuro.' },
        { title: 'Consegna', text: 'La informiamo regolarmente su dove si trova la merce. Siamo sempre raggiungibili per gestire in fretta imprevisti di forza maggiore e qualsiasi problema.' },
      ],
      note: "L'intero pagamento va effettuato prima dell'inizio dello scarico. Il manager può chiedere un acconto per prenotare il mezzo.",
    },
    why: {
      eyebrow: 'Perché noi',
      title: 'La sua merce sotto controllo',
      sub: 'Niente promesse vuote: ecco cosa facciamo davvero perché il trasporto fili liscio.',
      items: [
        { icon: 'check', title: 'Risolviamo ogni problema', text: 'Grazie all\'esperienza risolviamo la maggior parte delle situazioni in viaggio: documenti, permessi, ritardi alla frontiera e in dogana.' },
        { icon: 'contract', title: 'Il prezzo non cambia in viaggio', text: 'Percorso, tempi e prezzo sono nell\'ordine già prima del carico.' },
        { icon: 'chat', title: 'Logista sempre raggiungibile', text: 'Telefono, Viber, Telegram, WhatsApp. Le diciamo dove si trova il mezzo e quando arriva.' },
        { icon: 'clock', title: 'Mezzo subito', text: 'Nel 95% dei carichi parziali il mezzo è sul luogo di carico entro 2 ore. Può chiamare il logista in qualsiasi momento: lavoriamo giorno e notte.' },
        { icon: 'shield', title: 'Assicurazione della merce', text: 'Assicuriamo la merce contro i danni tramite partner affidabili, con copertura fino a 1.000.000 €.' },
        { icon: 'docs', title: 'Documenti per i trasporti internazionali', text: 'CMR, documenti di accompagnamento e sdoganamento tramite spedizioniere doganale sulle tratte internazionali.' },
      ],
    },
    routes: {
      eyebrow: 'Prezzi indicativi',
      title: 'Tratte più richieste da Kiev',
      sub: 'Calcolo in base alla tariffa minima per un mezzo dedicato. Il carico parziale costa meno.',
      note: 'Calcolo indicativo sulla tariffa minima. Sul prezzo incidono peso, volume, carico e traffico della tratta. L\'importo esatto lo comunica il logista.',
      list: [
        { from: 'Kiev', to: 'Leopoli', km: 540 },
        { from: 'Kiev', to: 'Odessa', km: 475 },
        { from: 'Kiev', to: 'Dnipro', km: 480 },
        { from: 'Kiev', to: 'Kharkiv', km: 480 },
        { from: 'Kiev', to: 'Vinnycja', km: 270 },
        { from: 'Kiev', to: 'Rivne', km: 330 },
        { from: 'Kiev', to: 'Černivci', km: 530 },
        { from: 'Kiev', to: 'Užhorod', km: 790 },
      ],
    },
    faq: { eyebrow: 'Domande', title: 'Domande frequenti' },
    clients: {
      eyebrow: 'Per chi trasportiamo',
      title: 'Ci affidano le loro merci',
      sub: 'Trasportiamo per grandi aziende, piccole imprese e clienti privati. Per ogni merce troviamo il mezzo giusto e il percorso migliore.',
      logosTitle: 'Tra i nostri clienti',
      items: [
        { icon: 'business', title: 'Piccole e medie imprese', text: 'Forniture regolari, merce su pallet, consegne ai clienti in tutta l\'Ucraina.' },
        { icon: 'store', title: 'Ditte individuali e negozi online', text: 'Spedizioni da Asia, USA ed Europa, consegna in magazzino o direttamente al cliente.' },
        { icon: 'factory', title: 'Produttori', text: 'Materie prime in fabbrica, prodotti finiti al distributore, macchinari.' },
        { icon: 'build', title: 'Imprese edili', text: 'Materiali edili, macchine su carrellone, camion con gru e autogrù in cantiere.' },
        { icon: 'agro', title: 'Agricoltura', text: 'Macchine agricole, cereali, fertilizzanti, merce sfusa con ribaltabili.' },
        { icon: 'home', title: 'Clienti privati', text: 'Trasloco, mobili ed elettrodomestici, auto dall\'Europa.' },
      ],
    },
    cta: {
      title: 'Calcoliamo il trasporto della sua merce',
      text: 'Ci lasci il telefono e la tratta. Il logista la richiama, sceglie il mezzo e comunica il prezzo.',
      button: 'Richiedi preventivo',
      or: 'oppure ci scriva',
      orMobile: 'Ci scriva su',
    },
    related: 'Altri servizi',
    cargoTitle: 'Cosa trasportiamo',
    pricesTitle: 'Prezzi',
  },

  home: {
    meta: {
      title: 'Trasporto merci Italia – Ucraina ed Europa | GR Logistics',
      description:
        'Trasporto merci tra Italia, Europa e Ucraina e in tutta l\'Ucraina: furgone, bilico, carico eccezionale, bisarca. Trasporto marittimo e aereo.',
    },
    eyebrow: 'Strada · Aereo · Mare',
    h1: 'Trasporto merci',
    h1Accent: 'in Ucraina e all\'estero',
    lead: 'Troviamo il mezzo per la sua merce e lo mandiamo sul luogo di carico entro 2 ore, ovunque si trovi. Viaggiamo in tutta l\'Ucraina e in Europa, trasportiamo via mare e aereo da Asia e USA e ci occupiamo dello sdoganamento.',
    bullets: ['Furgone da 1,2 €/km, bilico da 1,5 €/km in Europa', 'Mezzo dedicato o carico parziale nella sua direzione', 'Logista disponibile 24 ore su 24', 'Condizioni scritte nell\'ordine'],
    faq: [
      {
        q: 'Come faccio a sapere il prezzo del trasporto?',
        a: 'Compili il modulo o ci chiami. Il logista verifica percorso, peso e volume, sceglie il mezzo e comunica il prezzo. Dopo il suo consenso firmiamo l\'ordine di trasporto e prenotiamo il mezzo per la data scelta.',
      },
      {
        q: 'Da cosa dipende il prezzo?',
        a: 'La base è data da distanza e tipo di mezzo. Incidono anche peso e volume, particolarità della merce (fragile, eccezionale), numero di punti di carico, facchini e traffico della tratta: un viaggio senza carico di ritorno costa di più.',
      },
      {
        q: 'Come posso spendere meno?',
        a: 'Se la merce occupa solo una parte del mezzo, conviene il carico parziale: paga solo il suo spazio. In cambio deve adattarsi alla data del viaggio principale.',
      },
      {
        q: 'Chi risponde della merce durante il viaggio?',
        a: 'Secondo l\'ordine risponde il vettore. Al carico l\'autista controlla lo stato e il fissaggio della merce. Per i viaggi internazionali vale l\'assicurazione CMR, su richiesta è possibile una copertura estesa.',
      },
      {
        q: 'Come si paga?',
        a: "Il metodo di pagamento è indicato nell'ordine di trasporto. L'intero pagamento va effettuato prima dell'inizio dello scarico. Il manager può chiedere un acconto per prenotare il mezzo.",
      },
      {
        q: 'Posso chiedere anche i facchini?',
        a: 'Sì. Mettiamo a disposizione persone per carico e scarico e, nei traslochi, anche per smontare i mobili e imballare.',
      },
      {
        q: 'Posso viaggiare con la merce?',
        a: 'Sì, nei furgoni e nei camion di solito c\'è un posto passeggero. Lo indichi nella richiesta, così scegliamo il mezzo adatto.',
      },
      {
        q: 'Viaggiate anche fuori dall\'Ucraina?',
        a: 'Sì. Trasportiamo dall\'Ucraina ai Paesi europei e ritorno, all\'interno dell\'Europa e portiamo merci da Asia e USA via mare e aereo.',
      },
    ],
  },

  vehicles: [
    {
      id: 'bus',
      name: 'Furgone',
      use: 'Trasloco, mobili, elettrodomestici, piccole partite',
      specs: [
        { label: 'Portata', value: '1–2 t' },
        { label: 'Volume', value: 'fino a 20 m³' },
        { label: 'Vano di carico, L×L×H', value: 'fino a 4,8×2,2×2,2 m' },
        { label: 'Pallet', value: 'fino a 8–10' },
      ],
      price: 'da 1,3 €/km',
    },
    {
      id: 't5',
      name: 'Camion 5 t',
      use: 'Merce commerciale, pallet, trasloco uffici',
      specs: [
        { label: 'Portata', value: 'fino a 5 t' },
        { label: 'Volume', value: 'fino a 36–45 m³' },
        { label: 'Vano di carico, L×L×H', value: 'fino a 7,2×2,45×2,5 m' },
        { label: 'Pallet', value: 'fino a 15–18' },
      ],
      price: 'da 1,7 €/km',
    },
    {
      id: 't10',
      name: 'Camion 10 t',
      use: 'Materiali edili, macchinari, partite più grandi',
      specs: [
        { label: 'Portata', value: 'fino a 10 t' },
        { label: 'Volume', value: 'fino a 50 m³' },
        { label: 'Vano di carico, L×L×H', value: 'fino a 9×2,45×2,7 m' },
        { label: 'Pallet', value: 'fino a 22' },
      ],
      price: 'da 2,1 €/km',
    },
    {
      id: 'fura',
      name: 'Bilico (centinato)',
      use: 'Carichi completi in Ucraina e verso l\'Europa',
      specs: [
        { label: 'Portata', value: 'fino a 22 t' },
        { label: 'Volume', value: '86–92 m³' },
        { label: 'Vano di carico, L×L×H', value: '13,6×2,45×2,7 m' },
        { label: 'Pallet', value: 'fino a 33–34' },
      ],
      price: 'da 1,5 €/km',
    },
    {
      id: 'coupler',
      name: 'Autotreno (tandem)',
      use: 'Merce leggera e voluminosa, quando contano i metri cubi',
      specs: [
        { label: 'Portata', value: 'fino a 22 t' },
        { label: 'Volume', value: '110–120 m³' },
        { label: 'Vano di carico', value: '2 × 7,7 m' },
        { label: 'Pallet', value: 'fino a 36–38' },
      ],
      price: 'da 1,7 €/km',
    },
    {
      id: 'carrier',
      name: 'Bisarca',
      use: 'Auto nuove e usate, più auto per viaggio',
      specs: [
        { label: 'Capacità', value: 'fino a 8 auto' },
        { label: 'Varianti', value: 'carro attrezzi, aperta, chiusa' },
        { label: 'Anche', value: 'moto, auto incidentate' },
      ],
      price: 'da 0,9 €/km',
    },
    {
      id: 'lowbed',
      name: 'Carrellone',
      use: 'Macchine edili e agricole, carico eccezionale',
      specs: [
        { label: 'Portata', value: 'fino a 400 t' },
        { label: 'Pianale', value: 'ribassato, allungabile' },
        { label: 'Permessi', value: 'li otteniamo per il percorso' },
      ],
      price: 'da 2,1 €/km',
    },
    {
      id: 'manipulator',
      name: 'Camion con gru',
      use: 'Carico senza autogrù: blocchi, chioschi, macchinari',
      specs: [
        { label: 'Pianale', value: '6–8 m' },
        { label: 'Gru', value: 'da 3 a 7 t' },
        { label: 'Trasporto', value: 'fino a 10 t' },
      ],
      price: 'da 2,1 €/km',
    },
    {
      id: 'reefer',
      name: 'Camion frigo',
      use: 'Alimenti, farmaci, fiori alla temperatura giusta',
      specs: [
        { label: 'Portata', value: 'da 1,5 a 22 t' },
        { label: 'Temperatura', value: 'da −20 a +20 °C' },
        { label: 'Pallet', value: 'fino a 33' },
      ],
      price: 'da 1,7 €/km',
    },
    {
      id: 'tipper',
      name: 'Ribaltabile / trasporto cereali',
      use: 'Sabbia, ghiaia, terra, cereali, fertilizzanti',
      specs: [
        { label: 'Volume', value: '20–60 m³' },
        { label: 'Portata', value: 'fino a 25–40 t' },
        { label: 'Scarico', value: 'per ribaltamento' },
      ],
      price: 'da 2,1 €/km',
    },
    {
      id: 'tanker',
      name: 'Cisterna',
      use: 'Liquidi alimentari e tecnici, olio, carburante',
      specs: [
        { label: 'Volume', value: '20–40 m³' },
        { label: 'Tipi', value: 'alimentare, chimica, carburante' },
      ],
      price: 'da 2,1 €/km',
    },
    {
      id: 'crane',
      name: 'Autogrù',
      use: 'Sollevamento e montaggio di carichi pesanti sul posto',
      specs: [
        { label: 'Portata della gru', value: '25–50 t' },
        { label: 'Tariffa', value: 'a ore, durata minima' },
      ],
      price: 'su richiesta',
    },
  ],

  hubs: [
    {
      slug: 'ukraine',
      meta: {
        title: 'Trasporto merci in Ucraina',
        description:
          'Trasporto tra le città dell\'Ucraina: furgone fino a 2 t, camion 5–10 t, bilico 22 t, carichi eccezionali. Da 1,3 €/km, dedicato o parziale.',
      },
      h1: 'Trasporto merci in Ucraina',
      lead: 'Trasportiamo tra tutte le città e i paesi dell\'Ucraina: da qualche scatola in carico parziale al bilico completo o al carico eccezionale su carrellone.',
      bullets: ['Furgone, camion 5–10 t, bilico 22 t', 'Mezzo dedicato o carico parziale', 'Facchini se servono'],
      sections: [
        {
          title: 'Cosa facciamo',
          items: [
            'Trasporti tra città: Kiev, Leopoli, Odessa, Dnipro, Kharkiv, Vinnycja, Užhorod e qualsiasi altra località',
            'Traslochi di case e uffici chiavi in mano',
            'Merce commerciale: pallet, macchinari, materiali edili',
            'Carico parziale per piccole partite',
            'Carichi eccezionali, macchine, bisarche, camion con gru, autogrù',
            'Camion frigo, ribaltabili e mezzi per cereali, cisterne',
          ],
        },
        {
          title: 'Come calcoliamo il prezzo',
          text: 'La tariffa dipende dal tipo di mezzo e dalla distanza. Sull\'importo incidono anche peso e volume, numero di punti di carico, necessità di facchini e traffico della tratta. Le tariffe minime sul sito sono indicative, il prezzo esatto lo comunica il logista dopo la richiesta.',
        },
      ],
      faq: [
        {
          q: 'Quanto costa un trasporto in Ucraina?',
          a: 'Un furgone dedicato fino a 2 t costa da 1,3 €/km, un camion da 5 t da 1,7, uno da 10 t da 2,1, un bilico da 22 t da 1,5 €/km. Il prezzo esatto dipende da merce e percorso.',
        },
        {
          q: 'Quanto in fretta può arrivare un mezzo?',
          a: 'Dipende dai mezzi liberi nella zona. Spesso ne troviamo uno per lo stesso giorno o per il successivo; per una data fissa è meglio prenotare in anticipo.',
        },
        {
          q: 'Andate anche nei piccoli centri e nei villaggi?',
          a: 'Sì, l\'indirizzo di carico e scarico può essere ovunque, tranne le zone di combattimento attivo.',
        },
        {
          q: 'Un accompagnatore può viaggiare con la merce?',
          a: 'Sì, nei furgoni e nei camion di solito c\'è posto per un accompagnatore. Lo indichi nella richiesta.',
        },
      ],
    },
    {
      slug: 'international',
      meta: {
        title: 'Trasporto internazionale: Ucraina – Europa, Asia, USA',
        description:
          'Trasporto dall\'Italia e dall\'Europa all\'Ucraina e ritorno, viaggi in Europa, import da Asia e USA via mare e aereo. Dedicato, parziale, container.',
      },
      h1: 'Trasporto merci internazionale',
      lead: 'Trasportiamo merci dall\'Ucraina all\'Europa e ritorno, all\'interno dell\'Europa, e organizziamo la consegna di merci da Asia e USA via mare o aereo.',
      bullets: ['Ucraina ↔ Europa, viaggi nell\'UE', 'Import da Asia e USA: mare, aereo', 'Documenti e sdoganamento'],
      sections: [
        {
          title: 'Paesi',
          text: 'Italia, Polonia, Germania, Repubblica Ceca, Slovacchia, Ungheria, Romania, Bulgaria, Austria, Slovenia, Croazia, Francia, Spagna, Paesi Bassi, Belgio, Paesi baltici e altri. Per ogni tratta scegliamo mezzo e tipo di trasporto.',
        },
        {
          title: 'Porta a porta',
          items: [
            'Mezzo in base a peso, volume e tipo di merce',
            'Carico all\'indirizzo del mittente',
            'CMR e documenti di accompagnamento, sdoganamento tramite spedizioniere doganale',
            'Consegna alla porta del destinatario',
          ],
        },
      ],
      faq: [
        {
          q: 'Come si calcola il prezzo di un trasporto internazionale?',
          a: 'Su strada al chilometro o a prezzo fisso per la tratta: furgone fino a 2 t circa 1,2 €/km, bilico 22 t 1,5 €/km, un pallet in carico parziale da 0,4 €/km. Via mare e aereo al metro cubo o al chilogrammo.',
        },
        {
          q: 'Chi si occupa della dogana?',
          a: 'Lo sdoganamento avviene tramite uno spedizioniere doganale nostro partner. Da lei servono fattura, packing list e altri documenti della merce.',
        },
        {
          q: 'Posso spedire una piccola partita?',
          a: 'Sì, qualsiasi peso in carico parziale. Dalla Cina in container groupage o via aerea.',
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
        title: 'Furgone fino a 2 t in Ucraina da 1,3 €/km',
        description:
          'Furgone fino a 2 t e 20 m³ per traslochi, mobili e piccole partite. Mezzo dedicato o carico parziale, possibilità di viaggiare insieme, facchini.',
      },
      card: { icon: 'bus', title: 'Furgone fino a 2 t', text: 'Trasloco, mobili, elettrodomestici, piccole partite', price: 'da 1,3 €/km' },
      h1: 'Trasporto con furgone fino a 2 tonnellate',
      lead: 'Furgone tipo Sprinter, Crafter o Master: spazioso, veloce ed economico per piccoli carichi in tutta l\'Ucraina.',
      bullets: ['Fino a 2 t e fino a 20 m³', 'Può viaggiare con la merce', 'Facchini se servono'],
      priceFrom: 'da 1,3 €/km',
      intro: {
        title: 'Furgone per piccoli carichi',
        paragraphs: [
          'Fino a 2 tonnellate il furgone è la scelta più frequente. È veloce su strada, entra facilmente nei cortili e arriva all\'ingresso, e 20 m³ bastano per il trasloco di un appartamento o una partita di merce per un negozio.',
          'Il mezzo arriva al suo indirizzo, l\'autista fissa la merce con le cinghie e va dritto a destinazione senza trasbordo. Se serve, un accompagnatore viaggia in cabina e al carico arrivano i facchini.',
        ],
      },
      cargo: {
        title: 'Cosa trasportiamo con il furgone',
        items: ['Effetti personali e mobili nel trasloco', 'Elettrodomestici', 'Scatole, pacchi', 'Merce su 1–8 pallet', 'Ricambi', 'Arredi per negozi o uffici'],
      },
      sections: [
        {
          title: 'Quando basta un furgone',
          text: 'Il furgone va bene per un bilocale o un monolocale, un piccolo ufficio o una partita fino a 2 tonnellate. Se la merce occupa meno di metà del vano, proponiamo il carico parziale, che costa meno.',
        },
        {
          title: 'Cosa comprende il prezzo',
          items: ['Arrivo al suo indirizzo', 'Cinghie per fissare la merce', 'Posto per un accompagnatore', 'Altro punto di carico su accordo'],
        },
      ],
      prices: {
        title: 'Prezzi del furgone',
        rows: [
          { label: 'Furgone dedicato fino a 2 t', value: 'da 1,3 €/km' },
          { label: 'Effetti personali e mobili (trasloco)', value: 'da 1,3 €/km' },
          { label: 'Carico parziale', value: 'da 0,4 €/km' },
          { label: 'Facchino', value: 'da 6 €/ora', note: 'minimo 2 ore' },
        ],
        note: 'Le tariffe sono indicative. Il prezzo esatto lo comunica il logista dopo la richiesta.',
      },
      vehicles: ['bus', 't5'],
      faq: [
        {
          q: 'Quanto ci sta in un furgone?',
          a: 'Un vano fino a 20 m³ corrisponde circa al contenuto di un monolocale: armadio, divano, letto, frigorifero, lavatrice e 15–20 scatole.',
        },
        {
          q: 'Posso viaggiare con la merce?',
          a: 'Sì, in cabina di solito ci sono uno o due posti passeggero. Lo indichi nella richiesta.',
        },
        {
          q: 'L\'autista aiuta a caricare?',
          a: 'L\'autista fissa la merce nel vano. Per portarla è meglio chiedere i facchini: li mettiamo a disposizione sia al carico sia allo scarico.',
        },
      ],
    },
    {
      slug: 'trucks',
      group: 'ukraine',
      meta: {
        title: 'Trasporto con camion da 5 e 10 t in Ucraina da 1,7 €/km',
        description:
          'Camion da 5 t e 10 t per merce commerciale, pallet, macchinari e materiali edili. Centinato, isotermico, sponda idraulica. Da 1,7 €/km.',
      },
      card: { icon: 'truck', title: 'Camion 5–10 t', text: 'Merce commerciale, pallet, macchinari', price: 'da 1,7 €/km' },
      h1: 'Trasporto con camion da 5 e 10 tonnellate',
      lead: 'Camion medi per aziende: partite di merce, pallet, macchinari, materiali edili. Scegliamo l\'allestimento in base alla merce e al tipo di carico.',
      bullets: ['Fino a 10 t e fino a 50 m³', 'Centinato, isotermico, sponda idraulica', 'Carico dall\'alto, laterale, posteriore'],
      priceFrom: 'da 1,7 €/km',
      intro: {
        title: 'Camion per aziende',
        paragraphs: [
          'I camion da 5 e 10 tonnellate coprono la maggior parte delle esigenze delle aziende: rifornimento del magazzino, consegne ai clienti, trasporto di macchinari e materiali edili. Per prezzo e capacità stanno tra il furgone e il bilico.',
          'Scegliamo l\'allestimento in base alla merce: centinato se si carica di lato o dall\'alto, furgonato per merce che teme la polvere, isotermico o frigo per alimenti, sponda idraulica se sul posto non c\'è un muletto.',
        ],
      },
      cargo: {
        title: 'Cosa trasportiamo',
        items: ['Merce su pallet', 'Materiali edili', 'Macchinari e macchine utensili', 'Generatori', 'Cavi e prodotti siderurgici', 'Mobili ed elettrodomestici in quantità', 'Merce in scatole, sacchi, big bag', 'Prodotti agricoli'],
      },
      sections: [
        {
          title: 'Allestimenti',
          items: ['Centinato: versatile, si apre completamente', 'Furgonato chiuso in metallo', 'Isotermico e frigo per alimenti', 'Sponda idraulica per caricare senza muletto'],
        },
        {
          title: 'Per aziende',
          text: 'Ci occupiamo di forniture regolari a magazzini e negozi, trasporti dal produttore al cliente, traslochi di uffici e magazzini. Condizioni e pagamento sono nel contratto.',
        },
      ],
      prices: {
        title: 'Prezzi dei camion',
        rows: [
          { label: 'Camion fino a 5 t', value: 'da 1,7 €/km' },
          { label: 'Camion fino a 10 t', value: 'da 2,1 €/km' },
          { label: 'Carico parziale', value: 'su accordo' },
        ],
        note: 'Le tariffe sono indicative. Il prezzo dipende da peso, volume, allestimento e percorso.',
      },
      vehicles: ['t5', 't10'],
      faq: [
        {
          q: 'Quale camion mi serve: 5 o 10 tonnellate?',
          a: 'Si basi su peso e numero di pallet: fino a 15–18 pallet e 5 t il cinque tonnellate, fino a 22 pallet e 10 t il dieci tonnellate. Il logista la consiglia in base ai dati della merce.',
        },
        {
          q: 'Avete mezzi con sponda idraulica?',
          a: 'Sì, se sul posto non c\'è un muletto troviamo un camion con sponda idraulica. Lo indichi nella richiesta.',
        },
        {
          q: 'Potete trasportare alimenti?',
          a: 'Sì, per gli alimenti scegliamo un mezzo isotermico o frigo alla temperatura giusta.',
        },
      ],
    },
    {
      slug: 'fura',
      group: 'ukraine',
      meta: {
        title: 'Bilico 22 t: carichi completi in Ucraina da 1,5 €/km',
        description:
          'Bilico 22 t, 86–92 m³, 33 pallet, e autotreni fino a 120 m³. Carichi completi in Ucraina e verso l\'Europa. Da 1,5 €/km.',
      },
      card: { icon: 'trailer', title: 'Bilico 22 t e autotreno', text: 'Carichi completi, fino a 34 pallet', price: 'da 1,5 €/km' },
      h1: 'Trasporto a carico completo con bilico, 22 tonnellate',
      lead: 'Semirimorchi centinati e autotreni per grandi partite: fino a 22 tonnellate, 34 pallet o 120 m³ di merce leggera e voluminosa.',
      bullets: ['Fino a 22 t, 86–120 m³', 'Fino a 33–38 pallet', 'Il telone si apre completamente'],
      priceFrom: 'da 1,5 €/km',
      intro: {
        title: 'Carico completo in un solo mezzo',
        paragraphs: [
          'Il bilico è il modo più economico per trasportare una grande partita: per tonnellata o per pallet paga meno che con un camion più piccolo.',
          'Con i bilici andiamo in tutta l\'Ucraina e nei Paesi europei. Per merce leggera ma voluminosa proponiamo autotreni fino a 120 m³, per alimenti camion frigo.',
        ],
      },
      cargo: {
        title: 'Cosa trasportiamo con il bilico',
        items: ['Merce su pallet', 'Materiali edili', 'Strutture in acciaio', 'Imballaggi', 'Mobili', 'Cereali in big bag', 'Alimenti (refrigerati)', 'Merce leggera e voluminosa (autotreno)'],
      },
      sections: [
        {
          title: 'Semirimorchio o autotreno',
          text: 'Un semirimorchio standard è lungo 13,6 m e contiene 86–92 m³. Se la merce è leggera ma voluminosa conviene l\'autotreno: due vani da 7,7 m danno fino a 120 m³.',
        },
        {
          title: 'Tipi di carico',
          items: ['Posteriore, da rampa', 'Laterale, a telone aperto', 'Dall\'alto, senza montanti e traverse', 'Più punti di carico o scarico'],
        },
      ],
      prices: {
        title: 'Prezzi del bilico',
        rows: [
          { label: 'Bilico 22 t (centinato)', value: 'da 1,5 €/km' },
          { label: 'Autotreno fino a 120 m³', value: 'da 1,7 €/km' },
          { label: 'Bilico in Europa', value: 'da 1,5 €/km' },
        ],
        note: 'Le tariffe sono indicative. Il prezzo dipende da percorso, stagione e carico di ritorno.',
      },
      vehicles: ['fura', 'coupler'],
      faq: [
        {
          q: 'Quanti pallet stanno in un bilico?',
          a: 'In un semirimorchio standard da 13,6 m stanno 33–34 europallet, in un autotreno fino a 36–38.',
        },
        {
          q: 'Posso caricare in un punto e scaricare in più punti?',
          a: 'Sì, concordiamo prima il percorso con più fermate e lo includiamo nel prezzo.',
        },
        {
          q: 'Andate all\'estero con il bilico?',
          a: 'Sì, andiamo nei Paesi europei e ritorno. La tariffa indicativa è 1,5 €/km.',
        },
      ],
    },
    {
      slug: 'negabaryt',
      group: 'ukraine',
      meta: {
        title: 'Trasporto eccezionale con carrellone da 2,1 €/km',
        description:
          'Carichi eccezionali e pesanti fino a 400 t: macchine edili e agricole, macchinari, edifici modulari. Carrelloni, pianali, permessi e percorso.',
      },
      card: { icon: 'oversized', title: 'Trasporti eccezionali', text: 'Macchine e macchinari fino a 400 t', price: 'da 2,1 €/km' },
      h1: 'Trasporto di carichi eccezionali',
      lead: 'Su carrelloni e pianali trasportiamo ciò che non entra in un mezzo normale: macchine, impianti, strutture, pale eoliche e trasformatori. In Ucraina e all\'estero. Otteniamo i permessi e pianifichiamo il percorso.',
      bullets: ['Fino a 400 t', 'Carrelloni e rimorchi allungabili', 'Permessi e percorso per la sua merce', 'In Ucraina e all\'estero'],
      priceFrom: 'da 2,1 €/km',
      cargo: {
        title: 'Cosa trasportiamo',
        items: ['Escavatori, pale caricatrici, bulldozer', 'Trattori e mietitrebbie', 'Macchine stradali', 'Impianti industriali e linee di produzione', 'Strutture in acciaio, serbatoi', 'Chioschi, container, edifici modulari', 'Elementi in calcestruzzo, solai', 'Pale eoliche', 'Trasformatori e impianti per l\'energia'],
      },
      sections: [
        {
          title: 'Come funziona',
          items: [
            'Ci manda misure, peso e foto della merce',
            'Scegliamo il carrellone o il pianale',
            'Pianifichiamo il percorso in base a ponti, linee elettriche e limiti',
            'Otteniamo i permessi per il trasporto',
            'Se serve organizziamo scorta e gru per il carico',
          ],
        },
      ],
      prices: {
        title: 'Prezzi del trasporto eccezionale',
        rows: [
          { label: 'Carrellone in Ucraina', value: 'da 2,1 €/km' },
          { label: 'Permessi e scorta', value: 'calcolati a parte' },
        ],
        note: 'Calcoliamo ogni trasporto singolarmente: il prezzo dipende da misure, peso e percorso.',
      },
      vehicles: ['lowbed', 'manipulator', 'crane'],
      faq: [
        {
          q: 'Che cos\'è un carico eccezionale?',
          a: 'Una merce larga più di 2,6 m, alta più di 4 m con il mezzo, lunga più di 22 m o più pesante del carico per asse consentito. Servono permessi e un percorso autorizzato.',
        },
        {
          q: 'Quanto tempo serve per i permessi?',
          a: 'Dipende dalle misure e dal percorso. Per questo conviene contattarci in anticipo.',
        },
        {
          q: 'Potete portare macchine dall\'Europa?',
          a: 'Sì, con i carrelloni andiamo da Italia, Polonia, Germania e altri Paesi UE in Ucraina.',
        },
      ],
    },
    {
      slug: 'avtovoz',
      group: 'ukraine',
      meta: {
        title: 'Trasporto auto in Ucraina e verso l\'Ucraina',
        description:
          'Trasporto auto con bisarca e carro attrezzi in Ucraina e dall\'Europa: auto, moto, elettriche, incidentate. Bisarche aperte e chiuse.',
      },
      card: { icon: 'car', title: 'Bisarca', text: 'Auto in Ucraina e dall\'Europa', price: 'da 0,9 €/km' },
      h1: 'Trasporto auto',
      lead: 'Una sola auto la portiamo con il carro attrezzi, più auto con la bisarca: in Ucraina, dall\'Europa all\'Ucraina e ritorno.',
      bullets: ['Carro attrezzi per 1–2 auto, bisarca fino a 8', 'Bisarche aperte e chiuse', 'Auto incidentate e non marcianti'],
      priceFrom: 'da 0,9 €/km',
      cargo: {
        title: 'Cosa trasportiamo',
        items: ['Auto', 'SUV e monovolume', 'Auto elettriche', 'Moto e quad', 'Auto incidentate', 'Auto nuove dai concessionari'],
      },
      sections: [
        {
          title: 'Varianti',
          items: ['Carro attrezzi per una o due auto: veloce, senza aspettare il carico completo', 'Bisarca fino a 8 auto: meno cara per ogni auto', 'Bisarca chiusa per auto di pregio e d\'epoca'],
        },
        {
          title: 'Dall\'Europa',
          text: 'Portiamo auto da Italia, Lituania, Polonia, Germania e altri Paesi: dall\'asta, dal concessionario o da privati. Aiutiamo con i documenti per la frontiera.',
        },
      ],
      prices: {
        title: 'Prezzi del trasporto auto',
        rows: [
          { label: 'In Ucraina', value: 'da 0,9 €/km' },
          { label: 'Dalla Lituania all\'Ucraina', value: 'da 850 €' },
        ],
        note: 'Il prezzo dipende da modello, peso, percorso e numero di auto.',
      },
      vehicles: ['carrier'],
      faq: [
        {
          q: 'Trasportate un\'auto che non si muove?',
          a: 'Sì, la carichiamo con il verricello. Descriva lo stato dell\'auto nella richiesta.',
        },
        {
          q: 'L\'auto è assicurata durante il viaggio?',
          a: 'Secondo il contratto risponde il vettore. Su richiesta è possibile un\'assicurazione aggiuntiva.',
        },
      ],
    },
    {
      slug: 'manipulator',
      group: 'ukraine',
      meta: {
        title: 'Camion con gru a Kiev e in tutta l\'Ucraina',
        description:
          'Camion con cassone da 6–8 m e gru fino a 7 t: carico e trasporto di blocchi, chioschi, macchinari e materiali edili senza un\'autogrù a parte.',
      },
      card: { icon: 'manipulator', title: 'Camion con gru', text: 'Carica e trasporta da solo', price: 'da 2,1 €/km' },
      h1: 'Camion con gru',
      lead: 'Un camion con gru propria carica la merce, la trasporta e la scarica anche dove non ci sono muletto o autogrù.',
      bullets: ['Cassone 6–8 m', 'Gru da 3 a 7 t', 'Kiev, dintorni e tutta l\'Ucraina'],
      priceFrom: 'da 2,1 €/km',
      cargo: {
        title: 'Cosa trasportiamo',
        items: ['Materiali edili su pallet', 'Anelli in calcestruzzo, blocchi, solai', 'Chioschi, container da cantiere', 'Generatori, macchinari', 'Container', 'Casseforti e oggetti pesanti'],
      },
      sections: [
        {
          title: 'Perché un camion con gru',
          text: 'Non deve ordinare gru e camion separatamente: un solo mezzo fa tutto. Nei piccoli cantieri fa risparmiare tempo e denaro.',
        },
      ],
      prices: {
        title: 'Prezzi',
        rows: [
          { label: 'Camion con gru (trasporto)', value: 'da 2,1 €/km' },
          { label: 'Lavoro in città', value: 'a ore, su richiesta' },
        ],
        note: 'Il prezzo dipende da portata della gru, durata del lavoro e distanza.',
      },
      vehicles: ['manipulator', 'crane'],
      faq: [
        {
          q: 'Quanto solleva la gru?',
          a: 'Dipende dalla gru e dallo sbraccio: vicino al camion fino a 7 t, a braccio esteso molto meno. Ci dica il peso e la distanza dal camion al punto di posa e scegliamo il mezzo adatto.',
        },
      ],
    },
    {
      slug: 'avtokran',
      group: 'ukraine',
      meta: {
        title: 'Noleggio autogrù 25–50 t a Kiev e dintorni',
        description:
          'Autogrù per montaggio, carico e sollevamento di carichi pesanti. Portata 25–50 t, tariffa a ore, abbinabile al carrellone.',
      },
      card: { icon: 'crane', title: 'Autogrù', text: 'Sollevamento e montaggio fino a 50 t', price: 'su richiesta' },
      h1: 'Noleggio autogrù',
      lead: 'Autogrù con portata di 25–50 tonnellate per carico, scarico e montaggio. Abbinabile a carrellone o bilico per il trasporto.',
      bullets: ['25–50 t', 'Tariffa a ore', 'Insieme al trasporto'],
      cargo: {
        title: 'A cosa serve',
        items: ['Carico di macchine sul carrellone', 'Montaggio di strutture in acciaio', 'Posa di macchinari', 'Scarico di materiali edili', 'Montaggio di edifici modulari'],
      },
      sections: [
        {
          title: 'Cosa serve per il preventivo',
          items: ['Peso e misure del carico', 'Distanza dalla gru al punto di montaggio', 'Indirizzo e accesso', 'Durata prevista del lavoro'],
        },
      ],
      vehicles: ['crane', 'lowbed'],
      faq: [
        {
          q: 'Come si calcola l\'autogrù?',
          a: 'A ore, con una durata minima. Il trasferimento fuori città si calcola a parte.',
        },
      ],
    },
    {
      slug: 'pereizd',
      group: 'ukraine',
      meta: {
        title: 'Traslochi in Ucraina e verso l\'Europa',
        description:
          'Trasloco chiavi in mano: furgone 15–20 m³, facchini da 6 €/ora, imballaggio, trasloco in altra città o all\'estero. Mezzo dedicato da 1,3 €/km.',
      },
      card: { icon: 'moving', title: 'Trasloco', text: 'Casa, ufficio, altra città o estero', price: 'da 1,3 €/km' },
      h1: 'Trasloco di case e uffici',
      lead: 'Portiamo effetti personali, mobili ed elettrodomestici in un\'altra città o in un altro Paese. Su richiesta facchini, imballaggio e smontaggio dei mobili.',
      bullets: ['Mezzo dedicato da 1,3 €/km', 'Facchini da 6 €/ora', 'In Ucraina e verso l\'Europa'],
      priceFrom: 'da 1,3 €/km',
      intro: {
        title: 'Trasloco senza pensieri',
        paragraphs: [
          'Traslocare in un\'altra città non è solo questione di mezzo. Bisogna smontare i mobili, imballare, portare fuori tutto e rimetterlo dentro nel nuovo posto con la stessa cura. Facciamo quanto desidera: dal solo mezzo al trasloco completo.',
          'Scegliamo il mezzo in base alla quantità di cose: per un monolocale basta un furgone da 15–20 m³, per di più serve un camion. Può viaggiare con le sue cose o lasciare tutto a noi.',
        ],
      },
      cargo: {
        title: 'Cosa traslochiamo',
        items: ['Mobili', 'Elettrodomestici', 'Effetti personali in scatole', 'Mobili e attrezzature d\'ufficio', 'Documenti e archivi', 'Piante da interno'],
      },
      sections: [
        {
          title: 'Trasloco chiavi in mano',
          items: ['Mezzo in base alla quantità', 'Persone per carico e scarico', 'Smontaggio e montaggio dei mobili', 'Materiale da imballaggio', 'Trasporto al piano'],
        },
        {
          title: 'Trasloco all\'estero',
          text: 'Portiamo effetti personali in Italia, Polonia, Germania, Repubblica Ceca, Slovenia e altri Paesi europei e aiutiamo con i documenti per la frontiera. Il prezzo è individuale: in base a Paese, volume e modalità, mezzo dedicato o carico parziale.',
        },
      ],
      prices: {
        title: 'Prezzi del trasloco',
        rows: [
          { label: 'Mezzo dedicato 15–20 m³', value: 'da 1,3 €/km' },
          { label: 'Carico parziale', value: 'da 0,4 €/km' },
          { label: 'Facchino', value: 'da 6 €/ora', note: 'minimo 2 ore' },
          { label: 'Trasloco in Europa', value: 'da 0,3 €/km' },
        ],
        note: 'Le tariffe sono indicative. Comunichiamo il prezzo esatto quando conosciamo il volume.',
      },
      vehicles: ['bus', 't5'],
      faq: [
        {
          q: 'Come capisco quale mezzo mi serve?',
          a: 'Elenchi i pezzi grandi (armadi, divano, elettrodomestici) e il numero approssimativo di scatole, oppure mandi le foto via chat. Il logista sceglie il mezzo adatto.',
        },
        {
          q: 'Si può traslocare spendendo meno?',
          a: 'Sì, in carico parziale: paga solo lo spazio occupato dalle sue cose. In questo caso la data dipende dal viaggio principale.',
        },
        {
          q: 'Può viaggiare anche un animale domestico?',
          a: 'Lo concordi con il logista: su alcuni mezzi è possibile con un accompagnatore.',
        },
      ],
    },
    {
      slug: 'zbirni',
      group: 'ukraine',
      meta: {
        title: 'Carico parziale in Ucraina e verso l\'Europa',
        description:
          'Carico parziale per piccole partite: paga solo il suo spazio. In Ucraina da 0,4 €/km, verso l\'Europa da 0,4 €/km per pallet.',
      },
      card: { icon: 'groupage', title: 'Carico parziale', text: 'Paga solo il suo spazio', price: 'da 0,4 €/km' },
      h1: 'Trasporto a carico parziale',
      lead: 'Una piccola partita non ha bisogno di un mezzo intero. Aggiungiamo la sua merce a un viaggio nella stessa direzione e paga solo lo spazio che occupa.',
      bullets: ['Nessun peso minimo', 'In Ucraina e verso l\'Europa', 'Costa meno di un mezzo dedicato'],
      priceFrom: 'da 0,4 €/km',
      sections: [
        {
          title: 'A chi conviene',
          items: ['Qualche pallet o scatola', 'Piccolo trasloco', 'Piccole forniture regolari', 'Quando la data è flessibile'],
        },
        {
          title: 'Cosa tenere presente',
          text: 'Il carico parziale costa meno, ma la data di carico dipende dal viaggio principale. Se la merce deve arrivare in un giorno preciso, è meglio un mezzo dedicato.',
        },
      ],
      prices: {
        title: 'Prezzi del carico parziale',
        rows: [
          { label: 'Carico parziale in Ucraina', value: 'da 0,4 €/km' },
          { label: 'Pallet fino a 300 kg verso l\'Europa', value: 'da 0,4 €/km' },
        ],
        note: 'Le tariffe sono indicative e dipendono da percorso e volume.',
      },
      vehicles: ['bus', 'fura'],
      faq: [
        {
          q: 'Quanto si risparmia con il carico parziale?',
          a: 'Dipende da volume e percorso. Meno spazio occupa la merce, più risparmia rispetto a un mezzo dedicato.',
        },
      ],
    },
    {
      slug: 'palety',
      group: 'ukraine',
      meta: {
        title: 'Trasporto pallet in Ucraina: da 1 a 34 pallet',
        description:
          'Trasporto di merce su pallet: furgone fino a 8–10 pallet, camion fino a 22, bilico fino a 34. Centinato, isotermico, sponda, carico laterale.',
      },
      card: { icon: 'pallet', title: 'Pallet', text: 'Da 1 a 34 pallet in un viaggio', price: 'da 1,3 €/km' },
      h1: 'Trasporto pallet',
      lead: 'Da un solo pallet in carico parziale al bilico completo con 34 pallet. Scegliamo il mezzo in base a numero di pallet, peso e tipo di carico.',
      bullets: ['1–34 pallet', 'Sponda idraulica e telone aperto', 'Isotermico per alimenti'],
      priceFrom: 'da 1,3 €/km',
      cargo: {
        title: 'Cosa trasportiamo su pallet',
        items: ['Alimenti e bevande', 'Materiali edili', 'Elettrodomestici', 'Merce per la grande distribuzione', 'Materiale elettrico, cavi', 'Materie prime e prodotti finiti'],
      },
      sections: [
        {
          title: 'Quanti pallet ci stanno',
          items: ['Furgone: fino a 8–10 pallet', 'Camion 5 t: fino a 15–18 pallet', 'Camion 10 t: fino a 22 pallet', 'Bilico: fino a 33–34 pallet'],
        },
      ],
      vehicles: ['bus', 't5', 't10', 'fura'],
      faq: [
        {
          q: 'Posso spedire un solo pallet?',
          a: 'Sì, in carico parziale con un mezzo che va nella sua direzione.',
        },
      ],
    },

    {
      slug: 'kyiv',
      group: 'ukraine',
      meta: {
        title: 'Trasporto merci a Kiev: città, dintorni, Ucraina',
        description:
          'Trasporto a Kiev e dintorni: furgone da 8 €/ora, facchini, trasloco. Da Kiev in tutta l\'Ucraina da 1,3 €/km. Ritiro in ogni quartiere.',
      },
      card: { icon: 'city', title: 'Trasporto a Kiev', text: 'Città, dintorni e viaggi da Kiev', price: 'da 8 €/ora' },
      h1: 'Trasporto merci a Kiev',
      lead: 'Trasportiamo a Kiev, nei dintorni o da Kiev in qualsiasi città dell\'Ucraina. Furgone, camion, facchini: secondo l\'esigenza.',
      bullets: ['In città tariffa a ore', 'Regione di Kiev e tutta l\'Ucraina', 'Facchini e traslochi'],
      priceFrom: 'da 8 €/ora',
      intro: {
        title: 'Furgone a Kiev',
        paragraphs: [
          'In città calcoliamo a ore: minimo 2 ore, poi paga il tempo effettivo. Fuori città vale la tariffa al chilometro.',
          'Andiamo su entrambe le rive del Dnepr e a Brovary, Irpin, Buča, Vyšneve, Boryspil e in altre località della regione. Per i viaggi da Kiev verso altre città valgono le nostre solite tariffe per l\'Ucraina.',
        ],
      },
      cargo: {
        title: 'Cosa trasportiamo a Kiev',
        items: ['Trasloco di case e uffici', 'Mobili ed elettrodomestici dai negozi', 'Materiali edili', 'Merce per magazzini e negozi', 'Ritiro di vecchi mobili', 'Macchinari'],
      },
      sections: [
        {
          title: 'Come risparmiare',
          items: [
            'Prenoti in anticipo, soprattutto per fine mese e fine settimana',
            'Indichi misure e peso precisi, per non pagare un vano troppo grande',
            'Prepari tutto prima che arrivi il mezzo: anche l\'attesa si paga',
            'Lasci elettrodomestici e sanitari nell\'imballo originale',
          ],
        },
      ],
      prices: {
        title: 'Prezzi a Kiev',
        rows: [
          { label: 'Furgone in città', value: 'da 8 €/ora', note: 'minimo 2 ore' },
          { label: 'Camion 3–5 t in città', value: 'da 13 €/ora', note: 'minimo 2 ore' },
          { label: 'Fuori città', value: 'da 0,4 €/km' },
          { label: 'Facchino', value: 'da 6 €/ora' },
          { label: 'Da Kiev in tutta l\'Ucraina', value: 'da 1,3 €/km' },
        ],
        note: 'Le tariffe sono indicative. Il prezzo esatto lo comunica il logista dopo la richiesta.',
      },
      vehicles: ['bus', 't5', 'manipulator'],
      faq: [
        {
          q: 'Come si calcola un viaggio in città?',
          a: 'A ore: minimo 2 ore, poi il tempo effettivo. Se il mezzo esce dalla città si aggiunge la tariffa al chilometro.',
        },
        {
          q: 'Posso avere un mezzo per oggi?',
          a: 'Spesso sì, se ce n\'è uno libero. Per essere sicuro dell\'orario, prenoti in anticipo.',
        },
        {
          q: 'Lavorate anche nella regione di Kiev?',
          a: 'Sì: Brovary, Boryspil, Irpin, Buča, Vyšneve, Obuchiv, Bila Cerkva e altre località.',
        },
      ],
    },
    {
      slug: 'refrigerator',
      group: 'ukraine',
      meta: {
        title: 'Trasporto refrigerato in Ucraina e verso l\'Europa',
        description:
          'Camion frigo da 1,5 a 22 t per alimenti e merce sensibile alla temperatura. Da −20 a +20 °C. In Ucraina da 1,7 €/km.',
      },
      card: { icon: 'reefer', title: 'Trasporto refrigerato', text: 'Alimenti e merce sensibile alla temperatura', price: 'da 1,7 €/km' },
      h1: 'Trasporto refrigerato',
      lead: 'Trasportiamo alimenti, farmaci, fiori e altra merce che richiede una temperatura costante: in Ucraina e nei Paesi europei.',
      bullets: ['da 1,5 a 22 t', 'da −20 a +20 °C', 'Raffreddato prima del carico'],
      priceFrom: 'da 1,7 €/km',
      cargo: {
        title: 'Cosa trasportiamo',
        items: ['Carne e pesce', 'Latticini', 'Frutta e verdura', 'Surgelati', 'Dolciumi', 'Farmaci', 'Fiori e piante', 'Bevande'],
      },
      sections: [
        {
          title: 'Come manteniamo la temperatura',
          items: [
            'Concordiamo la temperatura prima del carico e la scriviamo nell\'ordine di trasporto',
            'Il mezzo arriva già raffreddato alla temperatura richiesta',
            'La temperatura viene mantenuta fino allo scarico',
          ],
        },
        {
          title: 'Isotermico o frigo',
          text: 'L\'isotermico conserva soltanto la temperatura, quindi va bene per viaggi brevi e merce senza requisiti severi. Il camion frigo ha un gruppo refrigerante e mantiene la temperatura impostata anche sulle lunghe distanze.',
        },
      ],
      prices: {
        title: 'Prezzi del trasporto refrigerato',
        rows: [
          { label: 'Camion frigo fino a 5 t', value: 'da 2,1 €/km' },
          { label: 'Bilico frigo 22 t', value: 'da 1,7 €/km' },
        ],
        note: 'Le tariffe sono indicative e dipendono da temperatura e percorso.',
      },
      vehicles: ['reefer', 't5'],
      faq: [
        {
          q: 'Si possono trasportare insieme alimenti diversi?',
          a: 'Solo se richiedono la stessa temperatura e non si trasmettono odori. Indichi nella richiesta di che merce si tratta.',
        },
        {
          q: 'Servono documenti per gli alimenti?',
          a: 'Sì, per gli alimenti servono i documenti di accompagnamento del mittente. Per i viaggi internazionali ne servono di più, il logista le dirà quali.',
        },
      ],
    },
    {
      slug: 'bulk',
      group: 'ukraine',
      meta: {
        title: 'Trasporto di merce sfusa con ribaltabili',
        description:
          'Sabbia, ghiaia, terra, cereali, fertilizzanti: ribaltabili e mezzi per cereali da 20–60 m³ in tutta l\'Ucraina. Da 2,1 €/km, carichi completi.',
      },
      card: { icon: 'bulk', title: 'Merce sfusa', text: 'Ribaltabili e mezzi per cereali 20–60 m³', price: 'da 2,1 €/km' },
      h1: 'Trasporto di merce sfusa',
      lead: 'Ribaltabili e mezzi per cereali per materiali edili sfusi, cereali e fertilizzanti. Carichi completi in cantiere, al silo o in magazzino.',
      bullets: ['Cassone 20–60 m³', 'Ribaltabili e mezzi per cereali', 'In tutta l\'Ucraina'],
      priceFrom: 'da 2,1 €/km',
      cargo: {
        title: 'Cosa trasportiamo',
        items: ['Sabbia, pietrisco, graniglia, ghiaia', 'Terra e terriccio', 'Argilla espansa', 'Grano, mais, orzo', 'Girasole, colza, soia', 'Fertilizzanti minerali', 'Cemento, sale', 'Torba, carbone'],
      },
      sections: [
        {
          title: 'Mezzi',
          items: ['Ribaltabile: per materiali edili e terra', 'Mezzo per cereali: per cereali, semi oleosi e fertilizzanti', 'Semirimorchio ribaltabile: per grandi volumi'],
        },
      ],
      prices: {
        title: 'Prezzi',
        rows: [{ label: 'Ribaltabile / trasporto cereali', value: 'da 2,1 €/km' }],
        note: 'Il prezzo dipende da volume, distanza e numero di viaggi.',
      },
      vehicles: ['tipper'],
      faq: [
        {
          q: 'Posso ordinare più mezzi insieme?',
          a: 'Sì, per grandi volumi mandiamo più mezzi allo stesso punto di carico. Indichi il volume nella richiesta.',
        },
      ],
    },
    {
      slug: 'liquid',
      group: 'ukraine',
      meta: {
        title: 'Trasporto di liquidi in cisterna',
        description:
          'Liquidi alimentari e tecnici, olio, acqua, carburante: cisterne da 20–40 m³ in Ucraina e verso l\'Europa. Cisterna adatta alla merce.',
      },
      card: { icon: 'liquid', title: 'Merci liquide', text: 'Cisterne 20–40 m³', price: 'da 2,1 €/km' },
      h1: 'Trasporto di merci liquide',
      lead: 'Scegliamo la cisterna in base a tipo, caratteristiche e volume del liquido: alimentare, chimica o per carburante. Carichi completi in Ucraina e verso l\'UE.',
      bullets: ['Cisterne 20–40 m³', 'alimentare, chimica, carburante', 'In Ucraina e verso l\'Europa'],
      priceFrom: 'da 2,1 €/km',
      cargo: {
        title: 'Cosa trasportiamo',
        items: ['Olio vegetale', 'Latte e materie prime lattiere', 'Melassa', 'Acqua potabile e industriale', 'Liquidi tecnici', 'Fertilizzanti liquidi', 'Carburanti e prodotti petroliferi', 'Bitume'],
      },
      sections: [
        {
          title: 'Tipi di cisterna',
          items: ['Alimentare: acciaio inox, per alimenti', 'Chimica: per liquidi tecnici e fertilizzanti', 'Carburante: per prodotti petroliferi', 'Bitume: riscaldata'],
        },
      ],
      prices: {
        title: 'Prezzi',
        rows: [{ label: 'Cisterna', value: 'da 2,1 €/km' }],
        note: 'Il prezzo dipende da tipo di cisterna, volume e percorso.',
      },
      vehicles: ['tanker'],
      faq: [
        {
          q: 'La cisterna va lavata?',
          a: 'Per gli alimenti la cisterna deve essere pulita e preparata per il prodotto. Concordiamo prima i requisiti di lavaggio.',
        },
      ],
    },

    // ——— International ———
    {
      slug: 'europe',
      group: 'international',
      meta: {
        title: 'Trasporto tra Ucraina ed Europa',
        description:
          'Trasporto tra Ucraina e Italia, Polonia, Germania, Repubblica Ceca, Slovenia e altri Paesi UE. Furgone da 1,2 €/km, bilico da 1,5 €/km, parziale.',
      },
      card: { icon: 'europe', title: 'Europa', text: 'Ucraina ↔ UE e viaggi in Europa', price: 'da 1,2 €/km' },
      h1: 'Trasporto merci Ucraina – Europa',
      lead: 'Trasportiamo merci dall\'Ucraina ai Paesi UE e ritorno, e anche tra Paesi europei. Con mezzo dedicato o in carico parziale di qualsiasi peso.',
      bullets: ['Furgone, bilico, carrellone, bisarca', 'Carico parziale di qualsiasi peso', 'CMR e sdoganamento'],
      priceFrom: 'da 1,2 €/km',
      intro: {
        title: 'Trasporto tra Ucraina e UE',
        paragraphs: [
          'Trasportiamo merce commerciale, effetti personali, macchine e auto dall\'Ucraina ai Paesi europei e ritorno. Il mezzo dedicato conviene quando conta la data; il carico parziale quando la partita è piccola e vuole risparmiare.',
          'Ci occupiamo dei documenti di frontiera e dello sdoganamento tramite spedizioniere doganale. Lei consegna la merce al punto di carico e il destinatario la riceve alla porta.',
        ],
      },
      cargo: {
        title: 'Cosa trasportiamo',
        items: ['Merce commerciale', 'Pallet e carico parziale', 'Macchinari e macchine', 'Effetti personali', 'Auto', 'Carico eccezionale'],
      },
      sections: [
        {
          title: 'Paesi',
          text: 'Italia, Germania, Austria, Polonia, Repubblica Ceca, Slovacchia, Ungheria, Slovenia, Croazia, Francia, Spagna, Paesi Bassi, Belgio, Lituania, Lettonia, Estonia, Romania, Bulgaria e altri.',
        },
        {
          title: 'Porta a porta',
          items: ['Mezzo adatto alla sua merce', 'Carico al suo indirizzo', 'CMR e documenti di accompagnamento', 'Sdoganamento tramite spedizioniere doganale', 'Consegna alla porta del destinatario'],
        },
      ],
      prices: {
        title: 'Prezzi indicativi',
        rows: [
          { label: 'Furgone fino a 2 t', value: 'da 1,2 €/km' },
          { label: 'Bilico 22 t', value: 'da 1,5 €/km' },
          { label: 'Pallet fino a 300 kg (carico parziale)', value: 'da 0,4 €/km' },
          { label: 'Ucraina – Polonia, bilico', value: 'da 1.000 €' },
          { label: 'Ucraina – Germania, bilico', value: 'da 2.000 €' },
        ],
        note: 'I prezzi sono indicativi: dipendono da volume, percorso, stagione e carico di ritorno.',
      },
      vehicles: ['bus', 'fura', 'carrier', 'lowbed'],
      faq: [
        {
          q: 'Quali documenti servono?',
          a: 'Per la merce commerciale fattura, packing list e documenti della merce; il CMR lo emettiamo noi. Per gli effetti personali l\'elenco è più breve, il logista la aiuta.',
        },
        {
          q: 'Quanto dura la consegna in Europa?',
          a: 'Dipende dal Paese e dall\'attesa alla frontiera. Il logista le comunica i tempi previsti per la sua tratta.',
        },
        {
          q: 'Trasportate anche in Europa senza passare dall\'Ucraina?',
          a: 'Sì, organizziamo trasporti anche tra Paesi UE.',
        },
      ],
    },
    {
      slug: 'china',
      group: 'international',
      meta: {
        title: 'Spedizioni dalla Cina all\'Ucraina via mare e aereo',
        description:
          'Spedizioni dalla Cina porta a porta: mare da 55 giorni, aereo da 14 giorni. Groupage e container completi, sdoganamento, consegna alla porta.',
      },
      card: { icon: 'china', title: 'Spedizioni dalla Cina', text: 'Mare e aereo, porta a porta', price: 'su richiesta' },
      h1: 'Spedizioni dalla Cina',
      lead: 'Ritiriamo la merce dal fornitore in Cina, la portiamo via mare o aereo attraverso l\'Europa, la sdoganiamo e la consegniamo nel suo magazzino.',
      bullets: ['Qualsiasi peso', 'Mare da 55 giorni, aereo da 14', 'Sdoganamento e consegna alla porta'],
      priceFrom: 'su richiesta',
      intro: {
        title: 'Import dalla Cina porta a porta',
        paragraphs: [
          'La Cina è la principale fonte di merce per marketplace, negozi e produttori. Organizziamo tutta la catena: dal magazzino del fornitore in Cina al suo magazzino in Ucraina.',
          'La scelta dipende da urgenza e budget. Il mare costa meno ma è più lento, l\'aereo è veloce ma più caro. Calcoliamo entrambe le opzioni e le diciamo quale conviene per la sua merce.',
        ],
      },
      cargo: {
        title: 'Cosa si importa dalla Cina',
        items: ['Macchinari e macchine utensili', 'Elettronica', 'Materiali edili', 'Accessori e ricambi auto', 'Mobili e ferramenta', 'Elettrodomestici', 'Merce per marketplace online'],
      },
      sections: [
        {
          title: 'Tipi di trasporto',
          items: [
            'Mare: il più economico, da 55–60 giorni attraverso i porti europei (Danzica, Gdynia, Costanza), poi su strada in Ucraina',
            'Aereo: da 14 giorni a Kiev, per merce urgente e di valore, diverse volte più caro del mare',
            'Container completo (FCL) 20’ o 40’: paga l\'intero container',
            'Container groupage (LCL): la sua merce viaggia con altre, paga i suoi metri cubi',
          ],
        },
        {
          title: 'Come funziona',
          items: [
            'Ci comunica peso, volume, tipo di merce, valore della fattura e trasporto preferito',
            'Concordiamo percorso, tempi e prezzo',
            'Ritiriamo la merce dal fornitore, la controlliamo e se serve la raggruppiamo in un magazzino in Cina',
            'Spediamo via mare o aereo',
            'Sdoganamento in Ucraina: dichiarazione, codici doganali, pagamento dei dazi',
            'Consegniamo in magazzino o al suo indirizzo, pagamento completo prima dello scarico',
          ],
        },
      ],
      prices: {
        title: 'Da cosa dipende il prezzo',
        rows: [
          { label: 'Peso e volume', value: 'kg o m³' },
          { label: 'Tipo di trasporto', value: 'mare / aereo' },
          { label: 'Tipo di merce e dazi', value: 'in base al codice doganale' },
          { label: 'Assicurazione e imballaggio', value: 'su richiesta' },
        ],
        note: 'Fissiamo il prezzo dopo aver calcolato il percorso per la sua merce.',
      },
      vehicles: ['fura', 'bus'],
      faq: [
        {
          q: 'Qual è la spedizione minima?',
          a: 'Qualsiasi peso, in groupage. Per grandi quantità conviene il container completo.',
        },
        {
          q: 'Mare o aereo?',
          a: 'Il mare è per acquisti programmati e merce pesante: economico, ma da 55 giorni. L\'aereo quando la merce serve in fretta o è cara e leggera.',
        },
        {
          q: 'Aiutate con lo sdoganamento?',
          a: 'Sì, la pratica passa da uno spedizioniere doganale: dichiarazione, classificazione della merce, calcolo e pagamento dei dazi.',
        },
        {
          q: 'Trasportate su ferrovia?',
          a: 'No, non offriamo trasporto ferroviario. Solo mare, aereo e strada.',
        },
      ],
    },
    {
      slug: 'sea',
      group: 'international',
      meta: {
        title: 'Trasporto marittimo in container: FCL e LCL',
        description:
          'Trasporto marittimo in container 20’ e 40’ e groupage attraverso i porti europei, con consegna in Ucraina. Sdoganamento porta a porta.',
      },
      card: { icon: 'sea', title: 'Trasporto marittimo', text: 'Container FCL e LCL', price: 'al m³' },
      h1: 'Trasporto marittimo in container',
      lead: 'Grandi partite via mare in container o groupage attraverso i porti europei, poi su strada fino al suo magazzino.',
      bullets: ['Container 20’, 40’, 40’ HC', 'Groupage da 1 m³', 'Dal porto al magazzino, porta a porta'],
      cargo: {
        title: 'Cosa si spedisce via mare',
        items: ['Grandi partite di merce', 'Materie prime', 'Macchinari e macchine utensili', 'Carico eccezionale in container open top', 'Alimenti in container refrigerati'],
      },
      sections: [
        {
          title: 'FCL o LCL',
          items: [
            'FCL (full container load): tutto il container è suo, conviene da 15–20 m³',
            'LCL (less than container load): paga i suoi metri cubi o le sue tonnellate, il resto lo occupa merce di altri clienti',
          ],
        },
        {
          title: 'Tipi di container',
          items: ['20’: fino a ~28 t, ~33 m³', '40’: fino a ~27 t, ~67 m³', '40’ High Cube: ~76 m³', 'Open Top per carichi eccezionali, container refrigerati per alimenti'],
        },
      ],
      vehicles: ['fura'],
      faq: [
        {
          q: 'Quanto dura il trasporto marittimo?',
          a: 'Dalla Cina da 55–60 giorni fino in Ucraina, compresa la consegna dal porto europeo. I tempi esatti dipendono dal porto di carico e dagli orari delle navi.',
        },
        {
          q: 'Quali porti usate?',
          a: 'Più spesso Danzica, Gdynia e Costanza, poi la merce va in Ucraina su strada.',
        },
      ],
    },
    {
      slug: 'air',
      group: 'international',
      meta: {
        title: 'Trasporto aereo in Ucraina',
        description:
          'Trasporto aereo attraverso gli aeroporti europei con consegna su strada in Ucraina. Da 14 giorni dalla Cina, per merce urgente e di valore. Prezzo al kg.',
      },
      card: { icon: 'air', title: 'Trasporto aereo', text: 'Merce urgente e di valore', price: 'al kg' },
      h1: 'Trasporto aereo',
      lead: 'Quando la merce serve in fretta. In aereo negli aeroporti europei, poi su strada alla frontiera, in dogana e fino alla sua porta.',
      bullets: ['Da 14 giorni dalla Cina', 'Prezzo al chilogrammo', 'Sdoganamento'],
      cargo: {
        title: 'Cosa si spedisce via aerea',
        items: ['Elettronica', 'Ricambi', 'Campioni di merce', 'Prodotti sanitari', 'Abbigliamento e accessori', 'Pezzi urgenti'],
      },
      sections: [
        {
          title: 'Quando scegliere l\'aereo',
          text: 'Il trasporto aereo costa diverse volte più di quello marittimo, ma è molto più veloce. È adatto a merce leggera, di valore e urgente, quando un fermo costerebbe più della spedizione.',
        },
        {
          title: 'Come si calcola il peso',
          text: 'Conta il maggiore tra due pesi: reale o volumetrico (volume convertito in chilogrammi). Per questo le scatole leggere ma grandi costano di più.',
        },
      ],
      vehicles: ['bus'],
      faq: [
        {
          q: 'Cosa non si può spedire via aerea?',
          a: 'Per merci pericolose, alcune batterie e liquidi valgono regole speciali oppure non vengono accettati. Indichi nella richiesta di che merce si tratta.',
        },
      ],
    },
    {
      slug: 'poland',
      group: 'international',
      meta: {
        title: 'Trasporto Ucraina – Polonia e Polonia – Ucraina',
        description:
          'Trasporto per la Polonia e dalla Polonia: Varsavia, Breslavia, Poznań, Danzica, Lublino. Bilico da 1.000 €, furgone da 400 €, parziale di ogni peso.',
      },
      card: { icon: 'flag', title: 'Polonia', text: 'La nostra tratta più richiesta', price: 'da 400 €' },
      h1: 'Trasporto merci Ucraina – Polonia',
      lead: 'Andiamo in Polonia e torniamo ogni settimana: furgone, bilico o carico parziale. Varsavia, Breslavia, Poznań, Cracovia, Danzica, Lublino e altre città.',
      bullets: ['Furgone da 400 €, bilico da 1.000 €', 'Carico parziale di qualsiasi peso', 'CMR e dogana'],
      priceFrom: 'da 400 €',
      cargo: {
        title: 'Cosa trasportiamo',
        items: ['Merce su pallet', 'Macchinari', 'Mobili', 'Materiali edili', 'Effetti personali', 'Auto e macchine'],
      },
      sections: [
        {
          title: 'Città',
          text: 'Varsavia, Cracovia, Breslavia, Poznań, Łódź, Danzica, Gdynia, Stettino, Lublino, Rzeszów, Chełm, Katowice e qualsiasi altro indirizzo in Polonia.',
        },
        {
          title: 'Attraverso i porti polacchi',
          text: 'Danzica e Gdynia sono le porte principali per i container marittimi dalla Cina. Ritiriamo il container in porto e portiamo la merce su strada in Ucraina.',
        },
      ],
      prices: {
        title: 'Prezzi indicativi',
        rows: [
          { label: 'Furgone fino a 2 t', value: 'da 400 €' },
          { label: 'Bilico 22 t', value: 'da 1.000 €' },
          { label: 'Carico parziale', value: 'da 0,4 €/km per pallet' },
        ],
        note: 'Il prezzo dipende da città, volume e carico di ritorno.',
      },
      vehicles: ['bus', 'fura'],
      faq: [
        {
          q: 'Quanto dura la consegna in Polonia?',
          a: 'Dipende dalla città e dall\'attesa alla frontiera. Il logista le comunica i tempi previsti per la sua tratta.',
        },
      ],
    },
    {
      slug: 'customs',
      group: 'international',
      meta: {
        title: 'Sdoganamento e magazzino alla frontiera polacca',
        description: 'Sdoganamento import ed export, T1, EUR.1, TIR, deposito e trasbordo alla frontiera tra Ucraina e Polonia.',
      },
      card: { icon: 'docs', title: 'Dogana e magazzino', text: 'Sdoganamento, deposito, trasbordo', price: 'su richiesta' },
      h1: 'Sdoganamento e magazzino alla frontiera polacca',
      lead: 'Con i nostri partner alla frontiera polacca sbrighiamo i documenti e depositiamo la merce, perché riparta senza ritardi.',
      bullets: ['Import, export, transito', 'T1, EUR.1, EX, TIR', 'Deposito, trasbordo, consolidamento'],
      sections: [
        {
          title: 'Sdoganamento',
          items: [
            'Documento T1: gestione e assistenza del transito',
            'Import: sdoganamento della merce all\'ingresso nell\'UE',
            'Documento EX: esportazione di merce dall\'UE',
            'Certificato di origine EUR.1',
            'Dichiarazione di transito per merce da Paesi extra UE (Cina, USA, Corea del Sud e altri)',
            'Carnet TIR: emissione e assistenza',
          ],
        },
        {
          title: 'Magazzino e logistica',
          items: ['Deposito', 'Trasbordo', 'Consolidamento e suddivisione delle merci', 'Ricerca del mezzo', 'Ritiro merce in aeroporti e porti', 'Vendita di merce in transito'],
        },
        {
          title: 'Documenti e consulenza',
          items: ['Assistenza completa sui documenti doganali e di trasporto', 'Consulenza su procedure doganali e commercio estero'],
        },
      ],
      vehicles: ['fura'],
      faq: [
        { q: 'Quanto costa lo sdoganamento?', a: 'Dipende dalla procedura e dalla merce. Ci scriva cosa trasporta e dove e le comunichiamo il prezzo.' },
        { q: 'Posso chiedere solo dogana o magazzino, senza trasporto?', a: 'Sì, sdoganamento e deposito si possono richiedere anche separatamente.' },
      ],
    },
    {
      slug: 'asia',
      group: 'international',
      meta: {
        title: 'Trasporto merci dall\'Asia all\'Ucraina',
        description: 'Merci dall\'Asia: Cina, Turchia, India, Vietnam. Container marittimi e trasporto aereo con sdoganamento.',
      },
      card: { icon: 'china', title: 'Asia', text: 'Cina, Turchia, India e altri', price: 'su richiesta' },
      h1: 'Trasporto merci dall\'Asia all\'Ucraina',
      lead: 'Portiamo merce dai Paesi asiatici via mare o aereo: dal ritiro presso il fornitore al suo magazzino in Ucraina.',
      bullets: ['Cina, Turchia, India, Vietnam', 'Mare FCL/LCL o aereo', 'Sdoganamento tramite spedizioniere doganale'],
      cargo: { title: 'Cosa trasportiamo', items: ['Merce commerciale', 'Pallet', 'Macchinari', 'Container'] },
      sections: [{ title: 'Come trasportiamo', text: 'Via mare in container completi o groupage, in aereo per merce urgente, poi su strada in Ucraina.' }],
      vehicles: ['fura'],
      faq: [
        { q: 'Quanto costa spedire dall\'Asia?', a: 'Calcoliamo ogni spedizione singolarmente: in base a Paese, volume, peso e tipo di trasporto.' },
        { q: 'Quali documenti sono necessari?', a: 'Fattura e documenti della merce; dello sdoganamento si occupa lo spedizioniere doganale.' },
      ],
    },
    {
      slug: 'usa',
      group: 'international',
      meta: {
        title: 'Trasporto merci USA – Ucraina',
        description: 'Merci dagli USA all\'Ucraina e verso gli USA: container marittimi e trasporto aereo con sdoganamento.',
      },
      card: { icon: 'air', title: 'USA', text: 'Mare e aereo, in entrambe le direzioni', price: 'su richiesta' },
      h1: 'Trasporto merci USA – Ucraina',
      lead: 'Organizziamo trasporti tra USA e Ucraina via mare o aereo, porta a porta.',
      bullets: ['Mare: container FCL e groupage LCL', 'Aereo per merce urgente', 'Sdoganamento tramite spedizioniere doganale'],
      cargo: { title: 'Cosa trasportiamo', items: ['Merce commerciale', 'Pallet', 'Macchinari', 'Container'] },
      sections: [{ title: 'Come trasportiamo', text: 'Via mare attraverso i porti europei o in aereo, poi su strada al suo indirizzo.' }],
      vehicles: ['fura'],
      faq: [
        { q: 'Quanto costa spedire dagli USA?', a: 'Calcoliamo ogni spedizione singolarmente: in base a volume, peso, città e tipo di trasporto.' },
        { q: 'Quali documenti sono necessari?', a: 'Fattura e documenti della merce; dello sdoganamento si occupa lo spedizioniere doganale.' },
      ],
    },
    {
      slug: 'uae',
      group: 'international',
      meta: {
        title: 'Merci dagli Emirati all\'Ucraina e ritorno',
        description:
          'Trasporto Emirati – Ucraina: Dubai, Sharja, Abu Dhabi. Container FCL e LCL dal porto di Jebel Ali, merce urgente in aereo, sdoganamento.',
      },
      card: { icon: 'sea', title: 'Emirati', text: 'Dubai, mare e aereo', price: 'su richiesta' },
      h1: 'Trasporto merci Emirati – Ucraina',
      lead: 'Ritiriamo la merce dal fornitore a Dubai, Sharja o Abu Dhabi, la portiamo via mare o aereo, la sdoganiamo e la consegniamo nel suo magazzino. Anche al contrario: dall\'Ucraina agli Emirati.',
      bullets: ['Dubai, Sharja, Abu Dhabi', 'Mare FCL/LCL o aereo', 'Sdoganamento e consegna alla porta'],
      priceFrom: 'su richiesta',
      intro: {
        title: 'Import dagli Emirati chiavi in mano',
        paragraphs: [
          'Gli Emirati sono uno dei maggiori centri commerciali del mondo. Da Dubai passano merci da Asia, Medio Oriente e Africa, con migliaia di grossisti e zone franche.',
          'Ci occupiamo di tutta la catena: ritiro dal fornitore, trasporto via mare o aereo, sdoganamento e consegna in Ucraina. Calcoliamo entrambe le opzioni e le diciamo quale conviene per la sua merce.',
        ],
      },
      cargo: {
        title: 'Cosa si importa dagli Emirati',
        items: ['Elettronica ed elettrodomestici', 'Ricambi auto e pneumatici', 'Macchinari', 'Materiali edili', 'Merce per marketplace online', 'Alimenti e bevande', 'Merce dalle zone franche'],
      },
      sections: [
        {
          title: 'Tipi di trasporto',
          items: [
            'Mare: la soluzione principale per grandi partite, container dal porto di Jebel Ali (Dubai) attraverso i porti europei, poi su strada in Ucraina',
            'Container completo (FCL) 20’ o 40’: paga l\'intero container',
            'Groupage (LCL): paga solo i suoi metri cubi',
            'Aereo: per merce urgente, di valore e leggera dagli aeroporti di Dubai',
          ],
        },
        {
          title: 'Come funziona',
          items: [
            'Ci comunica peso, volume, tipo di merce, valore della fattura e indirizzo del fornitore',
            'Concordiamo percorso, tempi e prezzo',
            'Ritiriamo la merce dal fornitore o nella zona franca e la prepariamo per la spedizione',
            'Spediamo via mare o aereo',
            'Sdoganamento in Ucraina tramite spedizioniere doganale: dichiarazione, codici doganali, dazi',
            'Consegniamo nel suo magazzino o al suo indirizzo',
          ],
        },
      ],
      prices: {
        title: 'Da cosa dipende il prezzo',
        rows: [
          { label: 'Peso e volume', value: 'kg o m³' },
          { label: 'Tipo di trasporto', value: 'mare / aereo' },
          { label: 'Tipo di merce e dazi', value: 'in base al codice doganale' },
          { label: 'Assicurazione e imballaggio', value: 'su richiesta' },
        ],
        note: 'Fissiamo il prezzo dopo aver calcolato il percorso per la sua merce.',
      },
      vehicles: ['fura', 'bus'],
      faq: [
        { q: 'Quanto costa spedire dagli Emirati?', a: 'Calcoliamo ogni spedizione singolarmente: in base a peso, volume, tipo di trasporto e dazi. Ci scriva cosa trasporta e lo calcoliamo.' },
        { q: 'Mare o aereo?', a: 'Il mare è per partite grandi e pesanti: costa meno ma è più lento. L\'aereo quando la merce serve in fretta o è di valore e leggera.' },
        { q: 'Aiutate con lo sdoganamento?', a: 'Sì, la pratica passa da uno spedizioniere doganale: dichiarazione, classificazione della merce, calcolo e pagamento dei dazi.' },
        { q: 'Spedite anche dall\'Ucraina agli Emirati?', a: 'Sì, organizziamo anche la direzione opposta via mare o aereo, con sdoganamento export.' },
        { q: 'Quali documenti sono necessari?', a: 'Fattura, packing list e documenti della merce. Gli altri documenti di trasporto e doganali li prepariamo noi.' },
      ],
    },
    {
      slug: 'slovenia',
      group: 'international',
      meta: {
        title: 'Trasporto Ucraina – Slovenia',
        description: 'Trasporto per la Slovenia e dalla Slovenia: Lubiana, Maribor, Capodistria. Mezzo dedicato, carico parziale, merce via porto di Capodistria.',
      },
      card: { icon: 'flag', title: 'Slovenia', text: 'Lubiana, Maribor, porto di Capodistria', price: 'su richiesta' },
      h1: 'Trasporto merci Ucraina – Slovenia',
      lead: 'In Slovenia abbiamo una rappresentanza, quindi conosciamo bene questa tratta. Trasportiamo tra Ucraina e Slovenia e attraverso la Slovenia verso il resto d\'Europa.',
      bullets: ['Lubiana, Maribor, Celje, Capodistria', 'Mezzo dedicato o carico parziale', 'Merce via porto di Capodistria'],
      cargo: {
        title: 'Cosa trasportiamo',
        items: ['Merce commerciale', 'Pallet', 'Macchinari', 'Effetti personali', 'Container marittimi da Capodistria'],
      },
      sections: [
        {
          title: 'Porto di Capodistria',
          text: 'Capodistria (Koper) è il porto marittimo sloveno sull\'Adriatico, da cui passa parte delle merci dall\'Asia verso l\'Europa centrale. Organizziamo il trasporto dal porto all\'Ucraina o ad altri Paesi UE.',
        },
        {
          title: 'Attraverso la Slovenia',
          text: 'La Slovenia è un punto comodo per viaggi verso Italia, Austria, Croazia e Balcani. Calcoliamo il percorso per il suo indirizzo.',
        },
      ],
      vehicles: ['bus', 't5', 't10', 'fura', 'coupler', 'reefer', 'carrier', 'lowbed'],
      faq: [
        {
          q: 'Quanto costa un trasporto in Slovenia?',
          a: 'Lo calcoliamo in base alla tratta: dipende da volume, città e modalità (mezzo dedicato o carico parziale). Come riferimento, un bilico in Europa costa 1,5 €/km.',
        },
      ],
    },
  ],

  pricesPage: {
    meta: {
      title: 'Prezzi del trasporto al km in Ucraina e in Europa',
      description:
        'Tariffe indicative in Ucraina: furgone da 1,3 €/km, 5 t da 1,7, 10 t da 2,1, bilico da 1,5. Prezzi per Europa, facchini e trasloco.',
    },
    h1: 'Prezzi del trasporto merci',
    lead: 'Tariffe indicative per pianificare il budget. Il prezzo esatto lo comunica il logista dopo la richiesta e lo scrive nell\'ordine di trasporto.',
    ukraineTitle: 'In Ucraina, mezzo dedicato',
    ukraineRows: [
      { label: 'Furgone fino a 2 t, fino a 20 m³', value: 'da 1,3 €/km' },
      { label: 'Camion fino a 5 t', value: 'da 1,7 €/km' },
      { label: 'Camion fino a 10 t', value: 'da 2,1 €/km' },
      { label: 'Bilico fino a 22 t', value: 'da 1,5 €/km' },
      { label: 'Autotreno fino a 120 m³', value: 'da 1,7 €/km' },
      { label: 'Bilico frigo 22 t', value: 'da 1,7 €/km' },
      { label: 'Ribaltabile / trasporto cereali', value: 'da 2,1 €/km' },
      { label: 'Cisterna', value: 'da 2,1 €/km' },
      { label: 'Bisarca', value: 'da 0,9 €/km' },
      { label: 'Camion con gru', value: 'da 2,1 €/km' },
      { label: 'Carrellone (carico eccezionale)', value: 'da 2,1 €/km' },
      { label: 'Autogrù', value: 'su richiesta' },
    ],
    extraTitle: 'Trasloco e servizi aggiuntivi',
    extraRows: [
      { label: 'Trasloco, mezzo dedicato 15–20 m³', value: 'da 1,3 €/km' },
      { label: 'Carico parziale in Ucraina', value: 'da 0,4 €/km' },
      { label: 'Facchino', value: 'da 6 €/ora', note: 'minimo 2 ore' },
    ],
    europeTitle: 'Europa',
    europeRows: [
      { label: 'Furgone fino a 2 t', value: 'da 1,2 €/km' },
      { label: 'Bilico 22 t', value: 'da 1,5 €/km' },
      { label: 'Pallet fino a 300 kg (carico parziale)', value: 'da 0,4 €/km' },
      { label: 'Ucraina – Polonia, bilico', value: 'da 1.000 €' },
      { label: 'Ucraina – Germania, bilico', value: 'da 2.000 €' },
    ],
    note: 'I prezzi sono indicativi e possono cambiare. L\'importo finale dipende da merce, percorso e data.',
    factorsTitle: 'Cosa incide sul prezzo',
    factors: [
      'Distanza e tipo di mezzo',
      'Peso, volume e particolarità della merce',
      'Numero di punti di carico e scarico',
      'Facchini, sponda idraulica, attesa',
      'Mezzi liberi in zona e carichi di ritorno',
      'Urgenza',
    ],
    faq: [
      {
        q: 'Perché i prezzi sono indicati con «da»?',
        a: 'La tariffa «da» è il minimo per un mezzo dedicato su una tratta richiesta. Senza carico di ritorno, con più fermate o con facchini costa di più.',
      },
      {
        q: 'Il prezzo può cambiare dopo l\'accordo?',
        a: 'No, se i dati della merce e il percorso restano gli stessi: scriviamo il prezzo nell\'ordine di trasporto.',
      },
    ],
  },

  contactsPage: {
    meta: {
      title: 'Contatti: telefono, Viber, Telegram, WhatsApp',
      description: 'Telefono, Viber, Telegram, WhatsApp ed e-mail di GR Logistics. Kiev, Ucraina, e Slovenia.',
    },
    h1: 'Contatti',
    lead: 'Ci chiami o ci scriva sull\'app che preferisce. Per il preventivo indichi tratta, peso e volume della merce.',
    aboutTitle: 'Chi siamo',
    about: [
      'GR Logistics organizza trasporti merci in Ucraina e all\'estero: su strada, via mare e aereo. Scegliamo il mezzo in base alla merce: dal furgone al bilico, carrellone, bisarca o camion con gru. Ci occupiamo anche dello sdoganamento in Ucraina e in Europa.',
      'Siamo presenti in Ucraina, Polonia e Slovenia. Lavoriamo con aziende e clienti privati.',
    ],
    hours: 'Le richieste dal sito ci arrivano subito su Telegram',
  },

  thanksPage: {
    meta: { title: 'Grazie per la richiesta', description: 'Richiesta ricevuta.' },
    h1: 'Grazie, abbiamo ricevuto la sua richiesta',
    lead: 'Il logista la chiamerà, chiarirà i dettagli e comunicherà il prezzo. Se è urgente, chiami o scriva.',
    next: 'Cosa succede ora',
  },
}
