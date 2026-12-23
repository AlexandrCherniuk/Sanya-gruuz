// Версия сайта: Oʻzbekcha (латиница). Та же структура и факты, что в en.ts, цены в USD те же, что в en.ts.
// Перевод сделан Claude, носитель языка его пока не читал. Ставки ориентировочные, Александр их поправит.
import type { LangContent } from './types'

export const uz: LangContent = {
  ui: {
    skip: 'Soʻrov shakliga oʻtish',
    menu: 'Menyu',
    nav: { services: 'Xizmatlar', ukraine: 'Ukraina boʻylab', international: 'Xalqaro', prices: 'Narxlar', contacts: 'Aloqa' },
    menuGroups: { special: 'Maxsus texnika', cargo: 'Yuklar va vazifalar', europe: 'Yevropa', overseas: 'Osiyo va AQSH' },
    cta: 'Narxni bilish',
    ctaShort: 'Narx',
    call: 'Qoʻngʻiroq qilish',
    write: 'Yozish',
    breadcrumbHome: 'Bosh sahifa',
    city: 'Kiyev',
    location: 'Ukraina · Polsha · Sloveniya',
    from: 'kamida',
    more: 'Batafsil',
    allServices: 'Barcha xizmatlar',
    perKm: '$/km',
    orderVehicle: 'Buyurtma berish',
    footerAbout:
      'Ukraina boʻylab va Yevropada yuk tashish: furgondan furagacha, gabaritdan tashqari yuklar, avtovozlar va maxsus texnika. Osiyo va AQSHdan dengiz va havo orqali tashish.',
    footerNote: 'Saytdagi narxlar taxminiy. Aniq narxni menejer soʻrovdan keyin tasdiqlaydi va shartnomaga yozadi.',
    rights: 'Barcha huquqlar himoyalangan.',
    notFound: {
      title: 'Sahifa topilmadi',
      text: 'Ehtimol, u koʻchirilgan. Bosh sahifadan boshlang yoki darhol tashishga soʻrov qoldiring.',
    },
    routesHead: { route: 'Yoʻnalish', km: 'Masofa', bus: 'Furgon 2 t gacha', fura: 'Fura 22 t' },
    langSwitch: 'Sayt tili',
    langNote: 'Menejerlarimiz ingliz, ispan, ukrain va rus tillarida gaplashadi.',
    prev: 'Orqaga',
    next: 'Oldinga',
    theme: 'Tungi mavzu',
    units: { km: 'km', uah: '$' },
  },

  blocks: {
    truck: 'Furani bosib koʻring',
    trustStrip: [
      { title: 'Furgondan tralgacha', text: 'Ogʻirlik va hajmga mos mashina' },
      { title: 'Ukraina, Yevropa, Osiyo, AQSH', text: 'Avto, dengiz, havo' },
      { title: 'Narx shartnomada', text: 'Yuklashdan oldin kelishamiz' },
      { title: 'Bitta menejer', text: 'Soʻrovdan yetkazishgacha' },
    ],
    transport: {
      eyebrow: 'Transport',
      title: 'Yukingizga mos mashina',
      sub: 'Kuzovlarning odatiy xususiyatlari. Har bir buyurtma uchun kerakli yuk koʻtarish quvvati, hajmi va yuklash usuli boʻlgan mashina tanlaymiz.',
    },
    steps: {
      eyebrow: 'Qanday ishlaymiz',
      title: 'Yetkazishgacha toʻrt qadam',
      sub: 'Bitta logistika menejeri yukingizni birinchi qoʻngʻiroqdan tushirishgacha olib boradi.',
      items: [
        { title: 'Soʻrov', text: 'Shaklni toʻldiring, qoʻngʻiroq qiling yoki yozing: qayerdan, qayerga va nima tashiymiz.' },
        { title: 'Hisob-kitob va shartnoma', text: 'Menejer mashina va yoʻnalishni tanlab, narxni aytadi. Shartlarni tashish buyurtmasiga yozamiz.' },
        { title: 'Mashinani berish', text: 'Mashina kelishilgan vaqtda yuklashga keladi. Haydovchi yukni ishonchli mahkamlaydi.' },
        { title: 'Yetkazish', text: 'Yukingiz qayerdaligini muntazam xabar qilamiz. Har qanday fors-major yoki muammoni tez hal qilish uchun kecha-kunduz aloqadamiz.' },
      ],
      note: 'Toʻliq toʻlov tushirish boshlanishidan oldin amalga oshiriladi. Menejer mashinani band qilish uchun oldindan toʻlov soʻrashi mumkin.',
    },
    why: {
      eyebrow: 'Nega biz bilan oson',
      title: 'Yukingiz nazorat ostida',
      sub: 'Quruq vaʼdalarsiz: tashish bir maromda oʻtishi uchun aynan nima qilamiz.',
      items: [
        { icon: 'check', title: 'Har qanday muammoni hal qilamiz', text: 'Tajriba yoʻlda yuzaga keladigan koʻp masalalarni hal qilishga yordam beradi: hujjatlar, ruxsatnomalar, chegarada va bojxonada kechikishlar.' },
        { icon: 'contract', title: 'Narx yoʻlda oʻzgarmaydi', text: 'Yoʻnalish, muddat va narxni yuklashdan oldin tashish buyurtmasiga yozamiz.' },
        { icon: 'chat', title: 'Menejer doim aloqada', text: 'Telefon, Viber, Telegram, WhatsApp. Mashina qayerdaligini va qachon kutishni aytamiz.' },
        { icon: 'clock', title: 'Mashina darhol', text: 'Yoʻl-yoʻlakay yuk tashish buyurtmalarining 95% ida mashina yuklash joyiga 2 soat ichida yetib keladi. Logistika menejeri bilan istalgan vaqtda bogʻlanishingiz mumkin: biz 24/7 ishlaymiz.' },
        { icon: 'shield', title: 'Yukni sugʻurtalash', text: 'Yukni ishonchli hamkorlar orqali shikastlanishdan sugʻurtalaymiz, sugʻurta summasi 1 000 000 € gacha.' },
        { icon: 'docs', title: 'Xalqaro tashish uchun hujjatlar', text: 'Xalqaro yoʻnalishlarda CMR, kuzatuv hujjatlari va broker orqali bojxona rasmiylashtiruvi.' },
      ],
    },
    routes: {
      eyebrow: 'Taxminiy narxlar',
      title: 'Kiyevdan mashhur yoʻnalishlar',
      sub: 'Alohida mashinaning eng past tarifi boʻyicha hisoblangan. Yigʻma yuk arzonroq.',
      note: '«Kamida» tarifi boʻyicha. Narx ogʻirlik, hajm, yuklash va yoʻnalishdagi talabga bogʻliq. Aniq summani menejer aytadi.',
      list: [
        { from: 'Kiyev', to: 'Lvov', km: 540 },
        { from: 'Kiyev', to: 'Odessa', km: 475 },
        { from: 'Kiyev', to: 'Dnepr', km: 480 },
        { from: 'Kiyev', to: 'Xarkov', km: 480 },
        { from: 'Kiyev', to: 'Vinnitsa', km: 270 },
        { from: 'Kiyev', to: 'Rivne', km: 330 },
        { from: 'Kiyev', to: 'Chernovtsi', km: 530 },
        { from: 'Kiyev', to: 'Ujgorod', km: 790 },
      ],
    },
    faq: { eyebrow: 'Savollar', title: 'Koʻp beriladigan savollar' },
    clients: {
      eyebrow: 'Kimlar bilan ishlaymiz',
      title: 'Bizga yuklarini ishonib topshirishadi',
      sub: 'Yirik kompaniyalar, kichik biznes va xususiy mijozlar uchun yuk tashiymiz. Har bir yuk uchun mos mashina va eng yaxshi yoʻnalishni tanlaymiz.',
      logosTitle: 'Mijozlarimiz orasida',
      items: [
        { icon: 'business', title: 'Kichik va oʻrta biznes', text: 'Muntazam yetkazib berish, palletdagi tovarlar, Ukraina boʻylab mijozlarga yetkazish.' },
        { icon: 'store', title: 'Yakka tadbirkorlar va internet-doʻkonlar', text: 'Osiyo, AQSH va Yevropadan tovar partiyalari, omborga yoki toʻgʻridan-toʻgʻri xaridorga.' },
        { icon: 'factory', title: 'Ishlab chiqaruvchilar', text: 'Zavodga xomashyo, distribyutorga tayyor mahsulot, uskunalar.' },
        { icon: 'build', title: 'Qurilish kompaniyalari', text: 'Qurilish materiallari, tral bilan texnika, obyektda manipulyatorlar va avtokranlar.' },
        { icon: 'agro', title: 'Agrobiznes', text: 'Qishloq xoʻjaligi texnikasi, don, oʻgʻitlar, samosvallar bilan sochiluvchan yuklar.' },
        { icon: 'home', title: 'Xususiy mijozlar', text: 'Kvartira koʻchishlari, mebel va maishiy texnika, Yevropadan avtomobillar.' },
      ],
    },
    cta: {
      title: 'Yukingiz uchun tashishni hisoblaymiz',
      text: 'Telefon raqamingiz va yoʻnalishni qoldiring. Logistika menejeri qoʻngʻiroq qilib, mashina tanlaydi va narxni aytadi.',
      button: 'Narxni bilish',
      or: 'yoki bizga yozing',
      orMobile: 'Bizga yozing',
    },
    related: 'Boshqa xizmatlar',
    cargoTitle: 'Nima tashiymiz',
    pricesTitle: 'Narxlar',
  },

  home: {
    meta: {
      title: 'Yuk tashish Ukraina – Yevropa va Ukraina boʻylab | GR Logistics',
      description:
        'Ukraina va Yevropa oʻrtasida hamda Ukraina boʻylab yuk tashish: furgonlar, furalar, gabaritdan tashqari yuklar, avtovozlar. Osiyo va AQSHdan dengiz va havo orqali tashish. Soʻrovdan keyin narx.',
    },
    eyebrow: 'Avtotashish · Havo · Dengiz',
    h1: 'Yuk tashish',
    h1Accent: 'Ukraina boʻylab va chet elga',
    lead: 'Yukingizga mashina tanlab, uni istalgan yuklash joyiga 2 soat ichida yuboramiz. Butun Ukraina va Yevropa boʻylab tashiymiz, Osiyo va AQSHdan dengiz va havo orqali yetkazamiz, bojxona rasmiylashtiruvini oʻz zimmamizga olamiz.',
    bullets: ['Yevropada furgon 1,30 $/km dan, fura 1,65 $/km dan', 'Alohida mashina yoki yoʻl-yoʻlakay mashinada tashish', 'Logistika menejeri 24/7 aloqada', 'Shartlar shartnomaga yoziladi'],
    faq: [
      {
        q: 'Tashish narxini qanday bilish mumkin?',
        a: 'Shaklni toʻldiring yoki qoʻngʻiroq qiling. Menejer yoʻnalish, ogʻirlik va hajmni aniqlab, mashina tanlaydi va narxni aytadi. Kelishganingizdan soʻng tashish buyurtmasini imzolaymiz va mashinani sizning sanangizga band qilamiz.',
      },
      {
        q: 'Narx qanday hisoblanadi?',
        a: 'Asosi masofa va mashina turi. Ogʻirlik va hajm, yukning xususiyatlari (moʻrt, gabaritdan tashqari), yuklash nuqtalari soni, yuk tashuvchilar va yoʻnalishdagi talab ham muhim: qaytish yuki boʻlmagan reys qimmatroq.',
      },
      {
        q: 'Qanday qilib arzonroq tashish mumkin?',
        a: 'Agar yuk mashinaning faqat bir qismini egallasa, yigʻma yuk arzonroq: faqat oʻz joyingiz uchun toʻlaysiz. Lekin asosiy reys jadvaliga moslashasiz.',
      },
      {
        q: 'Yoʻlda yuk uchun kim javobgar?',
        a: 'Shartnomaga koʻra yuk uchun tashuvchi javobgar. Haydovchi yuklashda uning holati va mahkamlanishini tekshiradi. Xalqaro reyslarga CMR sugʻurtasi amal qiladi, kengaytirilgan sugʻurtani soʻrov boʻyicha rasmiylashtiramiz.',
      },
      {
        q: 'Tashishni qanday toʻlash mumkin?',
        a: 'Toʻlov usulini tashish buyurtmasida koʻrsatamiz. Toʻliq toʻlov tushirish boshlanishidan oldin amalga oshiriladi. Menejer mashinani band qilish uchun oldindan toʻlov soʻrashi mumkin.',
      },
      {
        q: 'Yuk tashuvchilar berasizmi?',
        a: 'Ha. Yuklash va tushirish uchun yuk tashuvchilarni tashkil qilamiz, koʻchishda esa mebelni qismlarga ajratish va qadoqlashni ham.',
      },
      {
        q: 'Yuk bilan birga borish mumkinmi?',
        a: 'Ha, furgon va yuk mashinalarida odatda yoʻlovchi oʻrni bor. Mos mashina tanlashimiz uchun buni soʻrovda koʻrsating.',
      },
      {
        q: 'Ukrainadan tashqarida ishlaysizmi?',
        a: 'Ha. Ukrainadan Yevropa mamlakatlariga va orqaga, Yevropa ichida yuk tashiymiz, shuningdek Osiyo va AQSHdan tovarlarni dengiz va havo orqali yetkazamiz.',
      },
    ],
  },

  vehicles: [
    {
      id: 'bus',
      name: 'Yuk furgoni',
      use: 'Koʻchish, mebel, texnika, kichik partiyalar',
      specs: [
        { label: 'Yuk koʻtarish', value: '1–2 t' },
        { label: 'Hajm', value: '20 m³ gacha' },
        { label: 'Kuzov, U×E×B', value: '4,8×2,2×2,2 m gacha' },
        { label: 'Palletlar', value: '8–10 gacha' },
      ],
      price: '0,80 $/km dan',
    },
    {
      id: 't5',
      name: '5 tonnalik yuk mashinasi',
      use: 'Tijorat yuklari, palletlar, ofis koʻchishi',
      specs: [
        { label: 'Yuk koʻtarish', value: '5 t gacha' },
        { label: 'Hajm', value: '36–45 m³ gacha' },
        { label: 'Kuzov, U×E×B', value: '7,2×2,45×2,5 m gacha' },
        { label: 'Palletlar', value: '15–18 gacha' },
      ],
      price: '1,10 $/km dan',
    },
    {
      id: 't10',
      name: '10 tonnalik yuk mashinasi',
      use: 'Qurilish materiallari, uskunalar, yirik partiyalar',
      specs: [
        { label: 'Yuk koʻtarish', value: '10 t gacha' },
        { label: 'Hajm', value: '50 m³ gacha' },
        { label: 'Kuzov, U×E×B', value: '9×2,45×2,7 m gacha' },
        { label: 'Palletlar', value: '22 gacha' },
      ],
      price: '1,35 $/km dan',
    },
    {
      id: 'fura',
      name: 'Fura (tent)',
      use: 'Ukraina boʻylab va Yevropaga toʻliq yuklar',
      specs: [
        { label: 'Yuk koʻtarish', value: '22 t gacha' },
        { label: 'Hajm', value: '86–92 m³' },
        { label: 'Kuzov, U×E×B', value: '13,6×2,45×2,7 m' },
        { label: 'Palletlar', value: '33–34 gacha' },
      ],
      price: '1,55 $/km dan',
    },
    {
      id: 'coupler',
      name: 'Avtopoyezd (tirkamali yuk mashinasi)',
      use: 'Kubometr muhim boʻlganda yengil hajmli yuklar',
      specs: [
        { label: 'Yuk koʻtarish', value: '22 t gacha' },
        { label: 'Hajm', value: '110–120 m³' },
        { label: 'Kuzov', value: '2 × 7,7 m' },
        { label: 'Palletlar', value: '36–38 gacha' },
      ],
      price: '1,80 $/km dan',
    },
    {
      id: 'carrier',
      name: 'Avtovoz',
      use: 'Yangi va ishlatilgan avtomobillar, bir reysda bir nechta mashina',
      specs: [
        { label: 'Sigʻim', value: '8 ta yengil avtomobilgacha' },
        { label: 'Variantlar', value: 'evakuator, ochiq, yopiq' },
        { label: 'Shuningdek', value: 'mototsikllar, avariyadan keyingi avtomobillar' },
      ],
      price: '0,90 $/km dan',
    },
    {
      id: 'lowbed',
      name: 'Tral (past platforma)',
      use: 'Qurilish va qishloq xoʻjaligi texnikasi, gabaritdan tashqari yuklar',
      specs: [
        { label: 'Yuk koʻtarish', value: '400 t gacha' },
        { label: 'Platforma', value: 'past, teleskopik' },
        { label: 'Ruxsatnomalar', value: 'yoʻnalishga qarab rasmiylashtiramiz' },
      ],
      price: '2,20 $/km dan',
    },
    {
      id: 'manipulator',
      name: 'Manipulyator',
      use: 'Alohida kransiz yuklash: bloklar, kiosklar, uskunalar',
      specs: [
        { label: 'Platforma', value: '6–8 m' },
        { label: 'Kran', value: '3 dan 7 t gacha' },
        { label: 'Tashish', value: '10 t gacha' },
      ],
      price: '2,20 $/km dan',
    },
    {
      id: 'reefer',
      name: 'Refrijerator',
      use: 'Oziq-ovqat, dori-darmon, gullar kerakli haroratda',
      specs: [
        { label: 'Yuk koʻtarish', value: '1,5 dan 22 t gacha' },
        { label: 'Harorat', value: '−20 dan +20 °C gacha' },
        { label: 'Palletlar', value: '33 gacha' },
      ],
      price: '1,80 $/km dan',
    },
    {
      id: 'tipper',
      name: 'Samosval / don tashuvchi',
      use: 'Qum, shagʻal, tuproq, don, oʻgʻitlar',
      specs: [
        { label: 'Kuzov hajmi', value: '20–60 m³' },
        { label: 'Yuk koʻtarish', value: '25–40 t gacha' },
        { label: 'Tushirish', value: 'agʻdarish orqali' },
      ],
      price: '2,20 $/km dan',
    },
    {
      id: 'tanker',
      name: 'Avtotsisterna',
      use: 'Oziq-ovqat va texnik suyuqliklar, moy, yoqilgʻi',
      specs: [
        { label: 'Hajm', value: '20–40 m³' },
        { label: 'Turlari', value: 'oziq-ovqat, kimyoviy, yoqilgʻi' },
      ],
      price: '2,20 $/km dan',
    },
    {
      id: 'crane',
      name: 'Avtokran',
      use: 'Obyektda ogʻir yuklarni koʻtarish va montaj qilish',
      specs: [
        { label: 'Yuk koʻtarish', value: '25–50 t' },
        { label: 'Toʻlov', value: 'soatbay, eng kam smena' },
      ],
      price: 'soʻrov boʻyicha',
    },
  ],

  hubs: [
    {
      slug: 'ukraine',
      meta: {
        title: 'Ukraina boʻylab 1 tonnadan yuk tashish',
        description:
          'Ukraina shaharlari oʻrtasida yuk tashish: 2 t gacha furgonlar, 5–10 t yuk mashinalari, 22 t furalar, gabaritdan tashqari yuklar. Tariflar 0,80 $/km dan, alohida mashina yoki yigʻma yuk.',
      },
      h1: 'Ukraina boʻylab yuk tashish',
      lead: 'Ukrainaning istalgan shahar va qishloqlari oʻrtasida yetkazamiz: yigʻma yuk sifatida bir necha qutidan toʻliq furagacha yoki tral bilan gabaritdan tashqari yukkacha.',
      bullets: ['Furgonlar, 5–10 t yuk mashinalari, 22 t furalar', 'Alohida mashina yoki yigʻma yuk', 'Kerak boʻlsa yuk tashuvchilar'],
      sections: [
        {
          title: 'Nima qilamiz',
          items: [
            'Shaharlararo tashish: Kiyev, Lvov, Odessa, Dnepr, Xarkov, Vinnitsa, Ujgorod va istalgan boshqa shahar',
            'Kvartira va ofisni toʻliq xizmat bilan koʻchirish',
            'Tijorat yuklari: palletlar, uskunalar, qurilish materiallari',
            'Kichik partiyalar uchun yigʻma yuklar',
            'Gabaritdan tashqari yuklar, texnika, avtovozlar, manipulyatorlar, avtokranlar',
            'Refrijeratorlar, samosvallar va don tashuvchilar, tsisternalar',
          ],
        },
        {
          title: 'Qanday hisoblaymiz',
          text: 'Tarif mashina turi va masofaga bogʻliq. Umumiy summa ogʻirlik va hajmga, yuklash nuqtalari soniga, yuk tashuvchilar kerakligiga va yoʻnalishdagi talabga ham bogʻliq. Saytdagi «dan» tariflari moʻljal uchun, aniq narxni menejer soʻrovdan keyin aytadi.',
        },
      ],
      faq: [
        {
          q: 'Ukraina boʻylab tashish qancha turadi?',
          a: '2 t gacha alohida furgon 0,80 $/km dan, 5 t yuk mashinasi 1,10 $ dan, 10 t yuk mashinasi 1,35 $ dan, 22 t fura 1,55 $/km dan. Aniq narx yuk va yoʻnalishga bogʻliq.',
        },
        {
          q: 'Mashina qanchalik tez keladi?',
          a: 'Bu hududdagi boʻsh mashinaga bogʻliq. Koʻpincha shu kun yoki ertasiga topamiz, aniq sana uchun oldindan band qilgan maʼqul.',
        },
        {
          q: 'Kichik shahar va qishloqlarga tashiysizmi?',
          a: 'Ha, yuklash va tushirish manzillari faol harbiy harakatlar hududidan tashqari istalgan joyda boʻlishi mumkin.',
        },
        {
          q: 'Yoʻlovchi yuk bilan birga bora oladimi?',
          a: 'Ha, furgon va yuk mashinalarida odatda kuzatuvchi shaxs uchun joy bor. Buni soʻrovda koʻrsating.',
        },
      ],
    },
    {
      slug: 'international',
      meta: {
        title: 'Xalqaro tashish: Ukraina – Yevropa, Osiyo, AQSH, dengiz va havo',
        description:
          'Ukrainadan Yevropaga va orqaga yuklar, Yevropa ichida tashish, Osiyo va AQSHdan dengiz va havo orqali import. Alohida mashina, yigʻma yuklar, konteynerlar.',
      },
      h1: 'Xalqaro yuk tashish',
      lead: 'Ukrainadan Yevropaga va orqaga, Yevropa ichida yuk tashiymiz, shuningdek Osiyo va AQSHdan tovarlarni dengiz yoki havo orqali yetkazishni tashkil qilamiz.',
      bullets: ['Ukraina ↔ Yevropa, YeI ichidagi reyslar', 'Osiyo va AQSHdan import: dengiz, havo', 'Hujjatlar va bojxona rasmiylashtiruvi'],
      sections: [
        {
          title: 'Yoʻnalishlar',
          text: 'Polsha, Germaniya, Chexiya, Slovakiya, Vengriya, Ruminiya, Bolgariya, Avstriya, Sloveniya, Xorvatiya, Italiya, Fransiya, Ispaniya, Niderlandiya, Belgiya, Boltiqboʻyi davlatlari va boshqalar. Har bir yoʻnalish uchun mashina va yetkazish rejasini tanlaymiz.',
        },
        {
          title: 'Eshikdan eshikkacha',
          items: [
            'Ogʻirlik, hajm va yuk turiga mos mashina',
            'Joʻnatuvchining manzilida yuklash',
            'CMR va kuzatuv hujjatlari, broker orqali bojxona rasmiylashtiruvi',
            'Qabul qiluvchining eshigigacha yetkazish',
          ],
        },
      ],
      faq: [
        {
          q: 'Xalqaro tashish qanday hisoblanadi?',
          a: 'Avtomobilda kilometr boʻyicha yoki yoʻnalish uchun qatʼiy narx bilan: 2 t gacha furgon taxminan 1,30 $/km, 22 t fura 1,65 $/km, yigʻma yukdagi pallet 0,45 $/km dan. Dengiz va havo tashish kubometr yoki kilogramm boʻyicha hisoblanadi.',
        },
        {
          q: 'Bojxona bilan kim shugʻullanadi?',
          a: 'Bojxona rasmiylashtiruvini hamkor bojxona brokeri amalga oshiradi. Sizdan invoys, qadoqlash varaqasi va tovarning boshqa hujjatlari kerak.',
        },
        {
          q: 'Kichik partiya joʻnatish mumkinmi?',
          a: 'Ha, istalgan ogʻirlikni yuk mashinasida yigʻma yuk sifatida. Xitoydan yigʻma konteynerda yoki havo orqali.',
        },
      ],
    },
  ],

  services: [
    // ——— Ukraina boʻylab ———
    {
      slug: 'bus',
      group: 'ukraine',
      meta: {
        title: 'Ukraina boʻylab 2 tonnagacha furgonda tashish 0,80 $/km dan',
        description:
          'Koʻchish, mebel va kichik partiyalar uchun 2 t va 20 m³ gacha yuk furgoni. Alohida mashina yoki yigʻma yuk, yuk bilan birga borish, yuk tashuvchilar.',
      },
      card: { icon: 'bus', title: 'Furgon 2 t gacha', text: 'Koʻchish, mebel, texnika, kichik yuklar', price: '0,80 $/km dan' },
      h1: '2 tonnagacha furgonda tashish',
      lead: 'Sprinter, Crafter yoki Master turidagi yuk furgoni: Ukraina boʻylab kichik yuklar uchun keng, tez va arzon.',
      bullets: ['2 t va 20 m³ gacha', 'Yuk bilan birga borishingiz mumkin', 'Kerak boʻlsa yuk tashuvchilar'],
      priceFrom: '0,80 $/km dan',
      intro: {
        title: 'Kichik yuklar uchun furgon',
        paragraphs: [
          'Yuk furgoni 2 tonnagacha boʻlgan yuklar uchun eng mashhur tanlov. U trassada tez, hovlilarga oson kiradi va kirish joyigacha yaqinlashadi, 20 m³ gacha kuzovi esa kvartirani koʻchirish yoki doʻkon uchun tovar partiyasiga yetarli.',
          'Furgonni manzilingizga yuboramiz, haydovchi yukni kamarlar bilan mahkamlaydi va u qayta yuklashsiz toʻgʻridan-toʻgʻri manzilga boradi. Kerak boʻlsa, kabinada kuzatuvchi shaxs borishi mumkin, yuklashga esa yuk tashuvchilar kelishi mumkin.',
        ],
      },
      cargo: {
        title: 'Furgonda nima tashiymiz',
        items: ['Koʻchishda buyumlar va mebel', 'Maishiy texnika', 'Qutilar va posilkalar', '1–8 palletdagi tovarlar', 'Ehtiyot qismlar', 'Doʻkon yoki ofis uskunalari'],
      },
      sections: [
        {
          title: 'Furgon qachon yetarli',
          text: 'Furgon bir yoki ikki xonali kvartira, kichik ofis yoki 2 tonnagacha tovar partiyasi uchun mos. Agar yuk kuzovning yarmidan kamini egallasa, yigʻma yuk taklif qilamiz, bu arzonroq.',
        },
        {
          title: 'Nimalar kiradi',
          items: ['Mashinani manzilingizga yuborish', 'Yukni mahkamlash uchun kamarlar', 'Kuzatuvchi shaxs uchun yoʻlovchi oʻrni', 'Kelishuv boʻyicha qoʻshimcha yuklash nuqtasi'],
        },
      ],
      prices: {
        title: 'Furgon narxlari',
        rows: [
          { label: '2 t gacha alohida furgon', value: '0,80 $/km dan' },
          { label: 'Buyumlar va mebel (koʻchish)', value: '0,80 $/km dan' },
          { label: 'Yigʻma yuk', value: '0,35 $/km dan' },
          { label: 'Yuk tashuvchi', value: '6 $/soat dan', note: 'kamida 2 soat' },
        ],
        note: 'Tariflar taxminiy. Aniq narxni menejer soʻrovdan keyin aytadi.',
      },
      vehicles: ['bus', 't5'],
      faq: [
        {
          q: 'Furgonga qancha sigʻadi?',
          a: '20 m³ gacha kuzov taxminan bir xonali kvartiraning buyumlari: shkaf, divan, karavot, muzlatgich, kir yuvish mashinasi va 15–20 quti.',
        },
        {
          q: 'Yuk bilan birga borish mumkinmi?',
          a: 'Ha, kabinada odatda bir yoki ikki yoʻlovchi oʻrni bor. Soʻrov yuborishda buni koʻrsating.',
        },
        {
          q: 'Haydovchi yuklashga yordam beradimi?',
          a: 'Haydovchi yukni kuzovda mahkamlaydi. Buyumlarni tashish uchun yuk tashuvchilarga buyurtma bergan maʼqul, ularni yuklash va tushirishga tashkil qilamiz.',
        },
      ],
    },
    {
      slug: 'trucks',
      group: 'ukraine',
      meta: {
        title: 'Ukraina boʻylab 5 va 10 tonnalik yuk mashinalarida tashish 1,10 $/km dan',
        description:
          'Tijorat yuklari, palletlar, uskunalar va qurilish materiallari uchun 5 t va 10 t yuk mashinalari. Tent, izotermik kuzov, gidrobort. Tariflar 1,10 $/km dan.',
      },
      card: { icon: 'truck', title: 'Yuk mashinalari 5–10 t', text: 'Tijorat yuklari, palletlar, uskunalar', price: '1,10 $/km dan' },
      h1: '5 va 10 tonnalik yuk mashinalarida tashish',
      lead: 'Biznes uchun oʻrta yuk mashinalari: tovar partiyalari, palletlar, uskunalar, qurilish materiallari. Yukingizga kuzov turi va yuklash usulini tanlaymiz.',
      bullets: ['10 t va 50 m³ gacha', 'Tent, izotermik, gidrobort', 'Yuqoridan, yondan yoki orqadan yuklash'],
      priceFrom: '1,10 $/km dan',
      intro: {
        title: 'Biznes uchun yuk mashinalari',
        paragraphs: [
          'Besh va oʻn tonnalik yuk mashinalari biznesning koʻp ehtiyojlarini qoplaydi: omborlarga yetkazib berish, mijozlarga yetkazish, uskunalar va qurilish materiallarini tashish. Narx va sigʻim boʻyicha ular furgon va fura oʻrtasida.',
          'Kuzovni yukga qarab tanlaymiz: yondan yoki yuqoridan yuklash uchun tent, changsiz qolishi kerak boʻlgan tovarlar uchun furgon, oziq-ovqat uchun izotermik yoki refrijerator kuzov, joyda yuklagich boʻlmasa gidrobort.',
        ],
      },
      cargo: {
        title: 'Nima tashiymiz',
        items: ['Palletdagi tovarlar', 'Qurilish materiallari', 'Uskunalar va dastgohlar', 'Generatorlar', 'Kabel va prokat metall', 'Partiyalab mebel va texnika', 'Quti, qop, big-beglardagi tovarlar', 'Qishloq xoʻjaligi mahsulotlari'],
      },
      sections: [
        {
          title: 'Kuzov turlari',
          items: ['Tent: universal, pardalar toʻliq ochiladi', 'Butun metall furgon', 'Oziq-ovqat uchun izotermik va refrijerator kuzovlar', 'Yuklagichsiz yuklash uchun gidrobort'],
        },
        {
          title: 'Biznes uchun',
          text: 'Omborlar va doʻkonlarga muntazam yetkazib berishni, ishlab chiqaruvchidan mijozga yetkazishni, ofis va omborlarni koʻchirishni tashkil qilamiz. Shartlar va toʻlov jadvali shartnomada koʻrsatiladi.',
        },
      ],
      prices: {
        title: 'Yuk mashinalari narxlari',
        rows: [
          { label: '5 t gacha yuk mashinasi', value: '1,10 $/km dan' },
          { label: '10 t gacha yuk mashinasi', value: '1,35 $/km dan' },
          { label: 'Yigʻma yuk', value: 'kelishuv boʻyicha' },
        ],
        note: 'Tariflar taxminiy. Narx ogʻirlik, hajm, kuzov turi va yoʻnalishga bogʻliq.',
      },
      vehicles: ['t5', 't10'],
      faq: [
        {
          q: 'Menga qaysi yuk mashinasi kerak: 5 yoki 10 tonna?',
          a: 'Ogʻirlik va pallet soniga qarang: 15–18 pallet va 5 t gacha besh tonnalik, 22 pallet va 10 t gacha oʻn tonnalik. Menejer yukingizga qarab maslahat beradi.',
        },
        {
          q: 'Gidrobortli yuk mashinalaringiz bormi?',
          a: 'Ha, joyda yuklagich boʻlmasa, gidrobortli yuk mashinasi topamiz. Buni soʻrovda koʻrsating.',
        },
        {
          q: 'Oziq-ovqat tashish mumkinmi?',
          a: 'Ha, oziq-ovqat uchun kerakli haroratli izotermik yoki refrijerator yuk mashinasi beramiz.',
        },
      ],
    },
    {
      slug: 'fura',
      group: 'ukraine',
      meta: {
        title: 'Ukraina boʻylab 22 t furada tashish 1,55 $/km dan',
        description:
          '22 t fura, 86–92 m³, 33 pallet, shuningdek 120 m³ gacha avtopoyezdlar. Ukraina boʻylab va Yevropaga toʻliq yuklar. Tariflar 1,55 $/km dan.',
      },
      card: { icon: 'trailer', title: 'Fura 22 t va avtopoyezd', text: 'Toʻliq yuklar, 34 palletgacha', price: '1,55 $/km dan' },
      h1: 'Furada tashish, 22 tonna',
      lead: 'Yirik partiyalar uchun tentli yarim tirkamalar va avtopoyezdlar: 22 tonnagacha, 34 palletgacha yoki 120 m³ gacha yengil hajmli yuk.',
      bullets: ['22 t gacha, 86–120 m³', '33–38 palletgacha', 'Pardalar toʻliq ochiladi'],
      priceFrom: '1,55 $/km dan',
      intro: {
        title: 'Bitta mashinada toʻliq yuk',
        paragraphs: [
          'Fura yirik partiyani tashishning eng arzon usuli: kilometr narxi kichik mashinadan yuqori, lekin tonna yoki pallet hisobida foydaliroq.',
          'Furalarda butun Ukraina boʻylab va Yevropa mamlakatlariga tashiymiz. Yengil, lekin hajmli yuklar uchun 120 m³ gacha avtopoyezdlar, oziq-ovqat uchun refrijeratorlar taklif qilamiz.',
        ],
      },
      cargo: {
        title: 'Furada nima tashiymiz',
        items: ['Palletdagi tovarlar', 'Qurilish materiallari', 'Metall konstruksiyalar', 'Qadoq', 'Mebel', 'Big-beglarda don', 'Oziq-ovqat (refrijerator)', 'Yengil hajmli yuklar (avtopoyezd)'],
      },
      sections: [
        {
          title: 'Fura yoki avtopoyezd',
          text: 'Standart yarim tirkamaning uzunligi 13,6 m, sigʻimi 86–92 m³. Agar yuk yengil, lekin hajmli boʻlsa, avtopoyezd foydaliroq: 7,7 m lik ikkita kuzov 120 m³ gacha beradi.',
        },
        {
          title: 'Yuklash usullari',
          items: ['Rampadan orqadan', 'Pardalarni ochib yondan', 'Ustunlar va toʻsinlarni olib yuqoridan', 'Bir nechta yuklash yoki tushirish nuqtasi'],
        },
      ],
      prices: {
        title: 'Fura narxlari',
        rows: [
          { label: 'Fura 22 t (tent)', value: '1,55 $/km dan' },
          { label: '120 m³ gacha avtopoyezd', value: '1,80 $/km dan' },
          { label: 'Yevropa ichida fura', value: '1,65 $/km dan' },
        ],
        note: 'Tariflar taxminiy. Narx yoʻnalish, mavsum va qaytish yukiga bogʻliq.',
      },
      vehicles: ['fura', 'coupler'],
      faq: [
        {
          q: 'Furaga nechta pallet sigʻadi?',
          a: 'Standart 13,6 m kuzovga 33–34 yevropallet, avtopoyezdga 36–38 gacha.',
        },
        {
          q: 'Bir joyda yuklab, bir necha joyda tushirish mumkinmi?',
          a: 'Ha, bir nechta tushirish nuqtasi boʻlgan yoʻnalishni oldindan kelishib, narxga kiritamiz.',
        },
        {
          q: 'Furalarda chet elga tashiysizmi?',
          a: 'Ha, furalarimiz Yevropa mamlakatlariga va orqaga qatnaydi. Taxminiy tarif 1,65 $/km.',
        },
      ],
    },
    {
      slug: 'negabaryt',
      group: 'ukraine',
      meta: {
        title: 'Gabaritdan tashqari yuklarni tralda tashish 2,20 $/km dan',
        description:
          '400 t gacha gabaritdan tashqari va ogʻir vaznli yuklar: qurilish va qishloq xoʻjaligi texnikasi, uskunalar, modulli binolar. Trallar, platformalar, ruxsatnomalar va yoʻnalishni rejalashtirish.',
      },
      card: { icon: 'oversized', title: 'Gabaritdan tashqari va tral', text: 'Texnika, uskunalar 400 t gacha', price: '2,20 $/km dan' },
      h1: 'Gabaritdan tashqari yuklarni tashish',
      lead: 'Trallar va platformalarda oddiy kuzovga sigʻmaydiganlarni tashiymiz: texnika, uskunalar, konstruksiyalar, shamol turbinasi parraklari va transformatorlar. Ukraina boʻylab va chet elga. Ruxsatnomalarni olamiz va yoʻnalishni rejalashtiramiz.',
      bullets: ['400 t gacha', 'Past platformali va teleskopik trallar', 'Yukka mos ruxsatnomalar va yoʻnalish', 'Ukraina boʻylab va chet elga'],
      priceFrom: '2,20 $/km dan',
      cargo: {
        title: 'Nima tashiymiz',
        items: ['Ekskavatorlar, yuklagichlar, buldozerlar', 'Traktorlar va kombaynlar', 'Yoʻl texnikasi', 'Sanoat uskunalari va liniyalari', 'Metall konstruksiyalar, idishlar', 'Kiosklar, vagon-uylar, modulli binolar', 'Beton buyumlar, plitalar', 'Shamol turbinasi parraklari', 'Transformatorlar va quvvat uskunalari'],
      },
      sections: [
        {
          title: 'Bu qanday kechadi',
          items: [
            'Yukning oʻlchamlari, ogʻirligi va fotosuratlarini olamiz',
            'Tral yoki platforma tanlaymiz',
            'Koʻpriklar, elektr liniyalari va cheklovlarni hisobga olib yoʻnalish rejalashtiramiz',
            'Gabaritdan tashqari tashish uchun ruxsatnomalar olamiz',
            'Kerak boʻlsa, kuzatuv va yuklash uchun kran yoki manipulyator tashkil qilamiz',
          ],
        },
      ],
      prices: {
        title: 'Gabaritdan tashqari yuklar narxlari',
        rows: [
          { label: 'Ukraina boʻylab tral', value: '2,20 $/km dan' },
          { label: 'Ruxsatnomalar va kuzatuv', value: 'alohida hisoblanadi' },
        ],
        note: 'Har bir buyurtmani alohida hisoblaymiz: oʻlchamlar, ogʻirlik va yoʻnalishga bogʻliq.',
      },
      vehicles: ['lowbed', 'manipulator', 'crane'],
      faq: [
        {
          q: 'Qanday yuk gabaritdan tashqari hisoblanadi?',
          a: 'Eni 2,6 m dan, mashina bilan birga balandligi 4 m dan, uzunligi 22 m dan ortiq yoki ruxsat etilgan oʻq yukidan ogʻir yuk. Bunday yuk uchun ruxsatnomalar va kelishilgan yoʻnalish kerak.',
        },
        {
          q: 'Ruxsatnomalar qancha vaqt oladi?',
          a: 'Bu oʻlchamlar va yoʻnalishga bogʻliq. Shuning uchun gabaritdan tashqari yuk bilan oldindan murojaat qilgan maʼqul.',
        },
        {
          q: 'Yevropadan texnika olib kela olasizmi?',
          a: 'Ha, trallarda Polsha, Germaniya va boshqa YeI mamlakatlaridan Ukrainaga tashiymiz.',
        },
      ],
    },
    {
      slug: 'avtovoz',
      group: 'ukraine',
      meta: {
        title: 'Avtovozda avtomobil tashish: Ukraina va Yevropa',
        description:
          'Ukraina boʻylab va Yevropadan avtovoz va evakuatorda avtomobil yetkazish: yengil avtomobillar, mototsikllar, elektromobillar, avariyadan keyingi avtomobillar. Ochiq va yopiq avtovozlar.',
      },
      card: { icon: 'car', title: 'Avtovoz', text: 'Ukraina boʻylab va Yevropadan avtomobillar', price: '0,90 $/km dan' },
      h1: 'Avtomobil tashish',
      lead: 'Bitta avtomobilni evakuatorda, bir nechtasini avtovozda yetkazamiz: Ukraina boʻylab, Yevropadan Ukrainaga va orqaga.',
      bullets: ['1–2 avtomobil uchun evakuator, 8 tagacha avtovoz', 'Ochiq va yopiq avtovozlar', 'Avariyadan keyingi va yurmaydigan avtomobillar'],
      priceFrom: '0,90 $/km dan',
      cargo: {
        title: 'Nima tashiymiz',
        items: ['Yengil avtomobillar', 'Yoʻltanlamaslar va minivenlar', 'Elektromobillar', 'Mototsikllar va kvadrotsikllar', 'Avariyadan keyingi avtomobillar', 'Salonlardan yangi avtomobillar'],
      },
      sections: [
        {
          title: 'Variantlar',
          items: ['Bir yoki ikki avtomobil uchun evakuator: tez, toʻliq yukni kutmasdan', '8 tagacha avtomobil uchun avtovoz: bir avtomobilga arzonroq', 'Qimmat va retro avtomobillar uchun yopiq avtovoz'],
        },
        {
          title: 'Yevropadan',
          text: 'Litva, Polsha, Germaniya va boshqa mamlakatlardan avtomobil olib kelamiz: auksiondan, salondan yoki xususiy sotuvchidan. Chegaradan oʻtish uchun hujjatlarda yordam beramiz.',
        },
      ],
      prices: {
        title: 'Avtomobil tashish narxlari',
        rows: [
          { label: 'Ukraina boʻylab', value: '0,90 $/km dan' },
          { label: 'Litva – Ukraina', value: '920 $ dan' },
        ],
        note: 'Narx model, ogʻirlik, yoʻnalish va avtomobillar soniga bogʻliq.',
      },
      vehicles: ['carrier'],
      faq: [
        {
          q: 'Yurmaydigan avtomobilni tashiy olasizmi?',
          a: 'Ha, lebyodka bilan yuklaymiz. Soʻrovda avtomobil holatini koʻrsating.',
        },
        {
          q: 'Avtomobil yoʻlda sugʻurtalanganmi?',
          a: 'Shartnomaga koʻra avtomobil uchun tashuvchi javobgar. Qoʻshimcha sugʻurtani soʻrov boʻyicha rasmiylashtiramiz.',
        },
      ],
    },
    {
      slug: 'manipulator',
      group: 'ukraine',
      meta: {
        title: 'Kiyevda va butun Ukrainada manipulyator ijarasi',
        description:
          '6–8 m platformali va 7 t gacha kranli manipulyator: alohida kransiz bloklar, kiosklar, uskunalar va qurilish materiallarini yuklash va yetkazish.',
      },
      card: { icon: 'manipulator', title: 'Manipulyator', text: 'Oʻzi yuklaydi va yetkazadi', price: '2,20 $/km dan' },
      h1: 'Manipulyator ijarasi',
      lead: 'Kran-manipulyatorli yuk mashinasi yuklagich yoki alohida kran boʻlmagan joyda yukni oʻzi yuklaydi, yetkazadi va tushiradi.',
      bullets: ['6–8 m platforma', '3 dan 7 t gacha kran', 'Kiyev, viloyat va butun Ukraina'],
      priceFrom: '2,20 $/km dan',
      cargo: {
        title: 'Nima tashiymiz',
        items: ['Palletdagi qurilish materiallari', 'Beton halqalar, bloklar, plitalar', 'Kiosklar, qurilish vagon-uylari', 'Generatorlar, uskunalar', 'Konteynerlar', 'Seyflar va ogʻir buyumlar'],
      },
      sections: [
        {
          title: 'Nega manipulyator',
          text: 'Kran va yuk mashinasini alohida buyurtma qilish shart emas: bitta mashina hammasini bajaradi. Bu kichik obyektlarda vaqt va pulni tejaydi.',
        },
      ],
      prices: {
        title: 'Narxlar',
        rows: [
          { label: 'Manipulyator (tashish)', value: '2,20 $/km dan' },
          { label: 'Shahar ichida ish', value: 'soatbay, soʻrov boʻyicha' },
        ],
        note: 'Narx kran quvvati, ish vaqti va masofaga bogʻliq.',
      },
      vehicles: ['manipulator', 'crane'],
      faq: [
        {
          q: 'Manipulyator qancha koʻtara oladi?',
          a: 'Bu kran va strela uzunligiga bogʻliq: mashina yonida 7 t gacha, strela toʻliq choʻzilganda ancha kam. Ogʻirlik va mashinadan joygacha masofani ayting, mos mashina tanlaymiz.',
        },
      ],
    },
    {
      slug: 'avtokran',
      group: 'ukraine',
      meta: {
        title: 'Kiyevda va viloyatda 25–50 t avtokran ijarasi',
        description:
          'Montaj, yuklash va ogʻir yuklarni koʻtarish uchun avtokran. Yuk koʻtarish 25–50 t, soatbay toʻlov, tashish uchun tral bilan birlashtirish mumkin.',
      },
      card: { icon: 'crane', title: 'Avtokran', text: '50 t gacha koʻtarish va montaj', price: 'soʻrov boʻyicha' },
      h1: 'Avtokran ijarasi',
      lead: 'Yuklash, tushirish va montaj uchun 25–50 tonnalik avtokran. Tashish uchun tral yoki fura bilan birlashtira olamiz.',
      bullets: ['25–50 t', 'Soatbay toʻlov', 'Tashish bilan birga'],
      cargo: {
        title: 'Nima uchun ishlatiladi',
        items: ['Texnikani tralga yuklash', 'Metall konstruksiyalarni montaj qilish', 'Uskunalarni oʻrnatish', 'Qurilish materiallarini tushirish', 'Modulli binolarni montaj qilish'],
      },
      sections: [
        {
          title: 'Hisoblash uchun nima kerak',
          items: ['Yukning ogʻirligi va oʻlchamlari', 'Krandan montaj joyigacha masofa', 'Manzil va kirish shartlari', 'Taxminiy ish vaqti'],
        },
      ],
      vehicles: ['crane', 'lowbed'],
      faq: [
        {
          q: 'Avtokran qanday toʻlanadi?',
          a: 'Soatbay, eng kam smena bilan. Kranning shahardan tashqaridagi obyektga kelishi alohida hisoblanadi.',
        },
      ],
    },
    {
      slug: 'pereizd',
      group: 'ukraine',
      meta: {
        title: 'Ukraina boʻylab va Yevropaga kvartira va ofis koʻchishi',
        description:
          'Toʻliq xizmatli koʻchish: 15–20 m³ furgon, yuk tashuvchilar 6 $/soat dan, qadoqlash, shaharlararo va chet elga koʻchish. Alohida mashina 0,80 $/km dan.',
      },
      card: { icon: 'moving', title: 'Koʻchish', text: 'Kvartira, ofis, shaharlararo va chet elga', price: '0,80 $/km dan' },
      h1: 'Kvartira va ofis koʻchishi',
      lead: 'Buyumlaringiz, mebel va texnikani boshqa shahar yoki mamlakatga koʻchiramiz. Yuk tashuvchilar, qadoqlash va mebelni qismlarga ajratish mavjud.',
      bullets: ['Alohida mashina 0,80 $/km dan', 'Yuk tashuvchilar 6 $/soat dan', 'Ukraina boʻylab va Yevropaga'],
      priceFrom: '0,80 $/km dan',
      intro: {
        title: 'Tashvishsiz koʻchish',
        paragraphs: [
          'Boshqa shaharga koʻchish faqat mashina emas. Mebelni qismlarga ajratish, buyumlarni qadoqlash, hammasini olib chiqib, yangi joyda xuddi shunday ehtiyotkorlik bilan olib kirish kerak. Xohlaganingizcha oʻz zimmamizga olamiz: bitta mashinadan toʻliq xizmatli koʻchishgacha.',
          'Mashinani buyumlar miqdoriga qarab tanlaymiz: bir xonali kvartira uchun 15–20 m³ furgon yetarli, kattaroq koʻchishga yuk mashinasi kerak. Buyumlar bilan birga borishingiz yoki hammasini bizga ishonib topshirishingiz mumkin.',
        ],
      },
      cargo: {
        title: 'Nimani koʻchiramiz',
        items: ['Mebel', 'Maishiy texnika', 'Qutilardagi shaxsiy buyumlar', 'Ofis mebeli va texnikasi', 'Hujjatlar va arxivlar', 'Xona oʻsimliklari'],
      },
      sections: [
        {
          title: 'Toʻliq xizmatli koʻchish',
          items: ['Buyumlar miqdoriga mos mashina', 'Yuklash va tushirish uchun yuk tashuvchilar', 'Mebelni qismlarga ajratish va yigʻish', 'Qadoqlash materiallari', 'Qavatga koʻtarish'],
        },
        {
          title: 'Chet elga koʻchish',
          text: 'Buyumlarni Polsha, Germaniya, Chexiya, Sloveniya va boshqa Yevropa mamlakatlariga koʻchiramiz, chegaradagi hujjatlarda yordam beramiz. Narx alohida hisoblanadi: mamlakat, hajm va formatga (alohida mashina yoki yigʻma yuk) bogʻliq.',
        },
      ],
      prices: {
        title: 'Koʻchish narxlari',
        rows: [
          { label: 'Alohida mashina 15–20 m³', value: '0,80 $/km dan' },
          { label: 'Yigʻma yuk', value: '0,35 $/km dan' },
          { label: 'Yuk tashuvchi', value: '6 $/soat dan', note: 'kamida 2 soat' },
          { label: 'Yevropaga koʻchish', value: '0,35 $/km dan' },
        ],
        note: 'Tariflar taxminiy. Hajmni bilgach, aniq narxni aytamiz.',
      },
      vehicles: ['bus', 't5'],
      faq: [
        {
          q: 'Qanday mashina kerakligini qanday bilish mumkin?',
          a: 'Yirik buyumlarni (shkaflar, divan, texnika) va qutilarning taxminiy sonini sanab bering yoki messenjer orqali foto yuboring. Menejer mos mashina tanlaydi.',
        },
        {
          q: 'Arzonroq koʻchish mumkinmi?',
          a: 'Ha, yigʻma yuk sifatida: faqat buyumlaringiz egallagan joy uchun toʻlaysiz. Muddatlar bunda asosiy reysga bogʻliq.',
        },
        {
          q: 'Buyumlar bilan birga uy hayvonini tashish mumkinmi?',
          a: 'Buni menejer bilan muhokama qiling: baʼzi mashinalarda kuzatuvchi shaxs bilan mumkin.',
        },
      ],
    },
    {
      slug: 'zbirni',
      group: 'ukraine',
      meta: {
        title: 'Ukraina boʻylab va Yevropaga yigʻma yuklar va qoʻshimcha yuklash',
        description:
          'Kichik partiyalar uchun yigʻma yuklar: faqat oʻz joyingiz uchun toʻlaysiz. Ukraina boʻylab 0,35 $/km dan, Yevropaga pallet uchun 0,45 $/km dan.',
      },
      card: { icon: 'groupage', title: 'Yigʻma yuklar', text: 'Faqat oʻz joyingiz uchun toʻlaysiz', price: '0,35 $/km dan' },
      h1: 'Yigʻma yuklar va qoʻshimcha yuklash',
      lead: 'Kichik partiya uchun alohida mashina kerak emas. Yukingizni yoʻl-yoʻlakay reysga qoʻshamiz, siz esa faqat egallagan joy uchun toʻlaysiz.',
      bullets: ['Eng kam ogʻirlik yoʻq', 'Ukraina boʻylab va Yevropaga', 'Alohida mashinadan arzon'],
      priceFrom: '0,35 $/km dan',
      sections: [
        {
          title: 'Kimga mos',
          items: ['Bir nechta pallet yoki quti', 'Kichik koʻchish', 'Muntazam kichik yetkazmalar', 'Muddatlar muhim boʻlmaganda'],
        },
        {
          title: 'Nimani hisobga olish kerak',
          text: 'Yigʻma yuk arzonroq, lekin yuklash sanasi asosiy reysga bogʻliq. Aniq kunga yetkazish kerak boʻlsa, alohida mashina yaxshiroq.',
        },
      ],
      prices: {
        title: 'Yigʻma yuk narxlari',
        rows: [
          { label: 'Ukraina boʻylab yigʻma yuk', value: '0,35 $/km dan' },
          { label: 'Yevropaga 300 kg gacha pallet', value: '0,45 $/km dan' },
        ],
        note: 'Tariflar taxminiy va yoʻnalish hamda hajmga bogʻliq.',
      },
      vehicles: ['bus', 'fura'],
      faq: [
        {
          q: 'Yigʻma yuk qanchalik arzon?',
          a: 'Bu hajm va yoʻnalishga bogʻliq. Yuk qancha kam joy egallasa, alohida mashinaga nisbatan shuncha koʻp tejaysiz.',
        },
      ],
    },
    {
      slug: 'palety',
      group: 'ukraine',
      meta: {
        title: 'Ukraina boʻylab pallet tashish: 1 dan 34 palletgacha',
        description:
          'Palletdagi tovarlarni tashish: furgon 8–10 palletgacha, yuk mashinalari 22 gacha, fura 34 gacha. Tent, izotermik kuzov, gidrobort, yondan yuklash.',
      },
      card: { icon: 'pallet', title: 'Palletlar', text: 'Bir reysda 1 dan 34 palletgacha', price: '0,80 $/km dan' },
      h1: 'Pallet tashish',
      lead: 'Yigʻma yuk sifatida bitta palletdan 34 palletlik toʻliq furagacha. Mashinani pallet soni, ogʻirlik va yuklash usuliga qarab tanlaymiz.',
      bullets: ['1–34 pallet', 'Gidrobort va ochiladigan pardalar', 'Oziq-ovqat uchun izotermik kuzov'],
      priceFrom: '0,80 $/km dan',
      cargo: {
        title: 'Palletda nima tashiymiz',
        items: ['Oziq-ovqat va ichimliklar', 'Qurilish materiallari', 'Maishiy texnika', 'Savdo tarmoqlari uchun tovarlar', 'Elektr tovarlari, kabel', 'Xomashyo va tayyor mahsulot'],
      },
      sections: [
        {
          title: 'Mashinaga nechta pallet sigʻadi',
          items: ['Furgon: 8–10 palletgacha', '5 t yuk mashinasi: 15–18 palletgacha', '10 t yuk mashinasi: 22 palletgacha', 'Fura: 33–34 palletgacha'],
        },
      ],
      vehicles: ['bus', 't5', 't10', 'fura'],
      faq: [
        {
          q: 'Bitta pallet joʻnatish mumkinmi?',
          a: 'Ha, yoʻl-yoʻlakay mashinada yigʻma yuk sifatida.',
        },
      ],
    },

    {
      slug: 'kyiv',
      group: 'ukraine',
      meta: {
        title: 'Kiyevda yuk tashish: shahar, viloyat va butun Ukraina',
        description:
          'Kiyevda va Kiyev viloyatida yuk tashish: furgon 8 $/soat dan, yuk tashuvchilar, koʻchish. Kiyevdan Ukraina boʻylab 0,80 $/km dan. Barcha tumanlarga yetkazish.',
      },
      card: { icon: 'city', title: 'Kiyevda tashish', text: 'Shahar, viloyat va Kiyevdan reyslar', price: '8 $/soat dan' },
      h1: 'Kiyevda yuk tashish',
      lead: 'Yukni Kiyev ichida, shahar atrofiga yoki Kiyevdan Ukrainaning istalgan shahriga tashiymiz. Furgon, yuk mashinasi, yuk tashuvchilar: vazifaga nima kerak boʻlsa.',
      bullets: ['Shaharda soatbay tariflar', 'Kiyev viloyati va butun Ukraina', 'Yuk tashuvchilar va koʻchish'],
      priceFrom: '8 $/soat dan',
      intro: {
        title: 'Kiyevda yuk taksisi',
        paragraphs: [
          'Shaharda soat boʻyicha hisoblaymiz: eng kam buyurtma 2 soat mashina ishi, keyin haqiqiy vaqt uchun toʻlaysiz. Shahar tashqarisida kilometr tarifi qoʻllaniladi.',
          'Mashinani Dneprning ikkala qirgʻogʻiga va Brovari, Irpen, Bucha, Vishnevoye, Borispol kabi viloyat shaharlariga yuboramiz. Kiyevdan boshqa shaharlarga yetkazish Ukraina boʻylab odatiy tariflar boʻyicha.',
        ],
      },
      cargo: {
        title: 'Kiyevda nima tashiymiz',
        items: ['Kvartira va ofis koʻchishi', 'Doʻkonlardan mebel va texnika', 'Qurilish materiallari', 'Omborlar va doʻkonlarga tovarlar', 'Eski mebelni olib chiqish', 'Uskunalar'],
      },
      sections: [
        {
          title: 'Qanday tejash mumkin',
          items: [
            'Oldindan band qiling, ayniqsa oy oxiri va dam olish kunlariga',
            'Keragidan katta kuzov uchun toʻlamaslik uchun aniq oʻlcham va ogʻirlikni ayting',
            'Mashina kelguncha hammasini tayyorlang: kutish ham pullik',
            'Texnika va santexnikaning zavod qadogʻini saqlang',
          ],
        },
      ],
      prices: {
        title: 'Kiyevdagi narxlar',
        rows: [
          { label: 'Shaharda furgon', value: '8 $/soat dan', note: 'kamida 2 soat' },
          { label: 'Shaharda 3–5 t yuk mashinasi', value: '13 $/soat dan', note: 'kamida 2 soat' },
          { label: 'Shahar tashqarisida', value: '0,40 $/km dan' },
          { label: 'Yuk tashuvchi', value: '6 $/soat dan' },
          { label: 'Kiyevdan Ukraina boʻylab', value: '0,80 $/km dan' },
        ],
        note: 'Tariflar taxminiy. Aniq narxni menejer soʻrovdan keyin aytadi.',
      },
      vehicles: ['bus', 't5', 'manipulator'],
      faq: [
        {
          q: 'Shahar ichidagi ish qanday hisoblanadi?',
          a: 'Soat boʻyicha: kamida 2 soat mashina ishi, keyin haqiqiy vaqt. Mashina shahar tashqarisiga chiqsa, kilometr tarifi qoʻshiladi.',
        },
        {
          q: 'Bugunga mashina buyurtma qilish mumkinmi?',
          a: 'Boʻsh mashina boʻlsa, koʻpincha ha. Kerakli vaqtda aniq olish uchun oldindan band qiling.',
        },
        {
          q: 'Kiyev viloyatiga xizmat koʻrsatasizmi?',
          a: 'Ha: Brovari, Borispol, Irpen, Bucha, Vishnevoye, Obuxov, Bila Serkva va boshqa shaharlar.',
        },
      ],
    },
    {
      slug: 'refrigerator',
      group: 'ukraine',
      meta: {
        title: 'Ukraina boʻylab va Yevropaga refrijeratorda tashish',
        description:
          'Oziq-ovqat va haroratga sezgir yuklar uchun 1,5 dan 22 t gacha refrijeratorlar. −20 dan +20 °C gacha. Ukraina boʻylab 1,80 $/km dan.',
      },
      card: { icon: 'reefer', title: 'Refrijerator', text: 'Oziq-ovqat va haroratli yuklar', price: '1,80 $/km dan' },
      h1: 'Refrijeratorda tashish',
      lead: 'Barqaror harorat talab qiladigan oziq-ovqat, dori-darmon, gullar va boshqa yuklarni tashiymiz: Ukraina boʻylab va Yevropa mamlakatlariga.',
      bullets: ['1,5 dan 22 t gacha', '−20 dan +20 °C gacha', 'Yuklashdan oldin sovutiladi'],
      priceFrom: '1,80 $/km dan',
      cargo: {
        title: 'Nima tashiymiz',
        items: ['Goʻsht va baliq', 'Sut mahsulotlari', 'Meva va sabzavotlar', 'Muzlatilgan mahsulotlar', 'Qandolat mahsulotlari', 'Dori-darmonlar', 'Gullar va oʻsimliklar', 'Ichimliklar'],
      },
      sections: [
        {
          title: 'Haroratni qanday saqlaymiz',
          items: [
            'Haroratni yuklashdan oldin kelishib, tashish buyurtmasiga yozamiz',
            'Mashina kerakli haroratgacha sovutilgan holda keladi',
            'Harorat tushirishgacha butun yoʻl davomida saqlanadi',
          ],
        },
        {
          title: 'Izotermik yoki refrijerator',
          text: 'Izotermik kuzov haroratni faqat ushlab turadi, shuning uchun qisqa reyslar va qatʼiy talablarsiz yuklar uchun mos. Refrijeratorda sovutish qurilmasi bor va uzoq yoʻnalishlarda ham belgilangan haroratni saqlaydi.',
        },
      ],
      prices: {
        title: 'Refrijerator narxlari',
        rows: [
          { label: '5 t gacha refrijerator', value: '1,35 $/km dan' },
          { label: 'Refrijerator 22 t', value: '1,80 $/km dan' },
        ],
        note: 'Tariflar taxminiy va harorat hamda yoʻnalishga bogʻliq.',
      },
      vehicles: ['reefer', 't5'],
      faq: [
        {
          q: 'Turli mahsulotlarni birga tashish mumkinmi?',
          a: 'Faqat ularga bir xil harorat kerak boʻlsa va bir-biriga hid oʻtkazmasa. Soʻrovda yuk nima ekanini koʻrsating.',
        },
        {
          q: 'Oziq-ovqat uchun hujjatlar kerakmi?',
          a: 'Ha, oziq-ovqat yuki uchun joʻnatuvchining kuzatuv hujjatlari kerak. Xalqaro reyslar uchun koʻproq kerak, menejer nima kerakligini aytadi.',
        },
      ],
    },
    {
      slug: 'bulk',
      group: 'ukraine',
      meta: {
        title: 'Samosval va don tashuvchida sochiluvchan yuklarni tashish',
        description:
          'Qum, shagʻal, tuproq, don, oʻgʻitlar: butun Ukraina boʻylab 20–60 m³ samosvallar va don tashuvchilar. Tariflar 2,20 $/km dan, toʻliq yuklar.',
      },
      card: { icon: 'bulk', title: 'Sochiluvchan yuklar', text: 'Samosvallar va don tashuvchilar 20–60 m³', price: '2,20 $/km dan' },
      h1: 'Sochiluvchan yuklarni tashish',
      lead: 'Sochiluvchan qurilish materiallari, don va oʻgʻitlar uchun samosvallar va don tashuvchilar. Obyekt, elevator yoki omborgacha toʻliq yuklar.',
      bullets: ['20–60 m³ kuzov', 'Samosvallar va don tashuvchilar', 'Butun Ukraina boʻylab'],
      priceFrom: '2,20 $/km dan',
      cargo: {
        title: 'Nima tashiymiz',
        items: ['Qum, chaqiq tosh, elak qoldigʻi, shagʻal', 'Tuproq va qora tuproq', 'Keramzit', 'Bugʻdoy, makkajoʻxori, arpa', 'Kungaboqar, raps, soya', 'Mineral oʻgʻitlar', 'Sement, tuz', 'Torf, koʻmir'],
      },
      sections: [
        {
          title: 'Transport',
          items: ['Samosval: qurilish materiallari va tuproq uchun', 'Don tashuvchi: don, moyli ekinlar va oʻgʻitlar uchun', 'Samosval yarim tirkama: katta hajmlar uchun'],
        },
      ],
      prices: {
        title: 'Narxlar',
        rows: [{ label: 'Samosval / don tashuvchi', value: '2,20 $/km dan' }],
        note: 'Narx hajm, masofa va reyslar soniga bogʻliq.',
      },
      vehicles: ['tipper'],
      faq: [
        {
          q: 'Bir vaqtda bir nechta mashina buyurtma qilish mumkinmi?',
          a: 'Ha, katta hajmlar uchun bitta yuklash nuqtasiga bir nechta mashina yuboramiz. Soʻrovda hajmni koʻrsating.',
        },
      ],
    },
    {
      slug: 'liquid',
      group: 'ukraine',
      meta: {
        title: 'Avtotsisternada suyuq yuklarni tashish',
        description:
          'Oziq-ovqat va texnik suyuqliklar, moy, suv, yoqilgʻi: Ukraina boʻylab va Yevropaga 20–40 m³ tsisternalar. Yukingizga mos tsisterna.',
      },
      card: { icon: 'liquid', title: 'Suyuq yuklar', text: 'Tsisternalar 20–40 m³', price: '2,20 $/km dan' },
      h1: 'Suyuq yuklarni tashish',
      lead: 'Tsisternani suyuqlik turi, xususiyatlari va hajmiga qarab tanlaymiz: oziq-ovqat, kimyoviy yoki yoqilgʻi. Ukraina boʻylab va YeIga toʻliq yuklar.',
      bullets: ['20–40 m³ tsisternalar', 'Oziq-ovqat, kimyoviy, yoqilgʻi', 'Ukraina boʻylab va Yevropaga'],
      priceFrom: '2,20 $/km dan',
      cargo: {
        title: 'Nima tashiymiz',
        items: ['Oʻsimlik moyi', 'Sut va sut xomashyosi', 'Melassa', 'Ichimlik va texnik suv', 'Texnik suyuqliklar', 'Suyuq oʻgʻitlar', 'Yoqilgʻi va neft mahsulotlari', 'Bitum'],
      },
      sections: [
        {
          title: 'Tsisterna turlari',
          items: ['Oziq-ovqat: zanglamaydigan poʻlat, oziq-ovqat uchun', 'Kimyoviy: texnik suyuqliklar va oʻgʻitlar uchun', 'Yoqilgʻi: neft mahsulotlari uchun', 'Bitum tashuvchilar: isitgichli'],
        },
      ],
      prices: {
        title: 'Narxlar',
        rows: [{ label: 'Avtotsisterna', value: '2,20 $/km dan' }],
        note: 'Narx tsisterna turi, hajm va yoʻnalishga bogʻliq.',
      },
      vehicles: ['tanker'],
      faq: [
        {
          q: 'Tsisternani yuvish kerakmi?',
          a: 'Oziq-ovqat yuki uchun tsisterna toza va mahsulotga tayyorlangan boʻlishi kerak. Yuvish talablarini oldindan kelishamiz.',
        },
      ],
    },

    // ——— Xalqaro ———
    {
      slug: 'europe',
      group: 'international',
      meta: {
        title: 'Ukraina va Yevropa oʻrtasida yuk tashish',
        description:
          'Ukraina hamda Polsha, Germaniya, Chexiya, Sloveniya va boshqa YeI mamlakatlari oʻrtasida yuklar. Furgon 1,30 $/km dan, fura 1,65 $/km dan, istalgan ogʻirlikdagi yigʻma yuklar.',
      },
      card: { icon: 'europe', title: 'Yevropa', text: 'Ukraina ↔ YeI va Yevropa ichida reyslar', price: '1,30 $/km dan' },
      h1: 'Yuk tashish Ukraina – Yevropa',
      lead: 'Ukrainadan YeI mamlakatlariga va orqaga, shuningdek Yevropa mamlakatlari oʻrtasida yuk tashiymiz. Alohida mashinada yoki istalgan ogʻirlikdagi yigʻma yuk sifatida.',
      bullets: ['Furgon, fura, tral, avtovoz', 'Istalgan ogʻirlikdagi yigʻma yuklar', 'CMR va bojxona rasmiylashtiruvi'],
      priceFrom: '1,30 $/km dan',
      intro: {
        title: 'Ukraina va YeI oʻrtasida tashish',
        paragraphs: [
          'Tijorat yuklari, shaxsiy buyumlar, texnika va avtomobillarni Ukrainadan Yevropa mamlakatlariga va orqaga tashiymiz. Sana muhim boʻlsa alohida mashina, partiya kichik va tejamoqchi boʻlsangiz yigʻma yuk mos keladi.',
          'Chegaradagi hujjatlar va broker orqali bojxona rasmiylashtiruvini oʻz zimmamizga olamiz. Siz yukni yuklash nuqtasida topshirasiz, qabul qiluvchi esa uni oʻz eshigi oldida oladi.',
        ],
      },
      cargo: {
        title: 'Nima tashiymiz',
        items: ['Tijorat yuklari', 'Palletlar va yigʻma yuklar', 'Uskunalar va texnika', 'Koʻchishda shaxsiy buyumlar', 'Avtomobillar', 'Gabaritdan tashqari yuklar'],
      },
      sections: [
        {
          title: 'Mamlakatlar',
          text: 'Polsha, Germaniya, Chexiya, Slovakiya, Vengriya, Avstriya, Sloveniya, Xorvatiya, Italiya, Fransiya, Ispaniya, Niderlandiya, Belgiya, Litva, Latviya, Estoniya, Ruminiya, Bolgariya va boshqalar.',
        },
        {
          title: 'Eshikdan eshikkacha',
          items: ['Yukingizga mos mashina', 'Manzilingizda yuklash', 'CMR va kuzatuv hujjatlari', 'Broker orqali bojxona rasmiylashtiruvi', 'Qabul qiluvchining eshigigacha yetkazish'],
        },
      ],
      prices: {
        title: 'Taxminiy narxlar',
        rows: [
          { label: '2 t gacha furgon', value: '1,30 $/km dan' },
          { label: 'Fura 22 t', value: '1,65 $/km dan' },
          { label: '300 kg gacha pallet (yigʻma yuk)', value: '0,45 $/km dan' },
          { label: 'Ukraina – Polsha, fura', value: '1 090 $ dan' },
          { label: 'Ukraina – Germaniya, fura', value: '2 170 $ dan' },
        ],
        note: 'Narxlar taxminiy: hajm, yoʻnalish, mavsum va qaytish yukiga bogʻliq.',
      },
      vehicles: ['bus', 'fura', 'carrier', 'lowbed'],
      faq: [
        {
          q: 'Qanday hujjatlar kerak?',
          a: 'Tijorat yuki uchun: invoys, qadoqlash varaqasi va tovar hujjatlari, CMRni oʻzimiz tuzamiz. Shaxsiy buyumlar uchun roʻyxat soddaroq, menejer hammasini tushuntiradi.',
        },
        {
          q: 'Yevropaga yetkazish qancha vaqt oladi?',
          a: 'Bu mamlakat va chegaradagi navbatga bogʻliq. Menejer sizning yoʻnalishingiz boʻyicha taxminiy yetkazish muddatini aytadi.',
        },
        {
          q: 'Ukrainadan oʻtmasdan Yevropa ichida tashiysizmi?',
          a: 'Ha, YeI mamlakatlari oʻrtasida tashishni tashkil qilamiz.',
        },
      ],
    },
    {
      slug: 'china',
      group: 'international',
      meta: {
        title: 'Xitoydan Ukrainaga dengiz va havo orqali tovar yetkazish',
        description:
          'Xitoydan tovarlarni eshikdan eshikkacha yetkazish: dengizda 55 kundan, havoda 14 kundan. Yigʻma va toʻliq konteynerlar, bojxona rasmiylashtiruvi, eshikkacha yetkazish.',
      },
      card: { icon: 'china', title: 'Xitoydan yetkazish', text: 'Dengiz va havo, eshikdan eshikkacha', price: 'soʻrov boʻyicha' },
      h1: 'Xitoydan yetkazish',
      lead: 'Tovarni Xitoydagi yetkazib beruvchingizdan olib, Yevropa orqali dengiz yoki havo yoʻli bilan joʻnatamiz, bojxonadan oʻtkazib, omboringizga yetkazamiz.',
      bullets: ['Istalgan ogʻirlik', 'Dengizda 55 kundan, havoda 14 kundan', 'Bojxona rasmiylashtiruvi va eshikkacha yetkazish'],
      priceFrom: 'soʻrov boʻyicha',
      intro: {
        title: 'Xitoydan eshikdan eshikkacha import',
        paragraphs: [
          'Xitoy marketpleyslar, doʻkonlar va ishlab chiqaruvchilar uchun tovarning asosiy manbai. Butun zanjirni tashkil qilamiz: Xitoydagi yetkazib beruvchi omboridan Ukrainadagi omboringizgacha.',
          'Yetkazish usulini tanlash shoshilinchlik va byudjetga bogʻliq. Dengiz arzonroq, lekin sekinroq, havo tez, lekin qimmatroq. Ikkala variantni hisoblab, tovaringiz uchun qaysi biri foydaliroq ekanini aytamiz.',
        ],
      },
      cargo: {
        title: 'Xitoydan nima olib kelishadi',
        items: ['Uskunalar va dastgohlar', 'Elektronika', 'Qurilish materiallari', 'Avtotovarlar va ehtiyot qismlar', 'Mebel va furnitura', 'Maishiy texnika', 'Marketpleyslar uchun tovarlar'],
      },
      sections: [
        {
          title: 'Yetkazish variantlari',
          items: [
            'Dengiz: eng arzon, Yevropa portlari (Gdansk, Gdinya, Konstansa) orqali 55–60 kundan, keyin avtomobilda Ukrainaga',
            'Havo: Kiyevgacha 14 kundan, shoshilinch va qimmatbaho yuklar uchun, dengizdan bir necha baravar qimmat',
            'Toʻliq konteyner (FCL) 20’ yoki 40’: butun konteyner uchun toʻlaysiz',
            'Yigʻma konteyner (LCL): tovaringiz boshqalar bilan birga boradi, oʻz kubometrlaringiz uchun toʻlaysiz',
          ],
        },
        {
          title: 'Bu qanday kechadi',
          items: [
            'Ogʻirlik, hajm, tovar turi, invoys qiymati va xohlagan usulni yuborasiz',
            'Yoʻnalish, muddat va narxni kelishamiz',
            'Tovarni yetkazib beruvchidan olib, tekshirib, kerak boʻlsa Xitoydagi omborda birlashtiramiz',
            'Dengiz yoki havo orqali joʻnatamiz',
            'Ukrainada bojxona rasmiylashtiruvi: deklaratsiya, TIF TN kodlari, bojlarni toʻlash',
            'Omboringizga yoki manzilingizga yetkazamiz; toʻliq toʻlov tushirish boshlanishidan oldin',
          ],
        },
      ],
      prices: {
        title: 'Narx nimaga bogʻliq',
        rows: [
          { label: 'Ogʻirlik va hajm', value: 'kg yoki m³' },
          { label: 'Tashish usuli', value: 'dengiz / havo' },
          { label: 'Tovar turi va bojlar', value: 'TIF TN kodi boʻyicha' },
          { label: 'Sugʻurta va qadoqlash', value: 'soʻrov boʻyicha' },
        ],
        note: 'Tovaringiz uchun yoʻnalishni hisoblagach, narxni qatʼiy belgilaymiz.',
      },
      vehicles: ['fura', 'bus'],
      faq: [
        {
          q: 'Eng kichik partiya qancha?',
          a: 'Istalgan ogʻirlik yigʻma yuk sifatida. Yirik partiyalar uchun toʻliq konteyner foydaliroq.',
        },
        {
          q: 'Dengizmi yoki havomi?',
          a: 'Dengiz rejali xaridlar va ogʻir yuklar uchun: arzon, lekin 55 kundan. Havo tez kerak boʻlgan tovarlar yoki qimmat va yengil tovarlar uchun.',
        },
        {
          q: 'Bojxona rasmiylashtiruvida yordam berasizmi?',
          a: 'Ha, bojxona rasmiylashtiruvini bojxona brokeri amalga oshiradi: deklaratsiya, tovarlarni tasniflash, bojlarni hisoblash va toʻlash.',
        },
        {
          q: 'Temir yoʻl orqali tashiysizmi?',
          a: 'Yoʻq, temir yoʻl tashishini taklif qilmaymiz. Faqat dengiz, havo va avtomobil.',
        },
      ],
    },
    {
      slug: 'sea',
      group: 'international',
      meta: {
        title: 'Dengiz konteyner tashish: FCL va LCL',
        description:
          '20’ va 40’ konteynerlarda va yigʻma yuk sifatida Yevropa portlari orqali Ukrainaga yetkazish bilan dengiz tashish. Eshikdan eshikkacha bojxona rasmiylashtiruvi.',
      },
      card: { icon: 'sea', title: 'Dengiz tashish', text: 'FCL konteynerlar va LCL', price: 'm³ uchun' },
      h1: 'Dengiz konteyner tashish',
      lead: 'Yirik partiyalar dengizda konteynerlarda yoki Yevropa portlari orqali yigʻma yuk sifatida, keyin avtomobilda omboringizgacha.',
      bullets: ['20’, 40’, 40’ HC konteynerlar', '1 m³ dan yigʻma yuklar', 'Portdan omborga, eshikdan eshikkacha'],
      cargo: {
        title: 'Dengizda nima tashiladi',
        items: ['Yirik tovar partiyalari', 'Xomashyo', 'Uskunalar va dastgohlar', 'Open Top konteynerlarda gabaritdan tashqari yuklar', 'Refkonteynerlarda oziq-ovqat'],
      },
      sections: [
        {
          title: 'FCL yoki LCL',
          items: [
            'FCL (toʻliq konteyner): butun konteyner sizniki, 15–20 m³ dan foydali',
            'LCL (yigʻma yuk): oʻz kubometr yoki tonnalaringiz uchun toʻlaysiz, qolgan joyni boshqa mijozlarning yuklari egallaydi',
          ],
        },
        {
          title: 'Konteyner turlari',
          items: ['20’: ~28 t gacha, ~33 m³', '40’: ~27 t gacha, ~67 m³', '40’ High Cube: ~76 m³', 'Gabaritdan tashqari yuklar uchun Open Top, oziq-ovqat uchun refkonteynerlar'],
        },
      ],
      vehicles: ['fura'],
      faq: [
        {
          q: 'Dengiz tashish qancha vaqt oladi?',
          a: 'Xitoydan Ukrainagacha Yevropa portidan yetkazish bilan birga 55–60 kundan. Aniq vaqt yuklash porti va kemalar jadvaliga bogʻliq.',
        },
        {
          q: 'Qaysi portlardan foydalanasiz?',
          a: 'Koʻpincha Gdansk, Gdinya va Konstansa, keyin yuk Ukrainaga avtomobilda boradi.',
        },
      ],
    },
    {
      slug: 'air',
      group: 'international',
      meta: {
        title: 'Ukrainaga havo orqali tashish',
        description:
          'Yevropa xablari orqali havo tashish, keyin avtomobilda Ukrainaga yetkazish. Xitoydan 14 kundan, shoshilinch va qimmatbaho yuklar uchun. Narx kg uchun.',
      },
      card: { icon: 'air', title: 'Havo tashish', text: 'Shoshilinch va qimmatbaho yuklar', price: 'kg uchun' },
      h1: 'Havo orqali tashish',
      lead: 'Tovar tez kerak boʻlganda. Uni Yevropa aeroportlariga yetkazib, keyin avtomobilda chegaragacha, bojxonadan va eshigingizgacha olib boramiz.',
      bullets: ['Xitoydan 14 kundan', 'Kilogramm uchun narx', 'Bojxona rasmiylashtiruvi'],
      cargo: {
        title: 'Havo orqali nima tashiladi',
        items: ['Elektronika', 'Ehtiyot qismlar', 'Tovar namunalari', 'Tibbiy tovarlar', 'Kiyim va aksessuarlar', 'Shoshilinch komponentlar'],
      },
      sections: [
        {
          title: 'Havoni qachon tanlash kerak',
          text: 'Havo dengizdan bir necha baravar qimmat, lekin ancha tez. U yengil, qimmatbaho va shoshilinch yuklar uchun, toʻxtab qolish biznesga yetkazishdan qimmatga tushganda mos.',
        },
        {
          title: 'Ogʻirlik qanday hisoblanadi',
          text: 'Narx ikki ogʻirlikning kattasi boʻyicha hisoblanadi: haqiqiy yoki hajmiy (yuk hajmi kilogrammga aylantiriladi). Shuning uchun yengil, lekin katta qutilar qimmatroq.',
        },
      ],
      vehicles: ['bus'],
      faq: [
        {
          q: 'Havo orqali nimani joʻnatib boʻlmaydi?',
          a: 'Xavfli yuklar, baʼzi batareyalar va suyuqliklar maxsus qoidalar boʻyicha tashiladi yoki qabul qilinmaydi. Soʻrovda tovar nima ekanini koʻrsating.',
        },
      ],
    },
    {
      slug: 'poland',
      group: 'international',
      meta: {
        title: 'Yuk tashish Ukraina – Polsha va Polsha – Ukraina',
        description:
          'Polshaga va undan yuklar: Varshava, Vroslav, Poznan, Gdansk, Lyublin. Fura 1 090 $ dan, furgon 430 $ dan, istalgan ogʻirlikdagi yigʻma yuklar.',
      },
      card: { icon: 'flag', title: 'Polsha', text: 'Eng mashhur yoʻnalishimiz', price: '430 $ dan' },
      h1: 'Yuk tashish Ukraina – Polsha',
      lead: 'Polshaga va undan har hafta yuk tashiymiz: furgonda, furada yoki yigʻma yuk sifatida. Varshava, Vroslav, Poznan, Krakov, Gdansk, Lyublin va boshqa shaharlar.',
      bullets: ['Furgon 430 $ dan, fura 1 090 $ dan', 'Istalgan ogʻirlikdagi yigʻma yuklar', 'CMR va bojxona'],
      priceFrom: '430 $ dan',
      cargo: {
        title: 'Nima tashiymiz',
        items: ['Palletdagi tovarlar', 'Uskunalar', 'Mebel', 'Qurilish materiallari', 'Shaxsiy buyumlar', 'Avtomobillar va texnika'],
      },
      sections: [
        {
          title: 'Shaharlar',
          text: 'Varshava, Krakov, Vroslav, Poznan, Lodz, Gdansk, Gdinya, Shchesin, Lyublin, Jeshuv, Xelm, Katovitse va Polshadagi istalgan boshqa manzil.',
        },
        {
          title: 'Polsha portlari orqali',
          text: 'Gdansk va Gdinya Xitoydan keladigan dengiz konteynerlarining asosiy darvozalari. Konteynerni portda olib, yukni avtomobilda Ukrainaga yetkazamiz.',
        },
      ],
      prices: {
        title: 'Taxminiy narxlar',
        rows: [
          { label: '2 t gacha furgon', value: '430 $ dan' },
          { label: 'Fura 22 t', value: '1 090 $ dan' },
          { label: 'Yigʻma yuk', value: 'pallet uchun 0,45 $/km dan' },
        ],
        note: 'Narx shahar, hajm va qaytish yukiga bogʻliq.',
      },
      vehicles: ['bus', 'fura'],
      faq: [
        {
          q: 'Polshaga yetkazish qancha vaqt oladi?',
          a: 'Bu shahar va chegaradagi navbatga bogʻliq. Menejer sizning yoʻnalishingiz boʻyicha taxminiy yetkazish muddatini aytadi.',
        },
      ],
    },
    {
      slug: 'customs',
      group: 'international',
      meta: { title: 'Polsha chegarasida bojxona rasmiylashtiruvi va omborda saqlash', description: 'Import va eksportni bojxona rasmiylashtiruvi, T1, EUR.1, TIR, Ukraina–Polsha chegarasida omborda saqlash va qayta yuklash.' },
      card: { icon: 'docs', title: 'Bojxona va omborlar', text: 'Bojxona rasmiylashtiruvi, saqlash, qayta yuklash', price: 'soʻrov boʻyicha' },
      h1: 'Polsha chegarasida bojxona rasmiylashtiruvi va omborda saqlash',
      lead: 'Polsha chegarasidagi hamkorlar bilan birga hujjatlarni rasmiylashtiramiz va yukingizni saqlaymiz, u kechikishsiz yoʻlini davom ettirishi uchun.',
      bullets: ['Import, eksport, tranzit', 'T1, EUR.1, EX, TIR', 'Saqlash, qayta yuklash, konsolidatsiya'],
      sections: [
        { title: 'Bojxona rasmiylashtiruvi', items: ['T1 hujjati: tranzit rasmiylashtiruvi va kuzatuv', 'Import: YeIga kiradigan tovarlarni bojxona rasmiylashtiruvi', 'EX hujjati: tovarlarni YeIdan tashqariga eksport qilish', 'EUR.1 kelib chiqish sertifikati', 'YeIga kirmaydigan mamlakatlardan (Xitoy, AQSH, Janubiy Koreya va boshqalar) yuklar uchun tranzit deklaratsiyasi', 'TIR kitobchasi: berish va kuzatuv'] },
        { title: 'Ombor va logistika', items: ['Omborda saqlash', 'Qayta yuklash', 'Yuklarni konsolidatsiya va dekonsolidatsiya qilish', 'Transport izlash', 'Aeroport va dengiz portlaridan yukni olish', 'Tovarlarni tranzitda sotish'] },
        { title: 'Hujjatlar va maslahatlar', items: ['Bojxona va transport hujjatlari boʻyicha toʻliq yordam', 'Bojxona tartib-taomillari va xalqaro savdo boʻyicha maslahatlar'] },
      ],
      vehicles: ['fura'],
      faq: [
        { q: 'Bojxona rasmiylashtiruvi qancha turadi?', a: 'Bu tartib va yukka bogʻliq. Nimani va qayerga joʻnatayotganingizni yozing, hisoblab beramiz.' },
        { q: 'Bojxona yoki saqlashni tashishsiz buyurtma qilish mumkinmi?', a: 'Ha, bojxona rasmiylashtiruvi yoki omborda saqlashni alohida buyurtma qilish mumkin.' },
      ],
    },
    {
      slug: 'asia',
      group: 'international',
      meta: { title: 'Osiyodan Ukrainaga yuk tashish', description: 'Osiyodan yuklar: Xitoy, Turkiya, Hindiston, Vyetnam. Dengiz konteynerlari va havo tashish, bojxona rasmiylashtiruvi bilan.' },
      card: { icon: 'china', title: 'Osiyo', text: 'Xitoy, Turkiya, Hindiston va boshqalar', price: 'soʻrov boʻyicha' },
      h1: 'Osiyodan Ukrainaga yuk tashish',
      lead: 'Osiyo mamlakatlaridan tovarlarni dengiz yoki havo orqali olib kelamiz: yetkazib beruvchidan olishdan Ukrainadagi omboringizgacha.',
      bullets: ['Xitoy, Turkiya, Hindiston, Vyetnam', 'Dengiz FCL/LCL yoki havo', 'Broker orqali bojxona rasmiylashtiruvi'],
      cargo: { title: 'Nima tashiymiz', items: ['Tijorat yuklari', 'Palletlar', 'Uskunalar', 'Konteynerlar'] },
      sections: [{ title: 'Qanday yetkazamiz', text: 'Dengizda toʻliq yoki yigʻma konteynerlarda, shoshilinch yuklar uchun havoda, keyin Ukraina boʻylab avtomobilda.' }],
      vehicles: ['fura'],
      faq: [
        { q: 'Osiyodan yetkazish qancha turadi?', a: 'Har bir partiya uchun hisoblaymiz: mamlakat, hajm, ogʻirlik va yetkazish usuliga bogʻliq.' },
        { q: 'Qanday hujjatlar kerak?', a: 'Invoys va tovar hujjatlari; bojxona rasmiylashtiruvini bojxona brokeri amalga oshiradi.' },
      ],
    },
    {
      slug: 'usa',
      group: 'international',
      meta: { title: 'Yuk tashish AQSH – Ukraina', description: 'AQSHdan Ukrainaga va AQSHga yuklar: dengiz konteynerlari va havo tashish, bojxona rasmiylashtiruvi bilan.' },
      card: { icon: 'air', title: 'AQSH', text: 'Dengiz va havo, ikkala yoʻnalishda', price: 'soʻrov boʻyicha' },
      h1: 'Yuk tashish AQSH – Ukraina',
      lead: 'AQSH va Ukraina oʻrtasida dengiz yoki havo orqali eshikdan eshikkacha yuk yetkazishni tashkil qilamiz.',
      bullets: ['Dengiz: FCL konteynerlar va LCL yigʻma yuklar', 'Shoshilinch yuklar uchun havo', 'Broker orqali bojxona rasmiylashtiruvi'],
      cargo: { title: 'Nima tashiymiz', items: ['Tijorat yuklari', 'Palletlar', 'Uskunalar', 'Konteynerlar'] },
      sections: [{ title: 'Qanday yetkazamiz', text: 'Dengizda Yevropa portlari orqali yoki havoda, keyin avtomobilda manzilingizgacha.' }],
      vehicles: ['fura'],
      faq: [
        { q: 'AQSHdan yetkazish qancha turadi?', a: 'Har bir partiya uchun hisoblaymiz: hajm, ogʻirlik, shahar va yetkazish usuliga bogʻliq.' },
        { q: 'Qanday hujjatlar kerak?', a: 'Invoys va tovar hujjatlari; bojxona rasmiylashtiruvini bojxona brokeri amalga oshiradi.' },
      ],
    },
    {
      slug: 'uae',
      group: 'international',
      meta: { title: 'BAAdan Ukrainaga va BAAga yuk tashish', description: 'Yuklar BAA – Ukraina: Dubay, Sharja, Abu-Dabi. Jabal Ali porti orqali FCL va LCL konteynerlarda dengiz tashish, shoshilinch yuklar uchun havo tashish, bojxona rasmiylashtiruvi.' },
      card: { icon: 'sea', title: 'BAA', text: 'Dubay, dengiz va havo', price: 'soʻrov boʻyicha' },
      h1: 'Yuk tashish BAA – Ukraina',
      lead: 'Tovarni Dubay, Sharja yoki Abu-Dabidagi yetkazib beruvchingizdan olib, dengiz yoki havo orqali joʻnatamiz, bojxonadan oʻtkazib, omboringizga yetkazamiz. Teskari yoʻnalishda ham tashiymiz — Ukrainadan Amirliklarga.',
      bullets: ['Dubay, Sharja, Abu-Dabi', 'Dengiz FCL/LCL yoki havo', 'Bojxona rasmiylashtiruvi va eshikkacha yetkazish'],
      priceFrom: 'soʻrov boʻyicha',
      intro: { title: 'Amirliklardan toʻliq import', paragraphs: ['BAA dunyodagi eng yirik savdo xablaridan biri. Dubay orqali Osiyo, Yaqin Sharq va Afrikadan tovarlar oʻtadi, bu yerda minglab ulgurji yetkazib beruvchilar va erkin iqtisodiy zonalar bor.', 'Butun zanjirni oʻz zimmamizga olamiz: yetkazib beruvchidan olish, dengiz yoki havo tashish, bojxona rasmiylashtiruvi va Ukraina boʻylab yetkazish. Ikkala variantni hisoblab, tovaringiz uchun qaysi biri mos ekanini aytamiz.'] },
      cargo: { title: 'BAAdan nima olib kelishadi', items: ['Elektronika va texnika', 'Avtoehtiyot qismlar va shinalar', 'Uskunalar', 'Qurilish materiallari', 'Marketpleyslar uchun tovarlar', 'Oziq-ovqat va ichimliklar', 'Erkin zonalardan yuklar'] },
      sections: [
        { title: 'Yetkazish variantlari', items: ['Dengiz — yirik partiyalar uchun asosiy variant: Jabal Ali portidan (Dubay) Yevropa portlari orqali konteynerlar, keyin avtomobilda Ukrainaga', 'Toʻliq konteyner (FCL) 20’ yoki 40’ — butun konteyner uchun toʻlaysiz', 'Yigʻma yuk (LCL) — faqat oʻz kubometrlaringiz uchun toʻlaysiz', 'Havo — Dubay aeroportlari orqali shoshilinch, qimmatbaho va yengil yuklar uchun'] },
        { title: 'Yetkazish qanday kechadi', items: ['Ogʻirlik, hajm, tovar turi, invoys qiymati va yetkazib beruvchi manzilini yuborasiz', 'Yoʻnalish, muddat va narxni kelishamiz', 'Tovarni yetkazib beruvchidan yoki erkin zonadan olib, joʻnatishga tayyorlaymiz', 'Dengiz yoki havo orqali joʻnatamiz', 'Ukrainada bojxona brokeri orqali bojxona rasmiylashtiruvi: deklaratsiya, TIF TN kodlari, bojlar', 'Omboringizga yoki manzilingizga yetkazamiz'] },
      ],
      prices: {
        title: 'Narx nimaga bogʻliq',
        rows: [{ label: 'Ogʻirlik va hajm', value: 'kg yoki m³' }, { label: 'Yetkazish usuli', value: 'dengiz / havo' }, { label: 'Tovar turi va bojlar', value: 'TIF TN kodi boʻyicha' }, { label: 'Sugʻurta va qadoqlash', value: 'soʻrov boʻyicha' }],
        note: 'Tovaringiz uchun yoʻnalishni hisoblagach, narxni qatʼiy belgilaymiz.',
      },
      vehicles: ['fura', 'bus'],
      faq: [
        { q: 'BAAdan yetkazish qancha turadi?', a: 'Har bir partiya uchun hisoblaymiz: ogʻirlik, hajm, yetkazish usuli va bojlarga bogʻliq. Nima joʻnatayotganingizni yozing, hisoblab beramiz.' },
        { q: 'Dengizmi yoki havomi?', a: 'Dengiz yirik va ogʻir partiyalar uchun: arzonroq, lekin sekinroq. Havo tovar tez kerak boʻlganda yoki qimmatbaho va yengil boʻlganda.' },
        { q: 'Bojxona rasmiylashtiruvida yordam berasizmi?', a: 'Ha, bojxona rasmiylashtiruvini bojxona brokeri amalga oshiradi: deklaratsiya, tovarlarni tasniflash, bojlarni hisoblash va toʻlash.' },
        { q: 'Ukrainadan BAAga yuk tashiy olasizmi?', a: 'Ha, teskari yoʻnalishda ham yetkazishni tashkil qilamiz — dengiz yoki havo orqali, eksport rasmiyatchiliklari bilan.' },
        { q: 'Qanday hujjatlar kerak?', a: 'Invoys, qadoqlash varaqasi va tovar hujjatlari. Qolgan transport va bojxona hujjatlarini oʻzimiz tayyorlaymiz.' },
      ],
    },
    {
      slug: 'slovenia',
      group: 'international',
      meta: {
        title: 'Yuk tashish Ukraina – Sloveniya',
        description:
          'Sloveniyaga va undan yuklar: Lyublyana, Maribor, Koper. Alohida mashina, yigʻma yuklar, Koper porti orqali yuklar.',
      },
      card: { icon: 'flag', title: 'Sloveniya', text: 'Lyublyana, Maribor, Koper porti', price: 'soʻrov boʻyicha' },
      h1: 'Yuk tashish Ukraina – Sloveniya',
      lead: 'Biz Sloveniyada vakolatga egamiz, shuning uchun bu yoʻnalishni ichkaridan bilamiz. Ukraina va Sloveniya oʻrtasida, shuningdek Sloveniya orqali Yevropaning boshqa mamlakatlariga yuk tashiymiz.',
      bullets: ['Lyublyana, Maribor, Selye, Koper', 'Alohida mashina yoki yigʻma yuk', 'Koper porti orqali yuklar'],
      cargo: {
        title: 'Nima tashiymiz',
        items: ['Tijorat yuklari', 'Palletlar', 'Uskunalar', 'Koʻchishda shaxsiy buyumlar', 'Koperdan dengiz konteynerlari'],
      },
      sections: [
        {
          title: 'Koper porti',
          text: 'Koper Sloveniyaning Adriatikadagi dengiz porti, Osiyodan Markaziy Yevropaga yuklarning bir qismi shu yerdan oʻtadi. Portdan Ukrainaga yoki boshqa YeI mamlakatlariga yetkazishni tashkil qila olamiz.',
        },
        {
          title: 'Sloveniya orqali',
          text: 'Sloveniya Avstriya, Italiya, Xorvatiya va Bolqonga reyslar uchun qulay nuqta. Manzilingiz uchun yoʻnalishni hisoblaymiz.',
        },
      ],
      vehicles: ['bus', 't5', 't10', 'fura', 'coupler', 'reefer', 'carrier', 'lowbed'],
      faq: [
        {
          q: 'Sloveniyaga tashish qancha turadi?',
          a: 'Yoʻnalish boʻyicha hisoblaymiz: hajm, shahar va formatga (alohida mashina yoki yigʻma yuk) bogʻliq. Moʻljal uchun Yevropa ichida fura 1,65 $/km turadi.',
        },
      ],
    },
  ],

  pricesPage: {
    meta: {
      title: 'Yuk tashish narxlari: Ukraina va Yevropada km uchun tariflar',
      description:
        'Ukraina boʻylab taxminiy yuk tashish tariflari: furgon 0,80 $/km dan, 5 t 1,10 $ dan, 10 t 1,35 $ dan, fura 1,55 $ dan. Yevropa, yuk tashuvchilar va koʻchish uchun tariflar.',
    },
    h1: 'Yuk tashish narxlari',
    lead: 'Byudjetni rejalashtirish uchun taxminiy tariflar. Aniq narxni menejer soʻrovdan keyin aytadi va tashish buyurtmasiga yozadi.',
    ukraineTitle: 'Ukraina boʻylab, alohida mashina',
    ukraineRows: [
      { label: '2 t gacha furgon, 20 m³ gacha', value: '0,80 $/km dan' },
      { label: '5 t gacha yuk mashinasi', value: '1,10 $/km dan' },
      { label: '10 t gacha yuk mashinasi', value: '1,35 $/km dan' },
      { label: '22 t gacha fura', value: '1,55 $/km dan' },
      { label: '120 m³ gacha avtopoyezd', value: '1,80 $/km dan' },
      { label: 'Refrijerator 22 t', value: '1,80 $/km dan' },
      { label: 'Samosval / don tashuvchi', value: '2,20 $/km dan' },
      { label: 'Avtotsisterna', value: '2,20 $/km dan' },
      { label: 'Avtovoz', value: '0,90 $/km dan' },
      { label: 'Manipulyator', value: '2,20 $/km dan' },
      { label: 'Tral (gabaritdan tashqari)', value: '2,20 $/km dan' },
      { label: 'Avtokran', value: 'soʻrov boʻyicha' },
    ],
    extraTitle: 'Koʻchish va qoʻshimcha xizmatlar',
    extraRows: [
      { label: 'Koʻchish, alohida mashina 15–20 m³', value: '0,80 $/km dan' },
      { label: 'Ukraina boʻylab yigʻma yuk', value: '0,35 $/km dan' },
      { label: 'Yuk tashuvchi', value: '6 $/soat dan', note: 'kamida 2 soat' },
    ],
    europeTitle: 'Yevropa',
    europeRows: [
      { label: '2 t gacha furgon', value: '1,30 $/km dan' },
      { label: 'Fura 22 t', value: '1,65 $/km dan' },
      { label: '300 kg gacha pallet (yigʻma yuk)', value: '0,45 $/km dan' },
      { label: 'Ukraina – Polsha, fura', value: '1 090 $ dan' },
      { label: 'Ukraina – Germaniya, fura', value: '2 170 $ dan' },
    ],
    note: 'Narxlar taxminiy va oʻzgarishi mumkin. Yakuniy summa yuk, yoʻnalish va sanaga bogʻliq.',
    factorsTitle: 'Narxga nima taʼsir qiladi',
    factors: [
      'Masofa va mashina turi',
      'Yukning ogʻirligi, hajmi va xususiyatlari',
      'Yuklash va tushirish nuqtalari soni',
      'Yuk tashuvchilar, gidrobort, kutish vaqti',
      'Hududdagi boʻsh mashina va qaytish yuklari',
      'Shoshilinchlik',
    ],
    faq: [
      {
        q: 'Nega narxlar «dan» deb koʻrsatilgan?',
        a: '«Dan» tarifi mashhur yoʻnalishdagi alohida mashinaning eng past tarifi. Qaytish yuki boʻlmagan, bir nechta toʻxtashli yoki yuk tashuvchili yoʻnalish qimmatroq boʻladi.',
      },
      {
        q: 'Kelishuvdan keyin narx oʻzgarishi mumkinmi?',
        a: 'Yoʻq, yuk maʼlumotlari va yoʻnalish oʻzgarmasa: narxni tashish buyurtmasida qatʼiy belgilaymiz.',
      },
    ],
  },

  contactsPage: {
    meta: {
      title: 'Aloqa: telefon, Viber, Telegram, WhatsApp',
      description: 'GR Logistics telefoni, Viber, Telegram, WhatsApp va elektron pochtasi. Kiyev, Ukraina va Sloveniya.',
    },
    h1: 'Aloqa',
    lead: 'Qoʻngʻiroq qiling yoki qulay messenjerda yozing. Hisoblash uchun yoʻnalish, yukning ogʻirligi va hajmini ayting.',
    aboutTitle: 'Biz haqimizda',
    about: [
      'GR Logistics Ukraina boʻylab va chet elga yuk tashishni tashkil qiladi: avtomobil, dengiz va havo orqali. Mashinani yukka qarab tanlaymiz: furgondan furagacha, tral, avtovoz yoki manipulyatorgacha. Shuningdek Ukraina va Yevropada bojxona rasmiylashtiruvi bilan shugʻullanamiz.',
      'Biz Ukraina, Polsha va Sloveniyada vakolatga egamiz. Ham biznes, ham xususiy mijozlar bilan ishlaymiz.',
    ],
    hours: 'Saytdan kelgan soʻrovlar bizga Telegram orqali darhol yetib keladi',
  },

  thanksPage: {
    meta: { title: 'Soʻrovingiz uchun rahmat', description: 'Soʻrov qabul qilindi.' },
    h1: 'Rahmat, soʻrovingizni oldik',
    lead: 'Logistika menejeri qoʻngʻiroq qilib, tafsilotlarni aniqlaydi va narxni aytadi. Shoshilinch boʻlsa, qoʻngʻiroq qiling yoki yozing.',
    next: 'Keyin nima boʻladi',
  },
}
