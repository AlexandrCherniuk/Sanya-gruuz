// Версия сайта: slovensky. Та же структура и факты, что в ua.ts, цены в EUR те же, что в sl.ts.
// Перевод сделан Claude, носитель языка его пока не читал. Ставки ориентировочные, Александр их поправит.
import type { LangContent } from './types'

export const sk: LangContent = {
  ui: {
    skip: 'Na formulár dopytu',
    menu: 'Menu',
    nav: { services: 'Služby', ukraine: 'Po Ukrajine', international: 'Medzinárodná', prices: 'Cenník', contacts: 'Kontakt' },
    menuGroups: { special: 'Špeciálna technika', cargo: 'Náklad a úlohy', europe: 'Európa', overseas: 'Ázia a USA' },
    cta: 'Vypočítať cenu',
    ctaShort: 'Ponuka',
    call: 'Zavolať',
    write: 'Napísať',
    breadcrumbHome: 'Domov',
    city: 'Kyjev',
    location: 'Ukrajina · Poľsko · Slovinsko',
    from: 'od',
    more: 'Viac',
    allServices: 'Všetky služby',
    perKm: '€/km',
    orderVehicle: 'Dopytovať',
    footerAbout:
      'Nákladná preprava po Ukrajine aj do zahraničia: od dodávky po kamión, nadrozmerné náklady, autoprepravníky, žeriavy. Námorná a letecká preprava z Ázie a USA.',
    footerNote: 'Ceny na webe sú orientačné. Presnú cenu vám logistik povie po dopyte a zapíše ju do prepravnej objednávky.',
    rights: 'Všetky práva vyhradené.',
    notFound: {
      title: 'Stránka sa nenašla',
      text: 'Možno bola presunutá. Začnite na úvodnej stránke alebo nám rovno pošlite dopyt na prepravu.',
    },
    routesHead: { route: 'Trasa', km: 'Vzdialenosť', bus: 'Dodávka do 2 t', fura: 'Kamión 22 t' },
    langSwitch: 'Jazyk webu',
    langNote: 'Naši manažéri hovoria po anglicky, španielsky, ukrajinsky a rusky.',
    prev: 'Späť',
    next: 'Ďalej',
    theme: 'Tmavý režim',
    units: { km: 'km', uah: '€' },
  },

  blocks: {
    truck: 'Rozbehnúť kamión',
    trustStrip: [
      { title: 'Od dodávky po podvalník', text: 'Vozidlo podľa hmotnosti a objemu' },
      { title: 'Ukrajina, Európa, Ázia, USA', text: 'Cesta, more, lietadlo' },
      { title: 'Cena v objednávke', text: 'Dohodnutá pred nakládkou' },
      { title: 'Jeden logistik', text: 'Od dopytu po vykládku' },
    ],
    transport: {
      eyebrow: 'Vozidlá',
      title: 'Správne vozidlo pre váš náklad',
      sub: 'Typické rozmery nadstavieb. Pre každú zákazku vyberieme vozidlo s potrebnou nosnosťou, objemom a spôsobom nakládky.',
    },
    steps: {
      eyebrow: 'Ako pracujeme',
      title: 'Štyri kroky k doručeniu',
      sub: 'Vašu prepravu vedie jeden logistik od prvého hovoru po vykládku.',
      items: [
        { title: 'Dopyt', text: 'Vyplňte formulár, zavolajte alebo napíšte: odkiaľ, kam a čo vezieme.' },
        { title: 'Ponuka a objednávka', text: 'Logistik vyberie vozidlo a trasu a povie cenu. Podmienky zapíšeme do prepravnej objednávky.' },
        { title: 'Pristavenie', text: 'Vozidlo príde na nakládku v dohodnutom čase. Vodič zabezpečí spoľahlivé upevnenie nákladu.' },
        { title: 'Doručenie', text: 'Pravidelne vás informujeme, kde je náklad. Sme dostupní kedykoľvek, aby sme rýchlo riešili nečakané situácie aj akýkoľvek problém.' },
      ],
      note: 'Celú sumu treba uhradiť pred začatím vykládky. Manažér môže požiadať o zálohu za rezerváciu vozidla.',
    },
    why: {
      eyebrow: 'Prečo s nami',
      title: 'Váš náklad pod kontrolou',
      sub: 'Žiadne prázdne sľuby: toto naozaj robíme, aby preprava prebehla hladko.',
      items: [
        { icon: 'check', title: 'Vyriešime každý problém', text: 'Vďaka skúsenostiam zvládneme väčšinu situácií na ceste: doklady, povolenia, zdržania na hranici a na colnici.' },
        { icon: 'contract', title: 'Cena sa cestou nemení', text: 'Trasa, termíny a cena sú v objednávke ešte pred nakládkou.' },
        { icon: 'chat', title: 'Logistik je stále na príjme', text: 'Telefón, Viber, Telegram, WhatsApp. Povieme vám, kde je vozidlo a kedy dorazí.' },
        { icon: 'clock', title: 'Vozidlo hneď', text: 'Pri 95 % zákaziek na dokládku je vozidlo na mieste nakládky do 2 hodín. Logistikovi môžete zavolať kedykoľvek: pracujeme nepretržite.' },
        { icon: 'shield', title: 'Poistenie nákladu', text: 'Náklad poisťujeme proti poškodeniu cez spoľahlivých partnerov, s krytím až 1 000 000 €.' },
        { icon: 'docs', title: 'Doklady na medzinárodnú prepravu', text: 'CMR, sprievodné doklady a colné vybavenie cez colného agenta na medzinárodných trasách.' },
      ],
    },
    routes: {
      eyebrow: 'Orientačné ceny',
      title: 'Obľúbené trasy z Kyjeva',
      sub: 'Výpočet podľa minimálnej sadzby za samostatné vozidlo. Dokládka vyjde lacnejšie.',
      note: 'Orientačne podľa sadzby „od“. Cenu ovplyvňuje hmotnosť, objem, nakládka a vyťaženosť trasy. Presnú sumu vám povie logistik.',
      list: [
        { from: 'Kyjev', to: 'Ľvov', km: 540 },
        { from: 'Kyjev', to: 'Odesa', km: 475 },
        { from: 'Kyjev', to: 'Dnipro', km: 480 },
        { from: 'Kyjev', to: 'Charkov', km: 480 },
        { from: 'Kyjev', to: 'Vinnycja', km: 270 },
        { from: 'Kyjev', to: 'Rivne', km: 330 },
        { from: 'Kyjev', to: 'Černovice', km: 530 },
        { from: 'Kyjev', to: 'Užhorod', km: 790 },
      ],
    },
    faq: { eyebrow: 'Otázky', title: 'Časté otázky' },
    clients: {
      eyebrow: 'Pre koho jazdíme',
      title: 'Zverujú nám svoje náklady',
      sub: 'Vozíme pre veľké firmy, malé podniky aj súkromných zákazníkov. Pre každý náklad nájdeme správne vozidlo a najlepšiu trasu.',
      logosTitle: 'Medzi našimi klientmi',
      items: [
        { icon: 'business', title: 'Malé a stredné firmy', text: 'Pravidelné dodávky, paletový tovar, rozvoz zákazníkom po celej Ukrajine.' },
        { icon: 'store', title: 'Živnostníci a e-shopy', text: 'Zásielky z Ázie, USA a Európy, doručenie do skladu alebo priamo kupujúcemu.' },
        { icon: 'factory', title: 'Výrobcovia', text: 'Suroviny do závodu, hotové výrobky distribútorovi, zariadenia.' },
        { icon: 'build', title: 'Stavebné firmy', text: 'Stavebný materiál, stroje na podvalníku, nákladné auto s hydraulickou rukou a autožeriav na stavbu.' },
        { icon: 'agro', title: 'Poľnohospodárstvo', text: 'Poľnohospodárska technika, obilie, hnojivá, sypké náklady sklápačmi.' },
        { icon: 'home', title: 'Súkromní zákazníci', text: 'Sťahovanie, nábytok a spotrebiče, autá z Európy.' },
      ],
    },
    cta: {
      title: 'Vypočítame prepravu vášho nákladu',
      text: 'Nechajte nám telefón a trasu. Logistik vám zavolá, vyberie vozidlo a povie cenu.',
      button: 'Vypočítať cenu',
      or: 'alebo nám napíšte',
      orMobile: 'Napíšte nám cez',
    },
    related: 'Ďalšie služby',
    cargoTitle: 'Čo vozíme',
    pricesTitle: 'Cenník',
  },

  home: {
    meta: {
      title: 'Nákladná preprava Slovensko – Ukrajina a Európa | GR Logistics',
      description:
        'Nákladná preprava medzi Slovenskom, Európou a Ukrajinou aj po celej Ukrajine: dodávka, kamión, nadrozmerný náklad, autoprepravník. Námorná a letecká preprava.',
    },
    eyebrow: 'Cesta · Lietadlo · More',
    h1: 'Nákladná preprava',
    h1Accent: 'po Ukrajine aj do zahraničia',
    lead: 'Nájdeme vozidlo pre váš náklad a do 2 hodín ho pristavíme na akékoľvek miesto. Jazdíme po celej Ukrajine a Európe, po mori aj letecky vozíme z Ázie a USA a zariadime colné vybavenie.',
    bullets: ['Dodávka od 1,2 €/km, kamión od 1,5 €/km v Európe', 'Samostatné vozidlo alebo dokládka vaším smerom', 'Logistik k dispozícii 24 hodín denne', 'Podmienky zapísané v objednávke'],
    faq: [
      {
        q: 'Ako zistím cenu prepravy?',
        a: 'Vyplňte formulár alebo zavolajte. Logistik overí trasu, hmotnosť a objem, vyberie vozidlo a povie cenu. Po vašom súhlase podpíšeme prepravnú objednávku a rezervujeme vozidlo na váš termín.',
      },
      {
        q: 'Z čoho sa cena skladá?',
        a: 'Základom je vzdialenosť a typ vozidla. Vplyv má aj hmotnosť a objem, osobitosti nákladu (krehký, nadrozmerný), počet miest nakládky, nakladači a vyťaženosť trasy: jazda bez spätného nákladu stojí viac.',
      },
      {
        q: 'Ako prepraviť lacnejšie?',
        a: 'Ak náklad zaberie len časť vozidla, oplatí sa dokládka: platíte len za svoje miesto. Musíte sa však prispôsobiť termínu hlavnej jazdy.',
      },
      {
        q: 'Kto zodpovedá za náklad na ceste?',
        a: 'Za náklad zodpovedá dopravca podľa objednávky. Vodič pri nakládke kontroluje jeho stav a upevnenie. Pri medzinárodných jazdách platí poistenie CMR, rozšírené poistenie je možné na želanie.',
      },
      {
        q: 'Ako sa platí?',
        a: 'Spôsob platby uvádzame v prepravnej objednávke. Celú sumu treba uhradiť pred začatím vykládky. Manažér môže požiadať o zálohu za rezerváciu vozidla.',
      },
      {
        q: 'Môžem si objednať aj nakladačov?',
        a: 'Áno. Zabezpečíme ľudí na nakládku aj vykládku, pri sťahovaní aj demontáž nábytku a balenie.',
      },
      {
        q: 'Môžem ísť s nákladom?',
        a: 'Áno, v dodávkach aj nákladných autách býva miesto pre spolujazdca. Uveďte to v dopyte, aby sme vybrali vhodné vozidlo.',
      },
      {
        q: 'Jazdíte aj mimo Ukrajiny?',
        a: 'Áno. Vozíme z Ukrajiny do európskych krajín a späť, po Európe a po mori aj letecky dovážame náklady z Ázie a USA.',
      },
    ],
  },

  vehicles: [
    {
      id: 'bus',
      name: 'Dodávka',
      use: 'Sťahovanie, nábytok, spotrebiče, malé zásielky',
      specs: [
        { label: 'Nosnosť', value: '1–2 t' },
        { label: 'Objem', value: 'do 20 m³' },
        { label: 'Ložný priestor, D×Š×V', value: 'do 4,8×2,2×2,2 m' },
        { label: 'Palety', value: 'do 8–10' },
      ],
      price: 'od 1,3 €/km',
    },
    {
      id: 't5',
      name: 'Nákladné auto 5 t',
      use: 'Komerčný náklad, palety, sťahovanie kancelárií',
      specs: [
        { label: 'Nosnosť', value: 'do 5 t' },
        { label: 'Objem', value: 'do 36–45 m³' },
        { label: 'Ložný priestor, D×Š×V', value: 'do 7,2×2,45×2,5 m' },
        { label: 'Palety', value: 'do 15–18' },
      ],
      price: 'od 1,7 €/km',
    },
    {
      id: 't10',
      name: 'Nákladné auto 10 t',
      use: 'Stavebný materiál, zariadenia, väčšie zásielky',
      specs: [
        { label: 'Nosnosť', value: 'do 10 t' },
        { label: 'Objem', value: 'do 50 m³' },
        { label: 'Ložný priestor, D×Š×V', value: 'do 9×2,45×2,7 m' },
        { label: 'Palety', value: 'do 22' },
      ],
      price: 'od 2,1 €/km',
    },
    {
      id: 'fura',
      name: 'Kamión s návesom (plachta)',
      use: 'Celovozové náklady po Ukrajine a do Európy',
      specs: [
        { label: 'Nosnosť', value: 'do 22 t' },
        { label: 'Objem', value: '86–92 m³' },
        { label: 'Ložný priestor, D×Š×V', value: '13,6×2,45×2,7 m' },
        { label: 'Palety', value: 'do 33–34' },
      ],
      price: 'od 1,5 €/km',
    },
    {
      id: 'coupler',
      name: 'Súprava s prívesom (tandem)',
      use: 'Ľahký objemný náklad, kde rozhodujú kubíky',
      specs: [
        { label: 'Nosnosť', value: 'do 22 t' },
        { label: 'Objem', value: '110–120 m³' },
        { label: 'Ložný priestor', value: '2 × 7,7 m' },
        { label: 'Palety', value: 'do 36–38' },
      ],
      price: 'od 1,7 €/km',
    },
    {
      id: 'carrier',
      name: 'Autoprepravník',
      use: 'Nové aj ojazdené autá, viac áut na jednu jazdu',
      specs: [
        { label: 'Kapacita', value: 'do 8 osobných áut' },
        { label: 'Varianty', value: 'odťahové vozidlo, otvorený, uzavretý' },
        { label: 'Tiež', value: 'motocykle, havarované autá' },
      ],
      price: 'od 0,9 €/km',
    },
    {
      id: 'lowbed',
      name: 'Podvalník',
      use: 'Stavebné a poľnohospodárske stroje, nadrozmerný náklad',
      specs: [
        { label: 'Nosnosť', value: 'do 400 t' },
        { label: 'Plošina', value: 'nízka, rozťahovacia' },
        { label: 'Povolenia', value: 'zariadime pre trasu' },
      ],
      price: 'od 2,1 €/km',
    },
    {
      id: 'manipulator',
      name: 'Nákladné auto s hydraulickou rukou',
      use: 'Nakládka bez autožeriava: tvárnice, kiosky, zariadenia',
      specs: [
        { label: 'Plošina', value: '6–8 m' },
        { label: 'Žeriav', value: 'od 3 do 7 t' },
        { label: 'Preprava', value: 'do 10 t' },
      ],
      price: 'od 2,1 €/km',
    },
    {
      id: 'reefer',
      name: 'Chladiarenské vozidlo',
      use: 'Potraviny, lieky, kvety pri správnej teplote',
      specs: [
        { label: 'Nosnosť', value: 'od 1,5 do 22 t' },
        { label: 'Teplota', value: 'od −20 do +20 °C' },
        { label: 'Palety', value: 'do 33' },
      ],
      price: 'od 1,7 €/km',
    },
    {
      id: 'tipper',
      name: 'Sklápač / vozidlo na obilie',
      use: 'Piesok, štrk, zemina, obilie, hnojivá',
      specs: [
        { label: 'Objem', value: '20–60 m³' },
        { label: 'Nosnosť', value: 'do 25–40 t' },
        { label: 'Vykládka', value: 'sklápaním' },
      ],
      price: 'od 2,1 €/km',
    },
    {
      id: 'tanker',
      name: 'Cisterna',
      use: 'Potravinárske a technické kvapaliny, olej, palivo',
      specs: [
        { label: 'Objem', value: '20–40 m³' },
        { label: 'Typy', value: 'potravinárska, chemická, na palivo' },
      ],
      price: 'od 2,1 €/km',
    },
    {
      id: 'crane',
      name: 'Autožeriav',
      use: 'Zdvíhanie a montáž ťažkých bremien na mieste',
      specs: [
        { label: 'Nosnosť žeriava', value: '25–50 t' },
        { label: 'Účtovanie', value: 'po hodinách, minimálny čas' },
      ],
      price: 'na dopyt',
    },
  ],

  hubs: [
    {
      slug: 'ukraine',
      meta: {
        title: 'Nákladná preprava po Ukrajine',
        description:
          'Preprava medzi mestami na Ukrajine: dodávka do 2 t, nákladné autá 5–10 t, kamión 22 t, nadrozmerné náklady. Od 1,3 €/km, samostatné vozidlo alebo dokládka.',
      },
      h1: 'Nákladná preprava po Ukrajine',
      lead: 'Jazdíme medzi všetkými mestami a dedinami Ukrajiny: od pár škatúľ v dokládke po plný kamión alebo nadrozmerný náklad na podvalníku.',
      bullets: ['Dodávka, nákladné autá 5–10 t, kamión 22 t', 'Samostatné vozidlo alebo dokládka', 'Nakladači podľa potreby'],
      sections: [
        {
          title: 'Čo robíme',
          items: [
            'Prepravy medzi mestami: Kyjev, Ľvov, Odesa, Dnipro, Charkov, Vinnycja, Užhorod a akékoľvek iné miesto',
            'Kompletné sťahovanie bytov a kancelárií',
            'Komerčný náklad: palety, zariadenia, stavebný materiál',
            'Dokládka pre malé zásielky',
            'Nadrozmerné náklady, stroje, autoprepravníky, autá s hydraulickou rukou, autožeriavy',
            'Chladiarenské vozidlá, sklápače a vozidlá na obilie, cisterny',
          ],
        },
        {
          title: 'Ako počítame cenu',
          text: 'Sadzba závisí od typu vozidla a vzdialenosti. Na sumu má vplyv aj hmotnosť a objem, počet miest nakládky, potreba nakladačov a vyťaženosť trasy. Sadzby „od“ na webe sú orientačné, presnú cenu vám logistik povie po dopyte.',
        },
      ],
      faq: [
        {
          q: 'Koľko stojí preprava po Ukrajine?',
          a: 'Samostatná dodávka do 2 t stojí od 1,3 €/km, nákladné auto 5 t od 1,7, auto 10 t od 2,1, kamión 22 t od 1,5 €/km. Presná cena závisí od nákladu a trasy.',
        },
        {
          q: 'Ako rýchlo môže vozidlo prísť?',
          a: 'Závisí to od voľných vozidiel v regióne. Často ho nájdeme na ten istý alebo nasledujúci deň; na pevný termín je lepšie rezervovať vopred.',
        },
        {
          q: 'Jazdíte aj do malých obcí a dedín?',
          a: 'Áno, adresa nakládky aj vykládky môže byť kdekoľvek okrem oblastí aktívnych bojov.',
        },
        {
          q: 'Môže ísť s nákladom sprievod?',
          a: 'Áno, v dodávkach a nákladných autách býva miesto pre sprievod. Uveďte to v dopyte.',
        },
      ],
    },
    {
      slug: 'international',
      meta: {
        title: 'Medzinárodná preprava: Ukrajina – Európa, Ázia, USA',
        description:
          'Preprava zo Slovenska a Európy na Ukrajinu a späť, jazdy po Európe, dovoz z Ázie a USA po mori aj letecky. Samostatné vozidlo, dokládka, kontajnery.',
      },
      h1: 'Medzinárodná nákladná preprava',
      lead: 'Vozíme náklady z Ukrajiny do Európy a späť, po Európe a zabezpečujeme dovoz tovaru z Ázie a USA po mori alebo letecky.',
      bullets: ['Ukrajina ↔ Európa, jazdy v rámci EÚ', 'Dovoz z Ázie a USA: more, lietadlo', 'Doklady a colné vybavenie'],
      sections: [
        {
          title: 'Krajiny',
          text: 'Slovensko, Poľsko, Nemecko, Česko, Maďarsko, Rumunsko, Bulharsko, Rakúsko, Slovinsko, Chorvátsko, Taliansko, Francúzsko, Španielsko, Holandsko, Belgicko, Pobaltie a ďalšie. Pre každú trasu vyberieme vozidlo a spôsob dopravy.',
        },
        {
          title: 'Od dverí k dverám',
          items: [
            'Vozidlo podľa hmotnosti, objemu a druhu nákladu',
            'Nakládka na adrese odosielateľa',
            'CMR a sprievodné doklady, colné vybavenie cez colného agenta',
            'Doručenie až k dverám príjemcu',
          ],
        },
      ],
      faq: [
        {
          q: 'Ako sa počíta cena medzinárodnej prepravy?',
          a: 'Po ceste za kilometer alebo pevnou cenou za trasu: dodávka do 2 t asi 1,2 €/km, kamión 22 t 1,5 €/km, paleta v dokládke od 0,4 €/km. More a lietadlo za meter kubický alebo kilogram.',
        },
        {
          q: 'Kto vybaví clo?',
          a: 'Colné vybavenie prebieha cez partnerského colného agenta. Od vás potrebujeme faktúru, packing list a ďalšie doklady k tovaru.',
        },
        {
          q: 'Môžem poslať malú zásielku?',
          a: 'Áno, akákoľvek hmotnosť v dokládke. Z Číny v zbernom kontajneri alebo letecky.',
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
        title: 'Dodávka do 2 t po Ukrajine od 1,3 €/km',
        description:
          'Dodávka do 2 t a 20 m³ na sťahovanie, nábytok a malé zásielky. Samostatné vozidlo alebo dokládka, možnosť ísť s nákladom, nakladači.',
      },
      card: { icon: 'bus', title: 'Dodávka do 2 t', text: 'Sťahovanie, nábytok, spotrebiče, malé zásielky', price: 'od 1,3 €/km' },
      h1: 'Preprava dodávkou do 2 ton',
      lead: 'Dodávka typu Sprinter, Crafter alebo Master: priestranná, rýchla a výhodná pre malé náklady po celej Ukrajine.',
      bullets: ['Do 2 t a do 20 m³', 'Môžete ísť s nákladom', 'Nakladači podľa potreby'],
      priceFrom: 'od 1,3 €/km',
      intro: {
        title: 'Dodávka pre malé náklady',
        paragraphs: [
          'Dodávka je najčastejšia voľba pre náklad do 2 ton. Na ceste je rýchla, ľahko sa dostane do dvora aj k vchodu a 20 m³ stačí na sťahovanie bytu alebo zásielku tovaru pre obchod.',
          'Vozidlo príde na vašu adresu, vodič náklad upevní popruhmi a ide rovno do cieľa bez prekládky. V prípade potreby ide v kabíne sprievod a na nakládku prídu nakladači.',
        ],
      },
      cargo: {
        title: 'Čo vozíme dodávkou',
        items: ['Veci a nábytok pri sťahovaní', 'Domáce spotrebiče', 'Škatule, balíky', 'Tovar na 1–8 paletách', 'Náhradné diely', 'Vybavenie obchodu alebo kancelárie'],
      },
      sections: [
        {
          title: 'Kedy stačí dodávka',
          text: 'Dodávka sa hodí na jedno- až dvojizbový byt, malú kanceláriu alebo zásielku tovaru do 2 ton. Ak náklad zaberie menej ako polovicu priestoru, ponúkneme dokládku, ktorá je lacnejšia.',
        },
        {
          title: 'Čo je v cene',
          items: ['Príchod na vašu adresu', 'Popruhy na upevnenie nákladu', 'Miesto pre sprievod', 'Ďalšie miesto nakládky po dohode'],
        },
      ],
      prices: {
        title: 'Ceny dodávky',
        rows: [
          { label: 'Samostatná dodávka do 2 t', value: 'od 1,3 €/km' },
          { label: 'Veci a nábytok (sťahovanie)', value: 'od 1,3 €/km' },
          { label: 'Dokládka', value: 'od 0,4 €/km' },
          { label: 'Nakladač', value: 'od 6 €/h', note: 'minimálne 2 hodiny' },
        ],
        note: 'Sadzby sú orientačné. Presnú cenu vám logistik povie po dopyte.',
      },
      vehicles: ['bus', 't5'],
      faq: [
        {
          q: 'Koľko sa zmestí do dodávky?',
          a: 'Priestor do 20 m³ je približne obsah garsónky: skriňa, pohovka, posteľ, chladnička, práčka a 15–20 škatúľ.',
        },
        {
          q: 'Môžem ísť s nákladom?',
          a: 'Áno, v kabíne býva jedno alebo dve miesta pre spolujazdcov. Uveďte to v dopyte.',
        },
        {
          q: 'Pomôže vodič s nakládkou?',
          a: 'Vodič náklad upevní v ložnom priestore. Na nosenie je lepšie objednať nakladačov: zabezpečíme ich na nakládku aj vykládku.',
        },
      ],
    },
    {
      slug: 'trucks',
      group: 'ukraine',
      meta: {
        title: 'Preprava nákladným autom 5 a 10 t po Ukrajine od 1,7 €/km',
        description:
          'Nákladné autá 5 t a 10 t na komerčný náklad, palety, zariadenia a stavebný materiál. Plachta, izotermická nadstavba, hydraulické čelo. Od 1,7 €/km.',
      },
      card: { icon: 'truck', title: 'Nákladné autá 5–10 t', text: 'Komerčný náklad, palety, zariadenia', price: 'od 1,7 €/km' },
      h1: 'Preprava nákladným autom 5 a 10 ton',
      lead: 'Stredne veľké nákladné autá pre firmy: zásielky tovaru, palety, zariadenia, stavebný materiál. Nadstavbu vyberieme podľa nákladu a spôsobu nakládky.',
      bullets: ['Do 10 t a do 50 m³', 'Plachta, izoterma, hydraulické čelo', 'Nakládka zhora, z boku, zozadu'],
      priceFrom: 'od 1,7 €/km',
      intro: {
        title: 'Nákladné autá pre firmy',
        paragraphs: [
          'Autá na 5 a 10 ton pokryjú väčšinu potrieb firiem: zásobovanie skladu, rozvoz zákazníkom, prepravu zariadení a stavebného materiálu. Cenou aj kapacitou sú medzi dodávkou a kamiónom.',
          'Nadstavbu volíme podľa nákladu: plachtu, keď sa nakladá z boku alebo zhora, skriňu pre tovar, ktorému prekáža prach, izotermu alebo chladiareň na potraviny a hydraulické čelo, keď na mieste nie je vysokozdvižný vozík.',
        ],
      },
      cargo: {
        title: 'Čo vozíme',
        items: ['Tovar na paletách', 'Stavebný materiál', 'Zariadenia a obrábacie stroje', 'Generátory', 'Káble a hutný materiál', 'Nábytok a spotrebiče vo väčšom množstve', 'Tovar v škatuliach, vreciach, big bagoch', 'Poľnohospodárske produkty'],
      },
      sections: [
        {
          title: 'Nadstavby',
          items: ['Plachta: univerzálna, úplne otvárateľná', 'Uzavretá kovová skriňa', 'Izoterma a chladiareň na potraviny', 'Hydraulické čelo na nakládku bez vysokozdvižného vozíka'],
        },
        {
          title: 'Pre firmy',
          text: 'Prevezmeme pravidelné dodávky do skladov a obchodov, dopravu od výrobcu k zákazníkovi aj sťahovanie kancelárií a skladov. Podmienky a spôsob platby sú v zmluve.',
        },
      ],
      prices: {
        title: 'Ceny nákladných áut',
        rows: [
          { label: 'Nákladné auto do 5 t', value: 'od 1,7 €/km' },
          { label: 'Nákladné auto do 10 t', value: 'od 2,1 €/km' },
          { label: 'Dokládka', value: 'po dohode' },
        ],
        note: 'Sadzby sú orientačné. Cena závisí od hmotnosti, objemu, nadstavby a trasy.',
      },
      vehicles: ['t5', 't10'],
      faq: [
        {
          q: 'Aké auto potrebujem: 5 alebo 10 ton?',
          a: 'Riaďte sa hmotnosťou a počtom paliet: do 15–18 paliet a 5 t päťtonové, do 22 paliet a 10 t desaťtonové. Logistik vám poradí podľa údajov o náklade.',
        },
        {
          q: 'Máte vozidlá s hydraulickým čelom?',
          a: 'Áno, keď na mieste nie je vysokozdvižný vozík, nájdeme auto s hydraulickým čelom. Uveďte to v dopyte.',
        },
        {
          q: 'Môžete voziť potraviny?',
          a: 'Áno, na potraviny vyberieme izotermické alebo chladiarenské vozidlo so správnou teplotou.',
        },
      ],
    },
    {
      slug: 'fura',
      group: 'ukraine',
      meta: {
        title: 'Kamión 22 t: celovozové náklady po Ukrajine od 1,5 €/km',
        description:
          'Kamión 22 t, 86–92 m³, 33 paliet, aj tandemy do 120 m³. Celovozové náklady po Ukrajine a do Európy. Od 1,5 €/km.',
      },
      card: { icon: 'trailer', title: 'Kamión 22 t a tandem', text: 'Celovozové náklady, do 34 paliet', price: 'od 1,5 €/km' },
      h1: 'Celovozová preprava kamiónom, 22 ton',
      lead: 'Plachtové návesy a tandemy na veľké zásielky: do 22 ton, do 34 paliet alebo do 120 m³ ľahkého objemného nákladu.',
      bullets: ['Do 22 t, 86–120 m³', 'Do 33–38 paliet', 'Plachta sa otvorí celá'],
      priceFrom: 'od 1,5 €/km',
      intro: {
        title: 'Celý náklad v jednom vozidle',
        paragraphs: [
          'Kamión je najlacnejší spôsob, ako previezť veľkú zásielku: v prepočte na tonu alebo paletu zaplatíte menej ako pri menšom aute.',
          'S kamiónmi jazdíme po celej Ukrajine aj do európskych krajín. Na ľahký, ale objemný náklad ponúkame tandemy do 120 m³, na potraviny chladiarenské vozidlá.',
        ],
      },
      cargo: {
        title: 'Čo vozíme kamiónom',
        items: ['Tovar na paletách', 'Stavebný materiál', 'Oceľové konštrukcie', 'Obaly', 'Nábytok', 'Obilie v big bagoch', 'Potraviny (chladené)', 'Ľahký objemný náklad (tandem)'],
      },
      sections: [
        {
          title: 'Náves alebo tandem',
          text: 'Štandardný náves je dlhý 13,6 m a pojme 86–92 m³. Ak je náklad ľahký, ale objemný, oplatí sa tandem: dva priestory po 7,7 m dajú až 120 m³.',
        },
        {
          title: 'Spôsoby nakládky',
          items: ['Zozadu z rampy', 'Z boku pri odkrytej plachte', 'Zhora, bez stĺpikov a priečok', 'Viac miest nakládky alebo vykládky'],
        },
      ],
      prices: {
        title: 'Ceny kamióna',
        rows: [
          { label: 'Kamión 22 t (plachta)', value: 'od 1,5 €/km' },
          { label: 'Tandem do 120 m³', value: 'od 1,7 €/km' },
          { label: 'Kamión po Európe', value: 'od 1,5 €/km' },
        ],
        note: 'Sadzby sú orientačné. Cena závisí od trasy, sezóny a spätného nákladu.',
      },
      vehicles: ['fura', 'coupler'],
      faq: [
        {
          q: 'Koľko paliet sa zmestí do kamióna?',
          a: 'Do štandardného návesu 13,6 m sa zmestí 33–34 europaliet, do tandemu až 36–38.',
        },
        {
          q: 'Môžem naložiť na jednom mieste a vyložiť na viacerých?',
          a: 'Áno, trasu s viacerými zastávkami dohodneme vopred a započítame ju do ceny.',
        },
        {
          q: 'Jazdíte s kamiónmi do zahraničia?',
          a: 'Áno, jazdíme do európskych krajín a späť. Orientačná sadzba je 1,5 €/km.',
        },
      ],
    },
    {
      slug: 'negabaryt',
      group: 'ukraine',
      meta: {
        title: 'Nadrozmerná preprava podvalníkom od 2,1 €/km',
        description:
          'Nadrozmerné a ťažké náklady do 400 t: stavebné a poľnohospodárske stroje, zariadenia, modulárne stavby. Podvalníky, plošiny, povolenia a plán trasy.',
      },
      card: { icon: 'oversized', title: 'Nadrozmerné náklady', text: 'Stroje a zariadenia do 400 t', price: 'od 2,1 €/km' },
      h1: 'Preprava nadrozmerných nákladov',
      lead: 'Na podvalníkoch a plošinách vozíme to, čo sa nezmestí do bežného vozidla: stroje, zariadenia, konštrukcie, listy veterných turbín a transformátory. Po Ukrajine aj do zahraničia. Zariadime povolenia a naplánujeme trasu.',
      bullets: ['Do 400 t', 'Podvalníky a rozťahovacie návesy', 'Povolenia a trasa pre váš náklad', 'Po Ukrajine aj do zahraničia'],
      priceFrom: 'od 2,1 €/km',
      cargo: {
        title: 'Čo vozíme',
        items: ['Bagre, nakladače, buldozéry', 'Traktory a kombajny', 'Cestné stroje', 'Priemyselné zariadenia a výrobné linky', 'Oceľové konštrukcie, nádrže', 'Kiosky, bunky, modulárne stavby', 'Betónové dielce, dosky', 'Listy veterných turbín', 'Transformátory a energetické zariadenia'],
      },
      sections: [
        {
          title: 'Ako to prebieha',
          items: [
            'Pošlete nám rozmery, hmotnosť a fotografie nákladu',
            'Vyberieme podvalník alebo plošinu',
            'Naplánujeme trasu podľa mostov, elektrického vedenia a obmedzení',
            'Zariadime povolenia na prepravu',
            'V prípade potreby zabezpečíme sprievod a žeriav na nakládku',
          ],
        },
      ],
      prices: {
        title: 'Ceny nadrozmernej prepravy',
        rows: [
          { label: 'Podvalník po Ukrajine', value: 'od 2,1 €/km' },
          { label: 'Povolenia a sprievod', value: 'účtujeme osobitne' },
        ],
        note: 'Každú prepravu počítame osobitne: cena závisí od rozmerov, hmotnosti a trasy.',
      },
      vehicles: ['lowbed', 'manipulator', 'crane'],
      faq: [
        {
          q: 'Čo je nadrozmerný náklad?',
          a: 'Náklad širší ako 2,6 m, vyšší ako 4 m aj s vozidlom, dlhší ako 22 m alebo ťažší, než dovoľuje zaťaženie nápravy. Vyžaduje povolenia a schválenú trasu.',
        },
        {
          q: 'Ako dlho trvajú povolenia?',
          a: 'Závisí to od rozmerov a trasy. S nadrozmerným nákladom sa preto ozvite radšej v predstihu.',
        },
        {
          q: 'Dokážete doviezť stroje z Európy?',
          a: 'Áno, s podvalníkmi jazdíme zo Slovenska, Poľska, Nemecka a ďalších krajín EÚ na Ukrajinu.',
        },
      ],
    },
    {
      slug: 'avtovoz',
      group: 'ukraine',
      meta: {
        title: 'Preprava áut na Ukrajinu a po Ukrajine',
        description:
          'Preprava áut autoprepravníkom a odťahovým vozidlom po Ukrajine a z Európy: osobné autá, motocykle, elektromobily, havarované autá. Otvorené aj uzavreté.',
      },
      card: { icon: 'car', title: 'Autoprepravník', text: 'Autá po Ukrajine a z Európy', price: 'od 0,9 €/km' },
      h1: 'Preprava áut',
      lead: 'Jedno auto privezieme na odťahovom vozidle, viac áut na autoprepravníku: po Ukrajine, z Európy na Ukrajinu a späť.',
      bullets: ['Odťahové vozidlo na 1–2 autá, prepravník až na 8', 'Otvorené aj uzavreté prepravníky', 'Havarované a nepojazdné autá'],
      priceFrom: 'od 0,9 €/km',
      cargo: {
        title: 'Čo vozíme',
        items: ['Osobné autá', 'SUV a minivany', 'Elektromobily', 'Motocykle a štvorkolky', 'Havarované autá', 'Nové autá od predajcov'],
      },
      sections: [
        {
          title: 'Varianty',
          items: ['Odťahové vozidlo na jedno alebo dve autá: rýchlo, bez čakania na plné naloženie', 'Prepravník až na 8 áut: lacnejšie na jedno auto', 'Uzavretý prepravník na drahé autá a veterány'],
        },
        {
          title: 'Z Európy',
          text: 'Dovezieme autá zo Slovenska, Litvy, Poľska, Nemecka a ďalších krajín: z aukcie, od predajcu alebo od súkromného majiteľa. Pomôžeme s dokladmi na prechod hranice.',
        },
      ],
      prices: {
        title: 'Ceny prepravy áut',
        rows: [
          { label: 'Po Ukrajine', value: 'od 0,9 €/km' },
          { label: 'Z Litvy na Ukrajinu', value: 'od 850 €' },
        ],
        note: 'Cena závisí od modelu, hmotnosti, trasy a počtu áut.',
      },
      vehicles: ['carrier'],
      faq: [
        {
          q: 'Prepravíte auto, ktoré nejazdí?',
          a: 'Áno, naložíme ho navijakom. Stav auta opíšte v dopyte.',
        },
        {
          q: 'Je auto na ceste poistené?',
          a: 'Za auto zodpovedá dopravca podľa zmluvy. Ďalšie poistenie je možné na želanie.',
        },
      ],
    },
    {
      slug: 'manipulator',
      group: 'ukraine',
      meta: {
        title: 'Auto s hydraulickou rukou v Kyjeve a po Ukrajine',
        description:
          'Nákladné auto s plošinou 6–8 m a žeriavom do 7 t: nakládka a doprava tvárnic, kioskov, zariadení a stavebného materiálu bez osobitného autožeriava.',
      },
      card: { icon: 'manipulator', title: 'Nákladné auto s hydraulickou rukou', text: 'Samo naloží a dovezie', price: 'od 2,1 €/km' },
      h1: 'Nákladné auto s hydraulickou rukou',
      lead: 'Nákladné auto s vlastným žeriavom náklad samo naloží, dovezie a vyloží aj tam, kde nie je vysokozdvižný vozík ani autožeriav.',
      bullets: ['Plošina 6–8 m', 'Žeriav od 3 do 7 t', 'Kyjev, okolie a celá Ukrajina'],
      priceFrom: 'od 2,1 €/km',
      cargo: {
        title: 'Čo vozíme',
        items: ['Stavebný materiál na paletách', 'Betónové skruže, tvárnice, dosky', 'Kiosky, stavebné bunky', 'Generátory, zariadenia', 'Kontajnery', 'Trezory a ťažké predmety'],
      },
      sections: [
        {
          title: 'Prečo auto s hydraulickou rukou',
          text: 'Nemusíte objednávať žeriav a nákladné auto osobitne: jedno vozidlo zvládne všetko. Na malých stavbách to šetrí čas aj peniaze.',
        },
      ],
      prices: {
        title: 'Cenník',
        rows: [
          { label: 'Auto s hydraulickou rukou (preprava)', value: 'od 2,1 €/km' },
          { label: 'Práca v meste', value: 'po hodinách, na dopyt' },
        ],
        note: 'Cena závisí od nosnosti žeriava, času práce a vzdialenosti.',
      },
      vehicles: ['manipulator', 'crane'],
      faq: [
        {
          q: 'Koľko žeriav zdvihne?',
          a: 'Závisí to od žeriava a vyloženia ramena: tesne pri aute až 7 t, pri plnom vyložení oveľa menej. Povedzte nám hmotnosť a vzdialenosť od auta k miestu uloženia a vyberieme správne vozidlo.',
        },
      ],
    },
    {
      slug: 'avtokran',
      group: 'ukraine',
      meta: {
        title: 'Prenájom autožeriava 25–50 t v Kyjeve a okolí',
        description:
          'Autožeriav na montáž, nakládku a zdvíhanie ťažkých bremien. Nosnosť 25–50 t, účtovanie po hodinách, dá sa spojiť s podvalníkom.',
      },
      card: { icon: 'crane', title: 'Autožeriav', text: 'Zdvíhanie a montáž do 50 t', price: 'na dopyt' },
      h1: 'Prenájom autožeriava',
      lead: 'Autožeriav s nosnosťou 25–50 ton na nakládku, vykládku a montáž. Dá sa spojiť s podvalníkom alebo kamiónom na prepravu.',
      bullets: ['25–50 t', 'Účtovanie po hodinách', 'Spolu s prepravou'],
      cargo: {
        title: 'Na čo sa používa',
        items: ['Nakládka strojov na podvalník', 'Montáž oceľových konštrukcií', 'Osadenie zariadení', 'Vykládka stavebného materiálu', 'Montáž modulárnych stavieb'],
      },
      sections: [
        {
          title: 'Čo potrebujeme na ponuku',
          items: ['Hmotnosť a rozmery bremena', 'Vzdialenosť od žeriava k miestu montáže', 'Adresa a príjazd', 'Odhad času práce'],
        },
      ],
      vehicles: ['crane', 'lowbed'],
      faq: [
        {
          q: 'Ako sa autožeriav účtuje?',
          a: 'Po hodinách, s minimálnym časom. Cestu na miesto mimo mesta počítame osobitne.',
        },
      ],
    },
    {
      slug: 'pereizd',
      group: 'ukraine',
      meta: {
        title: 'Sťahovanie po Ukrajine a do Európy',
        description:
          'Kompletné sťahovanie: dodávka 15–20 m³, nakladači od 6 €/h, balenie, sťahovanie do iného mesta alebo do zahraničia. Samostatné vozidlo od 1,3 €/km.',
      },
      card: { icon: 'moving', title: 'Sťahovanie', text: 'Byt, kancelária, iné mesto alebo zahraničie', price: 'od 1,3 €/km' },
      h1: 'Sťahovanie bytov a kancelárií',
      lead: 'Prevezieme veci, nábytok a spotrebiče do iného mesta alebo krajiny. Na želanie nakladači, balenie a demontáž nábytku.',
      bullets: ['Samostatné vozidlo od 1,3 €/km', 'Nakladači od 6 €/h', 'Po Ukrajine a do Európy'],
      priceFrom: 'od 1,3 €/km',
      intro: {
        title: 'Sťahovanie bez starostí',
        paragraphs: [
          'Sťahovanie do iného mesta je viac než len vozidlo. Nábytok treba rozobrať, veci zabaliť, všetko vyniesť a na novom mieste rovnako starostlivo zaniesť dnu. Prevezmeme toľko, koľko chcete: od samotného vozidla po kompletné sťahovanie.',
          'Vozidlo vyberieme podľa množstva vecí: na garsónku stačí dodávka 15–20 m³, na viac treba nákladné auto. Môžete ísť s vecami alebo nechať všetko na nás.',
        ],
      },
      cargo: {
        title: 'Čo sťahujeme',
        items: ['Nábytok', 'Domáce spotrebiče', 'Osobné veci v škatuliach', 'Kancelársky nábytok a technika', 'Dokumenty a archívy', 'Izbové rastliny'],
      },
      sections: [
        {
          title: 'Kompletné sťahovanie',
          items: ['Vozidlo podľa množstva vecí', 'Ľudia na nakládku a vykládku', 'Demontáž a montáž nábytku', 'Baliaci materiál', 'Vynesenie na poschodie'],
        },
        {
          title: 'Sťahovanie do zahraničia',
          text: 'Vozíme veci na Slovensko, do Poľska, Nemecka, Česka, Slovinska a ďalších európskych krajín a pomôžeme s dokladmi na hranicu. Cenu počítame individuálne: podľa krajiny, objemu a spôsobu, samostatné vozidlo alebo dokládka.',
        },
      ],
      prices: {
        title: 'Ceny sťahovania',
        rows: [
          { label: 'Samostatné vozidlo 15–20 m³', value: 'od 1,3 €/km' },
          { label: 'Dokládka', value: 'od 0,4 €/km' },
          { label: 'Nakladač', value: 'od 6 €/h', note: 'minimálne 2 hodiny' },
          { label: 'Sťahovanie do Európy', value: 'od 0,3 €/km' },
        ],
        note: 'Sadzby sú orientačné. Presnú cenu povieme, keď budeme poznať objem.',
      },
      vehicles: ['bus', 't5'],
      faq: [
        {
          q: 'Ako zistím, aké vozidlo potrebujem?',
          a: 'Vypíšte veľké kusy (skrine, pohovka, spotrebiče) a približný počet škatúľ alebo pošlite fotky cez messenger. Logistik vyberie vhodné vozidlo.',
        },
        {
          q: 'Dá sa sťahovať lacnejšie?',
          a: 'Áno, dokládkou: platíte len za miesto, ktoré veci zaberú. Termín potom závisí od hlavnej jazdy.',
        },
        {
          q: 'Môže ísť aj domáce zvieratko?',
          a: 'Dohodnite sa s logistikom: v niektorých vozidlách sa to dá so sprievodom.',
        },
      ],
    },
    {
      slug: 'zbirni',
      group: 'ukraine',
      meta: {
        title: 'Dokládka a kusové zásielky po Ukrajine a do Európy',
        description:
          'Dokládka pre malé zásielky: platíte len za svoje miesto. Po Ukrajine od 0,4 €/km, do Európy od 0,4 €/km za paletu.',
      },
      card: { icon: 'groupage', title: 'Dokládka', text: 'Platíte len za svoje miesto', price: 'od 0,4 €/km' },
      h1: 'Dokládka a kusové zásielky',
      lead: 'Malá zásielka nepotrebuje vlastné vozidlo. Pridáme váš náklad k jazde rovnakým smerom a zaplatíte len za miesto, ktoré zaberie.',
      bullets: ['Bez minimálnej hmotnosti', 'Po Ukrajine a do Európy', 'Lacnejšie ako samostatné vozidlo'],
      priceFrom: 'od 0,4 €/km',
      sections: [
        {
          title: 'Komu sa hodí',
          items: ['Niekoľko paliet alebo škatúľ', 'Malé sťahovanie', 'Pravidelné malé dodávky', 'Keď termín nesúri'],
        },
        {
          title: 'S čím počítať',
          text: 'Dokládka je lacnejšia, ale dátum nakládky závisí od hlavnej jazdy. Ak musí náklad doraziť v presný deň, je lepšie samostatné vozidlo.',
        },
      ],
      prices: {
        title: 'Ceny dokládky',
        rows: [
          { label: 'Dokládka po Ukrajine', value: 'od 0,4 €/km' },
          { label: 'Paleta do 300 kg do Európy', value: 'od 0,4 €/km' },
        ],
        note: 'Sadzby sú orientačné a závisia od trasy a objemu.',
      },
      vehicles: ['bus', 'fura'],
      faq: [
        {
          q: 'O koľko je dokládka lacnejšia?',
          a: 'Závisí to od objemu a trasy. Čím menej miesta náklad zaberie, tým viac ušetríte oproti samostatnému vozidlu.',
        },
      ],
    },
    {
      slug: 'palety',
      group: 'ukraine',
      meta: {
        title: 'Preprava paliet po Ukrajine: 1 až 34 paliet',
        description:
          'Preprava tovaru na paletách: dodávka do 8–10 paliet, nákladné autá do 22, kamión do 34. Plachta, izoterma, hydraulické čelo, bočná nakládka.',
      },
      card: { icon: 'pallet', title: 'Palety', text: '1 až 34 paliet v jednej jazde', price: 'od 1,3 €/km' },
      h1: 'Preprava paliet',
      lead: 'Od jednej palety v dokládke po plný kamión s 34 paletami. Vozidlo vyberieme podľa počtu paliet, hmotnosti a spôsobu nakládky.',
      bullets: ['1–34 paliet', 'Hydraulické čelo a otvorená plachta', 'Izoterma na potraviny'],
      priceFrom: 'od 1,3 €/km',
      cargo: {
        title: 'Čo vozíme na paletách',
        items: ['Potraviny a nápoje', 'Stavebný materiál', 'Domáce spotrebiče', 'Tovar pre obchodné reťazce', 'Elektromateriál, káble', 'Suroviny a hotové výrobky'],
      },
      sections: [
        {
          title: 'Koľko paliet sa zmestí',
          items: ['Dodávka: do 8–10 paliet', 'Nákladné auto 5 t: do 15–18 paliet', 'Nákladné auto 10 t: do 22 paliet', 'Kamión: do 33–34 paliet'],
        },
      ],
      vehicles: ['bus', 't5', 't10', 'fura'],
      faq: [
        {
          q: 'Môžem poslať jednu paletu?',
          a: 'Áno, v dokládke s vozidlom, ktoré ide vaším smerom.',
        },
      ],
    },

    {
      slug: 'kyiv',
      group: 'ukraine',
      meta: {
        title: 'Nákladná preprava v Kyjeve: mesto, okolie, Ukrajina',
        description:
          'Preprava v Kyjeve a okolí: dodávka od 8 €/h, nakladači, sťahovanie. Z Kyjeva po celej Ukrajine od 1,3 €/km. Vyzdvihnutie v každej štvrti.',
      },
      card: { icon: 'city', title: 'Preprava v Kyjeve', text: 'Mesto, okolie a jazdy z Kyjeva', price: 'od 8 €/h' },
      h1: 'Nákladná preprava v Kyjeve',
      lead: 'Vozíme po Kyjeve, do okolia alebo z Kyjeva do ktoréhokoľvek mesta Ukrajiny. Dodávka, nákladné auto, nakladači: podľa úlohy.',
      bullets: ['V meste účtujeme po hodinách', 'Kyjevská oblasť a celá Ukrajina', 'Nakladači a sťahovanie'],
      priceFrom: 'od 8 €/h',
      intro: {
        title: 'Dodávka v Kyjeve',
        paragraphs: [
          'V meste účtujeme po hodinách: minimálne 2 hodiny, ďalej platíte skutočný čas. Mimo mesta platí kilometrová sadzba.',
          'Jazdíme na oboch brehoch Dnepra aj do miest Brovary, Irpiň, Buča, Vyšneve, Boryspiľ a ďalších miest oblasti. Na jazdy z Kyjeva do iných miest platia naše bežné sadzby pre Ukrajinu.',
        ],
      },
      cargo: {
        title: 'Čo vozíme v Kyjeve',
        items: ['Sťahovanie bytov a kancelárií', 'Nábytok a spotrebiče z obchodov', 'Stavebný materiál', 'Tovar do skladov a obchodov', 'Odvoz starého nábytku', 'Zariadenia'],
      },
      sections: [
        {
          title: 'Ako ušetriť',
          items: [
            'Rezervujte vopred, najmä na koniec mesiaca a víkendy',
            'Uveďte presné rozmery a hmotnosť, aby ste neplatili za zbytočne veľký priestor',
            'Pripravte všetko pred príchodom vozidla: platí sa aj čakanie',
            'Spotrebiče a sanitu nechajte v originálnom obale',
          ],
        },
      ],
      prices: {
        title: 'Ceny v Kyjeve',
        rows: [
          { label: 'Dodávka v meste', value: 'od 8 €/h', note: 'minimálne 2 hodiny' },
          { label: 'Nákladné auto 3–5 t v meste', value: 'od 13 €/h', note: 'minimálne 2 hodiny' },
          { label: 'Mimo mesta', value: 'od 0,4 €/km' },
          { label: 'Nakladač', value: 'od 6 €/h' },
          { label: 'Z Kyjeva po celej Ukrajine', value: 'od 1,3 €/km' },
        ],
        note: 'Sadzby sú orientačné. Presnú cenu vám logistik povie po dopyte.',
      },
      vehicles: ['bus', 't5', 'manipulator'],
      faq: [
        {
          q: 'Ako sa počíta jazda v meste?',
          a: 'Po hodinách: minimálne 2 hodiny, ďalej skutočný čas. Keď vozidlo vyjde z mesta, pripočíta sa kilometrová sadzba.',
        },
        {
          q: 'Môžem objednať vozidlo na dnes?',
          a: 'Často áno, ak je nejaké voľné. Aby ste mali istotu správneho času, rezervujte vopred.',
        },
        {
          q: 'Jazdíte aj po Kyjevskej oblasti?',
          a: 'Áno: Brovary, Boryspiľ, Irpiň, Buča, Vyšneve, Obuchiv, Bila Cerkva a ďalšie miesta.',
        },
      ],
    },
    {
      slug: 'refrigerator',
      group: 'ukraine',
      meta: {
        title: 'Chladiarenská preprava po Ukrajine a do Európy',
        description:
          'Chladiarenské vozidlá od 1,5 do 22 t na potraviny a náklad citlivý na teplotu. Od −20 do +20 °C. Po Ukrajine od 1,7 €/km.',
      },
      card: { icon: 'reefer', title: 'Chladiarenská preprava', text: 'Potraviny a náklad citlivý na teplotu', price: 'od 1,7 €/km' },
      h1: 'Chladiarenská preprava',
      lead: 'Vozíme potraviny, lieky, kvety a ďalší náklad, ktorý potrebuje stálu teplotu: po Ukrajine aj do európskych krajín.',
      bullets: ['od 1,5 do 22 t', 'od −20 do +20 °C', 'Vychladené pred nakládkou'],
      priceFrom: 'od 1,7 €/km',
      cargo: {
        title: 'Čo vozíme',
        items: ['Mäso a ryby', 'Mliečne výrobky', 'Ovocie a zelenina', 'Mrazené potraviny', 'Cukrovinky', 'Lieky', 'Kvety a rastliny', 'Nápoje'],
      },
      sections: [
        {
          title: 'Ako držíme teplotu',
          items: [
            'Teplotu dohodneme pred nakládkou a zapíšeme do prepravnej objednávky',
            'Vozidlo príde už vychladené na potrebnú teplotu',
            'Teplota sa udržiava až do vykládky',
          ],
        },
        {
          title: 'Izoterma alebo chladiareň',
          text: 'Izoterma teplotu len udržiava, hodí sa teda na krátke jazdy a náklad bez prísnych požiadaviek. Chladiarenské vozidlo má chladiaci agregát a drží nastavenú teplotu aj na dlhých trasách.',
        },
      ],
      prices: {
        title: 'Ceny chladiarenskej prepravy',
        rows: [
          { label: 'Chladiarenské vozidlo do 5 t', value: 'od 2,1 €/km' },
          { label: 'Chladiarenský náves 22 t', value: 'od 1,7 €/km' },
        ],
        note: 'Sadzby sú orientačné a závisia od teploty a trasy.',
      },
      vehicles: ['reefer', 't5'],
      faq: [
        {
          q: 'Dajú sa voziť rôzne potraviny spolu?',
          a: 'Len keď potrebujú rovnakú teplotu a neodovzdávajú si pachy. V dopyte napíšte, o aký tovar ide.',
        },
        {
          q: 'Sú na potraviny potrebné doklady?',
          a: 'Áno, k potravinám sú potrebné sprievodné doklady od odosielateľa. Pri medzinárodných jazdách ich je viac, logistik vám povie ktoré.',
        },
      ],
    },
    {
      slug: 'bulk',
      group: 'ukraine',
      meta: {
        title: 'Preprava sypkých materiálov sklápačmi',
        description:
          'Piesok, štrk, zemina, obilie, hnojivá: sklápače a vozidlá na obilie 20–60 m³ po celej Ukrajine. Od 2,1 €/km, celé náklady.',
      },
      card: { icon: 'bulk', title: 'Sypké náklady', text: 'Sklápače a vozidlá na obilie 20–60 m³', price: 'od 2,1 €/km' },
      h1: 'Preprava sypkých nákladov',
      lead: 'Sklápače a vozidlá na obilie pre sypké stavebné materiály, obilie a hnojivá. Celé náklady na stavbu, do sila alebo do skladu.',
      bullets: ['Korba 20–60 m³', 'Sklápače a vozidlá na obilie', 'Po celej Ukrajine'],
      priceFrom: 'od 2,1 €/km',
      cargo: {
        title: 'Čo vozíme',
        items: ['Piesok, drvené kamenivo, drvina, štrk', 'Zemina a černozem', 'Keramzit', 'Pšenica, kukurica, jačmeň', 'Slnečnica, repka, sója', 'Minerálne hnojivá', 'Cement, soľ', 'Rašelina, uhlie'],
      },
      sections: [
        {
          title: 'Vozidlá',
          items: ['Sklápač: na stavebný materiál a zeminu', 'Vozidlo na obilie: na obilie, olejniny a hnojivá', 'Sklápací náves: na veľké objemy'],
        },
      ],
      prices: {
        title: 'Cenník',
        rows: [{ label: 'Sklápač / vozidlo na obilie', value: 'od 2,1 €/km' }],
        note: 'Cena závisí od objemu, vzdialenosti a počtu jázd.',
      },
      vehicles: ['tipper'],
      faq: [
        {
          q: 'Môžem objednať viac vozidiel naraz?',
          a: 'Áno, na veľké objemy pošleme viac vozidiel na jedno miesto nakládky. Objem uveďte v dopyte.',
        },
      ],
    },
    {
      slug: 'liquid',
      group: 'ukraine',
      meta: {
        title: 'Preprava kvapalín cisternou',
        description:
          'Potravinárske a technické kvapaliny, olej, voda, palivo: cisterny 20–40 m³ po Ukrajine a do Európy. Cisterna podľa nákladu.',
      },
      card: { icon: 'liquid', title: 'Kvapaliny', text: 'Cisterny 20–40 m³', price: 'od 2,1 €/km' },
      h1: 'Preprava kvapalín',
      lead: 'Cisternu vyberieme podľa druhu kvapaliny, vlastností a objemu: potravinársku, chemickú alebo na palivo. Celé náklady po Ukrajine a do EÚ.',
      bullets: ['Cisterny 20–40 m³', 'potravinárska, chemická, na palivo', 'Po Ukrajine a do Európy'],
      priceFrom: 'od 2,1 €/km',
      cargo: {
        title: 'Čo vozíme',
        items: ['Rastlinný olej', 'Mlieko a mliečne suroviny', 'Melasa', 'Pitná a úžitková voda', 'Technické kvapaliny', 'Kvapalné hnojivá', 'Palivo a ropné produkty', 'Asfalt'],
      },
      sections: [
        {
          title: 'Typy cisterien',
          items: ['Potravinárska: nerezová, na potraviny', 'Chemická: na technické kvapaliny a hnojivá', 'Na palivo: na ropné produkty', 'Na asfalt: vyhrievaná'],
        },
      ],
      prices: {
        title: 'Cenník',
        rows: [{ label: 'Cisterna', value: 'od 2,1 €/km' }],
        note: 'Cena závisí od typu cisterny, objemu a trasy.',
      },
      vehicles: ['tanker'],
      faq: [
        {
          q: 'Musí sa cisterna umývať?',
          a: 'Na potraviny musí byť cisterna čistá a pripravená na daný produkt. Požiadavky na umývanie dohodneme vopred.',
        },
      ],
    },

    // ——— International ———
    {
      slug: 'europe',
      group: 'international',
      meta: {
        title: 'Preprava medzi Ukrajinou a Európou',
        description:
          'Preprava medzi Ukrajinou a Slovenskom, Poľskom, Nemeckom, Českom, Slovinskom a ďalšími krajinami EÚ. Dodávka od 1,2 €/km, kamión od 1,5 €/km, dokládka.',
      },
      card: { icon: 'europe', title: 'Európa', text: 'Ukrajina ↔ EÚ a jazdy po Európe', price: 'od 1,2 €/km' },
      h1: 'Nákladná preprava Ukrajina – Európa',
      lead: 'Vozíme náklady z Ukrajiny do krajín EÚ a späť aj medzi európskymi krajinami. Samostatným vozidlom alebo dokládkou s akoukoľvek hmotnosťou.',
      bullets: ['Dodávka, kamión, podvalník, autoprepravník', 'Dokládka s akoukoľvek hmotnosťou', 'CMR a colné vybavenie'],
      priceFrom: 'od 1,2 €/km',
      intro: {
        title: 'Preprava medzi Ukrajinou a EÚ',
        paragraphs: [
          'Vozíme komerčné náklady, osobné veci, stroje a autá z Ukrajiny do európskych krajín a späť. Samostatné vozidlo sa hodí, keď záleží na termíne; dokládka, keď je zásielka malá a chcete ušetriť.',
          'O hraničné doklady a colné vybavenie cez colného agenta sa postaráme. Náklad odovzdáte na mieste nakládky a príjemca ho dostane k dverám.',
        ],
      },
      cargo: {
        title: 'Čo vozíme',
        items: ['Komerčný náklad', 'Palety a dokládka', 'Zariadenia a stroje', 'Osobné veci pri sťahovaní', 'Autá', 'Nadrozmerný náklad'],
      },
      sections: [
        {
          title: 'Krajiny',
          text: 'Slovensko, Nemecko, Rakúsko, Poľsko, Česko, Maďarsko, Slovinsko, Chorvátsko, Taliansko, Francúzsko, Španielsko, Holandsko, Belgicko, Litva, Lotyšsko, Estónsko, Rumunsko, Bulharsko a ďalšie.',
        },
        {
          title: 'Od dverí k dverám',
          items: ['Vozidlo podľa nákladu', 'Nakládka na vašej adrese', 'CMR a sprievodné doklady', 'Colné vybavenie cez colného agenta', 'Doručenie až k dverám príjemcu'],
        },
      ],
      prices: {
        title: 'Orientačné ceny',
        rows: [
          { label: 'Dodávka do 2 t', value: 'od 1,2 €/km' },
          { label: 'Kamión 22 t', value: 'od 1,5 €/km' },
          { label: 'Paleta do 300 kg (dokládka)', value: 'od 0,4 €/km' },
          { label: 'Ukrajina – Poľsko, kamión', value: 'od 1 000 €' },
          { label: 'Ukrajina – Nemecko, kamión', value: 'od 2 000 €' },
        ],
        note: 'Ceny sú orientačné: závisia od objemu, trasy, sezóny a spätného nákladu.',
      },
      vehicles: ['bus', 'fura', 'carrier', 'lowbed'],
      faq: [
        {
          q: 'Aké doklady potrebujem?',
          a: 'Na komerčný náklad: faktúru, packing list a doklady k tovaru, CMR vystavíme my. Na osobné veci je zoznam kratší, logistik vám poradí.',
        },
        {
          q: 'Ako dlho trvá doručenie do Európy?',
          a: 'Závisí to od krajiny a čakania na hranici. Logistik vám povie predpokladaný čas pre vašu trasu.',
        },
        {
          q: 'Vozíte aj po Európe bez prejazdu Ukrajinou?',
          a: 'Áno, zabezpečujeme prepravu medzi krajinami EÚ.',
        },
      ],
    },
    {
      slug: 'china',
      group: 'international',
      meta: {
        title: 'Doprava tovaru z Číny na Ukrajinu po mori aj letecky',
        description:
          'Doprava z Číny od dverí k dverám: po mori od 55 dní, letecky od 14 dní. Zberné aj celé kontajnery, colné vybavenie, doručenie k dverám.',
      },
      card: { icon: 'china', title: 'Doprava z Číny', text: 'More aj lietadlo, od dverí k dverám', price: 'na dopyt' },
      h1: 'Doprava z Číny',
      lead: 'Tovar vyzdvihneme u dodávateľa v Číne, privezieme po mori alebo letecky cez Európu, vybavíme clo a doručíme do vášho skladu.',
      bullets: ['Akákoľvek hmotnosť', 'More od 55 dní, lietadlo od 14', 'Colné vybavenie a doručenie k dverám'],
      priceFrom: 'na dopyt',
      intro: {
        title: 'Dovoz z Číny od dverí k dverám',
        paragraphs: [
          'Čína je hlavným zdrojom tovaru pre trhoviská, obchody a výrobcov. Zabezpečíme celý reťazec: od skladu dodávateľa v Číne po váš sklad na Ukrajine.',
          'Voľba závisí od naliehavosti a rozpočtu. More je lacnejšie, ale pomalšie, lietadlo rýchle, ale drahšie. Vypočítame obe možnosti a povieme, ktorá sa pre váš tovar oplatí.',
        ],
      },
      cargo: {
        title: 'Čo sa vozí z Číny',
        items: ['Zariadenia a obrábacie stroje', 'Elektronika', 'Stavebný materiál', 'Autodoplnky a náhradné diely', 'Nábytok a kovanie', 'Domáce spotrebiče', 'Tovar pre online trhoviská'],
      },
      sections: [
        {
          title: 'Spôsoby dopravy',
          items: [
            'More: najlacnejšie, od 55–60 dní cez európske prístavy (Gdansk, Gdynia, Constanța), potom po ceste na Ukrajinu',
            'Lietadlo: od 14 dní do Kyjeva, pre súrny a cenný náklad, niekoľkonásobne drahšie než more',
            'Celý kontajner (FCL) 20’ alebo 40’: platíte za celý kontajner',
            'Zberný kontajner (LCL): váš tovar ide s iným, platíte za svoje metre kubické',
          ],
        },
        {
          title: 'Ako to prebieha',
          items: [
            'Pošlete nám hmotnosť, objem, druh tovaru, hodnotu faktúry a požadovaný spôsob dopravy',
            'Dohodneme trasu, termín a cenu',
            'Tovar vyzdvihneme u dodávateľa, skontrolujeme a prípadne zlúčime v sklade v Číne',
            'Odošleme po mori alebo letecky',
            'Colné vybavenie na Ukrajine: vyhlásenie, colné kódy, platba poplatkov',
            'Doručíme do vášho skladu alebo na adresu, celá platba pred začatím vykládky',
          ],
        },
      ],
      prices: {
        title: 'Od čoho závisí cena',
        rows: [
          { label: 'Hmotnosť a objem', value: 'kg alebo m³' },
          { label: 'Spôsob dopravy', value: 'more / lietadlo' },
          { label: 'Druh tovaru a clo', value: 'podľa colného kódu' },
          { label: 'Poistenie a balenie', value: 'na želanie' },
        ],
        note: 'Cenu stanovíme po výpočte trasy pre váš tovar.',
      },
      vehicles: ['fura', 'bus'],
      faq: [
        {
          q: 'Aká je minimálna zásielka?',
          a: 'Akákoľvek hmotnosť, v zbernej zásielke. Pri veľkom množstve sa oplatí celý kontajner.',
        },
        {
          q: 'More alebo lietadlo?',
          a: 'More je na plánované nákupy a ťažký náklad: lacné, ale od 55 dní. Lietadlo, keď tovar potrebujete rýchlo alebo je drahý a ľahký.',
        },
        {
          q: 'Pomôžete s colným vybavením?',
          a: 'Áno, vybavenie prebieha cez colného agenta: vyhlásenie, zaradenie tovaru, výpočet a platba poplatkov.',
        },
        {
          q: 'Vozíte po železnici?',
          a: 'Nie, železničnú prepravu neponúkame. Len more, lietadlo a cestu.',
        },
      ],
    },
    {
      slug: 'sea',
      group: 'international',
      meta: {
        title: 'Námorná kontajnerová preprava: FCL a LCL',
        description:
          'Námorná preprava v kontajneroch 20’ a 40’ aj v zberných zásielkach cez európske prístavy s dopravou na Ukrajinu. Colné vybavenie od dverí k dverám.',
      },
      card: { icon: 'sea', title: 'Námorná preprava', text: 'Kontajnery FCL a LCL', price: 'za m³' },
      h1: 'Námorná kontajnerová preprava',
      lead: 'Veľké zásielky po mori v kontajneroch alebo zberne cez európske prístavy, potom po ceste do vášho skladu.',
      bullets: ['Kontajnery 20’, 40’, 40’ HC', 'Zberné zásielky od 1 m³', 'Z prístavu do skladu, od dverí k dverám'],
      cargo: {
        title: 'Čo sa vozí po mori',
        items: ['Veľké zásielky tovaru', 'Suroviny', 'Zariadenia a obrábacie stroje', 'Nadrozmerný náklad v kontajneroch open top', 'Potraviny v chladiacich kontajneroch'],
      },
      sections: [
        {
          title: 'FCL alebo LCL',
          items: [
            'FCL (full container load): celý kontajner je váš, oplatí sa od 15–20 m³',
            'LCL (less than container load): platíte za svoje metre kubické alebo tony, zvyšok zaplní náklad iných klientov',
          ],
        },
        {
          title: 'Typy kontajnerov',
          items: ['20’: do ~28 t, ~33 m³', '40’: do ~27 t, ~67 m³', '40’ High Cube: ~76 m³', 'Open Top na nadrozmerný náklad, chladiace kontajnery na potraviny'],
        },
      ],
      vehicles: ['fura'],
      faq: [
        {
          q: 'Ako dlho trvá námorná preprava?',
          a: 'Z Číny od 55–60 dní na Ukrajinu vrátane dopravy z európskeho prístavu. Presný čas závisí od prístavu nakládky a plavebného poriadku.',
        },
        {
          q: 'Ktoré prístavy využívate?',
          a: 'Najčastejšie Gdansk, Gdyniu a Constanțu, potom náklad ide po ceste na Ukrajinu.',
        },
      ],
    },
    {
      slug: 'air',
      group: 'international',
      meta: {
        title: 'Letecká preprava na Ukrajinu',
        description:
          'Letecká preprava cez európske letiská s dopravou po ceste na Ukrajinu. Od 14 dní z Číny, pre súrny a cenný náklad. Cena za kg.',
      },
      card: { icon: 'air', title: 'Letecká preprava', text: 'Súrny a cenný náklad', price: 'za kg' },
      h1: 'Letecká preprava',
      lead: 'Keď tovar potrebujete rýchlo. Lietadlom na európske letiská, potom po ceste na hranicu, cez colnicu a až k vašim dverám.',
      bullets: ['Od 14 dní z Číny', 'Cena za kilogram', 'Colné vybavenie'],
      cargo: {
        title: 'Čo sa vozí letecky',
        items: ['Elektronika', 'Náhradné diely', 'Vzorky tovaru', 'Zdravotnícke výrobky', 'Oblečenie a doplnky', 'Súrne súčiastky'],
      },
      sections: [
        {
          title: 'Kedy zvoliť lietadlo',
          text: 'Letecká preprava je niekoľkonásobne drahšia než námorná, ale oveľa rýchlejšia. Hodí sa na ľahký, cenný a súrny náklad, keď by prestoj stál viac než doprava.',
        },
        {
          title: 'Ako sa počíta hmotnosť',
          text: 'Počíta sa vyššia z dvoch hmotností: skutočná alebo objemová (objem prepočítaný na kilogramy). Preto ľahké, ale veľké škatule stoja viac.',
        },
      ],
      vehicles: ['bus'],
      faq: [
        {
          q: 'Čo sa letecky poslať nedá?',
          a: 'Pre nebezpečné látky, niektoré batérie a kvapaliny platia osobitné pravidlá alebo sa neprijímajú. V dopyte napíšte, o aký tovar ide.',
        },
      ],
    },
    {
      slug: 'poland',
      group: 'international',
      meta: {
        title: 'Preprava Ukrajina – Poľsko a Poľsko – Ukrajina',
        description:
          'Preprava do Poľska a z Poľska: Varšava, Vroclav, Poznaň, Gdansk, Lublin. Kamión od 1 000 €, dodávka od 400 €, dokládka s akoukoľvek hmotnosťou.',
      },
      card: { icon: 'flag', title: 'Poľsko', text: 'Naša najobľúbenejšia trasa', price: 'od 400 €' },
      h1: 'Nákladná preprava Ukrajina – Poľsko',
      lead: 'Do Poľska a z Poľska jazdíme každý týždeň: dodávkou, kamiónom alebo dokládkou. Varšava, Vroclav, Poznaň, Krakov, Gdansk, Lublin a ďalšie mestá.',
      bullets: ['Dodávka od 400 €, kamión od 1 000 €', 'Dokládka s akoukoľvek hmotnosťou', 'CMR a clo'],
      priceFrom: 'od 400 €',
      cargo: {
        title: 'Čo vozíme',
        items: ['Tovar na paletách', 'Zariadenia', 'Nábytok', 'Stavebný materiál', 'Osobné veci', 'Autá a stroje'],
      },
      sections: [
        {
          title: 'Mestá',
          text: 'Varšava, Krakov, Vroclav, Poznaň, Lodž, Gdansk, Gdynia, Štetín, Lublin, Rzeszów, Chełm, Katovice a akákoľvek iná adresa v Poľsku.',
        },
        {
          title: 'Cez poľské prístavy',
          text: 'Gdansk a Gdynia sú hlavné brány pre námorné kontajnery z Číny. Kontajner vyzdvihneme v prístave a náklad dovezieme po ceste na Ukrajinu.',
        },
      ],
      prices: {
        title: 'Orientačné ceny',
        rows: [
          { label: 'Dodávka do 2 t', value: 'od 400 €' },
          { label: 'Kamión 22 t', value: 'od 1 000 €' },
          { label: 'Dokládka', value: 'od 0,4 €/km za paletu' },
        ],
        note: 'Cena závisí od mesta, objemu a spätného nákladu.',
      },
      vehicles: ['bus', 'fura'],
      faq: [
        {
          q: 'Ako dlho trvá doručenie do Poľska?',
          a: 'Závisí to od mesta a čakania na hranici. Logistik vám povie predpokladaný čas pre vašu trasu.',
        },
      ],
    },
    {
      slug: 'customs',
      group: 'international',
      meta: {
        title: 'Colné vybavenie a sklad na poľskej hranici',
        description: 'Dovozné a vývozné colné vybavenie, T1, EUR.1, TIR, skladovanie a prekládka na hranici Ukrajiny a Poľska.',
      },
      card: { icon: 'docs', title: 'Clo a sklad', text: 'Colné vybavenie, skladovanie, prekládka', price: 'na dopyt' },
      h1: 'Colné vybavenie a sklad na poľskej hranici',
      lead: 'Spolu s partnermi na poľskej hranici vybavíme doklady a náklad uskladníme, aby išiel ďalej bez zdržania.',
      bullets: ['Dovoz, vývoz, tranzit', 'T1, EUR.1, EX, TIR', 'Skladovanie, prekládka, konsolidácia'],
      sections: [
        {
          title: 'Colné vybavenie',
          items: [
            'Doklad T1: vystavenie a sprevádzanie tranzitu',
            'Dovoz: colné vybavenie tovaru pri vstupe do EÚ',
            'Doklad EX: vývoz tovaru z EÚ',
            'Osvedčenie o pôvode EUR.1',
            'Tranzitné vyhlásenie pre náklad z krajín mimo EÚ (Čína, USA, Južná Kórea a ďalšie)',
            'Karnet TIR: vystavenie a sprevádzanie',
          ],
        },
        {
          title: 'Sklad a logistika',
          items: ['Skladovanie', 'Prekládka', 'Zlučovanie a rozdeľovanie zásielok', 'Hľadanie dopravy', 'Vyzdvihnutie nákladu na letiskách a v prístavoch', 'Predaj tovaru v tranzite'],
        },
        {
          title: 'Doklady a poradenstvo',
          items: ['Kompletné zabezpečenie colných a prepravných dokladov', 'Poradenstvo k colným postupom a zahraničnému obchodu'],
        },
      ],
      vehicles: ['fura'],
      faq: [
        { q: 'Koľko stojí colné vybavenie?', a: 'Závisí to od postupu a nákladu. Napíšte nám, čo a kam veziete, a povieme cenu.' },
        { q: 'Môžem objednať len clo alebo sklad bez dopravy?', a: 'Áno, colné vybavenie aj skladovanie sa dá objednať samostatne.' },
      ],
    },
    {
      slug: 'asia',
      group: 'international',
      meta: {
        title: 'Preprava tovaru z Ázie na Ukrajinu',
        description: 'Náklad z Ázie: Čína, Turecko, India, Vietnam. Námorné kontajnery a letecká preprava s colným vybavením.',
      },
      card: { icon: 'china', title: 'Ázia', text: 'Čína, Turecko, India a ďalšie', price: 'na dopyt' },
      h1: 'Preprava tovaru z Ázie na Ukrajinu',
      lead: 'Vozíme tovar z ázijských krajín po mori alebo letecky: od vyzdvihnutia u dodávateľa po váš sklad na Ukrajine.',
      bullets: ['Čína, Turecko, India, Vietnam', 'More FCL/LCL alebo lietadlo', 'Colné vybavenie cez colného agenta'],
      cargo: { title: 'Čo vozíme', items: ['Komerčný náklad', 'Palety', 'Zariadenia', 'Kontajnery'] },
      sections: [{ title: 'Ako dopravujeme', text: 'Po mori v celých alebo zberných kontajneroch, letecky pri súrnom náklade, potom po ceste po Ukrajine.' }],
      vehicles: ['fura'],
      faq: [
        { q: 'Koľko stojí doprava z Ázie?', a: 'Každú zásielku počítame osobitne: podľa krajiny, objemu, hmotnosti a spôsobu dopravy.' },
        { q: 'Aké doklady sú potrebné?', a: 'Faktúra a doklady k tovaru; colné vybavenie zabezpečí colný agent.' },
      ],
    },
    {
      slug: 'usa',
      group: 'international',
      meta: {
        title: 'Nákladná preprava USA – Ukrajina',
        description: 'Náklad z USA na Ukrajinu aj do USA: námorné kontajnery a letecká preprava s colným vybavením.',
      },
      card: { icon: 'air', title: 'USA', text: 'More aj lietadlo, oboma smermi', price: 'na dopyt' },
      h1: 'Nákladná preprava USA – Ukrajina',
      lead: 'Zabezpečíme dopravu medzi USA a Ukrajinou po mori alebo letecky, od dverí k dverám.',
      bullets: ['More: kontajnery FCL a zberne LCL', 'Lietadlo pre súrny náklad', 'Colné vybavenie cez colného agenta'],
      cargo: { title: 'Čo vozíme', items: ['Komerčný náklad', 'Palety', 'Zariadenia', 'Kontajnery'] },
      sections: [{ title: 'Ako dopravujeme', text: 'Po mori cez európske prístavy alebo letecky, potom po ceste na vašu adresu.' }],
      vehicles: ['fura'],
      faq: [
        { q: 'Koľko stojí doprava z USA?', a: 'Každú zásielku počítame osobitne: podľa objemu, hmotnosti, mesta a spôsobu dopravy.' },
        { q: 'Aké doklady sú potrebné?', a: 'Faktúra a doklady k tovaru; colné vybavenie zabezpečí colný agent.' },
      ],
    },
    {
      slug: 'uae',
      group: 'international',
      meta: {
        title: 'Náklad zo SAE na Ukrajinu a späť',
        description:
          'Preprava SAE – Ukrajina: Dubaj, Šardžá, Abú Zabí. Námorné kontajnery FCL a LCL cez prístav Jebel Ali, letecky súrny náklad, colné vybavenie.',
      },
      card: { icon: 'sea', title: 'SAE', text: 'Dubaj, more aj lietadlo', price: 'na dopyt' },
      h1: 'Nákladná preprava SAE – Ukrajina',
      lead: 'Tovar vyzdvihneme u dodávateľa v Dubaji, Šardžá alebo Abú Zabí, privezieme po mori alebo letecky, vybavíme clo a doručíme do vášho skladu. Vozíme aj opačne: z Ukrajiny do Emirátov.',
      bullets: ['Dubaj, Šardžá, Abú Zabí', 'More FCL/LCL alebo lietadlo', 'Colné vybavenie a doručenie k dverám'],
      priceFrom: 'na dopyt',
      intro: {
        title: 'Dovoz z Emirátov na kľúč',
        paragraphs: [
          'SAE patria k najväčším obchodným uzlom sveta. Cez Dubaj ide tovar z Ázie, Blízkeho východu a Afriky, sídlia tam tisíce veľkoobchodníkov a slobodné ekonomické zóny.',
          'Prevezmeme celý reťazec: vyzdvihnutie u dodávateľa, dopravu po mori alebo letecky, colné vybavenie a doručenie po Ukrajine. Vypočítame obe možnosti a povieme, ktorá sa pre váš tovar oplatí.',
        ],
      },
      cargo: {
        title: 'Čo sa vozí zo SAE',
        items: ['Elektronika a spotrebiče', 'Autodiely a pneumatiky', 'Zariadenia', 'Stavebný materiál', 'Tovar pre online trhoviská', 'Potraviny a nápoje', 'Náklad zo slobodných zón'],
      },
      sections: [
        {
          title: 'Spôsoby dopravy',
          items: [
            'More: hlavná možnosť pre veľké zásielky, kontajnery z prístavu Jebel Ali (Dubaj) cez európske prístavy, potom po ceste na Ukrajinu',
            'Celý kontajner (FCL) 20’ alebo 40’: platíte za celý kontajner',
            'Zberná zásielka (LCL): platíte len za svoje metre kubické',
            'Lietadlo: pre súrny, cenný a ľahký náklad cez letiská v Dubaji',
          ],
        },
        {
          title: 'Ako to prebieha',
          items: [
            'Pošlete nám hmotnosť, objem, druh tovaru, hodnotu faktúry a adresu dodávateľa',
            'Dohodneme trasu, termín a cenu',
            'Tovar vyzdvihneme u dodávateľa alebo v slobodnej zóne a pripravíme na odoslanie',
            'Odošleme po mori alebo letecky',
            'Colné vybavenie na Ukrajine cez colného agenta: vyhlásenie, colné kódy, poplatky',
            'Doručíme do vášho skladu alebo na adresu',
          ],
        },
      ],
      prices: {
        title: 'Od čoho závisí cena',
        rows: [
          { label: 'Hmotnosť a objem', value: 'kg alebo m³' },
          { label: 'Spôsob dopravy', value: 'more / lietadlo' },
          { label: 'Druh tovaru a clo', value: 'podľa colného kódu' },
          { label: 'Poistenie a balenie', value: 'na želanie' },
        ],
        note: 'Cenu stanovíme po výpočte trasy pre váš tovar.',
      },
      vehicles: ['fura', 'bus'],
      faq: [
        { q: 'Koľko stojí doprava zo SAE?', a: 'Každú zásielku počítame osobitne: podľa hmotnosti, objemu, spôsobu dopravy a cla. Napíšte nám, čo veziete, a vypočítame to.' },
        { q: 'More alebo lietadlo?', a: 'More je na veľké a ťažké zásielky: lacnejšie, ale pomalšie. Lietadlo, keď tovar potrebujete rýchlo alebo je cenný a ľahký.' },
        { q: 'Pomôžete s colným vybavením?', a: 'Áno, vybavenie prebieha cez colného agenta: vyhlásenie, zaradenie tovaru, výpočet a platba poplatkov.' },
        { q: 'Dopravíte náklad aj z Ukrajiny do SAE?', a: 'Áno, zabezpečíme aj opačný smer po mori alebo letecky, s vývozným vybavením.' },
        { q: 'Aké doklady sú potrebné?', a: 'Faktúra, packing list a doklady k tovaru. Ostatné prepravné a colné doklady pripravíme sami.' },
      ],
    },
    {
      slug: 'slovenia',
      group: 'international',
      meta: {
        title: 'Preprava Ukrajina – Slovinsko',
        description: 'Preprava do Slovinska a zo Slovinska: Ľubľana, Maribor, Koper. Samostatné vozidlo, dokládka, náklad cez prístav Koper.',
      },
      card: { icon: 'flag', title: 'Slovinsko', text: 'Ľubľana, Maribor, prístav Koper', price: 'na dopyt' },
      h1: 'Nákladná preprava Ukrajina – Slovinsko',
      lead: 'V Slovinsku máme zastúpenie, takže túto trasu dobre poznáme. Vozíme medzi Ukrajinou a Slovinskom a cez Slovinsko ďalej do Európy.',
      bullets: ['Ľubľana, Maribor, Celje, Koper', 'Samostatné vozidlo alebo dokládka', 'Náklad cez prístav Koper'],
      cargo: {
        title: 'Čo vozíme',
        items: ['Komerčný náklad', 'Palety', 'Zariadenia', 'Osobné veci pri sťahovaní', 'Námorné kontajnery z Koperu'],
      },
      sections: [
        {
          title: 'Prístav Koper',
          text: 'Koper je slovinský námorný prístav na Jadrane a prechádza ním časť nákladu z Ázie do strednej Európy. Zabezpečíme dopravu z prístavu na Ukrajinu alebo do iných krajín EÚ.',
        },
        {
          title: 'Cez Slovinsko',
          text: 'Slovinsko je výhodný bod pre jazdy do Rakúska, Talianska, Chorvátska a na Balkán. Trasu vypočítame pre vašu adresu.',
        },
      ],
      vehicles: ['bus', 't5', 't10', 'fura', 'coupler', 'reefer', 'carrier', 'lowbed'],
      faq: [
        {
          q: 'Koľko stojí preprava do Slovinska?',
          a: 'Počítame ju podľa trasy: závisí od objemu, mesta a spôsobu (samostatné vozidlo alebo dokládka). Orientačne kamión po Európe stojí 1,5 €/km.',
        },
      ],
    },
  ],

  pricesPage: {
    meta: {
      title: 'Cenník prepravy za km po Ukrajine a Európe',
      description:
        'Orientačné sadzby po Ukrajine: dodávka od 1,3 €/km, 5 t od 1,7, 10 t od 2,1, kamión od 1,5. Ceny pre Európu, nakladačov a sťahovanie.',
    },
    h1: 'Cenník nákladnej prepravy',
    lead: 'Orientačné sadzby na plánovanie rozpočtu. Presnú cenu vám logistik povie po dopyte a zapíše ju do prepravnej objednávky.',
    ukraineTitle: 'Po Ukrajine, samostatné vozidlo',
    ukraineRows: [
      { label: 'Dodávka do 2 t, do 20 m³', value: 'od 1,3 €/km' },
      { label: 'Nákladné auto do 5 t', value: 'od 1,7 €/km' },
      { label: 'Nákladné auto do 10 t', value: 'od 2,1 €/km' },
      { label: 'Kamión do 22 t', value: 'od 1,5 €/km' },
      { label: 'Tandem do 120 m³', value: 'od 1,7 €/km' },
      { label: 'Chladiarenský náves 22 t', value: 'od 1,7 €/km' },
      { label: 'Sklápač / vozidlo na obilie', value: 'od 2,1 €/km' },
      { label: 'Cisterna', value: 'od 2,1 €/km' },
      { label: 'Autoprepravník', value: 'od 0,9 €/km' },
      { label: 'Nákladné auto s hydraulickou rukou', value: 'od 2,1 €/km' },
      { label: 'Podvalník (nadrozmerný náklad)', value: 'od 2,1 €/km' },
      { label: 'Autožeriav', value: 'na dopyt' },
    ],
    extraTitle: 'Sťahovanie a ďalšie služby',
    extraRows: [
      { label: 'Sťahovanie, samostatné vozidlo 15–20 m³', value: 'od 1,3 €/km' },
      { label: 'Dokládka po Ukrajine', value: 'od 0,4 €/km' },
      { label: 'Nakladač', value: 'od 6 €/h', note: 'minimálne 2 hodiny' },
    ],
    europeTitle: 'Európa',
    europeRows: [
      { label: 'Dodávka do 2 t', value: 'od 1,2 €/km' },
      { label: 'Kamión 22 t', value: 'od 1,5 €/km' },
      { label: 'Paleta do 300 kg (dokládka)', value: 'od 0,4 €/km' },
      { label: 'Ukrajina – Poľsko, kamión', value: 'od 1 000 €' },
      { label: 'Ukrajina – Nemecko, kamión', value: 'od 2 000 €' },
    ],
    note: 'Ceny sú orientačné a môžu sa zmeniť. Konečná suma závisí od nákladu, trasy a dátumu.',
    factorsTitle: 'Čo ovplyvňuje cenu',
    factors: [
      'Vzdialenosť a typ vozidla',
      'Hmotnosť, objem a osobitosti nákladu',
      'Počet miest nakládky a vykládky',
      'Nakladači, hydraulické čelo, čakanie',
      'Voľné vozidlá v regióne a spätné náklady',
      'Naliehavosť',
    ],
    faq: [
      {
        q: 'Prečo sú ceny uvedené s „od“?',
        a: 'Sadzba „od“ je minimum za samostatné vozidlo na žiadanej trase. Bez spätného nákladu, s viacerými zastávkami alebo nakladačmi to bude drahšie.',
      },
      {
        q: 'Môže sa cena po dohode zmeniť?',
        a: 'Nie, ak údaje o náklade a trasa zostanú rovnaké: cenu zapíšeme do prepravnej objednávky.',
      },
    ],
  },

  contactsPage: {
    meta: {
      title: 'Kontakt: telefón, Viber, Telegram, WhatsApp',
      description: 'Telefón, Viber, Telegram, WhatsApp a e-mail GR Logistics. Kyjev, Ukrajina, a Slovinsko.',
    },
    h1: 'Kontakt',
    lead: 'Zavolajte alebo nám napíšte do obľúbeného messengera. Na ponuku uveďte trasu, hmotnosť a objem nákladu.',
    aboutTitle: 'O nás',
    about: [
      'GR Logistics zabezpečuje nákladnú prepravu po Ukrajine aj do zahraničia: po ceste, po mori a letecky. Vozidlo vyberáme podľa nákladu: od dodávky po kamión, podvalník, autoprepravník alebo auto s hydraulickou rukou. Zariadime aj colné vybavenie na Ukrajine a v Európe.',
      'Pôsobíme na Ukrajine, v Poľsku a v Slovinsku. Pracujeme s firmami aj súkromnými zákazníkmi.',
    ],
    hours: 'Dopyty z webu nám okamžite prídu na Telegram',
  },

  thanksPage: {
    meta: { title: 'Ďakujeme za dopyt', description: 'Dopyt prijatý.' },
    h1: 'Ďakujeme, váš dopyt máme',
    lead: 'Logistik vám zavolá, spresní detaily a povie cenu. Ak to súri, zavolajte alebo napíšte.',
    next: 'Čo bude ďalej',
  },
}
