// Версия сайта: français. Та же структура и факты, что в ua.ts, цены в EUR те же, что в sl.ts.
// Перевод сделан Claude, носитель языка его пока не читал. Ставки ориентировочные, Александр их поправит.
import type { LangContent } from './types'

export const fr: LangContent = {
  ui: {
    skip: 'Aller au formulaire de demande',
    menu: 'Menu',
    nav: { services: 'Services', ukraine: 'En Ukraine', international: 'International', prices: 'Tarifs', contacts: 'Contact' },
    menuGroups: { special: 'Véhicules spéciaux', cargo: 'Marchandises et besoins', europe: 'Europe', overseas: 'Asie et États-Unis' },
    cta: 'Demander un devis',
    ctaShort: 'Devis',
    call: 'Appeler',
    write: 'Écrire',
    breadcrumbHome: 'Accueil',
    city: 'Kyiv',
    location: 'Ukraine · Pologne · Slovénie',
    from: 'dès',
    more: 'En savoir plus',
    allServices: 'Tous les services',
    perKm: '€/km',
    orderVehicle: 'Demander',
    footerAbout:
      'Transport de marchandises en Ukraine et à l\'étranger : du fourgon au semi-remorque, convois exceptionnels, porte-voitures, grues. Fret maritime et aérien depuis l\'Asie et les États-Unis.',
    footerNote: 'Les prix du site sont indicatifs. Notre logisticien vous donne le prix exact après la demande et l\'inscrit dans l\'ordre de transport.',
    rights: 'Tous droits réservés.',
    notFound: {
      title: 'Page introuvable',
      text: 'Elle a peut-être été déplacée. Repartez de l\'accueil ou envoyez directement une demande de transport.',
    },
    routesHead: { route: 'Trajet', km: 'Distance', bus: 'Fourgon jusqu\'à 2 t', fura: 'Semi-remorque 22 t' },
    langSwitch: 'Langue du site',
    langNote: 'Nos responsables parlent anglais, espagnol, ukrainien et russe.',
    prev: 'Retour',
    next: 'Suivant',
    theme: 'Thème sombre',
    units: { km: 'km', uah: '€' },
  },

  blocks: {
    truck: 'Faire rouler le camion',
    trustStrip: [
      { title: 'Du fourgon au porte-engins', text: 'Véhicule selon le poids et le volume' },
      { title: 'Ukraine, Europe, Asie, États-Unis', text: 'Route, mer, air' },
      { title: 'Prix inscrit dans l\'ordre', text: 'Convenu avant le chargement' },
      { title: 'Un seul logisticien', text: 'De la demande au déchargement' },
    ],
    transport: {
      eyebrow: 'Véhicules',
      title: 'Le bon véhicule pour votre marchandise',
      sub: 'Dimensions types des caisses. Pour chaque commande, nous choisissons un véhicule avec la charge utile, le volume et le mode de chargement voulus.',
    },
    steps: {
      eyebrow: 'Notre façon de travailler',
      title: 'Quatre étapes jusqu\'à la livraison',
      sub: 'Un seul logisticien suit votre transport, du premier appel au déchargement.',
      items: [
        { title: 'Demande', text: 'Remplissez le formulaire, appelez ou écrivez : d\'où, vers où et ce que nous transportons.' },
        { title: 'Devis et ordre', text: 'Le logisticien choisit le véhicule et l\'itinéraire et annonce le prix. Les conditions figurent dans l\'ordre de transport.' },
        { title: 'Chargement', text: 'Le véhicule arrive au chargement à l\'heure convenue. Le chauffeur veille au bon arrimage de la marchandise.' },
        { title: 'Livraison', text: 'Nous vous disons régulièrement où se trouve la marchandise. Nous sommes joignables à tout moment pour régler vite les cas de force majeure et tout problème.' },
      ],
      note: 'Le paiement complet est dû avant le début du déchargement. Le responsable peut demander un acompte pour réserver le véhicule.',
    },
    why: {
      eyebrow: 'Pourquoi nous',
      title: 'Votre marchandise sous contrôle',
      sub: 'Pas de promesses en l\'air : voici ce que nous faisons vraiment pour que tout se passe bien.',
      items: [
        { icon: 'check', title: 'Nous réglons chaque problème', text: 'Grâce à notre expérience, nous réglons la plupart des situations en route : documents, autorisations, attentes à la frontière et en douane.' },
        { icon: 'contract', title: 'Le prix ne change pas en route', text: 'Itinéraire, délais et prix figurent dans l\'ordre avant même le chargement.' },
        { icon: 'chat', title: 'Un logisticien toujours joignable', text: 'Téléphone, Viber, Telegram, WhatsApp. Nous vous disons où est le véhicule et quand il arrive.' },
        { icon: 'clock', title: 'Un véhicule tout de suite', text: 'Pour 95 % des groupages, le véhicule est au lieu de chargement en 2 heures. Appelez le logisticien quand vous voulez : nous travaillons jour et nuit.' },
        { icon: 'shield', title: 'Assurance de la marchandise', text: 'Nous assurons la marchandise contre les dommages auprès de partenaires fiables, avec une couverture jusqu\'à 1 000 000 €.' },
        { icon: 'docs', title: 'Documents pour l\'international', text: 'CMR, documents d\'accompagnement et dédouanement par un déclarant en douane sur les trajets internationaux.' },
      ],
    },
    routes: {
      eyebrow: 'Prix indicatifs',
      title: 'Trajets fréquents depuis Kyiv',
      sub: 'Calcul au tarif minimal pour un véhicule dédié. Le groupage revient moins cher.',
      note: 'Calcul indicatif au tarif minimal. Le poids, le volume, le chargement et la demande sur le trajet influent sur le prix. Le logisticien vous donne le montant exact.',
      list: [
        { from: 'Kyiv', to: 'Lviv', km: 540 },
        { from: 'Kyiv', to: 'Odessa', km: 475 },
        { from: 'Kyiv', to: 'Dnipro', km: 480 },
        { from: 'Kyiv', to: 'Kharkiv', km: 480 },
        { from: 'Kyiv', to: 'Vinnytsia', km: 270 },
        { from: 'Kyiv', to: 'Rivne', km: 330 },
        { from: 'Kyiv', to: 'Tchernivtsi', km: 530 },
        { from: 'Kyiv', to: 'Oujhorod', km: 790 },
      ],
    },
    faq: { eyebrow: 'Questions', title: 'Questions fréquentes' },
    clients: {
      eyebrow: 'Pour qui nous roulons',
      title: 'Ils nous confient leurs marchandises',
      sub: 'Nous transportons pour de grandes entreprises, des PME et des particuliers. Pour chaque marchandise, nous trouvons le bon véhicule et le meilleur itinéraire.',
      logosTitle: 'Parmi nos clients',
      items: [
        { icon: 'business', title: 'Petites et moyennes entreprises', text: 'Livraisons régulières, marchandises palettisées, distribution aux clients dans toute l\'Ukraine.' },
        { icon: 'store', title: 'Indépendants et boutiques en ligne', text: 'Envois d\'Asie, des États-Unis et d\'Europe, livraison à l\'entrepôt ou directement à l\'acheteur.' },
        { icon: 'factory', title: 'Fabricants', text: 'Matières premières à l\'usine, produits finis au distributeur, équipements.' },
        { icon: 'build', title: 'Entreprises du bâtiment', text: 'Matériaux, engins sur porte-engins, camion-grue et grue mobile sur chantier.' },
        { icon: 'agro', title: 'Agriculture', text: 'Machines agricoles, céréales, engrais, vrac en bennes.' },
        { icon: 'home', title: 'Particuliers', text: 'Déménagement, meubles et électroménager, voitures depuis l\'Europe.' },
      ],
    },
    cta: {
      title: 'Calculons le transport de votre marchandise',
      text: 'Laissez-nous votre téléphone et le trajet. Le logisticien vous rappelle, choisit le véhicule et annonce le prix.',
      button: 'Demander un devis',
      or: 'ou écrivez-nous',
      orMobile: 'Écrivez-nous sur',
    },
    related: 'Autres services',
    cargoTitle: 'Ce que nous transportons',
    pricesTitle: 'Tarifs',
  },

  home: {
    meta: {
      title: 'Transport de marchandises France – Ukraine | GR Logistics',
      description:
        'Transport entre la France, l\'Europe et l\'Ukraine et dans toute l\'Ukraine : fourgon, semi-remorque, convoi exceptionnel. Fret maritime et aérien.',
    },
    eyebrow: 'Route · Air · Mer',
    h1: 'Transport de marchandises',
    h1Accent: 'en Ukraine et à l\'étranger',
    lead: 'Nous trouvons le véhicule adapté et l\'envoyons en 2 heures sur votre lieu de chargement, où qu\'il soit. Nous roulons dans toute l\'Ukraine et l\'Europe, transportons par mer et par air depuis l\'Asie et les États-Unis et nous chargeons du dédouanement.',
    bullets: ['Fourgon dès 1,2 €/km, semi-remorque dès 1,5 €/km en Europe', 'Véhicule dédié ou groupage dans votre direction', 'Logisticien joignable 24 heures sur 24', 'Conditions inscrites dans l\'ordre'],
    faq: [
      {
        q: 'Comment connaître le prix du transport ?',
        a: 'Remplissez le formulaire ou appelez-nous. Le logisticien vérifie l\'itinéraire, le poids et le volume, choisit le véhicule et annonce le prix. Après votre accord, nous signons l\'ordre de transport et réservons le véhicule à la date voulue.',
      },
      {
        q: 'De quoi se compose le prix ?',
        a: 'La base, c\'est la distance et le type de véhicule. Comptent aussi le poids et le volume, les particularités (fragile, hors gabarit), le nombre de points de chargement, les manutentionnaires et la demande : un trajet sans fret de retour coûte plus cher.',
      },
      {
        q: 'Comment payer moins cher ?',
        a: 'Si votre marchandise n\'occupe qu\'une partie du véhicule, le groupage est avantageux : vous ne payez que votre place. En échange, il faut s\'adapter à la date du trajet principal.',
      },
      {
        q: 'Qui est responsable de la marchandise en route ?',
        a: 'Selon l\'ordre de transport, c\'est le transporteur. Au chargement, le chauffeur contrôle l\'état et l\'arrimage. À l\'international, l\'assurance CMR s\'applique, une assurance étendue est possible sur demande.',
      },
      {
        q: 'Comment se passe le paiement ?',
        a: 'Le mode de paiement est fixé dans l’ordre de transport. Le paiement complet est dû avant le début du déchargement. Le responsable peut demander un acompte pour réserver le véhicule.',
      },
      {
        q: 'Puis-je aussi demander des manutentionnaires ?',
        a: 'Oui. Nous fournissons des personnes pour charger et décharger et, pour un déménagement, aussi pour démonter les meubles et emballer.',
      },
      {
        q: 'Puis-je voyager avec la marchandise ?',
        a: 'Oui, les fourgons et les camions ont en général une place passager. Indiquez-le dans la demande pour que nous choisissions le bon véhicule.',
      },
      {
        q: 'Roulez-vous aussi hors d\'Ukraine ?',
        a: 'Oui. Nous transportons de l\'Ukraine vers les pays européens et retour, à l\'intérieur de l\'Europe, et acheminons des marchandises d\'Asie et des États-Unis par mer et par air.',
      },
    ],
  },

  vehicles: [
    {
      id: 'bus',
      name: 'Fourgon',
      use: 'Déménagement, meubles, électroménager, petits lots',
      specs: [
        { label: 'Charge utile', value: '1–2 t' },
        { label: 'Volume', value: 'jusqu’à 20 m³' },
        { label: 'Espace de chargement, L×l×H', value: 'jusqu’à 4,8×2,2×2,2 m' },
        { label: 'Palettes', value: 'jusqu’à 8–10' },
      ],
      price: 'dès 1,3 €/km',
    },
    {
      id: 't5',
      name: 'Camion 5 t',
      use: 'Fret commercial, palettes, déménagement de bureaux',
      specs: [
        { label: 'Charge utile', value: 'jusqu’à 5 t' },
        { label: 'Volume', value: 'jusqu’à 36–45 m³' },
        { label: 'Espace de chargement, L×l×H', value: 'jusqu’à 7,2×2,45×2,5 m' },
        { label: 'Palettes', value: 'jusqu’à 15–18' },
      ],
      price: 'dès 1,7 €/km',
    },
    {
      id: 't10',
      name: 'Camion 10 t',
      use: 'Matériaux, équipements, lots plus importants',
      specs: [
        { label: 'Charge utile', value: 'jusqu’à 10 t' },
        { label: 'Volume', value: 'jusqu’à 50 m³' },
        { label: 'Espace de chargement, L×l×H', value: 'jusqu’à 9×2,45×2,7 m' },
        { label: 'Palettes', value: 'jusqu’à 22' },
      ],
      price: 'dès 2,1 €/km',
    },
    {
      id: 'fura',
      name: 'Semi-remorque (bâchée)',
      use: 'Lots complets en Ukraine et vers l\'Europe',
      specs: [
        { label: 'Charge utile', value: 'jusqu’à 22 t' },
        { label: 'Volume', value: '86–92 m³' },
        { label: 'Espace de chargement, L×l×H', value: '13,6×2,45×2,7 m' },
        { label: 'Palettes', value: 'jusqu’à 33–34' },
      ],
      price: 'dès 1,5 €/km',
    },
    {
      id: 'coupler',
      name: 'Camion-remorque (tandem)',
      use: 'Marchandise légère et volumineuse, quand les m³ comptent',
      specs: [
        { label: 'Charge utile', value: 'jusqu’à 22 t' },
        { label: 'Volume', value: '110–120 m³' },
        { label: 'Espace de chargement', value: '2 × 7,7 m' },
        { label: 'Palettes', value: 'jusqu’à 36–38' },
      ],
      price: 'dès 1,7 €/km',
    },
    {
      id: 'carrier',
      name: 'Porte-voitures',
      use: 'Voitures neuves et d\'occasion, plusieurs par trajet',
      specs: [
        { label: 'Capacité', value: 'jusqu\'à 8 voitures' },
        { label: 'Versions', value: 'dépanneuse, ouvert, fermé' },
        { label: 'Aussi', value: 'motos, voitures accidentées' },
      ],
      price: 'dès 0,9 €/km',
    },
    {
      id: 'lowbed',
      name: 'Porte-engins',
      use: 'Engins de chantier et agricoles, hors gabarit',
      specs: [
        { label: 'Charge utile', value: 'jusqu’à 400 t' },
        { label: 'Plateau', value: 'surbaissé, extensible' },
        { label: 'Autorisations', value: 'obtenues pour l\'itinéraire' },
      ],
      price: 'dès 2,1 €/km',
    },
    {
      id: 'manipulator',
      name: 'Camion-grue',
      use: 'Chargement sans grue mobile : blocs, kiosques, équipements',
      specs: [
        { label: 'Plateau', value: '6–8 m' },
        { label: 'Grue', value: 'de 3 à 7 t' },
        { label: 'Transport', value: 'jusqu’à 10 t' },
      ],
      price: 'dès 2,1 €/km',
    },
    {
      id: 'reefer',
      name: 'Camion frigorifique',
      use: 'Aliments, médicaments, fleurs à la bonne température',
      specs: [
        { label: 'Charge utile', value: 'de 1,5 à 22 t' },
        { label: 'Température', value: 'de −20 à +20 °C' },
        { label: 'Palettes', value: 'jusqu’à 33' },
      ],
      price: 'dès 1,7 €/km',
    },
    {
      id: 'tipper',
      name: 'Benne / céréalier',
      use: 'Sable, gravier, terre, céréales, engrais',
      specs: [
        { label: 'Volume', value: '20–60 m³' },
        { label: 'Charge utile', value: 'jusqu’à 25–40 t' },
        { label: 'Déchargement', value: 'par bennage' },
      ],
      price: 'dès 2,1 €/km',
    },
    {
      id: 'tanker',
      name: 'Citerne',
      use: 'Liquides alimentaires et techniques, huile, carburant',
      specs: [
        { label: 'Volume', value: '20–40 m³' },
        { label: 'Types', value: 'alimentaire, chimique, carburant' },
      ],
      price: 'dès 2,1 €/km',
    },
    {
      id: 'crane',
      name: 'Grue mobile',
      use: 'Levage et montage de charges lourdes sur place',
      specs: [
        { label: 'Capacité de la grue', value: '25–50 t' },
        { label: 'Facturation', value: 'à l\'heure, durée minimale' },
      ],
      price: 'sur demande',
    },
  ],

  hubs: [
    {
      slug: 'ukraine',
      meta: {
        title: 'Transport de marchandises en Ukraine',
        description:
          'Transport entre les villes d\'Ukraine : fourgon jusqu\'à 2 t, camion 5–10 t, semi 22 t, hors gabarit. Dès 1,3 €/km, dédié ou groupage.',
      },
      h1: 'Transport de marchandises en Ukraine',
      lead: 'Nous roulons entre toutes les villes et tous les villages d\'Ukraine : de quelques cartons en groupage au semi-remorque complet ou au convoi exceptionnel sur porte-engins.',
      bullets: ['Fourgon, camion 5–10 t, semi-remorque 22 t', 'Véhicule dédié ou groupage', 'Manutentionnaires si besoin'],
      sections: [
        {
          title: 'Ce que nous faisons',
          items: [
            'Transport entre villes : Kyiv, Lviv, Odessa, Dnipro, Kharkiv, Vinnytsia, Oujhorod et toute autre localité',
            'Déménagement complet de logements et de bureaux',
            'Fret commercial : palettes, équipements, matériaux',
            'Groupage pour les petits lots',
            'Convois exceptionnels, engins, porte-voitures, camions-grues, grues mobiles',
            'Camions frigorifiques, bennes et céréaliers, citernes',
          ],
        },
        {
          title: 'Comment nous calculons le prix',
          text: 'Le tarif dépend du type de véhicule et de la distance. Le poids et le volume, le nombre de points de chargement, le besoin de manutentionnaires et la demande sur le trajet comptent aussi. Les tarifs minimaux du site sont indicatifs, le logisticien vous donne le prix exact après la demande.',
        },
      ],
      faq: [
        {
          q: 'Combien coûte un transport en Ukraine ?',
          a: 'Un fourgon dédié jusqu\'à 2 t coûte dès 1,3 €/km, un camion de 5 t dès 1,7, un camion de 10 t dès 2,1, un semi-remorque de 22 t dès 1,5 €/km. Le prix exact dépend de la marchandise et du trajet.',
        },
        {
          q: 'En combien de temps un véhicule peut-il arriver ?',
          a: 'Cela dépend des véhicules libres dans la région. Nous en trouvons souvent un le jour même ou le lendemain ; pour une date fixe, mieux vaut réserver à l\'avance.',
        },
        {
          q: 'Allez-vous aussi dans les petites localités et les villages ?',
          a: 'Oui, l\'adresse de chargement et de déchargement peut être partout, sauf dans les zones de combats actifs.',
        },
        {
          q: 'Un accompagnateur peut-il voyager avec la marchandise ?',
          a: 'Oui, les fourgons et les camions ont en général une place pour un accompagnateur. Indiquez-le dans la demande.',
        },
      ],
    },
    {
      slug: 'international',
      meta: {
        title: 'Transport international : Ukraine – Europe, Asie, USA',
        description:
          'Transport de France et d\'Europe vers l\'Ukraine et retour, trajets en Europe, import d\'Asie et des USA par mer et air. Dédié, groupage, conteneurs.',
      },
      h1: 'Transport international de marchandises',
      lead: 'Nous transportons de l\'Ukraine vers l\'Europe et retour, à l\'intérieur de l\'Europe, et organisons l\'acheminement de marchandises d\'Asie et des États-Unis par mer ou par air.',
      bullets: ['Ukraine ↔ Europe, trajets dans l\'UE', 'Import d\'Asie et des États-Unis : mer, air', 'Documents et dédouanement'],
      sections: [
        {
          title: 'Pays',
          text: 'France, Belgique, Pologne, Allemagne, Tchéquie, Slovaquie, Hongrie, Roumanie, Bulgarie, Autriche, Slovénie, Croatie, Italie, Espagne, Pays-Bas, pays baltes et autres. Pour chaque trajet, nous choisissons le véhicule et le mode de transport.',
        },
        {
          title: 'De porte à porte',
          items: [
            'Véhicule selon le poids, le volume et le type de marchandise',
            'Chargement à l\'adresse de l\'expéditeur',
            'CMR et documents d\'accompagnement, dédouanement par un déclarant en douane',
            'Livraison jusqu\'à la porte du destinataire',
          ],
        },
      ],
      faq: [
        {
          q: 'Comment se calcule le prix d\'un transport international ?',
          a: 'Par route, au kilomètre ou au forfait par trajet : fourgon jusqu\'à 2 t environ 1,2 €/km, semi-remorque 22 t 1,5 €/km, une palette en groupage dès 0,4 €/km. Par mer et par air, au mètre cube ou au kilogramme.',
        },
        {
          q: 'Qui s\'occupe de la douane ?',
          a: 'Le dédouanement passe par un déclarant en douane partenaire. De votre côté, il nous faut la facture, la liste de colisage et les autres documents de la marchandise.',
        },
        {
          q: 'Puis-je envoyer un petit lot ?',
          a: 'Oui, tout poids en groupage. Depuis la Chine en conteneur de groupage ou par avion.',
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
        title: 'Fourgon jusqu\'à 2 t en Ukraine dès 1,3 €/km',
        description:
          'Fourgon jusqu\'à 2 t et 20 m³ pour déménagement, meubles et petits lots. Dédié ou groupage, possibilité de voyager avec, manutentionnaires.',
      },
      card: { icon: 'bus', title: 'Fourgon jusqu\'à 2 t', text: 'Déménagement, meubles, électroménager, petits lots', price: 'dès 1,3 €/km' },
      h1: 'Transport en fourgon jusqu\'à 2 tonnes',
      lead: 'Fourgon type Sprinter, Crafter ou Master : spacieux, rapide et économique pour les petits chargements dans toute l\'Ukraine.',
      bullets: ['Jusqu\'à 2 t et jusqu\'à 20 m³', 'Vous pouvez voyager avec', 'Manutentionnaires si besoin'],
      priceFrom: 'dès 1,3 €/km',
      intro: {
        title: 'Un fourgon pour les petits chargements',
        paragraphs: [
          'Jusqu\'à 2 tonnes, le fourgon est le choix le plus courant. Il est rapide sur route, accède facilement aux cours et aux entrées, et 20 m³ suffisent pour déménager un appartement ou livrer un lot à un magasin.',
          'Le véhicule vient à votre adresse, le chauffeur arrime la marchandise avec des sangles et va droit à destination sans transbordement. Au besoin, un accompagnateur voyage en cabine et des manutentionnaires viennent charger.',
        ],
      },
      cargo: {
        title: 'Ce que nous transportons en fourgon',
        items: ['Affaires et meubles de déménagement', 'Électroménager', 'Cartons, colis', 'Marchandise sur 1 à 8 palettes', 'Pièces détachées', 'Équipement de magasin ou de bureau'],
      },
      sections: [
        {
          title: 'Quand un fourgon suffit',
          text: 'Le fourgon convient à un appartement d\'une ou deux pièces, à un petit bureau ou à un lot jusqu\'à 2 tonnes. Si la marchandise occupe moins de la moitié de l\'espace, nous proposons le groupage, moins cher.',
        },
        {
          title: 'Ce que comprend le prix',
          items: ['Arrivée à votre adresse', 'Sangles pour arrimer la marchandise', 'Une place pour l\'accompagnateur', 'Autre point de chargement sur accord'],
        },
      ],
      prices: {
        title: 'Tarifs du fourgon',
        rows: [
          { label: 'Fourgon dédié jusqu\'à 2 t', value: 'dès 1,3 €/km' },
          { label: 'Affaires et meubles (déménagement)', value: 'dès 1,3 €/km' },
          { label: 'Groupage', value: 'dès 0,4 €/km' },
          { label: 'Manutentionnaire', value: 'dès 6 €/h', note: '2 heures minimum' },
        ],
        note: 'Les tarifs sont indicatifs. Le logisticien vous donne le prix exact après la demande.',
      },
      vehicles: ['bus', 't5'],
      faq: [
        {
          q: 'Que peut-on mettre dans un fourgon ?',
          a: 'Un espace de 20 m³ correspond à peu près au contenu d\'un studio : armoire, canapé, lit, réfrigérateur, lave-linge et 15 à 20 cartons.',
        },
        {
          q: 'Puis-je voyager avec la marchandise ?',
          a: 'Oui, la cabine a en général une ou deux places passager. Indiquez-le dans la demande.',
        },
        {
          q: 'Le chauffeur aide-t-il à charger ?',
          a: 'Le chauffeur arrime la marchandise. Pour la porter, mieux vaut demander des manutentionnaires : nous en fournissons au chargement comme au déchargement.',
        },
      ],
    },
    {
      slug: 'trucks',
      group: 'ukraine',
      meta: {
        title: 'Camion de 5 et 10 t en Ukraine dès 1,7 €/km',
        description:
          'Camions de 5 t et 10 t pour fret commercial, palettes, équipements et matériaux. Bâché, isotherme, hayon élévateur. Dès 1,7 €/km.',
      },
      card: { icon: 'truck', title: 'Camions 5–10 t', text: 'Fret commercial, palettes, équipements', price: 'dès 1,7 €/km' },
      h1: 'Transport en camion de 5 et 10 tonnes',
      lead: 'Camions moyens pour les entreprises : lots de marchandises, palettes, équipements, matériaux. Nous choisissons la caisse selon la marchandise et le mode de chargement.',
      bullets: ['Jusqu\'à 10 t et jusqu\'à 50 m³', 'Bâché, isotherme, hayon élévateur', 'Chargement par le haut, le côté, l\'arrière'],
      priceFrom: 'dès 1,7 €/km',
      intro: {
        title: 'Des camions pour les entreprises',
        paragraphs: [
          'Les camions de 5 et 10 tonnes couvrent la plupart des besoins : approvisionnement d\'entrepôt, livraison aux clients, transport d\'équipements et de matériaux. En prix et en capacité, ils se situent entre le fourgon et le semi-remorque.',
          'Nous choisissons la caisse selon la marchandise : bâchée si l\'on charge par le côté ou le haut, fermée si elle craint la poussière, isotherme ou frigorifique pour l\'alimentaire, avec hayon s\'il n\'y a pas de chariot élévateur sur place.',
        ],
      },
      cargo: {
        title: 'Ce que nous transportons',
        items: ['Marchandise palettisée', 'Matériaux de construction', 'Équipements et machines-outils', 'Groupes électrogènes', 'Câbles et produits sidérurgiques', 'Meubles et électroménager en quantité', 'Marchandise en cartons, sacs, big bags', 'Produits agricoles'],
      },
      sections: [
        {
          title: 'Types de caisse',
          items: ['Bâchée : polyvalente, s\'ouvre entièrement', 'Caisse métallique fermée', 'Isotherme et frigorifique pour l\'alimentaire', 'Hayon élévateur pour charger sans chariot'],
        },
        {
          title: 'Pour les entreprises',
          text: 'Nous assurons les livraisons régulières aux entrepôts et magasins, le transport du fabricant au client, le déménagement de bureaux et d\'entrepôts. Conditions et mode de paiement figurent au contrat.',
        },
      ],
      prices: {
        title: 'Tarifs des camions',
        rows: [
          { label: 'Camion jusqu\'à 5 t', value: 'dès 1,7 €/km' },
          { label: 'Camion jusqu\'à 10 t', value: 'dès 2,1 €/km' },
          { label: 'Groupage', value: 'sur accord' },
        ],
        note: 'Les tarifs sont indicatifs. Le prix dépend du poids, du volume, de la caisse et du trajet.',
      },
      vehicles: ['t5', 't10'],
      faq: [
        {
          q: 'Quel camion me faut-il : 5 ou 10 tonnes ?',
          a: 'Fiez-vous au poids et au nombre de palettes : jusqu\'à 15–18 palettes et 5 t, le cinq tonnes ; jusqu\'à 22 palettes et 10 t, le dix tonnes. Le logisticien vous conseille selon les données de la marchandise.',
        },
        {
          q: 'Avez-vous des véhicules à hayon ?',
          a: 'Oui, s\'il n\'y a pas de chariot élévateur sur place, nous trouvons un camion à hayon. Indiquez-le dans la demande.',
        },
        {
          q: 'Pouvez-vous transporter des aliments ?',
          a: 'Oui, nous choisissons un véhicule isotherme ou frigorifique à la bonne température.',
        },
      ],
    },
    {
      slug: 'fura',
      group: 'ukraine',
      meta: {
        title: 'Semi-remorque 22 t : lots complets dès 1,5 €/km',
        description:
          'Semi-remorque 22 t, 86–92 m³, 33 palettes, et tandems jusqu\'à 120 m³. Lots complets en Ukraine et vers l\'Europe. Dès 1,5 €/km.',
      },
      card: { icon: 'trailer', title: 'Semi-remorque 22 t et tandem', text: 'Lots complets, jusqu\'à 34 palettes', price: 'dès 1,5 €/km' },
      h1: 'Lots complets en semi-remorque, 22 tonnes',
      lead: 'Semi-remorques bâchées et tandems pour les gros lots : jusqu\'à 22 tonnes, 34 palettes ou 120 m³ de marchandise légère et volumineuse.',
      bullets: ['Jusqu\'à 22 t, 86–120 m³', 'Jusqu\'à 33–38 palettes', 'La bâche s\'ouvre entièrement'],
      priceFrom: 'dès 1,5 €/km',
      intro: {
        title: 'Un lot complet dans un seul véhicule',
        paragraphs: [
          'Le semi-remorque est la façon la moins chère de transporter un gros lot : à la tonne ou à la palette, vous payez moins qu\'avec un petit camion.',
          'Nos semi-remorques vont dans toute l\'Ukraine et dans les pays européens. Pour une marchandise légère mais volumineuse, nous proposons des tandems jusqu\'à 120 m³, pour l\'alimentaire des camions frigorifiques.',
        ],
      },
      cargo: {
        title: 'Ce que nous transportons en semi-remorque',
        items: ['Marchandise palettisée', 'Matériaux de construction', 'Structures métalliques', 'Emballages', 'Meubles', 'Céréales en big bags', 'Aliments (réfrigérés)', 'Marchandise légère et volumineuse (tandem)'],
      },
      sections: [
        {
          title: 'Semi-remorque ou tandem',
          text: 'Un semi-remorque standard mesure 13,6 m et contient 86–92 m³. Si la marchandise est légère mais volumineuse, le tandem est plus avantageux : deux caisses de 7,7 m offrent jusqu\'à 120 m³.',
        },
        {
          title: 'Modes de chargement',
          items: ['Par l\'arrière, à quai', 'Par le côté, bâche ouverte', 'Par le haut, sans ranchers ni traverses', 'Plusieurs points de chargement ou de déchargement'],
        },
      ],
      prices: {
        title: 'Tarifs du semi-remorque',
        rows: [
          { label: 'Semi-remorque 22 t (bâchée)', value: 'dès 1,5 €/km' },
          { label: 'Tandem jusqu\'à 120 m³', value: 'dès 1,7 €/km' },
          { label: 'Semi-remorque en Europe', value: 'dès 1,5 €/km' },
        ],
        note: 'Les tarifs sont indicatifs. Le prix dépend du trajet, de la saison et du fret de retour.',
      },
      vehicles: ['fura', 'coupler'],
      faq: [
        {
          q: 'Combien de palettes dans un semi-remorque ?',
          a: 'Un semi-remorque standard de 13,6 m contient 33–34 palettes Europe, un tandem jusqu\'à 36–38.',
        },
        {
          q: 'Puis-je charger à un endroit et décharger à plusieurs ?',
          a: 'Oui, nous convenons d\'avance de l\'itinéraire à plusieurs arrêts et l\'intégrons au prix.',
        },
        {
          q: 'Allez-vous à l\'étranger en semi-remorque ?',
          a: 'Oui, nous allons dans les pays européens et en revenons. Le tarif indicatif est de 1,5 €/km.',
        },
      ],
    },
    {
      slug: 'negabaryt',
      group: 'ukraine',
      meta: {
        title: 'Convoi exceptionnel sur porte-engins dès 2,1 €/km',
        description:
          'Charges hors gabarit et lourdes jusqu\'à 400 t : engins, machines agricoles, équipements, modulaires. Porte-engins, autorisations, itinéraire.',
      },
      card: { icon: 'oversized', title: 'Convois exceptionnels', text: 'Engins et équipements jusqu\'à 400 t', price: 'dès 2,1 €/km' },
      h1: 'Transport de charges exceptionnelles',
      lead: 'Sur porte-engins et plateaux, nous transportons ce qui n\'entre pas dans un véhicule ordinaire : engins, équipements, structures, pales d\'éoliennes et transformateurs. En Ukraine et à l\'étranger. Nous obtenons les autorisations et préparons l\'itinéraire.',
      bullets: ['Jusqu\'à 400 t', 'Porte-engins et remorques extensibles', 'Autorisations et itinéraire pour votre charge', 'En Ukraine et à l\'étranger'],
      priceFrom: 'dès 2,1 €/km',
      cargo: {
        title: 'Ce que nous transportons',
        items: ['Pelles, chargeuses, bulldozers', 'Tracteurs et moissonneuses', 'Engins routiers', 'Équipements industriels et lignes de production', 'Structures métalliques, cuves', 'Kiosques, bungalows, bâtiments modulaires', 'Éléments en béton, dalles', 'Pales d\'éoliennes', 'Transformateurs et équipements d\'énergie'],
      },
      sections: [
        {
          title: 'Comment ça se passe',
          items: [
            'Vous envoyez dimensions, poids et photos de la charge',
            'Nous choisissons le porte-engins ou le plateau',
            'Nous préparons l\'itinéraire selon les ponts, les lignes électriques et les restrictions',
            'Nous obtenons les autorisations de transport',
            'Au besoin, nous organisons l\'escorte et la grue pour le chargement',
          ],
        },
      ],
      prices: {
        title: 'Tarifs du convoi exceptionnel',
        rows: [
          { label: 'Porte-engins en Ukraine', value: 'dès 2,1 €/km' },
          { label: 'Autorisations et escorte', value: 'calculées à part' },
        ],
        note: 'Nous calculons chaque transport à part : le prix dépend des dimensions, du poids et de l\'itinéraire.',
      },
      vehicles: ['lowbed', 'manipulator', 'crane'],
      faq: [
        {
          q: 'Qu\'est-ce qu\'une charge exceptionnelle ?',
          a: 'Une charge de plus de 2,6 m de large, de plus de 4 m de haut avec le véhicule, de plus de 22 m de long ou dépassant la charge à l\'essieu autorisée. Il faut des autorisations et un itinéraire validé.',
        },
        {
          q: 'Combien de temps prennent les autorisations ?',
          a: 'Cela dépend des dimensions et de l\'itinéraire. Mieux vaut donc nous contacter à l\'avance.',
        },
        {
          q: 'Pouvez-vous ramener des engins d\'Europe ?',
          a: 'Oui, nos porte-engins vont de France, de Pologne, d\'Allemagne et d\'autres pays de l\'UE vers l\'Ukraine.',
        },
      ],
    },
    {
      slug: 'avtovoz',
      group: 'ukraine',
      meta: {
        title: 'Transport de voitures vers l\'Ukraine et en Ukraine',
        description:
          'Transport de voitures par porte-voitures et dépanneuse en Ukraine et depuis l\'Europe : autos, motos, électriques, accidentées. Ouvert ou fermé.',
      },
      card: { icon: 'car', title: 'Porte-voitures', text: 'Voitures en Ukraine et depuis l\'Europe', price: 'dès 0,9 €/km' },
      h1: 'Transport de voitures',
      lead: 'Une seule voiture part sur dépanneuse, plusieurs sur porte-voitures : en Ukraine, d\'Europe vers l\'Ukraine et retour.',
      bullets: ['Dépanneuse pour 1–2 voitures, porte-voitures jusqu\'à 8', 'Porte-voitures ouverts et fermés', 'Voitures accidentées et non roulantes'],
      priceFrom: 'dès 0,9 €/km',
      cargo: {
        title: 'Ce que nous transportons',
        items: ['Voitures', 'SUV et monospaces', 'Voitures électriques', 'Motos et quads', 'Voitures accidentées', 'Voitures neuves de concessionnaires'],
      },
      sections: [
        {
          title: 'Versions',
          items: ['Dépanneuse pour une ou deux voitures : rapide, sans attendre un chargement complet', 'Porte-voitures jusqu\'à 8 voitures : moins cher par voiture', 'Porte-voitures fermé pour voitures de prix et de collection'],
        },
        {
          title: 'Depuis l\'Europe',
          text: 'Nous ramenons des voitures de France, de Lituanie, de Pologne, d\'Allemagne et d\'autres pays : enchères, concessionnaires ou particuliers. Nous aidons pour les documents de passage à la frontière.',
        },
      ],
      prices: {
        title: 'Tarifs du transport de voitures',
        rows: [
          { label: 'En Ukraine', value: 'dès 0,9 €/km' },
          { label: 'De Lituanie en Ukraine', value: 'dès 850 €' },
        ],
        note: 'Le prix dépend du modèle, du poids, du trajet et du nombre de voitures.',
      },
      vehicles: ['carrier'],
      faq: [
        {
          q: 'Transportez-vous une voiture en panne ?',
          a: 'Oui, nous la chargeons au treuil. Décrivez l\'état de la voiture dans la demande.',
        },
        {
          q: 'La voiture est-elle assurée en route ?',
          a: 'Selon le contrat, le transporteur en est responsable. Une assurance complémentaire est possible sur demande.',
        },
      ],
    },
    {
      slug: 'manipulator',
      group: 'ukraine',
      meta: {
        title: 'Camion-grue à Kyiv et dans toute l\'Ukraine',
        description:
          'Camion à plateau de 6–8 m et grue jusqu\'à 7 t : chargement et transport de blocs, kiosques, équipements et matériaux sans grue mobile séparée.',
      },
      card: { icon: 'manipulator', title: 'Camion-grue', text: 'Charge et transporte seul', price: 'dès 2,1 €/km' },
      h1: 'Camion-grue',
      lead: 'Un camion équipé de sa propre grue charge, transporte et décharge même là où il n\'y a ni chariot élévateur ni grue mobile.',
      bullets: ['Plateau 6–8 m', 'Grue de 3 à 7 t', 'Kyiv, sa région et toute l\'Ukraine'],
      priceFrom: 'dès 2,1 €/km',
      cargo: {
        title: 'Ce que nous transportons',
        items: ['Matériaux sur palettes', 'Buses en béton, blocs, dalles', 'Kiosques, bungalows de chantier', 'Groupes électrogènes, équipements', 'Conteneurs', 'Coffres-forts et objets lourds'],
      },
      sections: [
        {
          title: 'Pourquoi un camion-grue',
          text: 'Pas besoin de commander la grue et le camion séparément : un seul véhicule fait tout. Sur un petit chantier, c\'est du temps et de l\'argent gagnés.',
        },
      ],
      prices: {
        title: 'Tarifs',
        rows: [
          { label: 'Camion-grue (transport)', value: 'dès 2,1 €/km' },
          { label: 'Travail en ville', value: 'à l\'heure, sur demande' },
        ],
        note: 'Le prix dépend de la capacité de la grue, de la durée et de la distance.',
      },
      vehicles: ['manipulator', 'crane'],
      faq: [
        {
          q: 'Combien soulève la grue ?',
          a: 'Cela dépend de la grue et de la portée : tout près du camion jusqu\'à 7 t, flèche déployée beaucoup moins. Donnez-nous le poids et la distance entre le camion et le point de pose, nous choisirons le bon véhicule.',
        },
      ],
    },
    {
      slug: 'avtokran',
      group: 'ukraine',
      meta: {
        title: 'Location de grue mobile 25–50 t à Kyiv et région',
        description:
          'Grue mobile pour montage, chargement et levage de charges lourdes. Capacité 25–50 t, facturation à l\'heure, à combiner avec un porte-engins.',
      },
      card: { icon: 'crane', title: 'Grue mobile', text: 'Levage et montage jusqu\'à 50 t', price: 'sur demande' },
      h1: 'Location de grue mobile',
      lead: 'Grue mobile de 25–50 tonnes pour charger, décharger et monter. À combiner avec un porte-engins ou un semi-remorque pour le transport.',
      bullets: ['25–50 t', 'Facturation à l\'heure', 'Avec le transport'],
      cargo: {
        title: 'Pour quels usages',
        items: ['Chargement d\'engins sur porte-engins', 'Montage de structures métalliques', 'Mise en place d\'équipements', 'Déchargement de matériaux', 'Montage de bâtiments modulaires'],
      },
      sections: [
        {
          title: 'Ce qu\'il faut pour le devis',
          items: ['Poids et dimensions de la charge', 'Distance de la grue au point de montage', 'Adresse et accès', 'Durée estimée du travail'],
        },
      ],
      vehicles: ['crane', 'lowbed'],
      faq: [
        {
          q: 'Comment la grue mobile est-elle facturée ?',
          a: 'À l\'heure, avec une durée minimale. Le déplacement hors de la ville est calculé à part.',
        },
      ],
    },
    {
      slug: 'pereizd',
      group: 'ukraine',
      meta: {
        title: 'Déménagement en Ukraine et vers l\'Europe',
        description:
          'Déménagement complet : fourgon 15–20 m³, manutentionnaires dès 6 €/h, emballage, autre ville ou étranger. Véhicule dédié dès 1,3 €/km.',
      },
      card: { icon: 'moving', title: 'Déménagement', text: 'Logement, bureau, autre ville ou étranger', price: 'dès 1,3 €/km' },
      h1: 'Déménagement de logements et de bureaux',
      lead: 'Nous transportons vos affaires, meubles et appareils dans une autre ville ou un autre pays. Sur demande : manutentionnaires, emballage et démontage des meubles.',
      bullets: ['Véhicule dédié dès 1,3 €/km', 'Manutentionnaires dès 6 €/h', 'En Ukraine et vers l\'Europe'],
      priceFrom: 'dès 1,3 €/km',
      intro: {
        title: 'Déménager sans souci',
        paragraphs: [
          'Changer de ville, ce n\'est pas qu\'une question de véhicule. Il faut démonter les meubles, emballer, tout sortir et tout rentrer avec le même soin au nouvel endroit. Nous en faisons autant que vous voulez : du simple véhicule au déménagement complet.',
          'Nous choisissons le véhicule selon le volume : pour un studio, un fourgon de 15–20 m³ suffit, au-delà il faut un camion. Vous pouvez voyager avec vos affaires ou tout nous confier.',
        ],
      },
      cargo: {
        title: 'Ce que nous déménageons',
        items: ['Meubles', 'Électroménager', 'Effets personnels en cartons', 'Mobilier et matériel de bureau', 'Documents et archives', 'Plantes d\'intérieur'],
      },
      sections: [
        {
          title: 'Déménagement complet',
          items: ['Véhicule selon le volume', 'Personnes pour charger et décharger', 'Démontage et montage des meubles', 'Matériel d\'emballage', 'Montée à l\'étage'],
        },
        {
          title: 'Déménagement à l\'étranger',
          text: 'Nous transportons des affaires vers la France, la Pologne, l\'Allemagne, la Tchéquie, la Slovénie et d\'autres pays européens et aidons pour les documents à la frontière. Le prix est calculé au cas par cas : pays, volume et mode, véhicule dédié ou groupage.',
        },
      ],
      prices: {
        title: 'Tarifs du déménagement',
        rows: [
          { label: 'Véhicule dédié 15–20 m³', value: 'dès 1,3 €/km' },
          { label: 'Groupage', value: 'dès 0,4 €/km' },
          { label: 'Manutentionnaire', value: 'dès 6 €/h', note: '2 heures minimum' },
          { label: 'Déménagement en Europe', value: 'dès 0,3 €/km' },
        ],
        note: 'Les tarifs sont indicatifs. Nous donnons le prix exact dès que nous connaissons le volume.',
      },
      vehicles: ['bus', 't5'],
      faq: [
        {
          q: 'Comment savoir quel véhicule il me faut ?',
          a: 'Listez les gros meubles (armoires, canapé, appareils) et le nombre approximatif de cartons, ou envoyez des photos par messagerie. Le logisticien choisit le véhicule adapté.',
        },
        {
          q: 'Peut-on déménager moins cher ?',
          a: 'Oui, en groupage : vous ne payez que la place occupée par vos affaires. La date dépend alors du trajet principal.',
        },
        {
          q: 'Un animal peut-il voyager aussi ?',
          a: 'Voyez avec le logisticien : c\'est possible dans certains véhicules avec un accompagnateur.',
        },
      ],
    },
    {
      slug: 'zbirni',
      group: 'ukraine',
      meta: {
        title: 'Groupage en Ukraine et vers l\'Europe',
        description:
          'Groupage pour petits lots : vous ne payez que votre place. En Ukraine dès 0,4 €/km, vers l\'Europe dès 0,4 €/km par palette.',
      },
      card: { icon: 'groupage', title: 'Groupage', text: 'Vous ne payez que votre place', price: 'dès 0,4 €/km' },
      h1: 'Transport en groupage',
      lead: 'Un petit lot n\'a pas besoin de son propre véhicule. Nous ajoutons votre marchandise à un trajet dans la même direction et vous ne payez que la place occupée.',
      bullets: ['Pas de poids minimum', 'En Ukraine et vers l\'Europe', 'Moins cher qu\'un véhicule dédié'],
      priceFrom: 'dès 0,4 €/km',
      sections: [
        {
          title: 'Pour qui',
          items: ['Quelques palettes ou cartons', 'Petit déménagement', 'Petites livraisons régulières', 'Quand la date est souple'],
        },
        {
          title: 'À prendre en compte',
          text: 'Le groupage est moins cher, mais la date de chargement dépend du trajet principal. Si la marchandise doit arriver un jour précis, mieux vaut un véhicule dédié.',
        },
      ],
      prices: {
        title: 'Tarifs du groupage',
        rows: [
          { label: 'Groupage en Ukraine', value: 'dès 0,4 €/km' },
          { label: 'Palette jusqu\'à 300 kg vers l\'Europe', value: 'dès 0,4 €/km' },
        ],
        note: 'Les tarifs sont indicatifs et dépendent du trajet et du volume.',
      },
      vehicles: ['bus', 'fura'],
      faq: [
        {
          q: 'Combien économise-t-on avec le groupage ?',
          a: 'Cela dépend du volume et du trajet. Moins votre marchandise prend de place, plus vous économisez par rapport à un véhicule dédié.',
        },
      ],
    },
    {
      slug: 'palety',
      group: 'ukraine',
      meta: {
        title: 'Transport de palettes en Ukraine : 1 à 34 palettes',
        description:
          'Transport de marchandises palettisées : fourgon jusqu\'à 8–10 palettes, camion jusqu\'à 22, semi jusqu\'à 34. Bâché, isotherme, hayon, côté.',
      },
      card: { icon: 'pallet', title: 'Palettes', text: '1 à 34 palettes par trajet', price: 'dès 1,3 €/km' },
      h1: 'Transport de palettes',
      lead: 'D\'une seule palette en groupage au semi-remorque complet de 34 palettes. Nous choisissons le véhicule selon le nombre de palettes, le poids et le mode de chargement.',
      bullets: ['1–34 palettes', 'Hayon élévateur et bâche ouverte', 'Isotherme pour l\'alimentaire'],
      priceFrom: 'dès 1,3 €/km',
      cargo: {
        title: 'Ce que nous transportons sur palettes',
        items: ['Aliments et boissons', 'Matériaux de construction', 'Électroménager', 'Marchandises pour la grande distribution', 'Matériel électrique, câbles', 'Matières premières et produits finis'],
      },
      sections: [
        {
          title: 'Combien de palettes par véhicule',
          items: ['Fourgon : jusqu\'à 8–10 palettes', 'Camion 5 t : jusqu\'à 15–18 palettes', 'Camion 10 t : jusqu\'à 22 palettes', 'Semi-remorque : jusqu\'à 33–34 palettes'],
        },
      ],
      vehicles: ['bus', 't5', 't10', 'fura'],
      faq: [
        {
          q: 'Puis-je envoyer une seule palette ?',
          a: 'Oui, en groupage avec un véhicule qui va dans votre direction.',
        },
      ],
    },

    {
      slug: 'kyiv',
      group: 'ukraine',
      meta: {
        title: 'Transport à Kyiv : ville, région, toute l\'Ukraine',
        description:
          'Transport à Kyiv et région : fourgon dès 8 €/h, manutention, déménagement. De Kyiv vers toute l\'Ukraine dès 1,3 €/km. Enlèvement partout.',
      },
      card: { icon: 'city', title: 'Transport à Kyiv', text: 'Ville, région et trajets depuis Kyiv', price: 'dès 8 €/h' },
      h1: 'Transport de marchandises à Kyiv',
      lead: 'Nous transportons dans Kyiv, vers sa région ou de Kyiv vers toute ville d\'Ukraine. Fourgon, camion, manutentionnaires : selon le besoin.',
      bullets: ['En ville, facturation à l\'heure', 'Région de Kyiv et toute l\'Ukraine', 'Manutention et déménagement'],
      priceFrom: 'dès 8 €/h',
      intro: {
        title: 'Fourgon à Kyiv',
        paragraphs: [
          'En ville, nous facturons à l\'heure : 2 heures minimum, puis le temps réel. Hors de la ville, le tarif au kilomètre s\'applique.',
          'Nous allons sur les deux rives du Dniepr et à Brovary, Irpin, Boutcha, Vychneve, Boryspil et dans les autres villes de la région. Pour les trajets de Kyiv vers d\'autres villes, nos tarifs habituels pour l\'Ukraine s\'appliquent.',
        ],
      },
      cargo: {
        title: 'Ce que nous transportons à Kyiv',
        items: ['Déménagement de logements et de bureaux', 'Meubles et appareils depuis les magasins', 'Matériaux de construction', 'Marchandises vers entrepôts et magasins', 'Enlèvement de vieux meubles', 'Équipements'],
      },
      sections: [
        {
          title: 'Comment économiser',
          items: [
            'Réservez à l\'avance, surtout en fin de mois et le week-end',
            'Donnez les dimensions et le poids exacts pour ne pas payer un véhicule trop grand',
            'Préparez tout avant l\'arrivée du véhicule : l\'attente est aussi facturée',
            'Laissez les appareils et sanitaires dans leur emballage d\'origine',
          ],
        },
      ],
      prices: {
        title: 'Tarifs à Kyiv',
        rows: [
          { label: 'Fourgon en ville', value: 'dès 8 €/h', note: '2 heures minimum' },
          { label: 'Camion 3–5 t en ville', value: 'dès 13 €/h', note: '2 heures minimum' },
          { label: 'Hors de la ville', value: 'dès 0,4 €/km' },
          { label: 'Manutentionnaire', value: 'dès 6 €/h' },
          { label: 'De Kyiv vers toute l\'Ukraine', value: 'dès 1,3 €/km' },
        ],
        note: 'Les tarifs sont indicatifs. Le logisticien vous donne le prix exact après la demande.',
      },
      vehicles: ['bus', 't5', 'manipulator'],
      faq: [
        {
          q: 'Comment se calcule un trajet en ville ?',
          a: 'À l\'heure : 2 heures minimum, puis le temps réel. Si le véhicule sort de la ville, le tarif au kilomètre s\'ajoute.',
        },
        {
          q: 'Puis-je avoir un véhicule pour aujourd\'hui ?',
          a: 'Souvent oui, s\'il y en a un de libre. Pour être sûr de l\'heure voulue, réservez à l\'avance.',
        },
        {
          q: 'Travaillez-vous aussi dans la région de Kyiv ?',
          a: 'Oui : Brovary, Boryspil, Irpin, Boutcha, Vychneve, Oboukhiv, Bila Tserkva et d\'autres localités.',
        },
      ],
    },
    {
      slug: 'refrigerator',
      group: 'ukraine',
      meta: {
        title: 'Transport frigorifique en Ukraine et vers l\'Europe',
        description:
          'Camions frigorifiques de 1,5 à 22 t pour aliments et produits sensibles. De −20 à +20 °C. En Ukraine dès 1,7 €/km.',
      },
      card: { icon: 'reefer', title: 'Transport frigorifique', text: 'Aliments et produits sensibles à la température', price: 'dès 1,7 €/km' },
      h1: 'Transport frigorifique',
      lead: 'Nous transportons aliments, médicaments, fleurs et autres produits exigeant une température constante : en Ukraine et vers les pays européens.',
      bullets: ['de 1,5 à 22 t', 'de −20 à +20 °C', 'Refroidi avant le chargement'],
      priceFrom: 'dès 1,7 €/km',
      cargo: {
        title: 'Ce que nous transportons',
        items: ['Viande et poisson', 'Produits laitiers', 'Fruits et légumes', 'Surgelés', 'Confiserie', 'Médicaments', 'Fleurs et plantes', 'Boissons'],
      },
      sections: [
        {
          title: 'Comment nous tenons la température',
          items: [
            'Nous convenons de la température avant le chargement et l\'inscrivons dans l\'ordre de transport',
            'Le véhicule arrive déjà refroidi à la température voulue',
            'La température est maintenue jusqu\'au déchargement',
          ],
        },
        {
          title: 'Isotherme ou frigorifique',
          text: 'L\'isotherme ne fait que conserver la température : il convient aux trajets courts et aux produits sans exigences strictes. Le camion frigorifique a un groupe froid et tient la température réglée même sur de longs trajets.',
        },
      ],
      prices: {
        title: 'Tarifs du transport frigorifique',
        rows: [
          { label: 'Camion frigorifique jusqu\'à 5 t', value: 'dès 2,1 €/km' },
          { label: 'Semi-remorque frigorifique 22 t', value: 'dès 1,7 €/km' },
        ],
        note: 'Les tarifs sont indicatifs et dépendent de la température et du trajet.',
      },
      vehicles: ['reefer', 't5'],
      faq: [
        {
          q: 'Peut-on transporter différents aliments ensemble ?',
          a: 'Seulement s\'ils demandent la même température et ne se transmettent pas d\'odeurs. Précisez la marchandise dans la demande.',
        },
        {
          q: 'Faut-il des documents pour les aliments ?',
          a: 'Oui, il faut les documents d\'accompagnement de l\'expéditeur. À l\'international il en faut davantage, le logisticien vous dira lesquels.',
        },
      ],
    },
    {
      slug: 'bulk',
      group: 'ukraine',
      meta: {
        title: 'Transport de vrac en bennes',
        description:
          'Sable, gravier, terre, céréales, engrais : bennes et céréaliers de 20–60 m³ dans toute l\'Ukraine. Dès 2,1 €/km, chargements complets.',
      },
      card: { icon: 'bulk', title: 'Vrac', text: 'Bennes et céréaliers 20–60 m³', price: 'dès 2,1 €/km' },
      h1: 'Transport de marchandises en vrac',
      lead: 'Bennes et céréaliers pour matériaux en vrac, céréales et engrais. Chargements complets vers le chantier, le silo ou l\'entrepôt.',
      bullets: ['Benne 20–60 m³', 'Bennes et céréaliers', 'Dans toute l\'Ukraine'],
      priceFrom: 'dès 2,1 €/km',
      cargo: {
        title: 'Ce que nous transportons',
        items: ['Sable, gravillon, concassé, gravier', 'Terre et terre végétale', 'Argile expansée', 'Blé, maïs, orge', 'Tournesol, colza, soja', 'Engrais minéraux', 'Ciment, sel', 'Tourbe, charbon'],
      },
      sections: [
        {
          title: 'Véhicules',
          items: ['Benne : pour matériaux et terre', 'Céréalier : pour céréales, oléagineux et engrais', 'Semi-remorque benne : pour gros volumes'],
        },
      ],
      prices: {
        title: 'Tarifs',
        rows: [{ label: 'Benne / céréalier', value: 'dès 2,1 €/km' }],
        note: 'Le prix dépend du volume, de la distance et du nombre de rotations.',
      },
      vehicles: ['tipper'],
      faq: [
        {
          q: 'Puis-je commander plusieurs véhicules à la fois ?',
          a: 'Oui, pour de gros volumes nous envoyons plusieurs véhicules au même lieu de chargement. Indiquez le volume dans la demande.',
        },
      ],
    },
    {
      slug: 'liquid',
      group: 'ukraine',
      meta: {
        title: 'Transport de liquides en citerne',
        description:
          'Liquides alimentaires et techniques, huile, eau, carburant : citernes de 20–40 m³ en Ukraine et vers l\'Europe. Citerne adaptée au produit.',
      },
      card: { icon: 'liquid', title: 'Liquides', text: 'Citernes 20–40 m³', price: 'dès 2,1 €/km' },
      h1: 'Transport de liquides',
      lead: 'Nous choisissons la citerne selon le type, les propriétés et le volume du liquide : alimentaire, chimique ou carburant. Chargements complets en Ukraine et vers l\'UE.',
      bullets: ['Citernes 20–40 m³', 'alimentaire, chimique, carburant', 'En Ukraine et vers l\'Europe'],
      priceFrom: 'dès 2,1 €/km',
      cargo: {
        title: 'Ce que nous transportons',
        items: ['Huile végétale', 'Lait et matières premières laitières', 'Mélasse', 'Eau potable et industrielle', 'Liquides techniques', 'Engrais liquides', 'Carburants et produits pétroliers', 'Bitume'],
      },
      sections: [
        {
          title: 'Types de citernes',
          items: ['Alimentaire : inox, pour l\'alimentaire', 'Chimique : pour liquides techniques et engrais', 'Carburant : pour produits pétroliers', 'Bitume : chauffée'],
        },
      ],
      prices: {
        title: 'Tarifs',
        rows: [{ label: 'Citerne', value: 'dès 2,1 €/km' }],
        note: 'Le prix dépend du type de citerne, du volume et du trajet.',
      },
      vehicles: ['tanker'],
      faq: [
        {
          q: 'Faut-il laver la citerne ?',
          a: 'Pour l\'alimentaire, la citerne doit être propre et préparée pour le produit. Nous convenons d\'avance des exigences de lavage.',
        },
      ],
    },

    // ——— International ———
    {
      slug: 'europe',
      group: 'international',
      meta: {
        title: 'Transport entre l\'Ukraine et l\'Europe',
        description:
          'Transport entre l\'Ukraine et la France, la Pologne, l\'Allemagne, la Tchéquie et d\'autres pays. Fourgon dès 1,2 €/km, semi-remorque dès 1,5 €/km.',
      },
      card: { icon: 'europe', title: 'Europe', text: 'Ukraine ↔ UE et trajets en Europe', price: 'dès 1,2 €/km' },
      h1: 'Transport de marchandises Ukraine – Europe',
      lead: 'Nous transportons de l\'Ukraine vers les pays de l\'UE et retour, ainsi qu\'entre pays européens. En véhicule dédié ou en groupage, quel que soit le poids.',
      bullets: ['Fourgon, semi-remorque, porte-engins, porte-voitures', 'Groupage de tout poids', 'CMR et dédouanement'],
      priceFrom: 'dès 1,2 €/km',
      intro: {
        title: 'Transport entre l\'Ukraine et l\'UE',
        paragraphs: [
          'Nous transportons fret commercial, effets personnels, engins et voitures de l\'Ukraine vers les pays européens et retour. Le véhicule dédié convient quand la date compte ; le groupage, quand le lot est petit et que vous voulez économiser.',
          'Nous nous chargeons des documents de frontière et du dédouanement par un déclarant en douane. Vous remettez la marchandise au lieu de chargement et le destinataire la reçoit à sa porte.',
        ],
      },
      cargo: {
        title: 'Ce que nous transportons',
        items: ['Fret commercial', 'Palettes et groupage', 'Équipements et machines', 'Effets personnels', 'Voitures', 'Charges hors gabarit'],
      },
      sections: [
        {
          title: 'Pays',
          text: 'France, Belgique, Allemagne, Autriche, Pologne, Tchéquie, Slovaquie, Hongrie, Slovénie, Croatie, Italie, Espagne, Pays-Bas, Lituanie, Lettonie, Estonie, Roumanie, Bulgarie et autres.',
        },
        {
          title: 'De porte à porte',
          items: ['Véhicule adapté à votre marchandise', 'Chargement à votre adresse', 'CMR et documents d\'accompagnement', 'Dédouanement par un déclarant en douane', 'Livraison jusqu\'à la porte du destinataire'],
        },
      ],
      prices: {
        title: 'Prix indicatifs',
        rows: [
          { label: 'Fourgon jusqu\'à 2 t', value: 'dès 1,2 €/km' },
          { label: 'Semi-remorque 22 t', value: 'dès 1,5 €/km' },
          { label: 'Palette jusqu\'à 300 kg (groupage)', value: 'dès 0,4 €/km' },
          { label: 'Ukraine – Pologne, semi-remorque', value: 'dès 1 000 €' },
          { label: 'Ukraine – Allemagne, semi-remorque', value: 'dès 2 000 €' },
        ],
        note: 'Les prix sont indicatifs : ils dépendent du volume, du trajet, de la saison et du fret de retour.',
      },
      vehicles: ['bus', 'fura', 'carrier', 'lowbed'],
      faq: [
        {
          q: 'Quels documents faut-il ?',
          a: 'Pour le fret commercial : facture, liste de colisage et documents de la marchandise ; nous établissons la CMR. Pour des effets personnels la liste est plus courte, le logisticien vous aide.',
        },
        {
          q: 'Combien de temps dure la livraison en Europe ?',
          a: 'Cela dépend du pays et de l\'attente à la frontière. Le logisticien vous donne le délai prévu pour votre trajet.',
        },
        {
          q: 'Transportez-vous aussi en Europe sans passer par l\'Ukraine ?',
          a: 'Oui, nous organisons aussi des transports entre pays de l\'UE.',
        },
      ],
    },
    {
      slug: 'china',
      group: 'international',
      meta: {
        title: 'Transport de Chine en Ukraine par mer et par air',
        description:
          'De Chine de porte à porte : mer dès 55 jours, air dès 14 jours. Groupage et conteneurs complets, dédouanement, livraison à la porte.',
      },
      card: { icon: 'china', title: 'Transport depuis la Chine', text: 'Mer et air, de porte à porte', price: 'sur demande' },
      h1: 'Transport depuis la Chine',
      lead: 'Nous enlevons la marchandise chez le fournisseur en Chine, l\'acheminons par mer ou par air via l\'Europe, la dédouanons et la livrons à votre entrepôt.',
      bullets: ['Tout poids', 'Mer dès 55 jours, air dès 14', 'Dédouanement et livraison à la porte'],
      priceFrom: 'sur demande',
      intro: {
        title: 'Import de Chine de porte à porte',
        paragraphs: [
          'La Chine est la principale source d\'approvisionnement des places de marché, magasins et fabricants. Nous organisons toute la chaîne : de l\'entrepôt du fournisseur en Chine au vôtre en Ukraine.',
          'Le choix dépend de l\'urgence et du budget. La mer est moins chère mais plus lente, l\'avion rapide mais plus cher. Nous calculons les deux options et vous disons laquelle convient à votre marchandise.',
        ],
      },
      cargo: {
        title: 'Ce qu\'on importe de Chine',
        items: ['Équipements et machines-outils', 'Électronique', 'Matériaux de construction', 'Accessoires et pièces auto', 'Meubles et quincaillerie', 'Électroménager', 'Marchandises pour places de marché en ligne'],
      },
      sections: [
        {
          title: 'Modes de transport',
          items: [
            'Mer : le moins cher, dès 55–60 jours via les ports européens (Gdańsk, Gdynia, Constanța), puis par route en Ukraine',
            'Air : dès 14 jours jusqu\'à Kyiv, pour les envois urgents et de valeur, plusieurs fois plus cher que la mer',
            'Conteneur complet (FCL) 20’ ou 40’ : vous payez le conteneur entier',
            'Conteneur de groupage (LCL) : votre marchandise voyage avec d\'autres, vous payez vos mètres cubes',
          ],
        },
        {
          title: 'Comment ça se passe',
          items: [
            'Vous indiquez poids, volume, type de marchandise, valeur de la facture et mode souhaité',
            'Nous convenons de l\'itinéraire, du délai et du prix',
            'Nous enlevons la marchandise chez le fournisseur, la contrôlons et la regroupons au besoin dans un entrepôt en Chine',
            'Nous expédions par mer ou par air',
            'Dédouanement en Ukraine : déclaration, codes douaniers, paiement des droits',
            'Nous livrons à votre entrepôt ou adresse, paiement complet avant le déchargement',
          ],
        },
      ],
      prices: {
        title: 'De quoi dépend le prix',
        rows: [
          { label: 'Poids et volume', value: 'kg ou m³' },
          { label: 'Mode de transport', value: 'mer / air' },
          { label: 'Type de marchandise et droits', value: 'selon le code douanier' },
          { label: 'Assurance et emballage', value: 'sur option' },
        ],
        note: 'Nous fixons le prix après avoir calculé l\'itinéraire pour votre marchandise.',
      },
      vehicles: ['fura', 'bus'],
      faq: [
        {
          q: 'Quel est l\'envoi minimum ?',
          a: 'Tout poids, en groupage. Pour de grandes quantités, le conteneur complet est plus avantageux.',
        },
        {
          q: 'Mer ou air ?',
          a: 'La mer convient aux achats planifiés et aux charges lourdes : bon marché, mais dès 55 jours. L\'avion, quand la marchandise est urgente, ou chère et légère.',
        },
        {
          q: 'Aidez-vous pour le dédouanement ?',
          a: 'Oui, la procédure passe par un déclarant en douane : déclaration, classement de la marchandise, calcul et paiement des droits.',
        },
        {
          q: 'Transportez-vous par rail ?',
          a: 'Non, nous ne proposons pas le rail. Uniquement mer, air et route.',
        },
      ],
    },
    {
      slug: 'sea',
      group: 'international',
      meta: {
        title: 'Transport maritime en conteneurs : FCL et LCL',
        description:
          'Transport maritime en conteneurs 20’ et 40’ et en groupage via les ports européens, livraison en Ukraine. Dédouanement de porte à porte.',
      },
      card: { icon: 'sea', title: 'Transport maritime', text: 'Conteneurs FCL et LCL', price: 'au m³' },
      h1: 'Transport maritime en conteneurs',
      lead: 'De gros lots par mer en conteneurs ou en groupage via les ports européens, puis par route jusqu\'à votre entrepôt.',
      bullets: ['Conteneurs 20’, 40’, 40’ HC', 'Groupage dès 1 m³', 'Du port à l\'entrepôt, de porte à porte'],
      cargo: {
        title: 'Ce qu\'on envoie par mer',
        items: ['Gros lots de marchandises', 'Matières premières', 'Équipements et machines-outils', 'Hors gabarit en conteneurs open top', 'Aliments en conteneurs frigorifiques'],
      },
      sections: [
        {
          title: 'FCL ou LCL',
          items: [
            'FCL (full container load) : le conteneur entier est à vous, avantageux dès 15–20 m³',
            'LCL (less than container load) : vous payez vos mètres cubes ou vos tonnes, le reste est occupé par d\'autres clients',
          ],
        },
        {
          title: 'Types de conteneurs',
          items: ['20’ : jusqu\'à ~28 t, ~33 m³', '40’ : jusqu\'à ~27 t, ~67 m³', '40’ High Cube : ~76 m³', 'Open Top pour le hors gabarit, conteneurs frigorifiques pour l\'alimentaire'],
        },
      ],
      vehicles: ['fura'],
      faq: [
        {
          q: 'Combien de temps dure le transport maritime ?',
          a: 'De Chine en Ukraine, dès 55–60 jours, livraison depuis le port européen comprise. Le délai exact dépend du port de chargement et des horaires des navires.',
        },
        {
          q: 'Quels ports utilisez-vous ?',
          a: 'Le plus souvent Gdańsk, Gdynia et Constanța, puis la marchandise part en Ukraine par la route.',
        },
      ],
    },
    {
      slug: 'air',
      group: 'international',
      meta: {
        title: 'Fret aérien vers l\'Ukraine',
        description:
          'Fret aérien via les aéroports européens, puis route vers l\'Ukraine. Dès 14 jours de Chine, pour envois urgents et de valeur. Prix au kg.',
      },
      card: { icon: 'air', title: 'Fret aérien', text: 'Envois urgents et de valeur', price: 'au kg' },
      h1: 'Fret aérien',
      lead: 'Quand il faut la marchandise vite. Par avion vers les aéroports européens, puis par route à la frontière, en douane et jusqu\'à votre porte.',
      bullets: ['Dès 14 jours de Chine', 'Prix au kilogramme', 'Dédouanement'],
      cargo: {
        title: 'Ce qu\'on envoie par avion',
        items: ['Électronique', 'Pièces détachées', 'Échantillons', 'Produits médicaux', 'Vêtements et accessoires', 'Pièces urgentes'],
      },
      sections: [
        {
          title: 'Quand choisir l\'avion',
          text: 'Le fret aérien coûte plusieurs fois plus cher que le maritime, mais il est bien plus rapide. Il convient aux envois légers, de valeur et urgents, quand un arrêt coûterait plus que le transport.',
        },
        {
          title: 'Comment se calcule le poids',
          text: 'On retient le plus élevé des deux poids : réel ou volumétrique (volume converti en kilogrammes). C\'est pourquoi des cartons légers mais grands coûtent plus cher.',
        },
      ],
      vehicles: ['bus'],
      faq: [
        {
          q: 'Que ne peut-on pas envoyer par avion ?',
          a: 'Les matières dangereuses, certaines batteries et certains liquides suivent des règles particulières ou sont refusés. Précisez la marchandise dans la demande.',
        },
      ],
    },
    {
      slug: 'poland',
      group: 'international',
      meta: {
        title: 'Transport Ukraine – Pologne et Pologne – Ukraine',
        description:
          'Transport vers et depuis la Pologne : Varsovie, Wrocław, Poznań, Gdańsk, Lublin. Semi-remorque dès 1 000 €, fourgon dès 400 €, groupage.',
      },
      card: { icon: 'flag', title: 'Pologne', text: 'Notre trajet le plus demandé', price: 'dès 400 €' },
      h1: 'Transport de marchandises Ukraine – Pologne',
      lead: 'Nous allons en Pologne et en revenons chaque semaine : fourgon, semi-remorque ou groupage. Varsovie, Wrocław, Poznań, Cracovie, Gdańsk, Lublin et d\'autres villes.',
      bullets: ['Fourgon dès 400 €, semi-remorque dès 1 000 €', 'Groupage de tout poids', 'CMR et douane'],
      priceFrom: 'dès 400 €',
      cargo: {
        title: 'Ce que nous transportons',
        items: ['Marchandise palettisée', 'Équipements', 'Meubles', 'Matériaux de construction', 'Effets personnels', 'Voitures et engins'],
      },
      sections: [
        {
          title: 'Villes',
          text: 'Varsovie, Cracovie, Wrocław, Poznań, Łódź, Gdańsk, Gdynia, Szczecin, Lublin, Rzeszów, Chełm, Katowice et toute autre adresse en Pologne.',
        },
        {
          title: 'Via les ports polonais',
          text: 'Gdańsk et Gdynia sont les principales portes d\'entrée des conteneurs maritimes de Chine. Nous enlevons le conteneur au port et amenons la marchandise par route en Ukraine.',
        },
      ],
      prices: {
        title: 'Prix indicatifs',
        rows: [
          { label: 'Fourgon jusqu\'à 2 t', value: 'dès 400 €' },
          { label: 'Semi-remorque 22 t', value: 'dès 1 000 €' },
          { label: 'Groupage', value: 'dès 0,4 €/km par palette' },
        ],
        note: 'Le prix dépend de la ville, du volume et du fret de retour.',
      },
      vehicles: ['bus', 'fura'],
      faq: [
        {
          q: 'Combien de temps dure la livraison en Pologne ?',
          a: 'Cela dépend de la ville et de l\'attente à la frontière. Le logisticien vous donne le délai prévu pour votre trajet.',
        },
      ],
    },
    {
      slug: 'customs',
      group: 'international',
      meta: {
        title: 'Dédouanement et entrepôt à la frontière polonaise',
        description: 'Dédouanement import et export, T1, EUR.1, TIR, stockage et transbordement à la frontière entre l\'Ukraine et la Pologne.',
      },
      card: { icon: 'docs', title: 'Douane et entrepôt', text: 'Dédouanement, stockage, transbordement', price: 'sur demande' },
      h1: 'Dédouanement et entrepôt à la frontière polonaise',
      lead: 'Avec nos partenaires à la frontière polonaise, nous réglons les documents et stockons la marchandise pour qu\'elle reparte sans retard.',
      bullets: ['Import, export, transit', 'T1, EUR.1, EX, TIR', 'Stockage, transbordement, consolidation'],
      sections: [
        {
          title: 'Dédouanement',
          items: [
            'Document T1 : établissement et suivi du transit',
            'Import : dédouanement à l\'entrée dans l\'UE',
            'Document EX : exportation de marchandises hors de l\'UE',
            'Certificat d\'origine EUR.1',
            'Déclaration de transit pour les marchandises hors UE (Chine, États-Unis, Corée du Sud et autres)',
            'Carnet TIR : établissement et suivi',
          ],
        },
        {
          title: 'Entrepôt et logistique',
          items: ['Stockage', 'Transbordement', 'Groupage et dégroupage des envois', 'Recherche de transport', 'Enlèvement dans les aéroports et les ports', 'Vente de marchandises en transit'],
        },
        {
          title: 'Documents et conseil',
          items: ['Accompagnement complet pour les documents de douane et de transport', 'Conseil en procédures douanières et commerce extérieur'],
        },
      ],
      vehicles: ['fura'],
      faq: [
        { q: 'Combien coûte le dédouanement ?', a: 'Cela dépend de la procédure et de la marchandise. Écrivez-nous ce que vous transportez et où, nous vous donnerons le prix.' },
        { q: 'Puis-je demander seulement la douane ou l\'entrepôt ?', a: 'Oui, le dédouanement et le stockage peuvent être commandés séparément, sans transport.' },
      ],
    },
    {
      slug: 'asia',
      group: 'international',
      meta: {
        title: 'Transport de marchandises d\'Asie en Ukraine',
        description: 'Marchandises d\'Asie : Chine, Turquie, Inde, Vietnam. Conteneurs maritimes et fret aérien, dédouanement compris.',
      },
      card: { icon: 'china', title: 'Asie', text: 'Chine, Turquie, Inde et autres', price: 'sur demande' },
      h1: 'Transport de marchandises d\'Asie en Ukraine',
      lead: 'Nous acheminons des marchandises des pays asiatiques par mer ou par air : de l\'enlèvement chez le fournisseur à votre entrepôt en Ukraine.',
      bullets: ['Chine, Turquie, Inde, Vietnam', 'Mer FCL/LCL ou air', 'Dédouanement par un déclarant en douane'],
      cargo: { title: 'Ce que nous transportons', items: ['Fret commercial', 'Palettes', 'Équipements', 'Conteneurs'] },
      sections: [{ title: 'Comment nous transportons', text: 'Par mer en conteneurs complets ou en groupage, par avion pour l\'urgent, puis par route en Ukraine.' }],
      vehicles: ['fura'],
      faq: [
        { q: 'Combien coûte un transport depuis l\'Asie ?', a: 'Nous calculons chaque envoi à part : selon le pays, le volume, le poids et le mode de transport.' },
        { q: 'Quels documents sont nécessaires ?', a: 'La facture et les documents de la marchandise ; le déclarant en douane s\'occupe du dédouanement.' },
      ],
    },
    {
      slug: 'usa',
      group: 'international',
      meta: {
        title: 'Transport de marchandises États-Unis – Ukraine',
        description: 'Marchandises des États-Unis vers l\'Ukraine et retour : conteneurs maritimes et fret aérien, dédouanement compris.',
      },
      card: { icon: 'air', title: 'États-Unis', text: 'Mer et air, dans les deux sens', price: 'sur demande' },
      h1: 'Transport de marchandises États-Unis – Ukraine',
      lead: 'Nous organisons le transport entre les États-Unis et l\'Ukraine par mer ou par air, de porte à porte.',
      bullets: ['Mer : conteneurs FCL et groupage LCL', 'Avion pour les envois urgents', 'Dédouanement par un déclarant en douane'],
      cargo: { title: 'Ce que nous transportons', items: ['Fret commercial', 'Palettes', 'Équipements', 'Conteneurs'] },
      sections: [{ title: 'Comment nous transportons', text: 'Par mer via les ports européens ou par avion, puis par route jusqu\'à votre adresse.' }],
      vehicles: ['fura'],
      faq: [
        { q: 'Combien coûte un transport depuis les États-Unis ?', a: 'Nous calculons chaque envoi à part : selon le volume, le poids, la ville et le mode de transport.' },
        { q: 'Quels documents sont nécessaires ?', a: 'La facture et les documents de la marchandise ; le déclarant en douane s\'occupe du dédouanement.' },
      ],
    },
    {
      slug: 'uae',
      group: 'international',
      meta: {
        title: 'Transport des Émirats vers l\'Ukraine et retour',
        description:
          'Transport Émirats – Ukraine : Dubaï, Charjah, Abou Dhabi. Conteneurs FCL et LCL via le port de Jebel Ali, urgent par avion, dédouanement.',
      },
      card: { icon: 'sea', title: 'Émirats', text: 'Dubaï, mer et air', price: 'sur demande' },
      h1: 'Transport de marchandises Émirats – Ukraine',
      lead: 'Nous enlevons la marchandise chez le fournisseur à Dubaï, Charjah ou Abou Dhabi, l\'acheminons par mer ou par air, la dédouanons et la livrons à votre entrepôt. Dans l\'autre sens aussi : d\'Ukraine aux Émirats.',
      bullets: ['Dubaï, Charjah, Abou Dhabi', 'Mer FCL/LCL ou air', 'Dédouanement et livraison à la porte'],
      priceFrom: 'sur demande',
      intro: {
        title: 'Import des Émirats clé en main',
        paragraphs: [
          'Les Émirats comptent parmi les plus grandes plateformes commerciales du monde. Des marchandises d\'Asie, du Moyen-Orient et d\'Afrique passent par Dubaï, avec des milliers de grossistes et des zones franches.',
          'Nous prenons en charge toute la chaîne : enlèvement chez le fournisseur, transport par mer ou par air, dédouanement et livraison en Ukraine. Nous calculons les deux options et vous disons laquelle convient.',
        ],
      },
      cargo: {
        title: 'Ce qu\'on importe des Émirats',
        items: ['Électronique et électroménager', 'Pièces auto et pneus', 'Équipements', 'Matériaux de construction', 'Marchandises pour places de marché en ligne', 'Aliments et boissons', 'Marchandises des zones franches'],
      },
      sections: [
        {
          title: 'Modes de transport',
          items: [
            'Mer : la solution principale pour les gros lots, conteneurs du port de Jebel Ali (Dubaï) via les ports européens, puis par route en Ukraine',
            'Conteneur complet (FCL) 20’ ou 40’ : vous payez le conteneur entier',
            'Groupage (LCL) : vous ne payez que vos mètres cubes',
            'Air : pour les envois urgents, de valeur et légers via les aéroports de Dubaï',
          ],
        },
        {
          title: 'Comment ça se passe',
          items: [
            'Vous indiquez poids, volume, type de marchandise, valeur de la facture et adresse du fournisseur',
            'Nous convenons de l\'itinéraire, du délai et du prix',
            'Nous enlevons la marchandise chez le fournisseur ou en zone franche et la préparons à l\'expédition',
            'Nous expédions par mer ou par air',
            'Dédouanement en Ukraine par un déclarant en douane : déclaration, codes douaniers, droits',
            'Nous livrons à votre entrepôt ou à votre adresse',
          ],
        },
      ],
      prices: {
        title: 'De quoi dépend le prix',
        rows: [
          { label: 'Poids et volume', value: 'kg ou m³' },
          { label: 'Mode de transport', value: 'mer / air' },
          { label: 'Type de marchandise et droits', value: 'selon le code douanier' },
          { label: 'Assurance et emballage', value: 'sur option' },
        ],
        note: 'Nous fixons le prix après avoir calculé l\'itinéraire pour votre marchandise.',
      },
      vehicles: ['fura', 'bus'],
      faq: [
        { q: 'Combien coûte un transport depuis les Émirats ?', a: 'Nous calculons chaque envoi à part : selon le poids, le volume, le mode de transport et les droits. Écrivez-nous ce que vous transportez et nous ferons le calcul.' },
        { q: 'Mer ou air ?', a: 'La mer convient aux lots gros et lourds : moins chère, mais plus lente. L\'avion, quand la marchandise est urgente, ou de valeur et légère.' },
        { q: 'Aidez-vous pour le dédouanement ?', a: 'Oui, la procédure passe par un déclarant en douane : déclaration, classement de la marchandise, calcul et paiement des droits.' },
        { q: 'Expédiez-vous aussi d\'Ukraine vers les Émirats ?', a: 'Oui, nous organisons aussi l\'autre sens par mer ou par air, avec dédouanement à l\'export.' },
        { q: 'Quels documents sont nécessaires ?', a: 'Facture, liste de colisage et documents de la marchandise. Nous préparons les autres documents de transport et de douane.' },
      ],
    },
    {
      slug: 'slovenia',
      group: 'international',
      meta: {
        title: 'Transport Ukraine – Slovénie',
        description: 'Transport vers et depuis la Slovénie : Ljubljana, Maribor, Koper. Véhicule dédié, groupage, fret via le port de Koper.',
      },
      card: { icon: 'flag', title: 'Slovénie', text: 'Ljubljana, Maribor, port de Koper', price: 'sur demande' },
      h1: 'Transport de marchandises Ukraine – Slovénie',
      lead: 'Nous avons une représentation en Slovénie et connaissons donc bien ce trajet. Nous transportons entre l\'Ukraine et la Slovénie, et par la Slovénie vers le reste de l\'Europe.',
      bullets: ['Ljubljana, Maribor, Celje, Koper', 'Véhicule dédié ou groupage', 'Fret via le port de Koper'],
      cargo: {
        title: 'Ce que nous transportons',
        items: ['Fret commercial', 'Palettes', 'Équipements', 'Effets personnels', 'Conteneurs maritimes depuis Koper'],
      },
      sections: [
        {
          title: 'Port de Koper',
          text: 'Koper est le port maritime slovène sur l\'Adriatique, par où passe une partie du fret d\'Asie vers l\'Europe centrale. Nous organisons le transport du port vers l\'Ukraine ou d\'autres pays de l\'UE.',
        },
        {
          title: 'Par la Slovénie',
          text: 'La Slovénie est un point pratique pour aller en Autriche, en Italie, en Croatie et dans les Balkans. Nous calculons l\'itinéraire pour votre adresse.',
        },
      ],
      vehicles: ['bus', 't5', 't10', 'fura', 'coupler', 'reefer', 'carrier', 'lowbed'],
      faq: [
        {
          q: 'Combien coûte un transport vers la Slovénie ?',
          a: 'Nous le calculons selon le trajet : il dépend du volume, de la ville et du mode (dédié ou groupage). À titre de repère, un semi-remorque en Europe coûte 1,5 €/km.',
        },
      ],
    },
  ],

  pricesPage: {
    meta: {
      title: 'Tarifs de transport au km en Ukraine et en Europe',
      description:
        'Tarifs indicatifs en Ukraine : fourgon dès 1,3 €/km, 5 t dès 1,7, 10 t dès 2,1, semi dès 1,5. Prix pour l\'Europe, manutention, déménagement.',
    },
    h1: 'Tarifs du transport de marchandises',
    lead: 'Des tarifs indicatifs pour prévoir votre budget. Le logisticien vous donne le prix exact après la demande et l\'inscrit dans l\'ordre de transport.',
    ukraineTitle: 'En Ukraine, véhicule dédié',
    ukraineRows: [
      { label: 'Fourgon jusqu\'à 2 t, jusqu\'à 20 m³', value: 'dès 1,3 €/km' },
      { label: 'Camion jusqu\'à 5 t', value: 'dès 1,7 €/km' },
      { label: 'Camion jusqu\'à 10 t', value: 'dès 2,1 €/km' },
      { label: 'Semi-remorque jusqu\'à 22 t', value: 'dès 1,5 €/km' },
      { label: 'Tandem jusqu\'à 120 m³', value: 'dès 1,7 €/km' },
      { label: 'Semi-remorque frigorifique 22 t', value: 'dès 1,7 €/km' },
      { label: 'Benne / céréalier', value: 'dès 2,1 €/km' },
      { label: 'Citerne', value: 'dès 2,1 €/km' },
      { label: 'Porte-voitures', value: 'dès 0,9 €/km' },
      { label: 'Camion-grue', value: 'dès 2,1 €/km' },
      { label: 'Porte-engins (hors gabarit)', value: 'dès 2,1 €/km' },
      { label: 'Grue mobile', value: 'sur demande' },
    ],
    extraTitle: 'Déménagement et services complémentaires',
    extraRows: [
      { label: 'Déménagement, véhicule dédié 15–20 m³', value: 'dès 1,3 €/km' },
      { label: 'Groupage en Ukraine', value: 'dès 0,4 €/km' },
      { label: 'Manutentionnaire', value: 'dès 6 €/h', note: '2 heures minimum' },
    ],
    europeTitle: 'Europe',
    europeRows: [
      { label: 'Fourgon jusqu\'à 2 t', value: 'dès 1,2 €/km' },
      { label: 'Semi-remorque 22 t', value: 'dès 1,5 €/km' },
      { label: 'Palette jusqu\'à 300 kg (groupage)', value: 'dès 0,4 €/km' },
      { label: 'Ukraine – Pologne, semi-remorque', value: 'dès 1 000 €' },
      { label: 'Ukraine – Allemagne, semi-remorque', value: 'dès 2 000 €' },
    ],
    note: 'Les prix sont indicatifs et peuvent changer. Le montant final dépend de la marchandise, du trajet et de la date.',
    factorsTitle: 'Ce qui influe sur le prix',
    factors: [
      'Distance et type de véhicule',
      'Poids, volume et particularités de la marchandise',
      'Nombre de points de chargement et de déchargement',
      'Manutentionnaires, hayon, attente',
      'Véhicules libres dans la région et frets de retour',
      'Urgence',
    ],
    faq: [
      {
        q: 'Pourquoi les prix sont-ils indiqués avec « dès » ?',
        a: 'Le tarif « dès » est le minimum pour un véhicule dédié sur un trajet demandé. Sans fret de retour, avec plusieurs arrêts ou des manutentionnaires, c\'est plus cher.',
      },
      {
        q: 'Le prix peut-il changer après l\'accord ?',
        a: 'Non, si les données de la marchandise et l\'itinéraire restent les mêmes : nous inscrivons le prix dans l\'ordre de transport.',
      },
    ],
  },

  contactsPage: {
    meta: {
      title: 'Contact : téléphone, Viber, Telegram, WhatsApp',
      description: 'Téléphone, Viber, Telegram, WhatsApp et e-mail de GR Logistics. Kyiv, Ukraine, et Slovénie.',
    },
    h1: 'Contact',
    lead: 'Appelez ou écrivez-nous sur votre messagerie préférée. Pour un devis, indiquez le trajet, le poids et le volume de la marchandise.',
    aboutTitle: 'À propos',
    about: [
      'GR Logistics organise le transport de marchandises en Ukraine et à l\'étranger : par route, par mer et par air. Nous choisissons le véhicule selon la marchandise : du fourgon au semi-remorque, porte-engins, porte-voitures ou camion-grue. Nous nous chargeons aussi du dédouanement en Ukraine et en Europe.',
      'Nous sommes présents en Ukraine, en Pologne et en Slovénie. Nous travaillons avec des entreprises et des particuliers.',
    ],
    hours: 'Les demandes du site nous arrivent aussitôt sur Telegram',
  },

  thanksPage: {
    meta: { title: 'Merci pour votre demande', description: 'Demande reçue.' },
    h1: 'Merci, nous avons bien reçu votre demande',
    lead: 'Le logisticien vous appellera, précisera les détails et annoncera le prix. Si c\'est urgent, appelez ou écrivez.',
    next: 'Et maintenant',
  },
}
