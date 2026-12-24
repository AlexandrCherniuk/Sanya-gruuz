// Версия сайта: suomi. Та же структура и факты, что в ua.ts, цены в EUR те же, что в sl.ts.
// Перевод сделан Claude, носитель языка его пока не читал. Ставки ориентировочные, Александр их поправит.
import type { LangContent } from './types'

export const fi: LangContent = {
  ui: {
    skip: 'Tarjouspyyntölomakkeeseen',
    menu: 'Valikko',
    nav: { services: 'Palvelut', ukraine: 'Ukrainassa', international: 'Kansainvälisesti', prices: 'Hinnat', contacts: 'Yhteystiedot' },
    menuGroups: { special: 'Erikoiskalusto', cargo: 'Tavarat ja tehtävät', europe: 'Eurooppa', overseas: 'Aasia ja USA' },
    cta: 'Pyydä hinta',
    ctaShort: 'Tarjous',
    call: 'Soita',
    write: 'Kirjoita',
    breadcrumbHome: 'Etusivu',
    city: 'Kiova',
    location: 'Ukraina · Puola · Slovenia',
    from: 'alk.',
    more: 'Lisää',
    allServices: 'Kaikki palvelut',
    perKm: '€/km',
    orderVehicle: 'Lähetä pyyntö',
    footerAbout:
      'Tavarankuljetukset Ukrainassa ja ulkomaille: pakettiautosta puoliperävaunuun, erikoiskuljetukset, autonkuljetusautot, nosturit. Meri- ja lentorahti Aasiasta ja USA:sta.',
    footerNote: 'Sivuston hinnat ovat suuntaa antavia. Tarkan hinnan logistikkomme kertoo pyynnön jälkeen, ja se kirjataan kuljetustilaukseen.',
    rights: 'Kaikki oikeudet pidätetään.',
    notFound: {
      title: 'Sivua ei löytynyt',
      text: 'Se on ehkä siirretty. Aloita etusivulta tai lähetä kuljetuspyyntö saman tien.',
    },
    routesHead: { route: 'Reitti', km: 'Etäisyys', bus: 'Pakettiauto enintään 2 t', fura: 'Puoliperävaunu 22 t' },
    langSwitch: 'Sivuston kieli',
    langNote: 'Yhteyshenkilömme puhuvat englantia, espanjaa, ukrainaa ja venäjää.',
    prev: 'Takaisin',
    next: 'Seuraava',
    theme: 'Tumma teema',
    units: { km: 'km', uah: '€' },
  },

  blocks: {
    truck: 'Pane kuorma-auto liikkeelle',
    trustStrip: [
      { title: 'Pakettiautosta lavettiin', text: 'Ajoneuvo painon ja tilavuuden mukaan' },
      { title: 'Ukraina, Eurooppa, Aasia, USA', text: 'Maantie, meri, ilma' },
      { title: 'Hinta tilauksessa', text: 'Sovittu ennen lastausta' },
      { title: 'Yksi logistikko', text: 'Pyynnöstä purkuun' },
    ],
    transport: {
      eyebrow: 'Kalusto',
      title: 'Oikea ajoneuvo tavarallesi',
      sub: 'Kuormatilojen tyypilliset mitat. Jokaiseen tehtävään valitsemme ajoneuvon, jonka kantavuus, tilavuus ja lastaustapa sopivat.',
    },
    steps: {
      eyebrow: 'Näin toimimme',
      title: 'Neljä vaihetta toimitukseen',
      sub: 'Yksi logistikko hoitaa kuljetuksesi ensimmäisestä puhelusta purkuun.',
      items: [
        { title: 'Pyyntö', text: 'Täytä lomake, soita tai kirjoita: mistä, minne ja mitä kuljetetaan.' },
        { title: 'Tarjous ja tilaus', text: 'Logistikko valitsee ajoneuvon ja reitin ja kertoo hinnan. Ehdot kirjaamme kuljetustilaukseen.' },
        { title: 'Lastaus', text: 'Ajoneuvo saapuu lastaukseen sovittuun aikaan. Kuljettaja huolehtii, että tavara on sidottu kunnolla.' },
        { title: 'Toimitus', text: 'Kerromme säännöllisesti, missä tavarasi on. Olemme aina tavoitettavissa, jotta ylivoimaiset esteet ja kaikki ongelmat ratkeavat nopeasti.' },
      ],
      note: 'Koko summa maksetaan ennen purkamisen alkua. Yhteyshenkilö voi pyytää ennakkomaksua ajoneuvon varaamisesta.',
    },
    why: {
      eyebrow: 'Miksi me',
      title: 'Tavarasi hallinnassa',
      sub: 'Ei tyhjiä lupauksia: tätä teemme käytännössä, jotta kuljetus sujuu.',
      items: [
        { icon: 'check', title: 'Ratkaisemme kaikki ongelmat', text: 'Kokemuksemme ansiosta ratkaisemme useimmat matkan varrella tulevat tilanteet: asiakirjat, luvat, odotukset rajalla ja tullissa.' },
        { icon: 'contract', title: 'Hinta ei muutu matkalla', text: 'Reitti, aikataulu ja hinta ovat tilauksessa jo ennen lastausta.' },
        { icon: 'chat', title: 'Logistikko aina tavoitettavissa', text: 'Puhelin, Viber, Telegram, WhatsApp. Kerromme, missä ajoneuvo on ja milloin se saapuu.' },
        { icon: 'clock', title: 'Ajoneuvo heti', text: '95 prosentissa kappaletavarakuljetuksista ajoneuvo on lastauspaikalla 2 tunnin kuluessa. Logistikolle voi soittaa milloin vain: palvelemme vuorokauden ympäri.' },
        { icon: 'shield', title: 'Tavaran vakuutus', text: 'Vakuutamme tavaran vaurioiden varalta luotettavien kumppanien kautta, korvaus enintään 1 000 000 €.' },
        { icon: 'docs', title: 'Kansainvälisen kuljetuksen asiakirjat', text: 'CMR, saateasiakirjat ja tulliselvitys huolitsijan kautta kansainvälisillä reiteillä.' },
      ],
    },
    routes: {
      eyebrow: 'Suuntaa antavat hinnat',
      title: 'Suosittuja reittejä Kiovasta',
      sub: 'Laskettu oman ajoneuvon alimmalla hinnalla. Kappaletavarana hinta on edullisempi.',
      note: 'Suuntaa antava laskelma alimmalla hinnalla. Hintaan vaikuttavat paino, tilavuus, lastaus ja reitin kysyntä. Tarkan summan kertoo logistikko.',
      list: [
        { from: 'Kiova', to: 'Lviv', km: 540 },
        { from: 'Kiova', to: 'Odesa', km: 475 },
        { from: 'Kiova', to: 'Dnipro', km: 480 },
        { from: 'Kiova', to: 'Harkova', km: 480 },
        { from: 'Kiova', to: 'Vinnytsja', km: 270 },
        { from: 'Kiova', to: 'Rivne', km: 330 },
        { from: 'Kiova', to: 'Tšernivtsi', km: 530 },
        { from: 'Kiova', to: 'Užhorod', km: 790 },
      ],
    },
    faq: { eyebrow: 'Kysymykset', title: 'Usein kysyttyä' },
    clients: {
      eyebrow: 'Kenelle kuljetamme',
      title: 'He uskovat tavaransa meidän hoitoomme',
      sub: 'Kuljetamme suuryrityksille, pienille yrityksille ja yksityishenkilöille. Jokaiselle tavaralle löydämme oikean ajoneuvon ja parhaan reitin.',
      logosTitle: 'Asiakkaidemme joukossa',
      items: [
        { icon: 'business', title: 'Pienet ja keskisuuret yritykset', text: 'Säännölliset toimitukset, lavatavara, jakelu asiakkaille koko Ukrainassa.' },
        { icon: 'store', title: 'Yrittäjät ja verkkokaupat', text: 'Lähetykset Aasiasta, USA:sta ja Euroopasta, toimitus varastoon tai suoraan ostajalle.' },
        { icon: 'factory', title: 'Valmistajat', text: 'Raaka-aineet tehtaalle, valmiit tuotteet jakelijalle, laitteet.' },
        { icon: 'build', title: 'Rakennusyritykset', text: 'Rakennustarvikkeet, koneet lavetilla, nosturiauto ja ajoneuvonosturi työmaalle.' },
        { icon: 'agro', title: 'Maatalous', text: 'Maatalouskoneet, vilja, lannoitteet, irtotavara kippiautolla.' },
        { icon: 'home', title: 'Yksityishenkilöt', text: 'Muutot, huonekalut ja kodinkoneet, autot Euroopasta.' },
      ],
    },
    cta: {
      title: 'Laskemme tavarasi kuljetuksen',
      text: 'Jätä puhelinnumero ja reitti. Logistikko soittaa, valitsee ajoneuvon ja kertoo hinnan.',
      button: 'Pyydä hinta',
      or: 'tai kirjoita meille',
      orMobile: 'Kirjoita meille:',
    },
    related: 'Muita palveluja',
    cargoTitle: 'Mitä kuljetamme',
    pricesTitle: 'Hinnat',
  },

  home: {
    meta: {
      title: 'Tavarankuljetukset Suomi – Ukraina ja Eurooppa | GR Logistics',
      description:
        'Tavarankuljetukset Suomen, Euroopan ja Ukrainan välillä ja koko Ukrainassa: pakettiauto, rekka, erikoiskuljetus. Meri- ja lentorahti.',
    },
    eyebrow: 'Maantie · Ilma · Meri',
    h1: 'Tavarankuljetukset',
    h1Accent: 'Ukrainassa ja ulkomaille',
    lead: 'Löydämme tavarallesi ajoneuvon ja lähetämme sen lastauspaikalle 2 tunnin kuluessa, missä se sitten onkin. Ajamme koko Ukrainassa ja Euroopassa, tuomme meritse ja lentäen Aasiasta ja USA:sta ja hoidamme tulliselvityksen.',
    bullets: ['Euroopassa pakettiauto alk. 1,2 €/km, puoliperävaunu alk. 1,5 €/km', 'Oma ajoneuvo tai kappaletavara sinun suuntaasi', 'Logistikko tavoitettavissa vuorokauden ympäri', 'Ehdot kirjattuna tilaukseen'],
    faq: [
      {
        q: 'Mistä saan tietää kuljetuksen hinnan?',
        a: 'Täytä lomake tai soita. Logistikko tarkistaa reitin, painon ja tilavuuden, valitsee ajoneuvon ja kertoo hinnan. Kun olet hyväksynyt sen, allekirjoitamme kuljetustilauksen ja varaamme ajoneuvon päivällesi.',
      },
      {
        q: 'Mistä hinta muodostuu?',
        a: 'Perustana ovat etäisyys ja ajoneuvon tyyppi. Lisäksi vaikuttavat paino ja tilavuus, tavaran erityispiirteet (särkyvä, ylimittainen), lastauspaikkojen määrä, kantajat ja reitin kysyntä: matka ilman paluukuormaa maksaa enemmän.',
      },
      {
        q: 'Miten kuljetan edullisemmin?',
        a: 'Jos tavara vie vain osan ajoneuvosta, kappaletavarakuljetus kannattaa: maksat vain omasta tilastasi. Vastineeksi sinun on sopeuduttava pääkuljetuksen päivämäärään.',
      },
      {
        q: 'Kuka vastaa tavarasta matkalla?',
        a: 'Tilauksen mukaan vastuu on kuljetusyrityksellä. Lastauksessa kuljettaja tarkistaa kunnon ja sidonnan. Kansainvälisillä matkoilla on CMR-vakuutus, laajemman vakuutuksen saa pyynnöstä.',
      },
      {
        q: 'Miten maksan?',
        a: 'Maksutapa on kuljetustilauksessa. Koko summa maksetaan ennen purkamisen alkua. Yhteyshenkilö voi pyytää ennakkomaksua ajoneuvon varaamisesta.',
      },
      {
        q: 'Voinko tilata myös kantajat?',
        a: 'Kyllä. Järjestämme ihmiset lastaukseen ja purkuun, ja muutossa myös huonekalujen purkamiseen ja pakkaamiseen.',
      },
      {
        q: 'Voinko matkustaa tavaran mukana?',
        a: 'Kyllä, pakettiautoissa ja kuorma-autoissa on yleensä paikka matkustajalle. Mainitse siitä pyynnössä, niin valitsemme sopivan ajoneuvon.',
      },
      {
        q: 'Kuljetatteko myös Ukrainan ulkopuolella?',
        a: 'Kyllä. Ajamme Ukrainasta Euroopan maihin ja takaisin, Euroopan sisällä sekä tuomme tavaraa Aasiasta ja USA:sta meritse ja lentäen.',
      },
    ],
  },

  vehicles: [
    {
      id: 'bus',
      name: 'Pakettiauto',
      use: 'Muutot, huonekalut, kodinkoneet, pienet erät',
      specs: [
        { label: 'Kantavuus', value: '1–2 t' },
        { label: 'Tilavuus', value: 'enintään 20 m³' },
        { label: 'Kuormatila, P×L×K', value: 'enintään 4,8×2,2×2,2 m' },
        { label: 'Lavat', value: 'enintään 8–10' },
      ],
      price: 'alk. 1,3 €/km',
    },
    {
      id: 't5',
      name: 'Kuorma-auto 5 t',
      use: 'Yritystavara, lavat, toimistomuutot',
      specs: [
        { label: 'Kantavuus', value: 'enintään 5 t' },
        { label: 'Tilavuus', value: 'enintään 36–45 m³' },
        { label: 'Kuormatila, P×L×K', value: 'enintään 7,2×2,45×2,5 m' },
        { label: 'Lavat', value: 'enintään 15–18' },
      ],
      price: 'alk. 1,7 €/km',
    },
    {
      id: 't10',
      name: 'Kuorma-auto 10 t',
      use: 'Rakennustarvikkeet, laitteet, suuremmat erät',
      specs: [
        { label: 'Kantavuus', value: 'enintään 10 t' },
        { label: 'Tilavuus', value: 'enintään 50 m³' },
        { label: 'Kuormatila, P×L×K', value: 'enintään 9×2,45×2,7 m' },
        { label: 'Lavat', value: 'enintään 22' },
      ],
      price: 'alk. 2,1 €/km',
    },
    {
      id: 'fura',
      name: 'Puoliperävaunu (pressu)',
      use: 'Täydet kuormat Ukrainassa ja Eurooppaan',
      specs: [
        { label: 'Kantavuus', value: 'enintään 22 t' },
        { label: 'Tilavuus', value: '86–92 m³' },
        { label: 'Kuormatila, P×L×K', value: '13,6×2,45×2,7 m' },
        { label: 'Lavat', value: 'enintään 33–34' },
      ],
      price: 'alk. 1,5 €/km',
    },
    {
      id: 'coupler',
      name: 'Kuorma-auto ja perävaunu (tandem)',
      use: 'Kevyt ja tilaa vievä tavara, kun kuutiot ratkaisevat',
      specs: [
        { label: 'Kantavuus', value: 'enintään 22 t' },
        { label: 'Tilavuus', value: '110–120 m³' },
        { label: 'Kuormatila', value: '2 × 7,7 m' },
        { label: 'Lavat', value: 'enintään 36–38' },
      ],
      price: 'alk. 1,7 €/km',
    },
    {
      id: 'carrier',
      name: 'Autonkuljetusauto',
      use: 'Uudet ja käytetyt autot, useita kerralla',
      specs: [
        { label: 'Kapasiteetti', value: 'enintään 8 henkilöautoa' },
        { label: 'Vaihtoehdot', value: 'hinausauto, avoin, katettu' },
        { label: 'Lisäksi', value: 'moottoripyörät, kolariautot' },
      ],
      price: 'alk. 0,9 €/km',
    },
    {
      id: 'lowbed',
      name: 'Lavetti',
      use: 'Rakennus- ja maatalouskoneet, ylimittainen tavara',
      specs: [
        { label: 'Kantavuus', value: 'enintään 400 t' },
        { label: 'Lava', value: 'matala, jatkettava' },
        { label: 'Luvat', value: 'hankimme reitille' },
      ],
      price: 'alk. 2,1 €/km',
    },
    {
      id: 'manipulator',
      name: 'Nosturiauto',
      use: 'Lastaus ilman erillistä nosturia: elementit, kioskit, laitteet',
      specs: [
        { label: 'Lava', value: '6–8 m' },
        { label: 'Nosturi', value: '3–7 t' },
        { label: 'Kuljetus', value: 'enintään 10 t' },
      ],
      price: 'alk. 2,1 €/km',
    },
    {
      id: 'reefer',
      name: 'Kylmäauto',
      use: 'Elintarvikkeet, lääkkeet, kukat oikeassa lämpötilassa',
      specs: [
        { label: 'Kantavuus', value: '1,5–22 t' },
        { label: 'Lämpötila', value: '−20…+20 °C' },
        { label: 'Lavat', value: 'enintään 33' },
      ],
      price: 'alk. 1,7 €/km',
    },
    {
      id: 'tipper',
      name: 'Kippiauto / viljankuljetusauto',
      use: 'Hiekka, sora, maa-aines, vilja, lannoitteet',
      specs: [
        { label: 'Tilavuus', value: '20–60 m³' },
        { label: 'Kantavuus', value: 'enintään 25–40 t' },
        { label: 'Purku', value: 'kippaamalla' },
      ],
      price: 'alk. 2,1 €/km',
    },
    {
      id: 'tanker',
      name: 'Säiliöauto',
      use: 'Elintarvikenesteet ja tekniset nesteet, öljy, polttoaine',
      specs: [
        { label: 'Tilavuus', value: '20–40 m³' },
        { label: 'Tyypit', value: 'elintarvike, kemikaali, polttoaine' },
      ],
      price: 'alk. 2,1 €/km',
    },
    {
      id: 'crane',
      name: 'Ajoneuvonosturi',
      use: 'Raskaiden taakkojen nosto ja asennus paikalleen',
      specs: [
        { label: 'Nosturin nostokyky', value: '25–50 t' },
        { label: 'Laskutus', value: 'tuntihinta, vähimmäisaika' },
      ],
      price: 'pyynnöstä',
    },
  ],

  hubs: [
    {
      slug: 'ukraine',
      meta: {
        title: 'Tavarankuljetukset Ukrainassa',
        description:
          'Kuljetukset Ukrainan kaupunkien välillä: pakettiauto enintään 2 t, kuorma-auto 5–10 t, puoliperävaunu 22 t, ylimittaiset. Alk. 1,3 €/km.',
      },
      h1: 'Tavarankuljetukset Ukrainassa',
      lead: 'Kuljetamme Ukrainan kaikkien kaupunkien ja kylien välillä: muutamasta laatikosta kappaletavarana täyteen puoliperävaunuun tai ylimittaiseen tavaraan lavetilla.',
      bullets: ['Pakettiauto, kuorma-auto 5–10 t, puoliperävaunu 22 t', 'Oma ajoneuvo tai kappaletavara', 'Kantajat tarvittaessa'],
      sections: [
        {
          title: 'Mitä teemme',
          items: [
            'Kuljetukset kaupunkien välillä: Kiova, Lviv, Odesa, Dnipro, Harkova, Vinnytsja, Užhorod ja kaikki muut paikkakunnat',
            'Asuntojen ja toimistojen muutot avaimet käteen',
            'Yritystavara: lavat, laitteet, rakennustarvikkeet',
            'Kappaletavara pienille erille',
            'Ylimittainen tavara, koneet, autonkuljetusautot, nosturiautot, ajoneuvonosturit',
            'Kylmäautot, kippi- ja viljankuljetusautot, säiliöautot',
          ],
        },
        {
          title: 'Näin laskemme hinnan',
          text: 'Hinta riippuu ajoneuvon tyypistä ja etäisyydestä. Summaan vaikuttavat myös paino ja tilavuus, lastauspaikkojen määrä, kantajien tarve ja reitin kysyntä. Sivuston alkaen-hinnat ovat suuntaa antavia, tarkan hinnan logistikko kertoo pyynnön jälkeen.',
        },
      ],
      faq: [
        {
          q: 'Paljonko kuljetus Ukrainassa maksaa?',
          a: 'Oma pakettiauto, enintään 2 t, maksaa alk. 1,3 €/km, 5 t:n kuorma-auto alk. 1,7, 10 t:n alk. 2,1 ja 22 t:n puoliperävaunu alk. 1,5 €/km. Tarkka hinta riippuu tavarasta ja reitistä.',
        },
        {
          q: 'Kuinka nopeasti ajoneuvo voi tulla?',
          a: 'Se riippuu alueen vapaista ajoneuvoista. Usein löydämme ajoneuvon samalle tai seuraavalle päivälle; tietylle päivälle kannattaa varata ennakkoon.',
        },
        {
          q: 'Ajatteko myös pieniin kaupunkeihin ja kyliin?',
          a: 'Kyllä, lastaus- ja purkuosoite voi olla missä tahansa, paitsi aktiivisten taistelujen alueella.',
        },
        {
          q: 'Voiko saattaja matkustaa tavaran mukana?',
          a: 'Kyllä, pakettiautoissa ja kuorma-autoissa on yleensä paikka saattajalle. Mainitse siitä pyynnössä.',
        },
      ],
    },
    {
      slug: 'international',
      meta: {
        title: 'Kansainväliset kuljetukset: Ukraina – Eurooppa, Aasia, USA',
        description:
          'Kuljetukset Suomesta ja Euroopasta Ukrainaan ja takaisin, ajot Euroopassa, tuonti Aasiasta ja USA:sta meritse ja lentäen. Kappaletavara, kontit.',
      },
      h1: 'Kansainväliset tavarankuljetukset',
      lead: 'Kuljetamme tavaraa Ukrainasta Eurooppaan ja takaisin, Euroopan sisällä, ja järjestämme tavaroiden toimituksen Aasiasta ja USA:sta meritse tai lentäen.',
      bullets: ['Ukraina ↔ Eurooppa, ajot EU:n sisällä', 'Tuonti Aasiasta ja USA:sta: meri, ilma', 'Asiakirjat ja tulliselvitys'],
      sections: [
        {
          title: 'Maat',
          text: 'Suomi, Ruotsi, Norja, Viro, Puola, Saksa, Tšekki, Slovakia, Unkari, Romania, Bulgaria, Itävalta, Slovenia, Kroatia, Italia, Ranska, Espanja, Alankomaat, Belgia, Baltian maat ja muut. Jokaiselle reitille valitsemme ajoneuvon ja kuljetustavan.',
        },
        {
          title: 'Ovelta ovelle',
          items: [
            'Ajoneuvo tavaran painon, tilavuuden ja tyypin mukaan',
            'Lastaus lähettäjän osoitteessa',
            'CMR ja saateasiakirjat, tulliselvitys huolitsijan kautta',
            'Toimitus vastaanottajan ovelle asti',
          ],
        },
      ],
      faq: [
        {
          q: 'Miten kansainvälisen kuljetuksen hinta lasketaan?',
          a: 'Maanteitse kilometriä kohti tai kiinteä hinta reitille: pakettiauto enintään 2 t noin 1,2 €/km, puoliperävaunu 22 t 1,5 €/km, lava kappaletavarana alk. 0,4 €/km. Meritse ja lentäen kuutiometriä tai kiloa kohti.',
        },
        {
          q: 'Kuka hoitaa tullin?',
          a: 'Tulliselvityksen hoitaa kumppanimme, huolitsija. Sinulta tarvitsemme laskun, pakkausluettelon ja muut tavaran asiakirjat.',
        },
        {
          q: 'Voinko lähettää pienen erän?',
          a: 'Kyllä, minkä painoisena tahansa kappaletavarana. Kiinasta yhteiskontissa tai lentäen.',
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
        title: 'Pakettiauto enintään 2 t Ukrainassa alk. 1,3 €/km',
        description:
          'Pakettiauto enintään 2 t ja 20 m³ muuttoon, huonekaluille ja pienille erille. Oma ajoneuvo tai kappaletavara, voit matkustaa mukana, kantajat.',
      },
      card: { icon: 'bus', title: 'Pakettiauto enintään 2 t', text: 'Muutot, huonekalut, kodinkoneet, pienet erät', price: 'alk. 1,3 €/km' },
      h1: 'Kuljetus pakettiautolla, enintään 2 tonnia',
      lead: 'Pakettiauto Sprinter, Crafter tai Master: tilava, nopea ja edullinen pienille kuormille koko Ukrainassa.',
      bullets: ['Enintään 2 t ja 20 m³', 'Voit matkustaa mukana', 'Kantajat tarvittaessa'],
      priceFrom: 'alk. 1,3 €/km',
      intro: {
        title: 'Pakettiauto pienille kuormille',
        paragraphs: [
          'Enintään 2 tonnin tavaralle pakettiauto on tavallisin valinta. Se on nopea tiellä, pääsee helposti pihoihin ja rappukäytävän eteen, ja 20 m³ riittää asunnon muuttoon tai kaupan tavaraerälle.',
          'Ajoneuvo tulee osoitteeseesi, kuljettaja sitoo tavaran liinoilla ja ajaa suoraan perille ilman uudelleenlastausta. Tarvittaessa saattaja matkustaa ohjaamossa ja kantajat tulevat lastaukseen.',
        ],
      },
      cargo: {
        title: 'Mitä kuljetamme pakettiautolla',
        items: ['Tavarat ja huonekalut muutossa', 'Kodinkoneet', 'Laatikot, paketit', 'Tavarat 1–8 lavalla', 'Varaosat', 'Kaupan tai toimiston kalusteet'],
      },
      sections: [
        {
          title: 'Milloin pakettiauto riittää',
          text: 'Pakettiauto sopii yksiöön tai kaksioon, pieneen toimistoon tai enintään 2 tonnin erään. Jos tavara vie alle puolet tilasta, ehdotamme kappaletavarakuljetusta, joka on edullisempi.',
        },
        {
          title: 'Mitä hintaan sisältyy',
          items: ['Ajo osoitteeseesi', 'Liinat tavaran sidontaan', 'Paikka saattajalle', 'Lisälastauspaikka sopimuksen mukaan'],
        },
      ],
      prices: {
        title: 'Pakettiauton hinnat',
        rows: [
          { label: 'Oma pakettiauto enintään 2 t', value: 'alk. 1,3 €/km' },
          { label: 'Tavarat ja huonekalut (muutto)', value: 'alk. 1,3 €/km' },
          { label: 'Kappaletavara', value: 'alk. 0,4 €/km' },
          { label: 'Kantaja', value: 'alk. 6 €/h', note: 'vähintään 2 tuntia' },
        ],
        note: 'Hinnat ovat suuntaa antavia. Tarkan hinnan logistikko kertoo pyynnön jälkeen.',
      },
      vehicles: ['bus', 't5'],
      faq: [
        {
          q: 'Kuinka paljon pakettiautoon mahtuu?',
          a: 'Enintään 20 m³:n kuormatila vastaa suunnilleen yksiön sisältöä: kaappi, sohva, sänky, jääkaappi, pesukone ja 15–20 laatikkoa.',
        },
        {
          q: 'Voinko matkustaa tavaran mukana?',
          a: 'Kyllä, ohjaamossa on yleensä yksi tai kaksi matkustajan paikkaa. Mainitse siitä pyynnössä.',
        },
        {
          q: 'Auttaako kuljettaja lastauksessa?',
          a: 'Kuljettaja sitoo tavaran kuormatilaan. Kantamiseen kannattaa tilata kantajat: järjestämme heidät sekä lastaukseen että purkuun.',
        },
      ],
    },
    {
      slug: 'trucks',
      group: 'ukraine',
      meta: {
        title: 'Kuljetus kuorma-autolla 5 ja 10 t Ukrainassa alk. 1,7 €/km',
        description:
          '5 t:n ja 10 t:n kuorma-autot yritystavaralle, lavoille, laitteille ja rakennustarvikkeille. Pressu, lämpöeristetty kori, takalaitanostin. Alk. 1,7 €/km.',
      },
      card: { icon: 'truck', title: 'Kuorma-autot 5–10 t', text: 'Yritystavara, lavat, laitteet', price: 'alk. 1,7 €/km' },
      h1: 'Kuljetus kuorma-autolla, 5 ja 10 tonnia',
      lead: 'Keskikokoiset kuorma-autot yrityksille: tavaraerät, lavat, laitteet, rakennustarvikkeet. Korin valitsemme tavaran ja lastaustavan mukaan.',
      bullets: ['Enintään 10 t ja 50 m³', 'Pressu, eristetty kori, takalaitanostin', 'Lastaus ylhäältä, sivulta, takaa'],
      priceFrom: 'alk. 1,7 €/km',
      intro: {
        title: 'Kuorma-autot yrityksille',
        paragraphs: [
          '5 ja 10 tonnin kuorma-autot kattavat useimmat yrityksen tarpeet: varastojen täydennys, toimitukset asiakkaille, laitteiden ja rakennustarvikkeiden kuljetus. Hinnaltaan ja kooltaan ne ovat pakettiauton ja puoliperävaunun välissä.',
          'Korin valitsemme tavaran mukaan: pressu, jos lastataan sivulta tai ylhäältä, umpikori pölylle arille tavaroille, eristetty tai jäähdytetty kori elintarvikkeille, takalaitanostin, jos paikalla ei ole trukkia.',
        ],
      },
      cargo: {
        title: 'Mitä kuljetamme',
        items: ['Tavarat lavoilla', 'Rakennustarvikkeet', 'Laitteet ja työstökoneet', 'Generaattorit', 'Kaapeli ja metallituotteet', 'Huonekalut ja kodinkoneet suurempina määrinä', 'Tavarat laatikoissa, säkeissä, suursäkeissä', 'Maataloustuotteet'],
      },
      sections: [
        {
          title: 'Korityypit',
          items: ['Pressu: monikäyttöinen, avautuu kokonaan', 'Metallinen umpikori', 'Eristetty ja jäähdytetty kori elintarvikkeille', 'Takalaitanostin lastaukseen ilman trukkia'],
        },
        {
          title: 'Yrityksille',
          text: 'Hoidamme säännölliset toimitukset varastoihin ja kauppoihin, kuljetukset valmistajalta asiakkaalle sekä toimistojen ja varastojen muutot. Ehdot ja maksutapa ovat sopimuksessa.',
        },
      ],
      prices: {
        title: 'Kuorma-autojen hinnat',
        rows: [
          { label: 'Kuorma-auto enintään 5 t', value: 'alk. 1,7 €/km' },
          { label: 'Kuorma-auto enintään 10 t', value: 'alk. 2,1 €/km' },
          { label: 'Kappaletavara', value: 'sopimuksen mukaan' },
        ],
        note: 'Hinnat ovat suuntaa antavia. Hinta riippuu painosta, tilavuudesta, korista ja reitistä.',
      },
      vehicles: ['t5', 't10'],
      faq: [
        {
          q: 'Kumman kuorma-auton tarvitsen: 5 vai 10 tonnia?',
          a: 'Katso painoa ja lavojen määrää: enintään 15–18 lavaa ja 5 t sopii 5 tonnin autoon, enintään 22 lavaa ja 10 t 10 tonnin autoon. Logistikko neuvoo tavaran tietojen perusteella.',
        },
        {
          q: 'Onko teillä autoja, joissa on takalaitanostin?',
          a: 'Kyllä, jos paikalla ei ole trukkia, etsimme kuorma-auton, jossa on takalaitanostin. Mainitse siitä pyynnössä.',
        },
        {
          q: 'Voitteko kuljettaa elintarvikkeita?',
          a: 'Kyllä, elintarvikkeille valitsemme eristetyn tai jäähdytetyn ajoneuvon ja sopivan lämpötilan.',
        },
      ],
    },
    {
      slug: 'fura',
      group: 'ukraine',
      meta: {
        title: 'Puoliperävaunu 22 t: täydet kuormat Ukrainassa alk. 1,5 €/km',
        description:
          'Puoliperävaunu 22 t, 86–92 m³, 33 lavaa, sekä tandem enintään 120 m³. Täydet kuormat Ukrainassa ja Eurooppaan. Alk. 1,5 €/km.',
      },
      card: { icon: 'trailer', title: 'Puoliperävaunu 22 t ja tandem', text: 'Täydet kuormat, enintään 34 lavaa', price: 'alk. 1,5 €/km' },
      h1: 'Täydet kuormat puoliperävaunulla, 22 tonnia',
      lead: 'Pressuperävaunut ja tandemit suurille erille: enintään 22 tonnia, enintään 34 lavaa tai enintään 120 m³ kevyttä, tilaa vievää tavaraa.',
      bullets: ['Enintään 22 t, 86–120 m³', 'Enintään 33–38 lavaa', 'Pressu avautuu kokonaan'],
      priceFrom: 'alk. 1,5 €/km',
      intro: {
        title: 'Täysi kuorma yhdessä ajoneuvossa',
        paragraphs: [
          'Puoliperävaunu on edullisin tapa kuljettaa suuri erä: tonnia tai lavaa kohti maksat vähemmän kuin pienemmällä kuorma-autolla.',
          'Puoliperävaunulla ajamme koko Ukrainassa ja Euroopan maihin. Kevyelle mutta tilaa vievälle tavaralle tarjoamme tandemin, enintään 120 m³, elintarvikkeille kylmäautot.',
        ],
      },
      cargo: {
        title: 'Mitä kuljetamme puoliperävaunulla',
        items: ['Tavarat lavoilla', 'Rakennustarvikkeet', 'Teräsrakenteet', 'Pakkaukset', 'Huonekalut', 'Vilja suursäkeissä', 'Elintarvikkeet (kylmä)', 'Kevyt ja tilaa vievä tavara (tandem)'],
      },
      sections: [
        {
          title: 'Puoliperävaunu vai tandem',
          text: 'Tavallinen puoliperävaunu on 13,6 m pitkä, ja siihen mahtuu 86–92 m³. Jos tavara on kevyttä mutta tilaa vievää, tandem kannattaa: kaksi 7,7 m:n kuormatilaa antavat enintään 120 m³.',
        },
        {
          title: 'Lastaustavat',
          items: ['Takaa, lastauslaiturilta', 'Sivulta, pressu auki', 'Ylhäältä, ilman pylväitä ja poikkipalkkeja', 'Useita lastaus- tai purkupaikkoja'],
        },
      ],
      prices: {
        title: 'Puoliperävaunun hinnat',
        rows: [
          { label: 'Puoliperävaunu 22 t (pressu)', value: 'alk. 1,5 €/km' },
          { label: 'Tandem enintään 120 m³', value: 'alk. 1,7 €/km' },
          { label: 'Puoliperävaunu Euroopassa', value: 'alk. 1,5 €/km' },
        ],
        note: 'Hinnat ovat suuntaa antavia. Hinta riippuu reitistä, vuodenajasta ja paluukuormasta.',
      },
      vehicles: ['fura', 'coupler'],
      faq: [
        {
          q: 'Montako lavaa puoliperävaunuun mahtuu?',
          a: 'Tavalliseen 13,6 m:n puoliperävaunuun mahtuu 33–34 eurolavaa, tandemiin enintään 36–38.',
        },
        {
          q: 'Voinko lastata yhdessä paikassa ja purkaa useassa?',
          a: 'Kyllä, useamman pysähdyksen reitin sovimme etukäteen ja laskemme hintaan.',
        },
        {
          q: 'Ajatteko puoliperävaunuja ulkomaille?',
          a: 'Kyllä, ajamme Euroopan maihin ja takaisin. Suuntaa antava hinta on 1,5 €/km.',
        },
      ],
    },
    {
      slug: 'negabaryt',
      group: 'ukraine',
      meta: {
        title: 'Erikoiskuljetukset lavetilla alk. 2,1 €/km',
        description:
          'Ylimittainen ja raskas tavara enintään 400 t: rakennus- ja maatalouskoneet, laitteet, moduulit. Lavetit, luvat, reittisuunnitelma.',
      },
      card: { icon: 'oversized', title: 'Erikoiskuljetukset', text: 'Koneet ja laitteet enintään 400 t', price: 'alk. 2,1 €/km' },
      h1: 'Ylimittaisen tavaran kuljetus',
      lead: 'Laveteilla ja lavoilla kuljetamme sen, mikä ei mahdu tavalliseen ajoneuvoon: koneet, laitteet, rakenteet, tuulivoimalan lavat ja muuntajat. Ukrainassa ja ulkomaille. Hankimme luvat ja suunnittelemme reitin.',
      bullets: ['Enintään 400 t', 'Lavetit ja jatkettavat perävaunut', 'Luvat ja reitti tavarasi mukaan', 'Ukrainassa ja ulkomaille'],
      priceFrom: 'alk. 2,1 €/km',
      cargo: {
        title: 'Mitä kuljetamme',
        items: ['Kaivinkoneet, kuormaajat, puskutraktorit', 'Traktorit ja puimurit', 'Tienrakennuskoneet', 'Teollisuuslaitteet ja tuotantolinjat', 'Teräsrakenteet, säiliöt', 'Kioskit, parakit, moduulirakennukset', 'Betonielementit, laatat', 'Tuulivoimalan lavat', 'Muuntajat ja energialaitteet'],
      },
      sections: [
        {
          title: 'Näin se etenee',
          items: [
            'Lähetät tavaran mitat, painon ja kuvat',
            'Valitsemme lavetin tai lavan',
            'Suunnittelemme reitin siltojen, johtojen ja rajoitusten mukaan',
            'Hankimme kuljetusluvat',
            'Tarvittaessa järjestämme saattoauton ja nosturin lastaukseen',
          ],
        },
      ],
      prices: {
        title: 'Erikoiskuljetusten hinnat',
        rows: [
          { label: 'Lavetti Ukrainassa', value: 'alk. 2,1 €/km' },
          { label: 'Luvat ja saattoauto', value: 'lasketaan erikseen' },
        ],
        note: 'Laskemme jokaisen kuljetuksen erikseen: hinta riippuu mitoista, painosta ja reitistä.',
      },
      vehicles: ['lowbed', 'manipulator', 'crane'],
      faq: [
        {
          q: 'Mikä on ylimittaista tavaraa?',
          a: 'Tavara, joka on leveämpi kuin 2,6 m, ajoneuvon kanssa korkeampi kuin 4 m, pidempi kuin 22 m tai painavampi kuin sallittu akselipaino. Se vaatii luvat ja hyväksytyn reitin.',
        },
        {
          q: 'Kauanko lupien saaminen kestää?',
          a: 'Se riippuu mitoista ja reitistä. Ota siksi yhteyttä hyvissä ajoin.',
        },
        {
          q: 'Voitteko noutaa koneita Euroopasta?',
          a: 'Kyllä, lavetilla ajamme Suomesta, Puolasta, Saksasta ja muista EU-maista Ukrainaan.',
        },
      ],
    },
    {
      slug: 'avtovoz',
      group: 'ukraine',
      meta: {
        title: 'Autonkuljetus Ukrainaan ja Ukrainassa',
        description:
          'Autojen kuljetus autonkuljetusautolla ja hinausautolla Ukrainassa ja Euroopasta: henkilöautot, moottoripyörät, sähköautot, kolariautot.',
      },
      card: { icon: 'car', title: 'Autonkuljetusauto', text: 'Autot Ukrainassa ja Euroopasta', price: 'alk. 0,9 €/km' },
      h1: 'Autonkuljetus',
      lead: 'Yhden auton kuljetamme hinausautolla, useita autonkuljetusautolla: Ukrainassa, Euroopasta Ukrainaan ja takaisin.',
      bullets: ['Hinausauto 1–2 autolle, kuljetusauto enintään 8', 'Avoimet ja katetut autonkuljetusautot', 'Kolariautot ja ajokelvottomat autot'],
      priceFrom: 'alk. 0,9 €/km',
      cargo: {
        title: 'Mitä kuljetamme',
        items: ['Henkilöautot', 'Maastoautot ja tila-autot', 'Sähköautot', 'Moottoripyörät ja mönkijät', 'Kolariautot', 'Uudet autot autoliikkeistä'],
      },
      sections: [
        {
          title: 'Vaihtoehdot',
          items: ['Hinausauto yhdelle tai kahdelle autolle: nopeasti, ilman täyden kuorman odotusta', 'Autonkuljetusauto enintään 8 autolle: edullisempi autoa kohti', 'Katettu kuljetus kalliille ja klassikkoautoille'],
        },
        {
          title: 'Euroopasta',
          text: 'Noudamme autoja Suomesta, Liettuasta, Puolasta, Saksasta ja muista maista: huutokaupasta, autoliikkeestä tai yksityishenkilöltä. Autamme rajan asiakirjoissa.',
        },
      ],
      prices: {
        title: 'Autonkuljetuksen hinnat',
        rows: [
          { label: 'Ukrainassa', value: 'alk. 0,9 €/km' },
          { label: 'Liettuasta Ukrainaan', value: 'alk. 850 €' },
        ],
        note: 'Hinta riippuu mallista, painosta, reitistä ja autojen määrästä.',
      },
      vehicles: ['carrier'],
      faq: [
        {
          q: 'Kuljetatteko ajokelvottoman auton?',
          a: 'Kyllä, lastaamme sen vinssillä. Kuvaile auton kunto pyynnössä.',
        },
        {
          q: 'Onko auto vakuutettu matkalla?',
          a: 'Sopimuksen mukaan kuljetusyritys vastaa autosta. Lisävakuutuksen saa pyynnöstä.',
        },
      ],
    },
    {
      slug: 'manipulator',
      group: 'ukraine',
      meta: {
        title: 'Nosturiauto Kiovassa ja koko Ukrainassa',
        description:
          'Kuorma-auto, jossa on 6–8 m:n lava ja enintään 7 t:n nosturi: elementtien, kioskien, laitteiden ja rakennustarvikkeiden lastaus ja kuljetus.',
      },
      card: { icon: 'manipulator', title: 'Nosturiauto', text: 'Lastaa ja kuljettaa itse', price: 'alk. 2,1 €/km' },
      h1: 'Nosturiauto',
      lead: 'Kuorma-auto, jossa on oma nosturi, lastaa, kuljettaa ja purkaa tavaran itse, myös paikassa, jossa ei ole trukkia tai nosturia.',
      bullets: ['Lava 6–8 m', 'Nosturi 3–7 t', 'Kiova ympäristöineen ja koko Ukraina'],
      priceFrom: 'alk. 2,1 €/km',
      cargo: {
        title: 'Mitä kuljetamme',
        items: ['Rakennustarvikkeet lavoilla', 'Betonirenkaat, harkot, laatat', 'Kioskit, työmaaparakit', 'Generaattorit, laitteet', 'Kontit', 'Kassakaapit ja raskaat esineet'],
      },
      sections: [
        {
          title: 'Miksi nosturiauto',
          text: 'Nosturia ja kuorma-autoa ei tarvitse tilata erikseen: yksi ajoneuvo tekee kaiken. Pienellä työmaalla se säästää aikaa ja rahaa.',
        },
      ],
      prices: {
        title: 'Hinnat',
        rows: [
          { label: 'Nosturiauto (kuljetus)', value: 'alk. 2,1 €/km' },
          { label: 'Työ kaupungissa', value: 'tuntihinta, pyynnöstä' },
        ],
        note: 'Hinta riippuu nosturin nostokyvystä, työajasta ja etäisyydestä.',
      },
      vehicles: ['manipulator', 'crane'],
      faq: [
        {
          q: 'Paljonko nosturi nostaa?',
          a: 'Se riippuu nosturista ja ulottumasta: auton vieressä enintään 7 t, puomi ulkona paljon vähemmän. Kerro paino ja etäisyys autosta paikalle, niin valitsemme sopivan ajoneuvon.',
        },
      ],
    },
    {
      slug: 'avtokran',
      group: 'ukraine',
      meta: {
        title: 'Ajoneuvonosturin vuokraus 25–50 t Kiovassa',
        description:
          'Ajoneuvonosturi asennukseen, lastaukseen ja raskaisiin nostoihin. Nostokyky 25–50 t, tuntihinta, voidaan yhdistää lavettiin.',
      },
      card: { icon: 'crane', title: 'Ajoneuvonosturi', text: 'Nosto ja asennus enintään 50 t', price: 'pyynnöstä' },
      h1: 'Ajoneuvonosturin vuokraus',
      lead: 'Ajoneuvonosturi, nostokyky 25–50 tonnia, lastaukseen, purkuun ja asennukseen. Voidaan yhdistää lavettiin tai puoliperävaunuun kuljetusta varten.',
      bullets: ['25–50 t', 'Tuntihinta', 'Yhdessä kuljetuksen kanssa'],
      cargo: {
        title: 'Mihin sitä tarvitaan',
        items: ['Koneiden lastaus lavetille', 'Teräsrakenteiden asennus', 'Laitteiden sijoittaminen', 'Rakennustarvikkeiden purku', 'Moduulirakennusten asennus'],
      },
      sections: [
        {
          title: 'Mitä tarvitsemme tarjousta varten',
          items: ['Taakan paino ja mitat', 'Etäisyys nosturista asennuspaikkaan', 'Osoite ja kulkutie', 'Arvioitu työaika'],
        },
      ],
      vehicles: ['crane', 'lowbed'],
      faq: [
        {
          q: 'Miten ajoneuvonosturi laskutetaan?',
          a: 'Tunneittain, vähimmäisaika sovitaan. Ajo kaupungin ulkopuolelle lasketaan erikseen.',
        },
      ],
    },
    {
      slug: 'pereizd',
      group: 'ukraine',
      meta: {
        title: 'Muutot Ukrainassa ja Eurooppaan',
        description:
          'Muutto avaimet käteen: pakettiauto 15–20 m³, kantajat alk. 6 €/h, pakkaus, toiseen kaupunkiin tai ulkomaille. Oma ajoneuvo alk. 1,3 €/km.',
      },
      card: { icon: 'moving', title: 'Muutot', text: 'Asunto, toimisto, toinen kaupunki tai ulkomaat', price: 'alk. 1,3 €/km' },
      h1: 'Asuntojen ja toimistojen muutot',
      lead: 'Kuljetamme tavarat, huonekalut ja kodinkoneet toiseen kaupunkiin tai maahan. Halutessasi kantajat, pakkaus ja huonekalujen purkaminen.',
      bullets: ['Oma ajoneuvo alk. 1,3 €/km', 'Kantajat alk. 6 €/h', 'Ukrainassa ja Eurooppaan'],
      priceFrom: 'alk. 1,3 €/km',
      intro: {
        title: 'Muutto ilman huolia',
        paragraphs: [
          'Muutto toiseen kaupunkiin on muutakin kuin ajoneuvo. Huonekalut on purettava, tavarat pakattava, kaikki kannettava ulos ja yhtä varovasti sisään uuteen paikkaan. Teemme niin paljon kuin haluat: pelkästä ajoneuvosta muuttoon avaimet käteen.',
          'Ajoneuvon valitsemme määrän mukaan: yksiöön riittää 15–20 m³:n pakettiauto, suurempaan tarvitaan kuorma-auto. Voit matkustaa tavaroidesi mukana tai jättää kaiken meille.',
        ],
      },
      cargo: {
        title: 'Mitä muutamme',
        items: ['Huonekalut', 'Kodinkoneet', 'Henkilökohtaiset tavarat laatikoissa', 'Toimistokalusteet ja laitteet', 'Asiakirjat ja arkistot', 'Huonekasvit'],
      },
      sections: [
        {
          title: 'Muutto avaimet käteen',
          items: ['Ajoneuvo määrän mukaan', 'Väki lastaukseen ja purkuun', 'Huonekalujen purkaminen ja kokoaminen', 'Pakkausmateriaali', 'Kantaminen kerroksiin'],
        },
        {
          title: 'Muutto ulkomaille',
          text: 'Kuljetamme tavaroita Suomeen, Puolaan, Saksaan, Tšekkiin, Sloveniaan ja muihin Euroopan maihin ja autamme rajan asiakirjoissa. Hinnan laskemme tapauskohtaisesti: maan, tilavuuden ja tavan mukaan, oma ajoneuvo tai kappaletavara.',
        },
      ],
      prices: {
        title: 'Muuton hinnat',
        rows: [
          { label: 'Oma ajoneuvo 15–20 m³', value: 'alk. 1,3 €/km' },
          { label: 'Kappaletavara', value: 'alk. 0,4 €/km' },
          { label: 'Kantaja', value: 'alk. 6 €/h', note: 'vähintään 2 tuntia' },
          { label: 'Muutto Eurooppaan', value: 'alk. 0,3 €/km' },
        ],
        note: 'Hinnat ovat suuntaa antavia. Tarkan hinnan kerromme, kun tiedämme tilavuuden.',
      },
      vehicles: ['bus', 't5'],
      faq: [
        {
          q: 'Mistä tiedän, minkä ajoneuvon tarvitsen?',
          a: 'Luettele suuret tavarat (kaapit, sohva, kodinkoneet) ja laatikoiden määrä suunnilleen, tai lähetä kuvat viestisovelluksessa. Logistikko valitsee sopivan ajoneuvon.',
        },
        {
          q: 'Voiko muuttaa edullisemmin?',
          a: 'Kyllä, kappaletavarana: maksat vain tilasta, jonka tavarat vievät. Päivä riippuu silloin pääkuljetuksesta.',
        },
        {
          q: 'Voiko lemmikki tulla mukaan?',
          a: 'Sovi siitä logistikon kanssa: joissakin ajoneuvoissa se onnistuu saattajan kanssa.',
        },
      ],
    },
    {
      slug: 'zbirni',
      group: 'ukraine',
      meta: {
        title: 'Kappaletavara Ukrainassa ja Eurooppaan',
        description:
          'Kappaletavarakuljetus pienille erille: maksat vain omasta tilastasi. Ukrainassa alk. 0,4 €/km, Eurooppaan alk. 0,4 €/km lavalta.',
      },
      card: { icon: 'groupage', title: 'Kappaletavara', text: 'Maksat vain omasta tilastasi', price: 'alk. 0,4 €/km' },
      h1: 'Kappaletavarakuljetus',
      lead: 'Pieni erä ei tarvitse omaa ajoneuvoa. Lisäämme tavarasi samaan suuntaan menevään kuljetukseen, ja maksat vain tilasta, jonka se vie.',
      bullets: ['Ei vähimmäispainoa', 'Ukrainassa ja Eurooppaan', 'Edullisempi kuin oma ajoneuvo'],
      priceFrom: 'alk. 0,4 €/km',
      sections: [
        {
          title: 'Kenelle se sopii',
          items: ['Muutama lava tai laatikko', 'Pieni muutto', 'Säännölliset pienet toimitukset', 'Kun päivämäärällä ei ole kiire'],
        },
        {
          title: 'Mitä on hyvä huomioida',
          text: 'Kappaletavara on edullisempi, mutta lastauspäivä riippuu pääkuljetuksesta. Jos tavaran on oltava perillä tiettynä päivänä, oma ajoneuvo on parempi.',
        },
      ],
      prices: {
        title: 'Kappaletavaran hinnat',
        rows: [
          { label: 'Kappaletavara Ukrainassa', value: 'alk. 0,4 €/km' },
          { label: 'Lava enintään 300 kg Eurooppaan', value: 'alk. 0,4 €/km' },
        ],
        note: 'Hinnat ovat suuntaa antavia ja riippuvat reitistä ja tilavuudesta.',
      },
      vehicles: ['bus', 'fura'],
      faq: [
        {
          q: 'Paljonko edullisempi kappaletavara on?',
          a: 'Se riippuu tilavuudesta ja reitistä. Mitä vähemmän tilaa tavara vie, sitä enemmän säästät omaan ajoneuvoon verrattuna.',
        },
      ],
    },
    {
      slug: 'palety',
      group: 'ukraine',
      meta: {
        title: 'Lavakuljetukset Ukrainassa: 1–34 lavaa',
        description:
          'Lavatavaran kuljetus: pakettiauto enintään 8–10 lavaa, kuorma-auto enintään 22, puoliperävaunu enintään 34. Pressu, eristys, takalaitanostin.',
      },
      card: { icon: 'pallet', title: 'Lavat', text: '1–34 lavaa kerralla', price: 'alk. 1,3 €/km' },
      h1: 'Lavakuljetukset',
      lead: 'Yhdestä lavasta kappaletavarana täyteen 34 lavan puoliperävaunuun. Ajoneuvon valitsemme lavojen määrän, painon ja lastaustavan mukaan.',
      bullets: ['1–34 lavaa', 'Takalaitanostin ja avautuva pressu', 'Eristetty kori elintarvikkeille'],
      priceFrom: 'alk. 1,3 €/km',
      cargo: {
        title: 'Mitä kuljetamme lavoilla',
        items: ['Elintarvikkeet ja juomat', 'Rakennustarvikkeet', 'Kodinkoneet', 'Tavarat kauppaketjuille', 'Sähkötarvikkeet, kaapeli', 'Raaka-aineet ja valmiit tuotteet'],
      },
      sections: [
        {
          title: 'Montako lavaa mahtuu',
          items: ['Pakettiauto: enintään 8–10 lavaa', 'Kuorma-auto 5 t: enintään 15–18 lavaa', 'Kuorma-auto 10 t: enintään 22 lavaa', 'Puoliperävaunu: enintään 33–34 lavaa'],
        },
      ],
      vehicles: ['bus', 't5', 't10', 'fura'],
      faq: [
        {
          q: 'Voinko lähettää yhden lavan?',
          a: 'Kyllä, kappaletavarana ajoneuvossa, joka menee samaan suuntaan.',
        },
      ],
    },

    {
      slug: 'kyiv',
      group: 'ukraine',
      meta: {
        title: 'Tavarankuljetukset Kiovassa: kaupunki, lähialue, koko Ukraina',
        description:
          'Kuljetukset Kiovassa ja lähialueella: pakettiauto alk. 8 €/h, kantajat, muutot. Kiovasta koko Ukrainaan alk. 1,3 €/km. Nouto kaikista kaupunginosista.',
      },
      card: { icon: 'city', title: 'Kuljetukset Kiovassa', text: 'Kaupunki, lähialue ja ajot Kiovasta', price: 'alk. 8 €/h' },
      h1: 'Tavarankuljetukset Kiovassa',
      lead: 'Ajamme Kiovassa, lähialueelle tai Kiovasta mihin tahansa Ukrainan kaupunkiin. Pakettiauto, kuorma-auto, kantajat: tehtävän mukaan.',
      bullets: ['Kaupungissa tuntihinta', 'Kiovan alue ja koko Ukraina', 'Kantajat ja muutot'],
      priceFrom: 'alk. 8 €/h',
      intro: {
        title: 'Pakettiauto Kiovassa',
        paragraphs: [
          'Kaupungissa laskemme tunneittain: vähintään 2 tuntia, sen jälkeen maksat toteutuneesta ajasta. Kaupungin ulkopuolella on kilometrihinta.',
          'Ajamme Dneprin molemmilla rannoilla ja Brovaryyn, Irpiniin, Butšaan, Vyšneveen, Boryspiliin ja muihin lähialueen kaupunkeihin. Kuljetuksiin Kiovasta muihin kaupunkeihin sovelletaan tavallisia Ukrainan hintojamme.',
        ],
      },
      cargo: {
        title: 'Mitä kuljetamme Kiovassa',
        items: ['Asuntojen ja toimistojen muutot', 'Huonekalut ja kodinkoneet kaupasta', 'Rakennustarvikkeet', 'Tavarat varastoihin ja kauppoihin', 'Vanhojen huonekalujen poisvienti', 'Laitteet'],
      },
      sections: [
        {
          title: 'Näin säästät',
          items: [
            'Varaa etukäteen, varsinkin kuun loppuun ja viikonlopuiksi',
            'Ilmoita tarkat mitat ja paino, niin et maksa liian suuresta ajoneuvosta',
            'Pane kaikki valmiiksi ennen ajoneuvon tuloa: odotuskin maksaa',
            'Jätä kodinkoneet ja saniteettikalusteet alkuperäispakkaukseen',
          ],
        },
      ],
      prices: {
        title: 'Hinnat Kiovassa',
        rows: [
          { label: 'Pakettiauto kaupungissa', value: 'alk. 8 €/h', note: 'vähintään 2 tuntia' },
          { label: 'Kuorma-auto 3–5 t kaupungissa', value: 'alk. 13 €/h', note: 'vähintään 2 tuntia' },
          { label: 'Kaupungin ulkopuolella', value: 'alk. 0,4 €/km' },
          { label: 'Kantaja', value: 'alk. 6 €/h' },
          { label: 'Kiovasta koko Ukrainaan', value: 'alk. 1,3 €/km' },
        ],
        note: 'Hinnat ovat suuntaa antavia. Tarkan hinnan logistikko kertoo pyynnön jälkeen.',
      },
      vehicles: ['bus', 't5', 'manipulator'],
      faq: [
        {
          q: 'Miten ajo kaupungissa lasketaan?',
          a: 'Tunneittain: vähintään 2 tuntia, sen jälkeen toteutunut aika. Jos ajoneuvo lähtee kaupungista, lisätään kilometrihinta.',
        },
        {
          q: 'Saanko ajoneuvon jo tänään?',
          a: 'Usein kyllä, jos jokin on vapaana. Varaa etukäteen, niin aika on varma.',
        },
        {
          q: 'Toimitteko myös Kiovan alueella?',
          a: 'Kyllä: Brovary, Boryspil, Irpin, Butša, Vyšneve, Obuhiv, Bila Tserkva ja muut paikkakunnat.',
        },
      ],
    },
    {
      slug: 'refrigerator',
      group: 'ukraine',
      meta: {
        title: 'Kylmäkuljetukset Ukrainassa ja Eurooppaan',
        description:
          'Kylmäautot 1,5–22 t elintarvikkeille ja lämpötilaherkälle tavaralle. −20…+20 °C. Ukrainassa alk. 1,7 €/km.',
      },
      card: { icon: 'reefer', title: 'Kylmäkuljetukset', text: 'Elintarvikkeet ja lämpötilaherkkä tavara', price: 'alk. 1,7 €/km' },
      h1: 'Kylmäkuljetukset',
      lead: 'Kuljetamme elintarvikkeita, lääkkeitä, kukkia ja muuta tavaraa, joka vaatii tasaisen lämpötilan: Ukrainassa ja Euroopan maihin.',
      bullets: ['1,5–22 t', '−20…+20 °C', 'Esijäähdytys ennen lastausta'],
      priceFrom: 'alk. 1,7 €/km',
      cargo: {
        title: 'Mitä kuljetamme',
        items: ['Liha ja kala', 'Maitotuotteet', 'Hedelmät ja vihannekset', 'Pakasteet', 'Makeiset', 'Lääkkeet', 'Kukat ja kasvit', 'Juomat'],
      },
      sections: [
        {
          title: 'Näin pidämme lämpötilan',
          items: [
            'Lämpötilasta sovimme ennen lastausta ja kirjaamme sen kuljetustilaukseen',
            'Ajoneuvo tulee valmiiksi jäähdytettynä oikeaan lämpötilaan',
            'Lämpötila säilyy purkuun asti',
          ],
        },
        {
          title: 'Eristetty kori vai kylmäauto',
          text: 'Eristetty kori vain säilyttää lämpötilan, joten se sopii lyhyisiin ajoihin ja tavaroihin ilman tiukkoja vaatimuksia. Kylmäautossa on kylmälaite, joka pitää säädetyn lämpötilan pitkälläkin matkalla.',
        },
      ],
      prices: {
        title: 'Kylmäkuljetusten hinnat',
        rows: [
          { label: 'Kylmäauto enintään 5 t', value: 'alk. 2,1 €/km' },
          { label: 'Kylmäperävaunu 22 t', value: 'alk. 1,7 €/km' },
        ],
        note: 'Hinnat ovat suuntaa antavia ja riippuvat lämpötilasta ja reitistä.',
      },
      vehicles: ['reefer', 't5'],
      faq: [
        {
          q: 'Voiko eri elintarvikkeita kuljettaa yhdessä?',
          a: 'Vain jos ne vaativat saman lämpötilan eivätkä siirrä hajua toisiinsa. Kirjoita pyyntöön, mistä tuotteista on kyse.',
        },
        {
          q: 'Tarvitaanko elintarvikkeille asiakirjoja?',
          a: 'Kyllä, elintarvikkeille tarvitaan lähettäjän saateasiakirjat. Kansainvälisillä matkoilla tarvitaan enemmän, logistikko kertoo mitkä.',
        },
      ],
    },
    {
      slug: 'bulk',
      group: 'ukraine',
      meta: {
        title: 'Irtotavaran kuljetus kippiautolla',
        description:
          'Hiekka, sora, maa-aines, vilja, lannoitteet: kippi- ja viljankuljetusautot 20–60 m³ koko Ukrainassa. Alk. 2,1 €/km, täydet kuormat.',
      },
      card: { icon: 'bulk', title: 'Irtotavara', text: 'Kippi- ja viljankuljetusautot 20–60 m³', price: 'alk. 2,1 €/km' },
      h1: 'Irtotavaran kuljetus',
      lead: 'Kippi- ja viljankuljetusautot irtorakennusaineille, viljalle ja lannoitteille. Täydet kuormat työmaalle, siiloon tai varastoon.',
      bullets: ['Kori 20–60 m³', 'Kippi- ja viljankuljetusautot', 'Koko Ukrainassa'],
      priceFrom: 'alk. 2,1 €/km',
      cargo: {
        title: 'Mitä kuljetamme',
        items: ['Hiekka, sepeli, kivituhka, sora', 'Maa-aines ja multa', 'Kevytsora', 'Vehnä, maissi, ohra', 'Auringonkukka, rapsi, soija', 'Mineraalilannoitteet', 'Sementti, suola', 'Turve, hiili'],
      },
      sections: [
        {
          title: 'Kalusto',
          items: ['Kippiauto: rakennusaineille ja maa-ainekselle', 'Viljankuljetusauto: viljalle, öljykasveille ja lannoitteille', 'Kippiperävaunu: suurille määrille'],
        },
      ],
      prices: {
        title: 'Hinnat',
        rows: [{ label: 'Kippiauto / viljankuljetusauto', value: 'alk. 2,1 €/km' }],
        note: 'Hinta riippuu tilavuudesta, etäisyydestä ja ajojen määrästä.',
      },
      vehicles: ['tipper'],
      faq: [
        {
          q: 'Voinko tilata useita ajoneuvoja samalla kertaa?',
          a: 'Kyllä, suurille määrille lähetämme useita ajoneuvoja samalle lastauspaikalle. Kerro määrä pyynnössä.',
        },
      ],
    },
    {
      slug: 'liquid',
      group: 'ukraine',
      meta: {
        title: 'Nesteiden kuljetus säiliöautolla',
        description:
          'Elintarvike- ja tekniset nesteet, öljy, vesi, polttoaine: 20–40 m³:n säiliöautot Ukrainassa ja Eurooppaan. Säiliö tavaran mukaan.',
      },
      card: { icon: 'liquid', title: 'Nesteet', text: 'Säiliöautot 20–40 m³', price: 'alk. 2,1 €/km' },
      h1: 'Nestemäisen tavaran kuljetus',
      lead: 'Säiliön valitsemme nesteen tyypin, ominaisuuksien ja määrän mukaan: elintarvike, kemikaali tai polttoaine. Täydet kuormat Ukrainassa ja EU:hun.',
      bullets: ['Säiliöautot 20–40 m³', 'elintarvike, kemikaali, polttoaine', 'Ukrainassa ja Eurooppaan'],
      priceFrom: 'alk. 2,1 €/km',
      cargo: {
        title: 'Mitä kuljetamme',
        items: ['Kasviöljy', 'Maito ja maitoraaka-aineet', 'Melassi', 'Juoma- ja prosessivesi', 'Tekniset nesteet', 'Nestemäiset lannoitteet', 'Polttoaine ja öljytuotteet', 'Bitumi'],
      },
      sections: [
        {
          title: 'Säiliöautojen tyypit',
          items: ['Elintarvike: ruostumaton teräs, elintarvikkeille', 'Kemikaali: teknisille nesteille ja lannoitteille', 'Polttoaine: öljytuotteille', 'Bitumi: lämmitettävä'],
        },
      ],
      prices: {
        title: 'Hinnat',
        rows: [{ label: 'Säiliöauto', value: 'alk. 2,1 €/km' }],
        note: 'Hinta riippuu säiliön tyypistä, tilavuudesta ja reitistä.',
      },
      vehicles: ['tanker'],
      faq: [
        {
          q: 'Pitääkö säiliö pestä?',
          a: 'Elintarvikkeille säiliön on oltava puhdas ja valmisteltu tuotetta varten. Pesuvaatimuksista sovimme etukäteen.',
        },
      ],
    },

    // ——— International ———
    {
      slug: 'europe',
      group: 'international',
      meta: {
        title: 'Kuljetukset Ukrainan ja Euroopan välillä',
        description:
          'Kuljetukset Ukrainan ja Suomen, Puolan, Saksan, Tšekin, Slovenian ja muiden EU-maiden välillä. Pakettiauto alk. 1,2 €/km, rekka alk. 1,5 €/km.',
      },
      card: { icon: 'europe', title: 'Eurooppa', text: 'Ukraina ↔ EU ja ajot Euroopassa', price: 'alk. 1,2 €/km' },
      h1: 'Tavarankuljetukset Ukraina – Eurooppa',
      lead: 'Kuljetamme tavaraa Ukrainasta EU-maihin ja takaisin, ja myös Euroopan maiden välillä. Omalla ajoneuvolla tai kappaletavarana, minkä painoisena tahansa.',
      bullets: ['Pakettiauto, puoliperävaunu, lavetti, autonkuljetusauto', 'Kappaletavara, mikä tahansa paino', 'CMR ja tulliselvitys'],
      priceFrom: 'alk. 1,2 €/km',
      intro: {
        title: 'Kuljetukset Ukrainan ja EU:n välillä',
        paragraphs: [
          'Kuljetamme yritystavaraa, henkilökohtaisia tavaroita, koneita ja autoja Ukrainasta Euroopan maihin ja takaisin. Oma ajoneuvo sopii, kun päivämäärä on tärkeä, kappaletavara, kun erä on pieni ja haluat säästää.',
          'Hoidamme rajan asiakirjat ja tulliselvityksen huolitsijan kautta. Luovutat tavaran lastauspaikalla, ja vastaanottaja saa sen ovelleen.',
        ],
      },
      cargo: {
        title: 'Mitä kuljetamme',
        items: ['Yritystavara', 'Lavat ja kappaletavara', 'Laitteet ja koneet', 'Muuttotavarat', 'Autot', 'Ylimittainen tavara'],
      },
      sections: [
        {
          title: 'Maat',
          text: 'Suomi, Ruotsi, Viro, Saksa, Itävalta, Puola, Tšekki, Slovakia, Unkari, Slovenia, Kroatia, Italia, Ranska, Espanja, Alankomaat, Belgia, Liettua, Latvia, Romania, Bulgaria ja muut.',
        },
        {
          title: 'Ovelta ovelle',
          items: ['Tavarallesi sopiva ajoneuvo', 'Lastaus osoitteessasi', 'CMR ja saateasiakirjat', 'Tulliselvitys huolitsijan kautta', 'Toimitus vastaanottajan ovelle asti'],
        },
      ],
      prices: {
        title: 'Suuntaa antavat hinnat',
        rows: [
          { label: 'Pakettiauto enintään 2 t', value: 'alk. 1,2 €/km' },
          { label: 'Puoliperävaunu 22 t', value: 'alk. 1,5 €/km' },
          { label: 'Lava enintään 300 kg (kappaletavara)', value: 'alk. 0,4 €/km' },
          { label: 'Ukraina – Puola, puoliperävaunu', value: 'alk. 1 000 €' },
          { label: 'Ukraina – Saksa, puoliperävaunu', value: 'alk. 2 000 €' },
        ],
        note: 'Hinnat ovat suuntaa antavia: ne riippuvat tilavuudesta, reitistä, vuodenajasta ja paluukuormasta.',
      },
      vehicles: ['bus', 'fura', 'carrier', 'lowbed'],
      faq: [
        {
          q: 'Mitä asiakirjoja tarvitaan?',
          a: 'Yritystavaralle: lasku, pakkausluettelo ja tavaran asiakirjat, CMR:n laadimme me. Henkilökohtaisille tavaroille luettelo on lyhyempi, logistikko auttaa.',
        },
        {
          q: 'Kauanko toimitus Eurooppaan kestää?',
          a: 'Se riippuu maasta ja odotuksesta rajalla. Logistikko kertoo arvioidun ajan reitillesi.',
        },
        {
          q: 'Ajatteko myös Euroopassa käymättä Ukrainassa?',
          a: 'Kyllä, järjestämme myös kuljetuksia EU-maiden välillä.',
        },
      ],
    },
    {
      slug: 'china',
      group: 'international',
      meta: {
        title: 'Kuljetus Kiinasta Ukrainaan meritse ja lentäen',
        description:
          'Kiinasta ovelta ovelle: meritse alk. 55 päivää, lentäen alk. 14 päivää. Yhteis- ja kokokontit, tulliselvitys, toimitus ovelle.',
      },
      card: { icon: 'china', title: 'Kuljetus Kiinasta', text: 'Meritse ja lentäen, ovelta ovelle', price: 'pyynnöstä' },
      h1: 'Kuljetus Kiinasta',
      lead: 'Noudamme tavaran toimittajalta Kiinasta, kuljetamme sen meritse tai lentäen Euroopan kautta, tulliselvitämme ja toimitamme varastoosi.',
      bullets: ['Mikä tahansa paino', 'Meritse alk. 55 päivää, lentäen alk. 14', 'Tulliselvitys ja toimitus ovelle'],
      priceFrom: 'pyynnöstä',
      intro: {
        title: 'Tuonti Kiinasta ovelta ovelle',
        paragraphs: [
          'Kiina on tärkein tavaroiden lähde verkkomarkkinapaikoille, kaupoille ja valmistajille. Järjestämme koko ketjun: toimittajan varastosta Kiinassa varastoosi Ukrainassa.',
          'Valinta riippuu kiireestä ja budjetista. Meritse on edullisempaa mutta hitaampaa, lentäen nopeaa mutta kalliimpaa. Laskemme molemmat ja kerromme, kumpi sopii tavarallesi.',
        ],
      },
      cargo: {
        title: 'Mitä Kiinasta kuljetetaan',
        items: ['Laitteet ja työstökoneet', 'Elektroniikka', 'Rakennustarvikkeet', 'Autotarvikkeet ja varaosat', 'Huonekalut ja helat', 'Kodinkoneet', 'Tavarat verkkomarkkinapaikoille'],
      },
      sections: [
        {
          title: 'Kuljetustavat',
          items: [
            'Meri: edullisin, alk. 55–60 päivää Euroopan satamien kautta (Gdańsk, Gdynia, Constanța), sitten maanteitse Ukrainaan',
            'Ilma: alk. 14 päivää Kiovaan, kiireelliselle ja arvokkaalle tavaralle, moninkertaisesti kalliimpi kuin meri',
            'Kokokontti (FCL) 20’ tai 40’: maksat koko kontista',
            'Yhteiskontti (LCL): tavarasi matkustaa muiden tavaroiden kanssa, maksat omista kuutioistasi',
          ],
        },
        {
          title: 'Näin se etenee',
          items: [
            'Lähetät painon, tilavuuden, tavaralajin, laskun arvon ja toivotun kuljetustavan',
            'Sovimme reitistä, ajasta ja hinnasta',
            'Noudamme tavaran toimittajalta, tarkistamme sen ja kokoamme tarvittaessa varastossa Kiinassa',
            'Lähetämme meritse tai lentäen',
            'Tulliselvitys Ukrainassa: ilmoitus, tavarakoodit, maksut',
            'Toimitamme varastoosi tai osoitteeseesi, koko maksu ennen purkamisen alkua',
          ],
        },
      ],
      prices: {
        title: 'Mistä hinta riippuu',
        rows: [
          { label: 'Paino ja tilavuus', value: 'kg tai m³' },
          { label: 'Kuljetustapa', value: 'meri / ilma' },
          { label: 'Tavaralaji ja tulli', value: 'tavarakoodin mukaan' },
          { label: 'Vakuutus ja pakkaus', value: 'toiveen mukaan' },
        ],
        note: 'Hinnan vahvistamme, kun olemme laskeneet reitin tavarallesi.',
      },
      vehicles: ['fura', 'bus'],
      faq: [
        {
          q: 'Mikä on pienin lähetys?',
          a: 'Mikä tahansa paino, kappaletavarana. Suurilla määrillä kokokontti on edullisempi.',
        },
        {
          q: 'Meritse vai lentäen?',
          a: 'Meritse sopii suunniteltuihin ostoihin ja raskaalle tavaralle: edullista, mutta alk. 55 päivää. Lentäen, kun tavaroilla on kiire tai ne ovat kalliita ja kevyitä.',
        },
        {
          q: 'Autatteko tulliselvityksessä?',
          a: 'Kyllä, se hoituu huolitsijan kautta: ilmoitus, tavaroiden luokittelu, maksujen laskenta ja suoritus.',
        },
        {
          q: 'Kuljetatteko rautateitse?',
          a: 'Emme, emme tarjoa rautatiekuljetuksia. Vain meritse, lentäen ja maanteitse.',
        },
      ],
    },
    {
      slug: 'sea',
      group: 'international',
      meta: {
        title: 'Konttikuljetukset meritse: FCL ja LCL',
        description:
          'Merirahti 20’- ja 40’-konteissa ja yhteislastina Euroopan satamien kautta, toimitus Ukrainassa. Tulliselvitys ovelta ovelle.',
      },
      card: { icon: 'sea', title: 'Merirahti', text: 'FCL-kontit ja LCL', price: 'kuutiometriltä' },
      h1: 'Konttikuljetukset meritse',
      lead: 'Suuret erät meritse kontissa tai yhteislastina Euroopan satamien kautta, sitten maanteitse varastoosi.',
      bullets: ['Kontit 20’, 40’, 40’ HC', 'Yhteislasti alk. 1 m³', 'Satamasta varastoon, ovelta ovelle'],
      cargo: {
        title: 'Mitä meritse kuljetetaan',
        items: ['Suuret tavaraerät', 'Raaka-aineet', 'Laitteet ja työstökoneet', 'Ylimittainen tavara open top -kontissa', 'Elintarvikkeet kylmäkontissa'],
      },
      sections: [
        {
          title: 'FCL vai LCL',
          items: [
            'FCL (full container load): koko kontti on sinun, kannattaa alk. 15–20 m³',
            'LCL (less than container load): maksat omista kuutioistasi tai tonneistasi, lopun täyttää muiden asiakkaiden tavara',
          ],
        },
        {
          title: 'Konttityypit',
          items: ['20’: enintään ~28 t, ~33 m³', '40’: enintään ~27 t, ~67 m³', '40’ High Cube: ~76 m³', 'Open Top ylimittaiselle tavaralle, kylmäkontti elintarvikkeille'],
        },
      ],
      vehicles: ['fura'],
      faq: [
        {
          q: 'Kauanko merirahti kestää?',
          a: 'Kiinasta alk. 55–60 päivää Ukrainaan, mukaan lukien toimitus Euroopan satamasta. Tarkka aika riippuu lastaussatamasta ja laivojen aikataulusta.',
        },
        {
          q: 'Mitä satamia käytätte?',
          a: 'Useimmiten Gdańsk, Gdynia ja Constanța, sitten tavara jatkaa maanteitse Ukrainaan.',
        },
      ],
    },
    {
      slug: 'air',
      group: 'international',
      meta: {
        title: 'Lentorahti Ukrainaan',
        description:
          'Lentorahti Euroopan lentoasemien kautta, sitten maanteitse Ukrainaan. Alk. 14 päivää Kiinasta, kiireelliselle ja arvokkaalle tavaralle. Hinta kilolta.',
      },
      card: { icon: 'air', title: 'Lentorahti', text: 'Kiireellinen ja arvokas tavara', price: 'kilolta' },
      h1: 'Lentorahti',
      lead: 'Kun tavaroilla on kiire. Lentäen Euroopan lentoasemille, sitten maanteitse rajalle, tullin läpi ja ovellesi asti.',
      bullets: ['Alk. 14 päivää Kiinasta', 'Hinta kilolta', 'Tulliselvitys'],
      cargo: {
        title: 'Mitä lähetetään lentäen',
        items: ['Elektroniikka', 'Varaosat', 'Tavaranäytteet', 'Lääkinnälliset tuotteet', 'Vaatteet ja asusteet', 'Kiireelliset varaosat'],
      },
      sections: [
        {
          title: 'Milloin valita lentorahti',
          text: 'Lentorahti maksaa moninkertaisesti merirahtiin verrattuna, mutta on paljon nopeampi. Se sopii kevyelle, arvokkaalle ja kiireelliselle tavaralle, kun seisokki maksaisi enemmän kuin kuljetus.',
        },
        {
          title: 'Miten paino lasketaan',
          text: 'Kahdesta painosta suurempi ratkaisee: todellinen paino tai tilavuuspaino (tilavuus kiloiksi muunnettuna). Siksi kevyet mutta suuret laatikot maksavat enemmän.',
        },
      ],
      vehicles: ['bus'],
      faq: [
        {
          q: 'Mitä ei voi lähettää lentäen?',
          a: 'Vaarallisille tavaroille, joillekin akuille ja nesteille on erityissääntöjä, tai niitä ei oteta vastaan. Kirjoita pyyntöön, mistä tavaroista on kyse.',
        },
      ],
    },
    {
      slug: 'poland',
      group: 'international',
      meta: {
        title: 'Kuljetukset Ukraina – Puola ja Puola – Ukraina',
        description:
          'Kuljetukset Puolaan ja Puolasta: Varsova, Wrocław, Poznań, Gdańsk, Lublin. Puoliperävaunu alk. 1 000 €, pakettiauto alk. 400 €, kappaletavara.',
      },
      card: { icon: 'flag', title: 'Puola', text: 'Suosituin reittimme', price: 'alk. 400 €' },
      h1: 'Tavarankuljetukset Ukraina – Puola',
      lead: 'Ajamme Puolaan ja takaisin joka viikko: pakettiauto, puoliperävaunu tai kappaletavara. Varsova, Wrocław, Poznań, Krakova, Gdańsk, Lublin ja muut kaupungit.',
      bullets: ['Pakettiauto alk. 400 €, puoliperävaunu alk. 1 000 €', 'Kappaletavara, mikä tahansa paino', 'CMR ja tulli'],
      priceFrom: 'alk. 400 €',
      cargo: {
        title: 'Mitä kuljetamme',
        items: ['Tavarat lavoilla', 'Laitteet', 'Huonekalut', 'Rakennustarvikkeet', 'Henkilökohtaiset tavarat', 'Autot ja koneet'],
      },
      sections: [
        {
          title: 'Kaupungit',
          text: 'Varsova, Krakova, Wrocław, Poznań, Łódź, Gdańsk, Gdynia, Szczecin, Lublin, Rzeszów, Chełm, Katowice ja kaikki muut osoitteet Puolassa.',
        },
        {
          title: 'Puolan satamien kautta',
          text: 'Gdańsk ja Gdynia ovat Kiinasta tulevien merikonttien pääportit. Noudamme kontin satamasta ja kuljetamme tavaran maanteitse Ukrainaan.',
        },
      ],
      prices: {
        title: 'Suuntaa antavat hinnat',
        rows: [
          { label: 'Pakettiauto enintään 2 t', value: 'alk. 400 €' },
          { label: 'Puoliperävaunu 22 t', value: 'alk. 1 000 €' },
          { label: 'Kappaletavara', value: 'alk. 0,4 €/km lavalta' },
        ],
        note: 'Hinta riippuu kaupungista, tilavuudesta ja paluukuormasta.',
      },
      vehicles: ['bus', 'fura'],
      faq: [
        {
          q: 'Kauanko toimitus Puolaan kestää?',
          a: 'Se riippuu kaupungista ja odotuksesta rajalla. Logistikko kertoo arvioidun ajan reitillesi.',
        },
      ],
    },
    {
      slug: 'customs',
      group: 'international',
      meta: {
        title: 'Tulliselvitys ja varasto Puolan rajalla',
        description: 'Tuonti- ja vientiselvitys, T1, EUR.1, TIR, varastointi ja uudelleenlastaus Ukrainan ja Puolan rajalla.',
      },
      card: { icon: 'docs', title: 'Tulli ja varasto', text: 'Tulliselvitys, varastointi, uudelleenlastaus', price: 'pyynnöstä' },
      h1: 'Tulliselvitys ja varasto Puolan rajalla',
      lead: 'Yhdessä kumppanien kanssa Puolan rajalla hoidamme asiakirjat ja varastoimme tavaran, jotta se jatkaa matkaa viivytyksettä.',
      bullets: ['Tuonti, vienti, passitus', 'T1, EUR.1, EX, TIR', 'Varastointi, uudelleenlastaus, kokoaminen'],
      sections: [
        {
          title: 'Tulliselvitys',
          items: [
            'T1-asiakirja: laatiminen ja passituksen seuranta',
            'Tuonti: tavaroiden tulliselvitys EU:hun tuotaessa',
            'EX-asiakirja: tavaroiden vienti EU:sta',
            'EUR.1-alkuperätodistus',
            'Passitusilmoitus EU:n ulkopuolisista maista tulevalle tavaralle (Kiina, USA, Etelä-Korea ja muut)',
            'TIR-carnet: laatiminen ja seuranta',
          ],
        },
        {
          title: 'Varasto ja logistiikka',
          items: ['Varastointi', 'Uudelleenlastaus', 'Tavaran kokoaminen ja jakaminen', 'Kuljetuksen etsiminen', 'Tavaran nouto lentoasemilta ja satamista', 'Tavaran myynti passituksen aikana'],
        },
        {
          title: 'Asiakirjat ja neuvonta',
          items: ['Kattava apu tulli- ja kuljetusasiakirjoissa', 'Neuvonta tullimenettelyistä ja ulkomaankaupasta'],
        },
      ],
      vehicles: ['fura'],
      faq: [
        { q: 'Paljonko tulliselvitys maksaa?', a: 'Se riippuu menettelystä ja tavarasta. Kirjoita, mitä kuljetat ja minne, niin kerromme hinnan.' },
        { q: 'Voinko tilata pelkän tullin tai varaston ilman kuljetusta?', a: 'Kyllä, tulliselvityksen ja varastoinnin voi tilata myös erikseen.' },
      ],
    },
    {
      slug: 'asia',
      group: 'international',
      meta: {
        title: 'Tavarankuljetukset Aasiasta Ukrainaan',
        description: 'Tavarat Aasiasta: Kiina, Turkki, Intia, Vietnam. Merikontit ja lentorahti, tulliselvitys.',
      },
      card: { icon: 'china', title: 'Aasia', text: 'Kiina, Turkki, Intia ja muut', price: 'pyynnöstä' },
      h1: 'Tavarankuljetukset Aasiasta Ukrainaan',
      lead: 'Kuljetamme tavaroita Aasian maista meritse tai lentäen: noudosta toimittajalta varastoosi Ukrainassa.',
      bullets: ['Kiina, Turkki, Intia, Vietnam', 'Meritse FCL/LCL tai lentäen', 'Tulliselvitys huolitsijan kautta'],
      cargo: { title: 'Mitä kuljetamme', items: ['Yritystavara', 'Lavat', 'Laitteet', 'Kontit'] },
      sections: [{ title: 'Näin kuljetamme', text: 'Meritse koko- tai yhteiskonteissa, lentäen kiireessä, sitten maanteitse Ukrainassa.' }],
      vehicles: ['fura'],
      faq: [
        { q: 'Paljonko kuljetus Aasiasta maksaa?', a: 'Laskemme jokaisen lähetyksen erikseen: maan, tilavuuden, painon ja kuljetustavan mukaan.' },
        { q: 'Mitä asiakirjoja vaaditaan?', a: 'Lasku ja tavaran asiakirjat; tulliselvityksen tekee huolitsija.' },
      ],
    },
    {
      slug: 'usa',
      group: 'international',
      meta: {
        title: 'Tavarankuljetukset USA – Ukraina',
        description: 'Tavarat USA:sta Ukrainaan ja USA:han: merikontit ja lentorahti, tulliselvitys.',
      },
      card: { icon: 'air', title: 'USA', text: 'Meritse ja lentäen, molempiin suuntiin', price: 'pyynnöstä' },
      h1: 'Tavarankuljetukset USA – Ukraina',
      lead: 'Järjestämme kuljetuksia USA:n ja Ukrainan välillä meritse tai lentäen, ovelta ovelle.',
      bullets: ['Meri: FCL-kontit ja LCL-yhteislasti', 'Lentäen kiireellinen tavara', 'Tulliselvitys huolitsijan kautta'],
      cargo: { title: 'Mitä kuljetamme', items: ['Yritystavara', 'Lavat', 'Laitteet', 'Kontit'] },
      sections: [{ title: 'Näin kuljetamme', text: 'Meritse Euroopan satamien kautta tai lentäen, sitten maanteitse osoitteeseesi.' }],
      vehicles: ['fura'],
      faq: [
        { q: 'Paljonko kuljetus USA:sta maksaa?', a: 'Laskemme jokaisen lähetyksen erikseen: tilavuuden, painon, kaupungin ja kuljetustavan mukaan.' },
        { q: 'Mitä asiakirjoja vaaditaan?', a: 'Lasku ja tavaran asiakirjat; tulliselvityksen tekee huolitsija.' },
      ],
    },
    {
      slug: 'uae',
      group: 'international',
      meta: {
        title: 'Tavarat Emiraateista Ukrainaan ja takaisin',
        description:
          'Kuljetukset Emiraatit – Ukraina: Dubai, Sharjah, Abu Dhabi. FCL- ja LCL-kontit Jebel Alin sataman kautta, kiireelliset lentäen, tulli.',
      },
      card: { icon: 'sea', title: 'Emiraatit', text: 'Dubai, meritse ja lentäen', price: 'pyynnöstä' },
      h1: 'Tavarankuljetukset Emiraatit – Ukraina',
      lead: 'Noudamme tavaran toimittajalta Dubaissa, Sharjahissa tai Abu Dhabissa, kuljetamme sen meritse tai lentäen, tulliselvitämme ja toimitamme varastoosi. Myös toiseen suuntaan: Ukrainasta Emiraatteihin.',
      bullets: ['Dubai, Sharjah, Abu Dhabi', 'Meritse FCL/LCL tai lentäen', 'Tulliselvitys ja toimitus ovelle'],
      priceFrom: 'pyynnöstä',
      intro: {
        title: 'Tuonti Emiraateista avaimet käteen',
        paragraphs: [
          'Emiraatit on yksi maailman suurimmista kaupan solmukohdista. Dubain kautta kulkee tavaraa Aasiasta, Lähi-idästä ja Afrikasta, ja siellä on tuhansia tukkukauppiaita ja vapaa-alueita.',
          'Hoidamme koko ketjun: noudon toimittajalta, kuljetuksen meritse tai lentäen, tulliselvityksen ja toimituksen Ukrainassa. Laskemme molemmat vaihtoehdot ja kerromme, kumpi sopii tavarallesi.',
        ],
      },
      cargo: {
        title: 'Mitä Emiraateista kuljetetaan',
        items: ['Elektroniikka ja kodinkoneet', 'Autonosat ja renkaat', 'Laitteet', 'Rakennustarvikkeet', 'Tavarat verkkomarkkinapaikoille', 'Elintarvikkeet ja juomat', 'Tavarat vapaa-alueilta'],
      },
      sections: [
        {
          title: 'Kuljetustavat',
          items: [
            'Meri: tärkein vaihtoehto suurille erille, kontit Jebel Alin satamasta (Dubai) Euroopan satamien kautta, sitten maanteitse Ukrainaan',
            'Kokokontti (FCL) 20’ tai 40’: maksat koko kontista',
            'Yhteislasti (LCL): maksat vain omista kuutioistasi',
            'Ilma: kiireelliselle, arvokkaalle ja kevyelle tavaralle Dubain lentoasemien kautta',
          ],
        },
        {
          title: 'Näin se etenee',
          items: [
            'Lähetät painon, tilavuuden, tavaralajin, laskun arvon ja toimittajan osoitteen',
            'Sovimme reitistä, ajasta ja hinnasta',
            'Noudamme tavaran toimittajalta tai vapaa-alueelta ja valmistelemme sen lähetykseen',
            'Lähetämme meritse tai lentäen',
            'Tulliselvitys Ukrainassa huolitsijan kautta: ilmoitus, tavarakoodit, maksut',
            'Toimitamme varastoosi tai osoitteeseesi',
          ],
        },
      ],
      prices: {
        title: 'Mistä hinta riippuu',
        rows: [
          { label: 'Paino ja tilavuus', value: 'kg tai m³' },
          { label: 'Kuljetustapa', value: 'meri / ilma' },
          { label: 'Tavaralaji ja tulli', value: 'tavarakoodin mukaan' },
          { label: 'Vakuutus ja pakkaus', value: 'toiveen mukaan' },
        ],
        note: 'Hinnan vahvistamme, kun olemme laskeneet reitin tavarallesi.',
      },
      vehicles: ['fura', 'bus'],
      faq: [
        { q: 'Paljonko kuljetus Emiraateista maksaa?', a: 'Laskemme jokaisen lähetyksen erikseen: painon, tilavuuden, kuljetustavan ja maksujen mukaan. Kirjoita, mitä kuljetat, niin laskemme hinnan.' },
        { q: 'Meritse vai lentäen?', a: 'Meritse sopii suurille ja raskaille erille: edullisempaa mutta hitaampaa. Lentäen, kun tavaroilla on kiire tai ne ovat arvokkaita ja kevyitä.' },
        { q: 'Autatteko tulliselvityksessä?', a: 'Kyllä, se hoituu huolitsijan kautta: ilmoitus, tavaroiden luokittelu, maksujen laskenta ja suoritus.' },
        { q: 'Kuljetatteko myös Ukrainasta Emiraatteihin?', a: 'Kyllä, järjestämme myös vastakkaisen suunnan meritse tai lentäen, vientiselvityksen kanssa.' },
        { q: 'Mitä asiakirjoja vaaditaan?', a: 'Lasku, pakkausluettelo ja tavaran asiakirjat. Muut kuljetus- ja tulliasiakirjat laadimme itse.' },
      ],
    },
    {
      slug: 'slovenia',
      group: 'international',
      meta: {
        title: 'Kuljetukset Ukraina – Slovenia',
        description: 'Kuljetukset Sloveniaan ja Sloveniasta: Ljubljana, Maribor, Koper. Oma ajoneuvo, kappaletavara, tavarat Koperin sataman kautta.',
      },
      card: { icon: 'flag', title: 'Slovenia', text: 'Ljubljana, Maribor, Koperin satama', price: 'pyynnöstä' },
      h1: 'Tavarankuljetukset Ukraina – Slovenia',
      lead: 'Meillä on edustus Sloveniassa, joten tunnemme reitin hyvin. Ajamme Ukrainan ja Slovenian välillä ja Slovenian kautta muualle Eurooppaan.',
      bullets: ['Ljubljana, Maribor, Celje, Koper', 'Oma ajoneuvo tai kappaletavara', 'Tavarat Koperin sataman kautta'],
      cargo: {
        title: 'Mitä kuljetamme',
        items: ['Yritystavara', 'Lavat', 'Laitteet', 'Muuttotavarat', 'Merikontit Koperista'],
      },
      sections: [
        {
          title: 'Koperin satama',
          text: 'Koper on Slovenian satama Adrianmerellä, jonka kautta osa Aasiasta tulevasta tavarasta kulkee Keski-Eurooppaan. Järjestämme kuljetuksen satamasta Ukrainaan tai muihin EU-maihin.',
        },
        {
          title: 'Slovenian kautta',
          text: 'Slovenia on hyvä lähtöpiste ajoille Itävaltaan, Italiaan, Kroatiaan ja Balkanille. Laskemme reitin osoitteeseesi.',
        },
      ],
      vehicles: ['bus', 't5', 't10', 'fura', 'coupler', 'reefer', 'carrier', 'lowbed'],
      faq: [
        {
          q: 'Paljonko kuljetus Sloveniaan maksaa?',
          a: 'Laskemme reitin mukaan: hinta riippuu tilavuudesta, kaupungista ja tavasta (oma ajoneuvo tai kappaletavara). Suuntaa antavasti puoliperävaunu Euroopassa maksaa 1,5 €/km.',
        },
      ],
    },
  ],

  pricesPage: {
    meta: {
      title: 'Kuljetushinnat kilometriltä Ukrainassa ja Euroopassa',
      description:
        'Suuntaa antavat hinnat Ukrainassa: pakettiauto alk. 1,3 €/km, 5 t alk. 1,7, 10 t alk. 2,1, puoliperävaunu alk. 1,5. Euroopan, kantajien ja muuttojen hinnat.',
    },
    h1: 'Tavarankuljetusten hinnat',
    lead: 'Suuntaa antavat hinnat budjetin suunnitteluun. Tarkan hinnan logistikko kertoo pyynnön jälkeen, ja se kirjataan kuljetustilaukseen.',
    ukraineTitle: 'Ukrainassa, oma ajoneuvo',
    ukraineRows: [
      { label: 'Pakettiauto enintään 2 t, enintään 20 m³', value: 'alk. 1,3 €/km' },
      { label: 'Kuorma-auto enintään 5 t', value: 'alk. 1,7 €/km' },
      { label: 'Kuorma-auto enintään 10 t', value: 'alk. 2,1 €/km' },
      { label: 'Puoliperävaunu enintään 22 t', value: 'alk. 1,5 €/km' },
      { label: 'Tandem enintään 120 m³', value: 'alk. 1,7 €/km' },
      { label: 'Kylmäperävaunu 22 t', value: 'alk. 1,7 €/km' },
      { label: 'Kippiauto / viljankuljetusauto', value: 'alk. 2,1 €/km' },
      { label: 'Säiliöauto', value: 'alk. 2,1 €/km' },
      { label: 'Autonkuljetusauto', value: 'alk. 0,9 €/km' },
      { label: 'Nosturiauto', value: 'alk. 2,1 €/km' },
      { label: 'Lavetti (ylimittainen)', value: 'alk. 2,1 €/km' },
      { label: 'Ajoneuvonosturi', value: 'pyynnöstä' },
    ],
    extraTitle: 'Muutot ja lisäpalvelut',
    extraRows: [
      { label: 'Muutto, oma ajoneuvo 15–20 m³', value: 'alk. 1,3 €/km' },
      { label: 'Kappaletavara Ukrainassa', value: 'alk. 0,4 €/km' },
      { label: 'Kantaja', value: 'alk. 6 €/h', note: 'vähintään 2 tuntia' },
    ],
    europeTitle: 'Eurooppa',
    europeRows: [
      { label: 'Pakettiauto enintään 2 t', value: 'alk. 1,2 €/km' },
      { label: 'Puoliperävaunu 22 t', value: 'alk. 1,5 €/km' },
      { label: 'Lava enintään 300 kg (kappaletavara)', value: 'alk. 0,4 €/km' },
      { label: 'Ukraina – Puola, puoliperävaunu', value: 'alk. 1 000 €' },
      { label: 'Ukraina – Saksa, puoliperävaunu', value: 'alk. 2 000 €' },
    ],
    note: 'Hinnat ovat suuntaa antavia ja voivat muuttua. Loppusumma riippuu tavarasta, reitistä ja päivämäärästä.',
    factorsTitle: 'Mikä vaikuttaa hintaan',
    factors: [
      'Etäisyys ja ajoneuvon tyyppi',
      'Tavaran paino, tilavuus ja erityispiirteet',
      'Lastaus- ja purkupaikkojen määrä',
      'Kantajat, takalaitanostin, odotus',
      'Alueen vapaat ajoneuvot ja paluukuormat',
      'Kiireellisyys',
    ],
    faq: [
      {
        q: 'Miksi hintojen edessä on ”alk.”?',
        a: 'Alkaen-hinta on oman ajoneuvon vähimmäishinta kysytyllä reitillä. Ilman paluukuormaa, usean pysähdyksen tai kantajien kanssa hinta on korkeampi.',
      },
      {
        q: 'Voiko hinta muuttua sopimisen jälkeen?',
        a: 'Ei, jos tavaran ja reitin tiedot pysyvät samoina: kirjaamme hinnan kuljetustilaukseen.',
      },
    ],
  },

  contactsPage: {
    meta: {
      title: 'Yhteystiedot: puhelin, Viber, Telegram, WhatsApp',
      description: 'GR Logisticsin puhelin, Viber, Telegram, WhatsApp ja sähköposti. Kiova, Ukraina, ja Slovenia.',
    },
    h1: 'Yhteystiedot',
    lead: 'Soita tai kirjoita meille haluamassasi sovelluksessa. Tarjousta varten kerro reitti sekä tavaran paino ja tilavuus.',
    aboutTitle: 'Meistä',
    about: [
      'GR Logistics järjestää tavarankuljetuksia Ukrainassa ja ulkomaille: maanteitse, meritse ja lentäen. Ajoneuvon valitsemme tavaran mukaan: pakettiautosta puoliperävaunuun, lavettiin, autonkuljetusautoon tai nosturiautoon. Hoidamme myös tulliselvityksen Ukrainassa ja Euroopassa.',
      'Olemme Ukrainassa, Puolassa ja Sloveniassa. Palvelemme sekä yrityksiä että yksityishenkilöitä.',
    ],
    hours: 'Sivuston pyynnöt tulevat meille suoraan Telegramiin',
  },

  thanksPage: {
    meta: { title: 'Kiitos pyynnöstäsi', description: 'Pyyntö vastaanotettu.' },
    h1: 'Kiitos, saimme pyyntösi',
    lead: 'Logistikko soittaa sinulle, käy yksityiskohdat läpi ja kertoo hinnan. Jos on kiire, soita tai kirjoita.',
    next: 'Mitä seuraavaksi tapahtuu',
  },
}
