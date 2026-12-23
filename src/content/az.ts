// Версия сайта: Azərbaycan dili. Та же структура и факты, что в en.ts, цены в USD те же, что в en.ts.
// Перевод сделан Claude, носитель языка его пока не читал. Ставки ориентировочные, Александр их поправит.
import type { LangContent } from './types'

export const az: LangContent = {
  ui: {
    skip: 'Sorğu formasına keçin',
    menu: 'Menyu',
    nav: { services: 'Xidmətlər', ukraine: 'Ukrayna daxili', international: 'Beynəlxalq', prices: 'Qiymətlər', contacts: 'Əlaqə' },
    menuGroups: { special: 'Xüsusi texnika', cargo: 'Yüklər və tapşırıqlar', europe: 'Avropa', overseas: 'Asiya və ABŞ' },
    cta: 'Qiyməti öyrənin',
    ctaShort: 'Qiymət',
    call: 'Zəng edin',
    write: 'Yazın',
    breadcrumbHome: 'Ana səhifə',
    city: 'Kiyev',
    location: 'Ukrayna · Polşa · Sloveniya',
    from: 'ən azı',
    more: 'Ətraflı',
    allServices: 'Bütün xidmətlər',
    perKm: '$/km',
    orderVehicle: 'Sifariş et',
    footerAbout:
      'Ukrayna daxilində və Avropada yükdaşıma: furqondan furaya qədər, qabaritdən kənar yüklər, avtovozlar və xüsusi texnika. Asiya və ABŞ-dan dəniz və hava daşımaları.',
    footerNote: 'Saytdakı qiymətlər təxminidir. Dəqiq qiyməti menecer sorğudan sonra təsdiqləyir və müqaviləyə yazır.',
    rights: 'Bütün hüquqlar qorunur.',
    notFound: {
      title: 'Səhifə tapılmadı',
      text: 'Ola bilsin ki, köçürülüb. Ana səhifədən başlayın və ya dərhal daşınma sorğusu göndərin.',
    },
    routesHead: { route: 'Marşrut', km: 'Məsafə', bus: 'Furqon 2 t-a qədər', fura: 'Fura 22 t' },
    langSwitch: 'Saytın dili',
    langNote: 'Menecerlərimiz ingilis, ispan, ukrayna və rus dillərində danışırlar.',
    prev: 'Geri',
    next: 'İrəli',
    theme: 'Qaranlıq mövzu',
    units: { km: 'km', uah: '$' },
  },

  blocks: {
    truck: 'Furaya toxunun',
    trustStrip: [
      { title: 'Furqondan trala qədər', text: 'Çəki və həcmə uyğun avtomobil' },
      { title: 'Ukrayna, Avropa, Asiya, ABŞ', text: 'Avto, dəniz, hava' },
      { title: 'Qiymət müqavilədə', text: 'Yükləmədən əvvəl razılaşırıq' },
      { title: 'Bir menecer', text: 'Sorğudan çatdırılmaya qədər' },
    ],
    transport: {
      eyebrow: 'Nəqliyyat',
      title: 'Yükünüzə uyğun avtomobil',
      sub: 'Banların tipik xüsusiyyətləri. Hər sifariş üçün lazımi yükgötürmə qabiliyyəti, həcmi və yükləmə üsulu olan avtomobil seçirik.',
    },
    steps: {
      eyebrow: 'Necə işləyirik',
      title: 'Çatdırılmaya dörd addım',
      sub: 'Bir logistika meneceri yükünüzü ilk zəngdən boşaldılmaya qədər müşayiət edir.',
      items: [
        { title: 'Sorğu', text: 'Formanı doldurun, zəng edin və ya yazın: haradan, haraya və nə daşıyırıq.' },
        { title: 'Hesablama və müqavilə', text: 'Menecer avtomobil və marşrut seçir, qiyməti deyir. Şərtləri daşıma sifarişinə yazırıq.' },
        { title: 'Avtomobilin verilməsi', text: 'Avtomobil razılaşdırılmış vaxtda yükləməyə gəlir. Sürücü yükü etibarlı şəkildə bərkidir.' },
        { title: 'Çatdırılma', text: 'Yükünüzün harada olduğunu müntəzəm bildiririk. İstənilən fors-major və ya problemi tez həll etmək üçün gecə-gündüz əlaqədəyik.' },
      ],
      note: 'Tam ödəniş boşaltma başlamazdan əvvəl edilir. Menecer avtomobilin bronu üçün ilkin ödəniş istəyə bilər.',
    },
    why: {
      eyebrow: 'Niyə bizimlə rahatdır',
      title: 'Yükünüz nəzarət altındadır',
      sub: 'Boş vədlər olmadan: daşımanın rəvan keçməsi üçün həqiqətən nə edirik.',
      items: [
        { icon: 'check', title: 'İstənilən problemi həll edirik', text: 'Təcrübəmiz yolda yaranan əksər məsələləri həll etməyə kömək edir: sənədlər, icazələr, sərhəddə və gömrükdə gecikmələr.' },
        { icon: 'contract', title: 'Qiymət yolda dəyişmir', text: 'Marşrutu, müddətləri və qiyməti yükləmədən əvvəl daşıma sifarişinə yazırıq.' },
        { icon: 'chat', title: 'Menecer həmişə əlaqədədir', text: 'Telefon, Viber, Telegram, WhatsApp. Avtomobilin harada olduğunu və nə vaxt gözləməli olduğunuzu deyirik.' },
        { icon: 'clock', title: 'Avtomobil dərhal', text: 'Yol üstü yükdaşıma sifarişlərinin 95%-ində avtomobil 2 saat ərzində yükləmə yerinə çatır. Logistika meneceri ilə istənilən vaxt əlaqə saxlaya bilərsiniz: biz 24/7 işləyirik.' },
        { icon: 'shield', title: 'Yükün sığortası', text: 'Yükü etibarlı tərəfdaşlar vasitəsilə zədələnməyə qarşı sığortalayırıq, sığorta məbləği 1 000 000 €-ya qədər.' },
        { icon: 'docs', title: 'Beynəlxalq daşımalar üçün sənədlər', text: 'Beynəlxalq marşrutlarda CMR, müşayiətedici sənədlər və broker vasitəsilə gömrük rəsmiləşdirməsi.' },
      ],
    },
    routes: {
      eyebrow: 'Təxmini qiymətlər',
      title: 'Kiyevdən populyar marşrutlar',
      sub: 'Ayrıca avtomobilin minimal tarifi ilə hesablanıb. Qrup yük daha ucuzdur.',
      note: '«Ən azı» tarifinə əsasən. Qiymət çəkidən, həcmdən, yükləmədən və marşrutdakı tələbatdan asılıdır. Dəqiq məbləği menecer deyəcək.',
      list: [
        { from: 'Kiyev', to: 'Lvov', km: 540 },
        { from: 'Kiyev', to: 'Odessa', km: 475 },
        { from: 'Kiyev', to: 'Dnepr', km: 480 },
        { from: 'Kiyev', to: 'Xarkov', km: 480 },
        { from: 'Kiyev', to: 'Vinnitsa', km: 270 },
        { from: 'Kiyev', to: 'Rivne', km: 330 },
        { from: 'Kiyev', to: 'Çernovtsı', km: 530 },
        { from: 'Kiyev', to: 'Ujqorod', km: 790 },
      ],
    },
    faq: { eyebrow: 'Suallar', title: 'Tez-tez verilən suallar' },
    clients: {
      eyebrow: 'Kimlərlə işləyirik',
      title: 'Yüklərini bizə etibar edirlər',
      sub: 'Böyük şirkətlər, kiçik biznes və fərdi müştərilər üçün yük daşıyırıq. Hər yük üçün uyğun avtomobil və ən yaxşı marşrut seçirik.',
      logosTitle: 'Müştərilərimiz arasında',
      items: [
        { icon: 'business', title: 'Kiçik və orta biznes', text: 'Müntəzəm tədarüklər, paletlərdə mallar, Ukrayna üzrə müştərilərə çatdırılma.' },
        { icon: 'store', title: 'Fərdi sahibkarlar və onlayn mağazalar', text: 'Asiya, ABŞ və Avropadan mal partiyaları, anbara və ya birbaşa alıcıya.' },
        { icon: 'factory', title: 'İstehsalçılar', text: 'Zavoda xammal, distribyutora hazır məhsul, avadanlıq.' },
        { icon: 'build', title: 'Tikinti şirkətləri', text: 'Tikinti materialları, tralla texnika, obyektdə manipulyatorlar və avtokranlar.' },
        { icon: 'agro', title: 'Aqrobiznes', text: 'Kənd təsərrüfatı texnikası, taxıl, gübrələr, özüboşaldanlarla səpələnən yüklər.' },
        { icon: 'home', title: 'Fərdi müştərilər', text: 'Mənzil köçürmələri, mebel və məişət texnikası, Avropadan avtomobillər.' },
      ],
    },
    cta: {
      title: 'Yükünüz üçün daşınmanı hesablayaq',
      text: 'Telefon nömrənizi və marşrutu qeyd edin. Logistika meneceri zəng edəcək, avtomobil seçəcək və qiyməti deyəcək.',
      button: 'Qiyməti öyrənin',
      or: 'və ya bizə yazın',
      orMobile: 'Bizə yazın',
    },
    related: 'Digər xidmətlər',
    cargoTitle: 'Nə daşıyırıq',
    pricesTitle: 'Qiymətlər',
  },

  home: {
    meta: {
      title: 'Yükdaşıma Ukrayna – Avropa və Ukrayna daxili | GR Logistics',
      description:
        'Ukrayna ilə Avropa arasında və Ukrayna daxilində yükdaşıma: furqonlar, furalar, qabaritdən kənar yüklər, avtovozlar. Asiya və ABŞ-dan dəniz və hava daşımaları. Sorğudan sonra qiymət.',
    },
    eyebrow: 'Avtodaşıma · Hava · Dəniz',
    h1: 'Yükdaşıma',
    h1Accent: 'Ukrayna daxilində və xaricə',
    lead: 'Yükünüzə avtomobil seçir və onu istənilən nöqtəyə 2 saat ərzində təqdim edirik. Bütün Ukrayna və Avropa üzrə daşıyırıq, Asiya və ABŞ-dan dəniz və hava yolu ilə çatdırırıq, gömrük rəsmiləşdirməsini öz üzərimizə götürürük.',
    bullets: ['Avropada furqon 1,30 $/km-dən, fura 1,65 $/km-dən', 'Ayrıca avtomobil və ya yol üstü gedən avtomobillə daşıma', 'Logistika meneceri 24/7 əlaqədədir', 'Şərtlər müqavilədə yazılır'],
    faq: [
      {
        q: 'Daşınmanın qiymətini necə öyrənmək olar?',
        a: 'Formanı doldurun və ya zəng edin. Menecer marşrutu, çəkini və həcmi dəqiqləşdirəcək, avtomobil seçəcək və qiyməti deyəcək. Razılaşdıqdan sonra daşıma sifarişi imzalayırıq və avtomobili sizin tarixinizə bron edirik.',
      },
      {
        q: 'Qiymət necə hesablanır?',
        a: 'Əsas məsafə və avtomobil növüdür. Çəki və həcm, yükün xüsusiyyətləri (kövrək, qabaritdən kənar), yükləmə nöqtələrinin sayı, yükləyicilər və marşrutdakı tələbat da vacibdir: geri yükü olmayan reys daha bahadır.',
      },
      {
        q: 'Necə daha ucuz daşımaq olar?',
        a: 'Yük avtomobilin yalnız bir hissəsini tutursa, qrup yük daha ucuzdur: yalnız öz yeriniz üçün ödəyirsiniz. Amma əsas reysin cədvəlinə uyğunlaşırsınız.',
      },
      {
        q: 'Yolda yükə kim cavabdehdir?',
        a: 'Müqaviləyə əsasən yükə daşıyıcı cavabdehdir. Sürücü yükləmə zamanı onun vəziyyətini və bərkidilməsini yoxlayır. Beynəlxalq reyslərə CMR sığortası şamil olunur, genişləndirilmiş sığortanı istəyə görə rəsmiləşdiririk.',
      },
      {
        q: 'Daşınmanı necə ödəmək olar?',
        a: 'Ödəniş üsulunu daşıma sifarişində göstəririk. Tam ödəniş boşaltma başlamazdan əvvəl edilir. Menecer avtomobilin bronu üçün ilkin ödəniş istəyə bilər.',
      },
      {
        q: 'Yükləyicilər təqdim edirsiniz?',
        a: 'Bəli. Yükləmə və boşaltma üçün yükləyicilər təşkil edirik, köçürmələrdə isə mebelin sökülməsi və qablaşdırma da.',
      },
      {
        q: 'Yüklə birlikdə getmək olar?',
        a: 'Bəli, furqon və yük maşınlarında adətən sərnişin yeri olur. Uyğun avtomobil seçməyimiz üçün bunu sorğuda qeyd edin.',
      },
      {
        q: 'Ukraynadan kənarda işləyirsiniz?',
        a: 'Bəli. Ukraynadan Avropa ölkələrinə və geri, Avropa daxilində yük daşıyırıq, həmçinin Asiya və ABŞ-dan malları dəniz və hava yolu ilə çatdırırıq.',
      },
    ],
  },

  vehicles: [
    {
      id: 'bus',
      name: 'Yük furqonu',
      use: 'Köçürmələr, mebel, texnika, kiçik partiyalar',
      specs: [
        { label: 'Yükgötürmə', value: '1–2 t' },
        { label: 'Həcm', value: '20 m³-ə qədər' },
        { label: 'Ban, U×E×H', value: '4,8×2,2×2,2 m-ə qədər' },
        { label: 'Paletlər', value: '8–10-a qədər' },
      ],
      price: '0,80 $/km-dən',
    },
    {
      id: 't5',
      name: '5 tonluq yük maşını',
      use: 'Kommersiya yükləri, paletlər, ofis köçürmələri',
      specs: [
        { label: 'Yükgötürmə', value: '5 t-a qədər' },
        { label: 'Həcm', value: '36–45 m³-ə qədər' },
        { label: 'Ban, U×E×H', value: '7,2×2,45×2,5 m-ə qədər' },
        { label: 'Paletlər', value: '15–18-ə qədər' },
      ],
      price: '1,10 $/km-dən',
    },
    {
      id: 't10',
      name: '10 tonluq yük maşını',
      use: 'Tikinti materialları, avadanlıq, böyük partiyalar',
      specs: [
        { label: 'Yükgötürmə', value: '10 t-a qədər' },
        { label: 'Həcm', value: '50 m³-ə qədər' },
        { label: 'Ban, U×E×H', value: '9×2,45×2,7 m-ə qədər' },
        { label: 'Paletlər', value: '22-yə qədər' },
      ],
      price: '1,35 $/km-dən',
    },
    {
      id: 'fura',
      name: 'Fura (tent)',
      use: 'Ukrayna daxilində və Avropaya tam yüklər',
      specs: [
        { label: 'Yükgötürmə', value: '22 t-a qədər' },
        { label: 'Həcm', value: '86–92 m³' },
        { label: 'Ban, U×E×H', value: '13,6×2,45×2,7 m' },
        { label: 'Paletlər', value: '33–34-ə qədər' },
      ],
      price: '1,55 $/km-dən',
    },
    {
      id: 'coupler',
      name: 'Avtoqatar (qoşqulu yük maşını)',
      use: 'Kubmetrlərin vacib olduğu yüngül həcmli yüklər',
      specs: [
        { label: 'Yükgötürmə', value: '22 t-a qədər' },
        { label: 'Həcm', value: '110–120 m³' },
        { label: 'Ban', value: '2 × 7,7 m' },
        { label: 'Paletlər', value: '36–38-ə qədər' },
      ],
      price: '1,80 $/km-dən',
    },
    {
      id: 'carrier',
      name: 'Avtovoz',
      use: 'Yeni və işlənmiş avtomobillər, bir reysdə bir neçə maşın',
      specs: [
        { label: 'Tutum', value: '8 minik avtomobilinə qədər' },
        { label: 'Variantlar', value: 'evakuator, açıq, qapalı' },
        { label: 'Həmçinin', value: 'motosikletlər, qəzadan sonrakı avtomobillər' },
      ],
      price: '0,90 $/km-dən',
    },
    {
      id: 'lowbed',
      name: 'Tral (alçaq platforma)',
      use: 'Tikinti və kənd təsərrüfatı texnikası, qabaritdən kənar yüklər',
      specs: [
        { label: 'Yükgötürmə', value: '400 t-a qədər' },
        { label: 'Platforma', value: 'alçaq, teleskopik' },
        { label: 'İcazələr', value: 'marşruta uyğun rəsmiləşdiririk' },
      ],
      price: '2,20 $/km-dən',
    },
    {
      id: 'manipulator',
      name: 'Manipulyator',
      use: 'Ayrıca kransız yükləmə: bloklar, köşklər, avadanlıq',
      specs: [
        { label: 'Platforma', value: '6–8 m' },
        { label: 'Kran', value: '3-dən 7 t-a qədər' },
        { label: 'Daşıma', value: '10 t-a qədər' },
      ],
      price: '2,20 $/km-dən',
    },
    {
      id: 'reefer',
      name: 'Refrijerator',
      use: 'Ərzaq, dərmanlar, güllər lazımi temperaturda',
      specs: [
        { label: 'Yükgötürmə', value: '1,5-dən 22 t-a qədər' },
        { label: 'Temperatur', value: '−20-dən +20 °C-yə qədər' },
        { label: 'Paletlər', value: '33-ə qədər' },
      ],
      price: '1,80 $/km-dən',
    },
    {
      id: 'tipper',
      name: 'Özüboşaldan / taxıldaşıyan',
      use: 'Qum, çınqıl, torpaq, taxıl, gübrələr',
      specs: [
        { label: 'Ban həcmi', value: '20–60 m³' },
        { label: 'Yükgötürmə', value: '25–40 t-a qədər' },
        { label: 'Boşaltma', value: 'aşırma ilə' },
      ],
      price: '2,20 $/km-dən',
    },
    {
      id: 'tanker',
      name: 'Avtosistern',
      use: 'Qida və texniki mayelər, yağ, yanacaq',
      specs: [
        { label: 'Həcm', value: '20–40 m³' },
        { label: 'Növlər', value: 'qida, kimyəvi, yanacaq' },
      ],
      price: '2,20 $/km-dən',
    },
    {
      id: 'crane',
      name: 'Avtokran',
      use: 'Obyektdə ağır yüklərin qaldırılması və quraşdırılması',
      specs: [
        { label: 'Yükqaldırma', value: '25–50 t' },
        { label: 'Ödəniş', value: 'saatlıq, minimal növbə' },
      ],
      price: 'sorğu ilə',
    },
  ],

  hubs: [
    {
      slug: 'ukraine',
      meta: {
        title: 'Ukrayna daxilində 1 tondan yükdaşıma',
        description:
          'Ukrayna şəhərləri arasında yükdaşıma: 2 t-a qədər furqonlar, 5–10 t yük maşınları, 22 t furalar, qabaritdən kənar yüklər. Tariflər 0,80 $/km-dən, ayrıca avtomobil və ya qrup yük.',
      },
      h1: 'Ukrayna daxilində yükdaşıma',
      lead: 'Ukraynanın istənilən şəhər və kəndləri arasında çatdırırıq: qrup yük kimi bir neçə qutudan tam furaya və ya tralla qabaritdən kənar yükə qədər.',
      bullets: ['Furqonlar, 5–10 t yük maşınları, 22 t furalar', 'Ayrıca avtomobil və ya qrup yük', 'Lazım olduqda yükləyicilər'],
      sections: [
        {
          title: 'Nə edirik',
          items: [
            'Şəhərlərarası daşımalar: Kiyev, Lvov, Odessa, Dnepr, Xarkov, Vinnitsa, Ujqorod və istənilən digər şəhər',
            'Mənzil və ofisin açar təhvil köçürülməsi',
            'Kommersiya yükləri: paletlər, avadanlıq, tikinti materialları',
            'Kiçik partiyalar üçün qrup yüklər',
            'Qabaritdən kənar yüklər, texnika, avtovozlar, manipulyatorlar, avtokranlar',
            'Refrijeratorlar, özüboşaldanlar və taxıldaşıyanlar, sisternlər',
          ],
        },
        {
          title: 'Necə hesablayırıq',
          text: 'Tarif avtomobil növündən və məsafədən asılıdır. Ümumi məbləğ həmçinin çəki və həcmdən, yükləmə nöqtələrinin sayından, yükləyicilərin lazım olub-olmamasından və marşrutdakı tələbatdan asılıdır. Saytdakı «-dən» tarifləri istiqamət üçündür, dəqiq qiyməti menecer sorğudan sonra deyir.',
        },
      ],
      faq: [
        {
          q: 'Ukrayna daxilində daşıma neçəyədir?',
          a: '2 t-a qədər ayrıca furqon 0,80 $/km-dən, 5 t yük maşını 1,10 $-dan, 10 t yük maşını 1,35 $-dan, 22 t fura 1,55 $/km-dən. Dəqiq qiymət yükdən və marşrutdan asılıdır.',
        },
        {
          q: 'Avtomobil nə qədər tez gələ bilər?',
          a: 'Bu, regionda boş avtomobilin olmasından asılıdır. Çox vaxt həmin və ya növbəti günə tapırıq, konkret tarix üçün əvvəlcədən bron etmək daha yaxşıdır.',
        },
        {
          q: 'Kiçik şəhər və kəndlərə daşıyırsınız?',
          a: 'Bəli, yükləmə və boşaltma ünvanları aktiv hərbi əməliyyatlar zonası istisna olmaqla istənilən yerdə ola bilər.',
        },
        {
          q: 'Sərnişin yüklə birlikdə gedə bilərmi?',
          a: 'Bəli, furqon və yük maşınlarında adətən müşayiət edən şəxs üçün yer olur. Bunu sorğuda qeyd edin.',
        },
      ],
    },
    {
      slug: 'international',
      meta: {
        title: 'Beynəlxalq daşımalar: Ukrayna – Avropa, Asiya, ABŞ, dəniz və hava',
        description:
          'Ukraynadan Avropaya və geri yüklər, Avropa daxilində daşımalar, Asiya və ABŞ-dan dəniz və hava ilə idxal. Ayrıca avtomobil, qrup yüklər, konteynerlər.',
      },
      h1: 'Beynəlxalq yükdaşıma',
      lead: 'Ukraynadan Avropaya və geri, Avropa daxilində yük daşıyırıq, həmçinin Asiya və ABŞ-dan malların dəniz və ya hava yolu ilə çatdırılmasını təşkil edirik.',
      bullets: ['Ukrayna ↔ Avropa, Aİ daxili reyslər', 'Asiya və ABŞ-dan idxal: dəniz, hava', 'Sənədlər və gömrük rəsmiləşdirməsi'],
      sections: [
        {
          title: 'İstiqamətlər',
          text: 'Polşa, Almaniya, Çexiya, Slovakiya, Macarıstan, Rumıniya, Bolqarıstan, Avstriya, Sloveniya, Xorvatiya, İtaliya, Fransa, İspaniya, Niderland, Belçika, Baltik ölkələri və digərləri. Hər marşrut üçün avtomobil və çatdırılma planı seçirik.',
        },
        {
          title: 'Qapıdan qapıya',
          items: [
            'Çəkiyə, həcmə və yük növünə uyğun avtomobil',
            'Göndərənin ünvanında yükləmə',
            'CMR və müşayiətedici sənədlər, broker vasitəsilə gömrük rəsmiləşdirməsi',
            'Alıcının qapısına qədər çatdırılma',
          ],
        },
      ],
      faq: [
        {
          q: 'Beynəlxalq daşıma necə hesablanır?',
          a: 'Avtomobillə kilometr üzrə və ya marşrut üçün sabit qiymətlə: 2 t-a qədər furqon təxminən 1,30 $/km, 22 t fura 1,65 $/km, qrup yükdə palet 0,45 $/km-dən. Dəniz və hava daşımaları kubmetr və ya kiloqram üzrə hesablanır.',
        },
        {
          q: 'Gömrüklə kim məşğul olur?',
          a: 'Gömrük rəsmiləşdirməsini tərəfdaş gömrük brokeri aparır. Sizdən invoys, qablaşdırma vərəqi və malın digər sənədləri lazımdır.',
        },
        {
          q: 'Kiçik partiya göndərmək olar?',
          a: 'Bəli, istənilən çəkini yük maşınında qrup yük kimi. Çindən qrup konteynerdə və ya hava ilə.',
        },
      ],
    },
  ],

  services: [
    // ——— Ukrayna daxili ———
    {
      slug: 'bus',
      group: 'ukraine',
      meta: {
        title: 'Ukrayna daxilində 2 tona qədər furqonla daşıma 0,80 $/km-dən',
        description:
          'Köçürmələr, mebel və kiçik partiyalar üçün 2 t və 20 m³-ə qədər yük furqonu. Ayrıca avtomobil və ya qrup yük, yüklə birlikdə getmək, yükləyicilər.',
      },
      card: { icon: 'bus', title: 'Furqon 2 t-a qədər', text: 'Köçürmələr, mebel, texnika, kiçik yüklər', price: '0,80 $/km-dən' },
      h1: '2 tona qədər furqonla daşıma',
      lead: 'Sprinter, Crafter və ya Master tipli yük furqonu: Ukrayna üzrə kiçik yüklər üçün geniş, sürətli və sərfəli.',
      bullets: ['2 t və 20 m³-ə qədər', 'Yüklə birlikdə gedə bilərsiniz', 'Lazım olduqda yükləyicilər'],
      priceFrom: '0,80 $/km-dən',
      intro: {
        title: 'Kiçik yüklər üçün furqon',
        paragraphs: [
          'Yük furqonu 2 tona qədər yüklər üçün ən populyar seçimdir. O, magistralda sürətlidir, həyətlərə asanlıqla girir və girişə qədər yaxınlaşır, 20 m³-ə qədər banı isə mənzil köçürməsi və ya mağaza üçün mal partiyası üçün kifayətdir.',
          'Furqonu ünvanınıza təqdim edirik, sürücü yükü kəmərlərlə bərkidir və o, yenidən yükləmədən birbaşa təyinat yerinə gedir. Lazım olsa, kabinədə müşayiət edən şəxs gedə bilər, yükləməyə isə yükləyicilər gələ bilər.',
        ],
      },
      cargo: {
        title: 'Furqonla nə daşıyırıq',
        items: ['Köçmə zamanı əşyalar və mebel', 'Məişət texnikası', 'Qutular və bağlamalar', '1–8 paletdə mallar', 'Ehtiyat hissələri', 'Mağaza və ya ofis avadanlığı'],
      },
      sections: [
        {
          title: 'Furqon nə vaxt kifayətdir',
          text: 'Furqon bir və ya iki otaqlı mənzil, kiçik ofis və ya 2 tona qədər mal partiyası üçün uyğundur. Yük banın yarısından azını tutursa, qrup yük təklif edəcəyik, bu daha ucuzdur.',
        },
        {
          title: 'Nələr daxildir',
          items: ['Avtomobilin ünvanınıza təqdim edilməsi', 'Yükü bərkitmək üçün kəmərlər', 'Müşayiət edən şəxs üçün sərnişin yeri', 'Razılaşma ilə əlavə yükləmə nöqtəsi'],
        },
      ],
      prices: {
        title: 'Furqon qiymətləri',
        rows: [
          { label: '2 t-a qədər ayrıca furqon', value: '0,80 $/km-dən' },
          { label: 'Əşyalar və mebel (köçürmə)', value: '0,80 $/km-dən' },
          { label: 'Qrup yük', value: '0,35 $/km-dən' },
          { label: 'Yükləyici', value: '6 $/saat-dan', note: 'ən azı 2 saat' },
        ],
        note: 'Tariflər təxminidir. Dəqiq qiyməti menecer sorğudan sonra deyəcək.',
      },
      vehicles: ['bus', 't5'],
      faq: [
        {
          q: 'Furqona nə qədər yük sığır?',
          a: '20 m³-ə qədər ban təxminən bir otaqlı mənzilin əşyalarıdır: dolab, divan, çarpayı, soyuducu, paltaryuyan maşın və 15–20 qutu.',
        },
        {
          q: 'Yüklə birlikdə getmək olar?',
          a: 'Bəli, kabinədə adətən bir və ya iki sərnişin yeri olur. Sorğu göndərərkən bunu qeyd edin.',
        },
        {
          q: 'Sürücü yükləməyə kömək edəcəkmi?',
          a: 'Sürücü yükü banda bərkidir. Əşyaları daşımaq üçün yükləyici sifariş etmək daha yaxşıdır, onları yükləmə və boşaltma üçün təşkil edəcəyik.',
        },
      ],
    },
    {
      slug: 'trucks',
      group: 'ukraine',
      meta: {
        title: 'Ukrayna daxilində 5 və 10 tonluq yük maşınları ilə daşıma 1,10 $/km-dən',
        description:
          'Kommersiya yükləri, paletlər, avadanlıq və tikinti materialları üçün 5 t və 10 t yük maşınları. Tent, izotermik ban, hidrobort. Tariflər 1,10 $/km-dən.',
      },
      card: { icon: 'truck', title: 'Yük maşınları 5–10 t', text: 'Kommersiya yükləri, paletlər, avadanlıq', price: '1,10 $/km-dən' },
      h1: '5 və 10 tonluq yük maşınları ilə daşıma',
      lead: 'Biznes üçün orta yük maşınları: mal partiyaları, paletlər, avadanlıq, tikinti materialları. Yükünüzə uyğun ban növü və yükləmə üsulu seçirik.',
      bullets: ['10 t və 50 m³-ə qədər', 'Tent, izotermik, hidrobort', 'Yuxarıdan, yandan və ya arxadan yükləmə'],
      priceFrom: '1,10 $/km-dən',
      intro: {
        title: 'Biznes üçün yük maşınları',
        paragraphs: [
          'Beş və on tonluq yük maşınları biznesin əksər ehtiyaclarını ödəyir: anbarlara tədarük, müştərilərə çatdırılma, avadanlıq və tikinti materiallarının daşınması. Qiymət və tutuma görə onlar furqonla fura arasındadır.',
          'Banı yükə uyğun seçirik: yandan və ya yuxarıdan yükləmə üçün tent, tozsuz qalmalı mallar üçün furqon, ərzaq üçün izotermik və ya refrijerator ban, yerində yükləyici olmadıqda hidrobort.',
        ],
      },
      cargo: {
        title: 'Nə daşıyırıq',
        items: ['Paletlərdə mallar', 'Tikinti materialları', 'Avadanlıq və dəzgahlar', 'Generatorlar', 'Kabel və prokat metal', 'Partiya ilə mebel və texnika', 'Qutu, kisə, biq-beqlərdə mallar', 'Kənd təsərrüfatı məhsulları'],
      },
      sections: [
        {
          title: 'Ban növləri',
          items: ['Tent: universal, pərdələr tam açılır', 'Tammetal furqon', 'Ərzaq üçün izotermik və refrijerator banlar', 'Yükləyicisiz yükləmə üçün hidrobort'],
        },
        {
          title: 'Biznes üçün',
          text: 'Anbar və mağazalara müntəzəm tədarükü, istehsalçıdan müştəriyə çatdırılmanı, ofis və anbar köçürmələrini təşkil edirik. Şərtlər və ödəniş cədvəli müqavilədə göstərilir.',
        },
      ],
      prices: {
        title: 'Yük maşını qiymətləri',
        rows: [
          { label: '5 t-a qədər yük maşını', value: '1,10 $/km-dən' },
          { label: '10 t-a qədər yük maşını', value: '1,35 $/km-dən' },
          { label: 'Qrup yük', value: 'razılaşma ilə' },
        ],
        note: 'Tariflər təxminidir. Qiymət çəkidən, həcmdən, ban növündən və marşrutdan asılıdır.',
      },
      vehicles: ['t5', 't10'],
      faq: [
        {
          q: 'Mənə hansı yük maşını lazımdır: 5, yoxsa 10 ton?',
          a: 'Çəkiyə və palet sayına baxın: 15–18 palet və 5 t-a qədər beş tonluq, 22 palet və 10 t-a qədər on tonluq. Menecer yükünüzə görə məsləhət verəcək.',
        },
        {
          q: 'Hidrobortlu yük maşınlarınız var?',
          a: 'Bəli, yerində yükləyici yoxdursa, hidrobortlu yük maşını taparıq. Bunu sorğuda qeyd edin.',
        },
        {
          q: 'Ərzaq daşımaq olar?',
          a: 'Bəli, ərzaq üçün lazımi temperaturlu izotermik və ya refrijerator yük maşını təqdim edirik.',
        },
      ],
    },
    {
      slug: 'fura',
      group: 'ukraine',
      meta: {
        title: 'Ukrayna daxilində 22 t fura ilə daşıma 1,55 $/km-dən',
        description:
          '22 t fura, 86–92 m³, 33 palet, həmçinin 120 m³-ə qədər avtoqatarlar. Ukrayna daxilində və Avropaya tam yüklər. Tariflər 1,55 $/km-dən.',
      },
      card: { icon: 'trailer', title: 'Fura 22 t və avtoqatar', text: 'Tam yüklər, 34 paletə qədər', price: '1,55 $/km-dən' },
      h1: 'Fura ilə daşıma, 22 ton',
      lead: 'Böyük partiyalar üçün tentli yarımqoşqular və avtoqatarlar: 22 tona qədər, 34 paletə qədər və ya 120 m³-ə qədər yüngül həcmli yük.',
      bullets: ['22 t-a qədər, 86–120 m³', '33–38 paletə qədər', 'Pərdələr tam açılır'],
      priceFrom: '1,55 $/km-dən',
      intro: {
        title: 'Bir avtomobildə tam yük',
        paragraphs: [
          'Fura böyük partiyanı daşımağın ən ucuz yoludur: kilometr qiyməti kiçik avtomobildən yüksəkdir, amma ton və ya palet hesabı ilə daha sərfəlidir.',
          'Furalarla bütün Ukrayna üzrə və Avropa ölkələrinə daşıyırıq. Yüngül, lakin həcmli yüklər üçün 120 m³-ə qədər avtoqatarlar, ərzaq üçün refrijeratorlar təklif edirik.',
        ],
      },
      cargo: {
        title: 'Fura ilə nə daşıyırıq',
        items: ['Paletlərdə mallar', 'Tikinti materialları', 'Metal konstruksiyalar', 'Qablaşdırma', 'Mebel', 'Biq-beqlərdə taxıl', 'Ərzaq (refrijerator)', 'Yüngül həcmli yüklər (avtoqatar)'],
      },
      sections: [
        {
          title: 'Fura, yoxsa avtoqatar',
          text: 'Standart yarımqoşqunun uzunluğu 13,6 m, tutumu 86–92 m³-dir. Yük yüngül, lakin həcmlidirsə, avtoqatar daha sərfəlidir: 7,7 m-lik iki ban 120 m³-ə qədər verir.',
        },
        {
          title: 'Yükləmə üsulları',
          items: ['Rampadan arxadan', 'Pərdələr açılmaqla yandan', 'Dirəklər və tirlər çıxarılmaqla yuxarıdan', 'Bir neçə yükləmə və ya boşaltma nöqtəsi'],
        },
      ],
      prices: {
        title: 'Fura qiymətləri',
        rows: [
          { label: 'Fura 22 t (tent)', value: '1,55 $/km-dən' },
          { label: '120 m³-ə qədər avtoqatar', value: '1,80 $/km-dən' },
          { label: 'Avropa daxilində fura', value: '1,65 $/km-dən' },
        ],
        note: 'Tariflər təxminidir. Qiymət marşrutdan, mövsümdən və geri yükdən asılıdır.',
      },
      vehicles: ['fura', 'coupler'],
      faq: [
        {
          q: 'Furaya neçə palet sığır?',
          a: 'Standart 13,6 m banna 33–34 avropalet, avtoqatara 36–38-ə qədər.',
        },
        {
          q: 'Bir yerdə yükləyib bir neçə yerdə boşaltmaq olar?',
          a: 'Bəli, bir neçə boşaltma nöqtəsi olan marşrutu əvvəlcədən razılaşdırır və qiymətə daxil edirik.',
        },
        {
          q: 'Furalarla xaricə daşıyırsınız?',
          a: 'Bəli, furalarımız Avropa ölkələrinə və geri gedir. Təxmini tarif 1,65 $/km.',
        },
      ],
    },
    {
      slug: 'negabaryt',
      group: 'ukraine',
      meta: {
        title: 'Qabaritdən kənar yüklərin tralla daşınması 2,20 $/km-dən',
        description:
          '400 t-a qədər qabaritdən kənar və ağır çəkili yüklər: tikinti və kənd təsərrüfatı texnikası, avadanlıq, modul binalar. Trallar, platformalar, icazələr və marşrut planlaşdırması.',
      },
      card: { icon: 'oversized', title: 'Qabaritdən kənar və tral', text: 'Texnika, avadanlıq 400 t-a qədər', price: '2,20 $/km-dən' },
      h1: 'Qabaritdən kənar yüklərin daşınması',
      lead: 'Trallar və platformalarla adi bana sığmayanı daşıyırıq: texnika, avadanlıq, konstruksiyalar, külək turbinlərinin pərləri və transformatorlar. Ukrayna daxilində və xaricə. İcazələri alır və marşrutu planlaşdırırıq.',
      bullets: ['400 t-a qədər', 'Alçaq platformalı və teleskopik trallar', 'Yükə uyğun icazələr və marşrut', 'Ukrayna daxilində və xaricə'],
      priceFrom: '2,20 $/km-dən',
      cargo: {
        title: 'Nə daşıyırıq',
        items: ['Ekskavatorlar, yükləyicilər, buldozerlər', 'Traktorlar və kombaynlar', 'Yol texnikası', 'Sənaye avadanlığı və xətləri', 'Metal konstruksiyalar, çənlər', 'Köşklər, vaqon-evlər, modul binalar', 'Beton məmulatları, plitələr', 'Külək turbinlərinin pərləri', 'Transformatorlar və güc avadanlığı'],
      },
      sections: [
        {
          title: 'Necə keçir',
          items: [
            'Yükün ölçülərini, çəkisini və fotolarını alırıq',
            'Tral və ya platforma seçirik',
            'Körpüləri, elektrik xətlərini və məhdudiyyətləri nəzərə alaraq marşrut planlaşdırırıq',
            'Qabaritdən kənar daşıma üçün icazələr alırıq',
            'Lazım olsa, müşayiət və yükləmə üçün kran və ya manipulyator təşkil edirik',
          ],
        },
      ],
      prices: {
        title: 'Qabaritdən kənar yüklərin qiymətləri',
        rows: [
          { label: 'Ukrayna daxilində tral', value: '2,20 $/km-dən' },
          { label: 'İcazələr və müşayiət', value: 'ayrıca hesablanır' },
        ],
        note: 'Hər sifarişi fərdi hesablayırıq: ölçülərdən, çəkidən və marşrutdan asılıdır.',
      },
      vehicles: ['lowbed', 'manipulator', 'crane'],
      faq: [
        {
          q: 'Qabaritdən kənar yük nə sayılır?',
          a: 'Eni 2,6 m-dən, avtomobillə birlikdə hündürlüyü 4 m-dən, uzunluğu 22 m-dən çox olan və ya icazə verilən ox yükündən ağır yük. Belə yük üçün icazələr və razılaşdırılmış marşrut lazımdır.',
        },
        {
          q: 'İcazələr nə qədər vaxt aparır?',
          a: 'Bu, ölçülərdən və marşrutdan asılıdır. Ona görə qabaritdən kənar yüklə əvvəlcədən müraciət etmək daha yaxşıdır.',
        },
        {
          q: 'Avropadan texnika gətirə bilərsiniz?',
          a: 'Bəli, trallarla Polşa, Almaniya və digər Aİ ölkələrindən Ukraynaya daşıyırıq.',
        },
      ],
    },
    {
      slug: 'avtovoz',
      group: 'ukraine',
      meta: {
        title: 'Avtovozla avtomobil daşınması: Ukrayna və Avropa',
        description:
          'Ukrayna daxilində və Avropadan avtovoz və evakuatorla avtomobil çatdırılması: minik avtomobilləri, motosikletlər, elektromobillər, qəzadan sonrakı avtomobillər. Açıq və qapalı avtovozlar.',
      },
      card: { icon: 'car', title: 'Avtovoz', text: 'Ukrayna daxilində və Avropadan avtomobillər', price: '0,90 $/km-dən' },
      h1: 'Avtomobil daşınması',
      lead: 'Bir avtomobili evakuatorla, bir neçəsini avtovozla çatdırırıq: Ukrayna daxilində, Avropadan Ukraynaya və geri.',
      bullets: ['1–2 avtomobil üçün evakuator, 8-ə qədər avtovoz', 'Açıq və qapalı avtovozlar', 'Qəzadan sonrakı və işləməyən avtomobillər'],
      priceFrom: '0,90 $/km-dən',
      cargo: {
        title: 'Nə daşıyırıq',
        items: ['Minik avtomobilləri', 'Yolsuzluq avtomobilləri və minivenlər', 'Elektromobillər', 'Motosikletlər və kvadrosikllər', 'Qəzadan sonrakı avtomobillər', 'Salonlardan yeni avtomobillər'],
      },
      sections: [
        {
          title: 'Variantlar',
          items: ['Bir və ya iki avtomobil üçün evakuator: sürətli, tam yük gözləmədən', '8 avtomobilə qədər avtovoz: bir avtomobil üçün daha ucuz', 'Bahalı və retro avtomobillər üçün qapalı avtovoz'],
        },
        {
          title: 'Avropadan',
          text: 'Litva, Polşa, Almaniya və digər ölkələrdən avtomobil gətiririk: hərracdan, salondan və ya fərdi satıcıdan. Sərhədi keçmək üçün sənədlərlə kömək edirik.',
        },
      ],
      prices: {
        title: 'Avtomobil daşınmasının qiymətləri',
        rows: [
          { label: 'Ukrayna daxilində', value: '0,90 $/km-dən' },
          { label: 'Litva – Ukrayna', value: '920 $-dan' },
        ],
        note: 'Qiymət modeldən, çəkidən, marşrutdan və avtomobillərin sayından asılıdır.',
      },
      vehicles: ['carrier'],
      faq: [
        {
          q: 'İşləməyən avtomobili daşıya bilərsiniz?',
          a: 'Bəli, bucurqadla yükləyirik. Sorğuda avtomobilin vəziyyətini qeyd edin.',
        },
        {
          q: 'Avtomobil yolda sığortalanırmı?',
          a: 'Müqaviləyə əsasən avtomobilə daşıyıcı cavabdehdir. Əlavə sığortanı istəyə görə rəsmiləşdiririk.',
        },
      ],
    },
    {
      slug: 'manipulator',
      group: 'ukraine',
      meta: {
        title: 'Kiyevdə və bütün Ukraynada manipulyator icarəsi',
        description:
          '6–8 m platformalı və 7 t-a qədər kranlı manipulyator: ayrıca kransız blokların, köşklərin, avadanlığın və tikinti materiallarının yüklənməsi və çatdırılması.',
      },
      card: { icon: 'manipulator', title: 'Manipulyator', text: 'Özü yükləyir və çatdırır', price: '2,20 $/km-dən' },
      h1: 'Manipulyator icarəsi',
      lead: 'Kran-manipulyatorlu yük maşını yükləyicinin və ya ayrıca kranın olmadığı yerdə yükü özü yükləyir, çatdırır və boşaldır.',
      bullets: ['6–8 m platforma', '3-dən 7 t-a qədər kran', 'Kiyev, vilayət və bütün Ukrayna'],
      priceFrom: '2,20 $/km-dən',
      cargo: {
        title: 'Nə daşıyırıq',
        items: ['Paletlərdə tikinti materialları', 'Beton halqalar, bloklar, plitələr', 'Köşklər, tikinti vaqon-evləri', 'Generatorlar, avadanlıq', 'Konteynerlər', 'Seyflər və ağır əşyalar'],
      },
      sections: [
        {
          title: 'Niyə manipulyator',
          text: 'Kranı və yük maşınını ayrıca sifariş etməyə ehtiyac yoxdur: bir avtomobil hər şeyi edir. Bu, kiçik obyektlərdə vaxta və pula qənaət edir.',
        },
      ],
      prices: {
        title: 'Qiymətlər',
        rows: [
          { label: 'Manipulyator (daşıma)', value: '2,20 $/km-dən' },
          { label: 'Şəhər daxilində iş', value: 'saatlıq, sorğu ilə' },
        ],
        note: 'Qiymət kranın gücündən, iş vaxtından və məsafədən asılıdır.',
      },
      vehicles: ['manipulator', 'crane'],
      faq: [
        {
          q: 'Manipulyator nə qədər qaldıra bilər?',
          a: 'Bu, krandan və oxun uzunluğundan asılıdır: maşının yanında 7 t-a qədər, ox tam uzananda xeyli az. Çəkini və maşından yerə qədər məsafəni deyin, uyğun avtomobil seçəcəyik.',
        },
      ],
    },
    {
      slug: 'avtokran',
      group: 'ukraine',
      meta: {
        title: 'Kiyevdə və vilayətdə 25–50 t avtokran icarəsi',
        description:
          'Quraşdırma, yükləmə və ağır yüklərin qaldırılması üçün avtokran. Yükqaldırma 25–50 t, saatlıq ödəniş, daşıma üçün tralla birləşdirmək olar.',
      },
      card: { icon: 'crane', title: 'Avtokran', text: '50 t-a qədər qaldırma və quraşdırma', price: 'sorğu ilə' },
      h1: 'Avtokran icarəsi',
      lead: 'Yükləmə, boşaltma və quraşdırma üçün 25–50 tonluq avtokran. Daşıma üçün tral və ya fura ilə birləşdirə bilərik.',
      bullets: ['25–50 t', 'Saatlıq ödəniş', 'Daşıma ilə birlikdə'],
      cargo: {
        title: 'Nə üçün istifadə olunur',
        items: ['Texnikanın trala yüklənməsi', 'Metal konstruksiyaların quraşdırılması', 'Avadanlığın yerləşdirilməsi', 'Tikinti materiallarının boşaldılması', 'Modul binaların quraşdırılması'],
      },
      sections: [
        {
          title: 'Hesablama üçün nə lazımdır',
          items: ['Yükün çəkisi və ölçüləri', 'Krandan quraşdırma yerinə qədər məsafə', 'Ünvan və giriş şərtləri', 'Təxmini iş vaxtı'],
        },
      ],
      vehicles: ['crane', 'lowbed'],
      faq: [
        {
          q: 'Avtokran necə ödənilir?',
          a: 'Saatlıq, minimal növbə ilə. Kranın şəhərdən kənar obyektə gəlməsi ayrıca hesablanır.',
        },
      ],
    },
    {
      slug: 'pereizd',
      group: 'ukraine',
      meta: {
        title: 'Ukrayna daxilində və Avropaya mənzil və ofis köçürmələri',
        description:
          'Açar təhvil köçürmə: 15–20 m³ furqon, yükləyicilər 6 $/saat-dan, qablaşdırma, şəhərlərarası və xaricə köçürmələr. Ayrıca avtomobil 0,80 $/km-dən.',
      },
      card: { icon: 'moving', title: 'Köçürmələr', text: 'Mənzil, ofis, şəhərlərarası və xaricə', price: '0,80 $/km-dən' },
      h1: 'Mənzil və ofis köçürmələri',
      lead: 'Əşyalarınızı, mebel və texnikanı başqa şəhərə və ya ölkəyə köçürürük. Yükləyicilər, qablaşdırma və mebelin sökülməsi mümkündür.',
      bullets: ['Ayrıca avtomobil 0,80 $/km-dən', 'Yükləyicilər 6 $/saat-dan', 'Ukrayna daxilində və Avropaya'],
      priceFrom: '0,80 $/km-dən',
      intro: {
        title: 'Narahatsız köçürmə',
        paragraphs: [
          'Başqa şəhərə köçmək yalnız avtomobil deyil. Mebeli sökmək, əşyaları qablaşdırmaq, hamısını çıxarmaq və yeni yerdə eyni diqqətlə daxil etmək lazımdır. İstədiyiniz qədərini öz üzərimizə götürürük: bir avtomobildən açar təhvil köçürməyə qədər.',
          'Avtomobili əşyaların miqdarına görə seçirik: bir otaqlı mənzil üçün 15–20 m³ furqon kifayətdir, böyük köçürmələrə yük maşını lazımdır. Əşyalarla birlikdə gedə və ya hər şeyi bizə etibar edə bilərsiniz.',
        ],
      },
      cargo: {
        title: 'Nə köçürürük',
        items: ['Mebel', 'Məişət texnikası', 'Qutularda şəxsi əşyalar', 'Ofis mebeli və texnikası', 'Sənədlər və arxivlər', 'Otaq bitkiləri'],
      },
      sections: [
        {
          title: 'Açar təhvil köçürmə',
          items: ['Əşyaların miqdarına uyğun avtomobil', 'Yükləmə və boşaltma üçün yükləyicilər', 'Mebelin sökülməsi və yığılması', 'Qablaşdırma materialları', 'Mərtəbəyə qaldırma'],
        },
        {
          title: 'Xaricə köçürmə',
          text: 'Əşyaları Polşa, Almaniya, Çexiya, Sloveniya və digər Avropa ölkələrinə köçürürük, sərhəddə sənədlərlə kömək edirik. Qiymət fərdi hesablanır: ölkədən, həcmdən və formatdan (ayrıca avtomobil və ya qrup yük) asılıdır.',
        },
      ],
      prices: {
        title: 'Köçürmə qiymətləri',
        rows: [
          { label: 'Ayrıca avtomobil 15–20 m³', value: '0,80 $/km-dən' },
          { label: 'Qrup yük', value: '0,35 $/km-dən' },
          { label: 'Yükləyici', value: '6 $/saat-dan', note: 'ən azı 2 saat' },
          { label: 'Avropaya köçürmə', value: '0,35 $/km-dən' },
        ],
        note: 'Tariflər təxminidir. Həcmi öyrəndikdən sonra dəqiq qiyməti deyəcəyik.',
      },
      vehicles: ['bus', 't5'],
      faq: [
        {
          q: 'Hansı avtomobilin lazım olduğunu necə bilmək olar?',
          a: 'Böyük əşyaları (dolablar, divan, texnika) və qutuların təxmini sayını sadalayın və ya messencer vasitəsilə foto göndərin. Menecer uyğun avtomobil seçəcək.',
        },
        {
          q: 'Daha ucuz köçmək olar?',
          a: 'Bəli, qrup yük kimi: yalnız əşyalarınızın tutduğu yer üçün ödəyirsiniz. Müddətlər o zaman əsas reysdən asılıdır.',
        },
        {
          q: 'Əşyalarla birlikdə ev heyvanını daşımaq olar?',
          a: 'Bunu menecerlə müzakirə edin: bəzi avtomobillərdə müşayiət edən şəxslə mümkündür.',
        },
      ],
    },
    {
      slug: 'zbirni',
      group: 'ukraine',
      meta: {
        title: 'Ukrayna daxilində və Avropaya qrup yüklər və əlavə yükləmə',
        description:
          'Kiçik partiyalar üçün qrup yüklər: yalnız öz yeriniz üçün ödəyirsiniz. Ukrayna daxilində 0,35 $/km-dən, Avropaya palet üçün 0,45 $/km-dən.',
      },
      card: { icon: 'groupage', title: 'Qrup yüklər', text: 'Yalnız öz yeriniz üçün ödəyirsiniz', price: '0,35 $/km-dən' },
      h1: 'Qrup yüklər və əlavə yükləmə',
      lead: 'Kiçik partiya üçün ayrıca avtomobil lazım deyil. Yükünüzü yol üstü reysə əlavə edirik, siz isə yalnız tutduğu yer üçün ödəyirsiniz.',
      bullets: ['Minimal çəki yoxdur', 'Ukrayna daxilində və Avropaya', 'Ayrıca avtomobildən ucuz'],
      priceFrom: '0,35 $/km-dən',
      sections: [
        {
          title: 'Kimə uyğundur',
          items: ['Bir neçə palet və ya qutu', 'Kiçik köçürmə', 'Müntəzəm kiçik çatdırılmalar', 'Müddətlər kritik olmadıqda'],
        },
        {
          title: 'Nəyi nəzərə almaq lazımdır',
          text: 'Qrup yük daha ucuzdur, lakin yükləmə tarixi əsas reysdən asılıdır. Dəqiq günə çatdırılma lazımdırsa, ayrıca avtomobil daha yaxşıdır.',
        },
      ],
      prices: {
        title: 'Qrup yük qiymətləri',
        rows: [
          { label: 'Ukrayna daxilində qrup yük', value: '0,35 $/km-dən' },
          { label: 'Avropaya 300 kq-a qədər palet', value: '0,45 $/km-dən' },
        ],
        note: 'Tariflər təxminidir və marşrutdan və həcmdən asılıdır.',
      },
      vehicles: ['bus', 'fura'],
      faq: [
        {
          q: 'Qrup yük nə qədər ucuzdur?',
          a: 'Bu, həcmdən və marşrutdan asılıdır. Yük nə qədər az yer tutsa, ayrıca avtomobillə müqayisədə bir o qədər çox qənaət edirsiniz.',
        },
      ],
    },
    {
      slug: 'palety',
      group: 'ukraine',
      meta: {
        title: 'Ukrayna daxilində palet daşınması: 1-dən 34 paletə qədər',
        description:
          'Paletlərdə malların daşınması: furqon 8–10 paletə qədər, yük maşınları 22-yə qədər, fura 34-ə qədər. Tent, izotermik ban, hidrobort, yandan yükləmə.',
      },
      card: { icon: 'pallet', title: 'Paletlər', text: 'Bir reysdə 1-dən 34 paletə qədər', price: '0,80 $/km-dən' },
      h1: 'Palet daşınması',
      lead: 'Qrup yük kimi bir paletdən 34 paletlik tam furaya qədər. Avtomobili palet sayına, çəkiyə və yükləmə üsuluna görə seçirik.',
      bullets: ['1–34 palet', 'Hidrobort və açılan pərdələr', 'Ərzaq üçün izotermik ban'],
      priceFrom: '0,80 $/km-dən',
      cargo: {
        title: 'Paletlərdə nə daşıyırıq',
        items: ['Ərzaq və içkilər', 'Tikinti materialları', 'Məişət texnikası', 'Ticarət şəbəkələri üçün mallar', 'Elektrik malları, kabel', 'Xammal və hazır məhsul'],
      },
      sections: [
        {
          title: 'Avtomobilə neçə palet sığır',
          items: ['Furqon: 8–10 paletə qədər', '5 t yük maşını: 15–18 paletə qədər', '10 t yük maşını: 22 paletə qədər', 'Fura: 33–34 paletə qədər'],
        },
      ],
      vehicles: ['bus', 't5', 't10', 'fura'],
      faq: [
        {
          q: 'Bir palet göndərmək olar?',
          a: 'Bəli, yol üstü avtomobildə qrup yük kimi.',
        },
      ],
    },

    {
      slug: 'kyiv',
      group: 'ukraine',
      meta: {
        title: 'Kiyevdə yükdaşıma: şəhər, vilayət və bütün Ukrayna',
        description:
          'Kiyevdə və Kiyev vilayətində yükdaşıma: furqon 8 $/saat-dan, yükləyicilər, köçürmələr. Kiyevdən Ukrayna üzrə 0,80 $/km-dən. Bütün rayonlara təqdim.',
      },
      card: { icon: 'city', title: 'Kiyevdə daşımalar', text: 'Şəhər, vilayət və Kiyevdən reyslər', price: '8 $/saat-dan' },
      h1: 'Kiyevdə yükdaşıma',
      lead: 'Yükü Kiyev daxilində, şəhərətrafına və ya Kiyevdən Ukraynanın istənilən şəhərinə daşıyırıq. Furqon, yük maşını, yükləyicilər: tapşırığa nə lazımdırsa.',
      bullets: ['Şəhərdə saatlıq tariflər', 'Kiyev vilayəti və bütün Ukrayna', 'Yükləyicilər və köçürmələr'],
      priceFrom: '8 $/saat-dan',
      intro: {
        title: 'Kiyevdə yük taksisi',
        paragraphs: [
          'Şəhərdə saatla hesablayırıq: minimal sifariş 2 saat avtomobil işidir, sonra faktiki vaxt üçün ödəyirsiniz. Şəhərdən kənarda kilometr tarifi tətbiq olunur.',
          'Avtomobili Dneprin hər iki sahilinə və Brovarı, İrpin, Buça, Vişnevoye, Borispol kimi vilayət şəhərlərinə təqdim edirik. Kiyevdən digər şəhərlərə çatdırılma Ukrayna üzrə adi tariflərlə.',
        ],
      },
      cargo: {
        title: 'Kiyevdə nə daşıyırıq',
        items: ['Mənzil və ofis köçürmələri', 'Mağazalardan mebel və texnika', 'Tikinti materialları', 'Anbar və mağazalara mallar', 'Köhnə mebelin aparılması', 'Avadanlıq'],
      },
      sections: [
        {
          title: 'Necə qənaət etmək olar',
          items: [
            'Əvvəlcədən bron edin, xüsusən ayın sonuna və həftəsonlarına',
            'Lazım olandan böyük ban üçün ödəməmək üçün dəqiq ölçüləri və çəkini deyin',
            'Avtomobil gələnə qədər hər şeyi hazırlayın: gözləmə də ödənişlidir',
            'Texnika və santexnikanın zavod qablaşdırmasını saxlayın',
          ],
        },
      ],
      prices: {
        title: 'Kiyevdə qiymətlər',
        rows: [
          { label: 'Şəhərdə furqon', value: '8 $/saat-dan', note: 'ən azı 2 saat' },
          { label: 'Şəhərdə 3–5 t yük maşını', value: '13 $/saat-dan', note: 'ən azı 2 saat' },
          { label: 'Şəhərdən kənar', value: '0,40 $/km-dən' },
          { label: 'Yükləyici', value: '6 $/saat-dan' },
          { label: 'Kiyevdən Ukrayna üzrə', value: '0,80 $/km-dən' },
        ],
        note: 'Tariflər təxminidir. Dəqiq qiyməti menecer sorğudan sonra deyəcək.',
      },
      vehicles: ['bus', 't5', 'manipulator'],
      faq: [
        {
          q: 'Şəhər daxilində iş necə hesablanır?',
          a: 'Saatla: ən azı 2 saat avtomobil işi, sonra faktiki vaxt. Avtomobil şəhərdən kənara çıxırsa, kilometr tarifi əlavə olunur.',
        },
        {
          q: 'Bu günə avtomobil sifariş etmək olar?',
          a: 'Boş avtomobil varsa, çox vaxt bəli. Lazımi vaxtda dəqiq almaq üçün əvvəlcədən bron edin.',
        },
        {
          q: 'Kiyev vilayətinə xidmət göstərirsiniz?',
          a: 'Bəli: Brovarı, Borispol, İrpin, Buça, Vişnevoye, Obuxov, Bila Tserkva və digər şəhərlər.',
        },
      ],
    },
    {
      slug: 'refrigerator',
      group: 'ukraine',
      meta: {
        title: 'Ukrayna daxilində və Avropaya refrijeratorla daşıma',
        description:
          'Ərzaq və temperatura həssas yüklər üçün 1,5-dən 22 t-a qədər refrijeratorlar. −20-dən +20 °C-yə qədər. Ukrayna daxilində 1,80 $/km-dən.',
      },
      card: { icon: 'reefer', title: 'Refrijerator', text: 'Ərzaq və temperatur yükləri', price: '1,80 $/km-dən' },
      h1: 'Refrijeratorla daşıma',
      lead: 'Sabit temperatur tələb edən ərzaq, dərman, gül və digər yükləri daşıyırıq: Ukrayna daxilində və Avropa ölkələrinə.',
      bullets: ['1,5-dən 22 t-a qədər', '−20-dən +20 °C-yə qədər', 'Yükləmədən əvvəl soyudulur'],
      priceFrom: '1,80 $/km-dən',
      cargo: {
        title: 'Nə daşıyırıq',
        items: ['Ət və balıq', 'Süd məhsulları', 'Meyvə və tərəvəz', 'Dondurulmuş məhsullar', 'Qənnadı məmulatları', 'Dərmanlar', 'Güllər və bitkilər', 'İçkilər'],
      },
      sections: [
        {
          title: 'Temperaturu necə saxlayırıq',
          items: [
            'Temperaturu yükləmədən əvvəl razılaşdırır və daşıma sifarişinə yazırıq',
            'Avtomobil lazımi temperatura qədər soyudulmuş halda gəlir',
            'Temperatur boşaltmaya qədər bütün yol boyu saxlanılır',
          ],
        },
        {
          title: 'İzotermik, yoxsa refrijerator',
          text: 'İzotermik ban temperaturu yalnız saxlayır, ona görə qısa reyslər və ciddi tələbləri olmayan yüklər üçün uyğundur. Refrijeratorda soyutma qurğusu var və uzun marşrutlarda belə təyin olunmuş temperaturu saxlayır.',
        },
      ],
      prices: {
        title: 'Refrijerator qiymətləri',
        rows: [
          { label: '5 t-a qədər refrijerator', value: '1,35 $/km-dən' },
          { label: 'Refrijerator 22 t', value: '1,80 $/km-dən' },
        ],
        note: 'Tariflər təxminidir və temperaturdan və marşrutdan asılıdır.',
      },
      vehicles: ['reefer', 't5'],
      faq: [
        {
          q: 'Müxtəlif məhsulları birlikdə daşımaq olar?',
          a: 'Yalnız onlara eyni temperatur lazımdırsa və bir-birinə qoxu keçirmirsə. Sorğuda yükün nə olduğunu qeyd edin.',
        },
        {
          q: 'Ərzaq üçün sənədlər lazımdırmı?',
          a: 'Bəli, ərzaq yükü üçün göndərənin müşayiətedici sənədləri lazımdır. Beynəlxalq reyslər üçün daha çox lazımdır, menecer nə lazım olduğunu deyəcək.',
        },
      ],
    },
    {
      slug: 'bulk',
      group: 'ukraine',
      meta: {
        title: 'Özüboşaldan və taxıldaşıyanla səpələnən yüklərin daşınması',
        description:
          'Qum, çınqıl, torpaq, taxıl, gübrələr: bütün Ukrayna üzrə 20–60 m³ özüboşaldanlar və taxıldaşıyanlar. Tariflər 2,20 $/km-dən, tam yüklər.',
      },
      card: { icon: 'bulk', title: 'Səpələnən yüklər', text: 'Özüboşaldanlar və taxıldaşıyanlar 20–60 m³', price: '2,20 $/km-dən' },
      h1: 'Səpələnən yüklərin daşınması',
      lead: 'Səpələnən tikinti materialları, taxıl və gübrələr üçün özüboşaldanlar və taxıldaşıyanlar. Obyektə, elevatora və ya anbara qədər tam yüklər.',
      bullets: ['20–60 m³ ban', 'Özüboşaldanlar və taxıldaşıyanlar', 'Bütün Ukrayna üzrə'],
      priceFrom: '2,20 $/km-dən',
      cargo: {
        title: 'Nə daşıyırıq',
        items: ['Qum, qırmadaş, siftə, çınqıl', 'Torpaq və qara torpaq', 'Keramzit', 'Buğda, qarğıdalı, arpa', 'Günəbaxan, raps, soya', 'Mineral gübrələr', 'Sement, duz', 'Torf, kömür'],
      },
      sections: [
        {
          title: 'Nəqliyyat',
          items: ['Özüboşaldan: tikinti materialları və torpaq üçün', 'Taxıldaşıyan: taxıl, yağlı bitkilər və gübrələr üçün', 'Özüboşaldan yarımqoşqu: böyük həcmlər üçün'],
        },
      ],
      prices: {
        title: 'Qiymətlər',
        rows: [{ label: 'Özüboşaldan / taxıldaşıyan', value: '2,20 $/km-dən' }],
        note: 'Qiymət həcmdən, məsafədən və reys sayından asılıdır.',
      },
      vehicles: ['tipper'],
      faq: [
        {
          q: 'Eyni anda bir neçə avtomobil sifariş etmək olar?',
          a: 'Bəli, böyük həcmlər üçün bir yükləmə nöqtəsinə bir neçə avtomobil göndəririk. Sorğuda həcmi qeyd edin.',
        },
      ],
    },
    {
      slug: 'liquid',
      group: 'ukraine',
      meta: {
        title: 'Avtosisternlə maye yüklərin daşınması',
        description:
          'Qida və texniki mayelər, yağ, su, yanacaq: Ukrayna daxilində və Avropaya 20–40 m³ sisternlər. Yükünüzə uyğun sistern.',
      },
      card: { icon: 'liquid', title: 'Maye yüklər', text: 'Sisternlər 20–40 m³', price: '2,20 $/km-dən' },
      h1: 'Maye yüklərin daşınması',
      lead: 'Sisterni mayenin növünə, xüsusiyyətlərinə və həcminə görə seçirik: qida, kimyəvi və ya yanacaq. Ukrayna daxilində və Aİ-yə tam yüklər.',
      bullets: ['20–40 m³ sisternlər', 'Qida, kimyəvi, yanacaq', 'Ukrayna daxilində və Avropaya'],
      priceFrom: '2,20 $/km-dən',
      cargo: {
        title: 'Nə daşıyırıq',
        items: ['Bitki yağı', 'Süd və süd xammalı', 'Melassa', 'İçməli və texniki su', 'Texniki mayelər', 'Maye gübrələr', 'Yanacaq və neft məhsulları', 'Bitum'],
      },
      sections: [
        {
          title: 'Sistern növləri',
          items: ['Qida: paslanmayan polad, ərzaq üçün', 'Kimyəvi: texniki mayelər və gübrələr üçün', 'Yanacaq: neft məhsulları üçün', 'Bitumdaşıyanlar: qızdırıcılı'],
        },
      ],
      prices: {
        title: 'Qiymətlər',
        rows: [{ label: 'Avtosistern', value: '2,20 $/km-dən' }],
        note: 'Qiymət sistern növündən, həcmdən və marşrutdan asılıdır.',
      },
      vehicles: ['tanker'],
      faq: [
        {
          q: 'Sisterni yumaq lazımdırmı?',
          a: 'Qida yükü üçün sistern təmiz və məhsula hazırlanmış olmalıdır. Yuma tələblərini əvvəlcədən razılaşdırırıq.',
        },
      ],
    },

    // ——— Beynəlxalq ———
    {
      slug: 'europe',
      group: 'international',
      meta: {
        title: 'Ukrayna ilə Avropa arasında yükdaşıma',
        description:
          'Ukrayna ilə Polşa, Almaniya, Çexiya, Sloveniya və digər Aİ ölkələri arasında yüklər. Furqon 1,30 $/km-dən, fura 1,65 $/km-dən, istənilən çəkidə qrup yüklər.',
      },
      card: { icon: 'europe', title: 'Avropa', text: 'Ukrayna ↔ Aİ və Avropa daxili reyslər', price: '1,30 $/km-dən' },
      h1: 'Yükdaşıma Ukrayna – Avropa',
      lead: 'Ukraynadan Aİ ölkələrinə və geri, həmçinin Avropa ölkələri arasında yük daşıyırıq. Ayrıca avtomobillə və ya istənilən çəkidə qrup yük kimi.',
      bullets: ['Furqon, fura, tral, avtovoz', 'İstənilən çəkidə qrup yüklər', 'CMR və gömrük rəsmiləşdirməsi'],
      priceFrom: '1,30 $/km-dən',
      intro: {
        title: 'Ukrayna ilə Aİ arasında daşımalar',
        paragraphs: [
          'Kommersiya yüklərini, şəxsi əşyaları, texnikanı və avtomobilləri Ukraynadan Avropa ölkələrinə və geri daşıyırıq. Tarix vacibdirsə ayrıca avtomobil, partiya kiçikdirsə və qənaət etmək istəyirsinizsə qrup yük uyğundur.',
          'Sərhəddəki sənədləri və broker vasitəsilə gömrük rəsmiləşdirməsini öz üzərimizə götürürük. Siz yükü yükləmə nöqtəsində təhvil verirsiniz, alıcı isə onu öz qapısında alır.',
        ],
      },
      cargo: {
        title: 'Nə daşıyırıq',
        items: ['Kommersiya yükləri', 'Paletlər və qrup yüklər', 'Avadanlıq və texnika', 'Köçmə zamanı şəxsi əşyalar', 'Avtomobillər', 'Qabaritdən kənar yüklər'],
      },
      sections: [
        {
          title: 'Ölkələr',
          text: 'Polşa, Almaniya, Çexiya, Slovakiya, Macarıstan, Avstriya, Sloveniya, Xorvatiya, İtaliya, Fransa, İspaniya, Niderland, Belçika, Litva, Latviya, Estoniya, Rumıniya, Bolqarıstan və digərləri.',
        },
        {
          title: 'Qapıdan qapıya',
          items: ['Yükünüzə uyğun avtomobil', 'Ünvanınızda yükləmə', 'CMR və müşayiətedici sənədlər', 'Broker vasitəsilə gömrük rəsmiləşdirməsi', 'Alıcının qapısına qədər çatdırılma'],
        },
      ],
      prices: {
        title: 'Təxmini qiymətlər',
        rows: [
          { label: '2 t-a qədər furqon', value: '1,30 $/km-dən' },
          { label: 'Fura 22 t', value: '1,65 $/km-dən' },
          { label: '300 kq-a qədər palet (qrup yük)', value: '0,45 $/km-dən' },
          { label: 'Ukrayna – Polşa, fura', value: '1 090 $-dan' },
          { label: 'Ukrayna – Almaniya, fura', value: '2 170 $-dan' },
        ],
        note: 'Qiymətlər təxminidir: həcmdən, marşrutdan, mövsümdən və geri yükdən asılıdır.',
      },
      vehicles: ['bus', 'fura', 'carrier', 'lowbed'],
      faq: [
        {
          q: 'Hansı sənədlər lazımdır?',
          a: 'Kommersiya yükü üçün: invoys, qablaşdırma vərəqi və mal sənədləri, CMR-i özümüz tərtib edirik. Şəxsi əşyalar üçün siyahı daha sadədir, menecer hər şeyi izah edəcək.',
        },
        {
          q: 'Avropaya çatdırılma nə qədər vaxt aparır?',
          a: 'Bu, ölkədən və sərhəddəki növbədən asılıdır. Menecer sizin marşrut üzrə təxmini çatdırılma müddətini deyəcək.',
        },
        {
          q: 'Ukraynadan keçmədən Avropa daxilində daşıyırsınız?',
          a: 'Bəli, Aİ ölkələri arasında daşımalar təşkil edirik.',
        },
      ],
    },
    {
      slug: 'china',
      group: 'international',
      meta: {
        title: 'Çindən Ukraynaya dəniz və hava yolu ilə mal çatdırılması',
        description:
          'Çindən malların qapıdan qapıya çatdırılması: dənizlə 55 gündən, hava ilə 14 gündən. Qrup və tam konteynerlər, gömrük rəsmiləşdirməsi, qapıya qədər çatdırılma.',
      },
      card: { icon: 'china', title: 'Çindən çatdırılma', text: 'Dəniz və hava, qapıdan qapıya', price: 'sorğu ilə' },
      h1: 'Çindən çatdırılma',
      lead: 'Malı Çindəki təchizatçınızdan götürür, Avropa vasitəsilə dəniz və ya hava ilə göndərir, gömrükdən keçirir və anbarınıza çatdırırıq.',
      bullets: ['İstənilən çəki', 'Dənizlə 55 gündən, hava ilə 14 gündən', 'Gömrük rəsmiləşdirməsi və qapıya qədər çatdırılma'],
      priceFrom: 'sorğu ilə',
      intro: {
        title: 'Çindən qapıdan qapıya idxal',
        paragraphs: [
          'Çin marketpleyslər, mağazalar və istehsalçılar üçün malın əsas mənbəyidir. Bütün zənciri təşkil edirik: Çindəki təchizatçı anbarından Ukraynadakı anbarınıza qədər.',
          'Çatdırılma üsulunun seçimi təcililikdən və büdcədən asılıdır. Dəniz daha ucuz, amma yavaş, hava sürətli, amma bahadır. Hər iki variantı hesablayıb malınıza hansının daha uyğun olduğunu deyəcəyik.',
        ],
      },
      cargo: {
        title: 'Çindən nə gətirirlər',
        items: ['Avadanlıq və dəzgahlar', 'Elektronika', 'Tikinti materialları', 'Avtomallar və hissələr', 'Mebel və furnitura', 'Məişət texnikası', 'Marketpleyslər üçün mallar'],
      },
      sections: [
        {
          title: 'Çatdırılma variantları',
          items: [
            'Dəniz: ən ucuz, Avropa limanları (Qdansk, Qdınya, Konstansa) vasitəsilə 55–60 gündən, sonra avtomobillə Ukraynaya',
            'Hava: Kiyevə 14 gündən, təcili və qiymətli yüklər üçün, dənizdən bir neçə dəfə bahalı',
            'Tam konteyner (FCL) 20’ və ya 40’: bütün konteyner üçün ödəyirsiniz',
            'Qrup konteyner (LCL): malınız başqaları ilə birlikdə gedir, öz kubmetrləriniz üçün ödəyirsiniz',
          ],
        },
        {
          title: 'Necə keçir',
          items: [
            'Çəkini, həcmi, mal növünü, invoys dəyərini və istədiyiniz üsulu göndərirsiniz',
            'Marşrutu, müddətləri və qiyməti razılaşdırırıq',
            'Malı təchizatçıdan götürür, yoxlayır və lazım olsa Çindəki anbarda birləşdiririk',
            'Dəniz və ya hava ilə göndəririk',
            'Ukraynada gömrük rəsmiləşdirməsi: bəyannamə, XİF MN kodları, rüsumların ödənilməsi',
            'Anbarınıza və ya ünvanınıza çatdırırıq; tam ödəniş boşaltma başlamazdan əvvəl',
          ],
        },
      ],
      prices: {
        title: 'Qiymət nədən asılıdır',
        rows: [
          { label: 'Çəki və həcm', value: 'kq və ya m³' },
          { label: 'Daşıma üsulu', value: 'dəniz / hava' },
          { label: 'Mal növü və rüsumlar', value: 'XİF MN koduna görə' },
          { label: 'Sığorta və qablaşdırma', value: 'sorğu ilə' },
        ],
        note: 'Malınız üçün marşrutu hesabladıqdan sonra qiyməti təsbit edirik.',
      },
      vehicles: ['fura', 'bus'],
      faq: [
        {
          q: 'Minimal partiya nədir?',
          a: 'İstənilən çəki qrup yük kimi. Böyük partiyalar üçün tam konteyner daha sərfəlidir.',
        },
        {
          q: 'Dəniz, yoxsa hava?',
          a: 'Dəniz planlı alışlar və ağır yüklər üçündür: ucuz, amma 55 gündən. Hava tez lazım olan mallar və ya bahalı və yüngül mallar üçündür.',
        },
        {
          q: 'Gömrük rəsmiləşdirməsinə kömək edirsiniz?',
          a: 'Bəli, gömrük rəsmiləşdirməsini gömrük brokeri aparır: bəyannamə, malların təsnifatı, rüsumların hesablanması və ödənilməsi.',
        },
        {
          q: 'Dəmir yolu ilə daşıyırsınız?',
          a: 'Xeyr, dəmir yolu daşımalarını təklif etmirik. Yalnız dəniz, hava və avtomobil.',
        },
      ],
    },
    {
      slug: 'sea',
      group: 'international',
      meta: {
        title: 'Dəniz konteyner daşımaları: FCL və LCL',
        description:
          '20’ və 40’ konteynerlərdə və qrup yük kimi Avropa limanları vasitəsilə Ukraynaya çatdırılma ilə dəniz daşımaları. Qapıdan qapıya gömrük rəsmiləşdirməsi.',
      },
      card: { icon: 'sea', title: 'Dəniz daşımaları', text: 'FCL konteynerlər və LCL', price: 'm³ üçün' },
      h1: 'Dəniz konteyner daşımaları',
      lead: 'Böyük partiyalar dənizlə konteynerlərdə və ya Avropa limanları vasitəsilə qrup yük kimi, sonra avtomobillə anbarınıza qədər.',
      bullets: ['20’, 40’, 40’ HC konteynerlər', '1 m³-dən qrup yüklər', 'Limandan anbara, qapıdan qapıya'],
      cargo: {
        title: 'Dənizlə nə daşınır',
        items: ['Böyük mal partiyaları', 'Xammal', 'Avadanlıq və dəzgahlar', 'Open Top konteynerlərdə qabaritdən kənar yüklər', 'Refkonteynerlərdə ərzaq'],
      },
      sections: [
        {
          title: 'FCL, yoxsa LCL',
          items: [
            'FCL (tam konteyner): bütün konteyner sizindir, 15–20 m³-dən sərfəlidir',
            'LCL (qrup yük): öz kubmetr və ya tonlarınız üçün ödəyirsiniz, qalan yeri digər müştərilərin yükləri tutur',
          ],
        },
        {
          title: 'Konteyner növləri',
          items: ['20’: ~28 t-a qədər, ~33 m³', '40’: ~27 t-a qədər, ~67 m³', '40’ High Cube: ~76 m³', 'Qabaritdən kənar yüklər üçün Open Top, ərzaq üçün refkonteynerlər'],
        },
      ],
      vehicles: ['fura'],
      faq: [
        {
          q: 'Dəniz daşıması nə qədər vaxt aparır?',
          a: 'Çindən Ukraynaya Avropa limanından çatdırılma daxil olmaqla 55–60 gündən. Dəqiq vaxt yükləmə limanından və gəmi cədvəlindən asılıdır.',
        },
        {
          q: 'Hansı limanlardan istifadə edirsiniz?',
          a: 'Ən çox Qdansk, Qdınya və Konstansa, sonra yük Ukraynaya avtomobillə gedir.',
        },
      ],
    },
    {
      slug: 'air',
      group: 'international',
      meta: {
        title: 'Ukraynaya hava daşımaları',
        description:
          'Avropa habları vasitəsilə hava daşımaları, sonra avtomobillə Ukraynaya çatdırılma. Çindən 14 gündən, təcili və qiymətli yüklər üçün. Qiymət kq üçün.',
      },
      card: { icon: 'air', title: 'Hava daşımaları', text: 'Təcili və qiymətli yüklər', price: 'kq üçün' },
      h1: 'Hava daşımaları',
      lead: 'Mal tez lazım olduqda. Onu Avropa hava limanlarına çatdırır, sonra avtomobillə sərhədə, gömrükdən və qapınıza qədər gətiririk.',
      bullets: ['Çindən 14 gündən', 'Kiloqram üçün qiymət', 'Gömrük rəsmiləşdirməsi'],
      cargo: {
        title: 'Hava ilə nə daşınır',
        items: ['Elektronika', 'Ehtiyat hissələri', 'Mal nümunələri', 'Tibbi mallar', 'Geyim və aksesuarlar', 'Təcili komponentlər'],
      },
      sections: [
        {
          title: 'Havanı nə vaxt seçmək lazımdır',
          text: 'Hava dənizdən bir neçə dəfə bahalıdır, amma xeyli sürətlidir. O, yüngül, qiymətli və təcili yüklər üçün, fasilə biznesə çatdırılmadan baha başa gəldikdə uyğundur.',
        },
        {
          title: 'Çəki necə hesablanır',
          text: 'Qiymət iki çəkidən böyüyünə görə hesablanır: faktiki və ya həcm çəkisi (yükün həcmi kiloqrama çevrilir). Ona görə yüngül, amma böyük qutular daha bahadır.',
        },
      ],
      vehicles: ['bus'],
      faq: [
        {
          q: 'Hava ilə nə göndərmək olmaz?',
          a: 'Təhlükəli yüklər, bəzi batareyalar və mayelər xüsusi qaydalarla daşınır və ya qəbul edilmir. Sorğuda malın nə olduğunu qeyd edin.',
        },
      ],
    },
    {
      slug: 'poland',
      group: 'international',
      meta: {
        title: 'Yükdaşıma Ukrayna – Polşa və Polşa – Ukrayna',
        description:
          'Polşaya və oradan yüklər: Varşava, Vrotslav, Poznan, Qdansk, Lyublin. Fura 1 090 $-dan, furqon 430 $-dan, istənilən çəkidə qrup yüklər.',
      },
      card: { icon: 'flag', title: 'Polşa', text: 'Ən populyar marşrutumuz', price: '430 $-dan' },
      h1: 'Yükdaşıma Ukrayna – Polşa',
      lead: 'Polşaya və oradan hər həftə yük daşıyırıq: furqonla, fura ilə və ya qrup yük kimi. Varşava, Vrotslav, Poznan, Krakov, Qdansk, Lyublin və digər şəhərlər.',
      bullets: ['Furqon 430 $-dan, fura 1 090 $-dan', 'İstənilən çəkidə qrup yüklər', 'CMR və gömrük'],
      priceFrom: '430 $-dan',
      cargo: {
        title: 'Nə daşıyırıq',
        items: ['Paletlərdə mallar', 'Avadanlıq', 'Mebel', 'Tikinti materialları', 'Şəxsi əşyalar', 'Avtomobillər və texnika'],
      },
      sections: [
        {
          title: 'Şəhərlər',
          text: 'Varşava, Krakov, Vrotslav, Poznan, Lodz, Qdansk, Qdınya, Şetsin, Lyublin, Jeşuv, Xelm, Katovitse və Polşada istənilən digər ünvan.',
        },
        {
          title: 'Polşa limanları vasitəsilə',
          text: 'Qdansk və Qdınya Çindən gələn dəniz konteynerləri üçün əsas qapılardır. Konteyneri limanda götürür və yükü avtomobillə Ukraynaya çatdırırıq.',
        },
      ],
      prices: {
        title: 'Təxmini qiymətlər',
        rows: [
          { label: '2 t-a qədər furqon', value: '430 $-dan' },
          { label: 'Fura 22 t', value: '1 090 $-dan' },
          { label: 'Qrup yük', value: 'palet üçün 0,45 $/km-dən' },
        ],
        note: 'Qiymət şəhərdən, həcmdən və geri yükdən asılıdır.',
      },
      vehicles: ['bus', 'fura'],
      faq: [
        {
          q: 'Polşaya çatdırılma nə qədər vaxt aparır?',
          a: 'Bu, şəhərdən və sərhəddəki növbədən asılıdır. Menecer sizin marşrut üzrə təxmini çatdırılma müddətini deyəcək.',
        },
      ],
    },
    {
      slug: 'customs',
      group: 'international',
      meta: { title: 'Polşa sərhədində gömrük rəsmiləşdirməsi və anbar saxlama', description: 'İdxal və ixracın gömrük rəsmiləşdirməsi, T1, EUR.1, TIR, Ukrayna–Polşa sərhədində anbar saxlama və yenidən yükləmə.' },
      card: { icon: 'docs', title: 'Gömrük və anbarlar', text: 'Gömrük rəsmiləşdirməsi, saxlama, yenidən yükləmə', price: 'sorğu ilə' },
      h1: 'Polşa sərhədində gömrük rəsmiləşdirməsi və anbar saxlama',
      lead: 'Polşa sərhədindəki tərəfdaşlarla birlikdə sənədləri rəsmiləşdirir və yükünüzü saxlayırıq ki, o, gecikmədən yoluna davam etsin.',
      bullets: ['İdxal, ixrac, tranzit', 'T1, EUR.1, EX, TIR', 'Saxlama, yenidən yükləmə, konsolidasiya'],
      sections: [
        { title: 'Gömrük rəsmiləşdirməsi', items: ['T1 sənədi: tranzit rəsmiləşdirməsi və müşayiət', 'İdxal: Aİ-yə daxil olan malların gömrük rəsmiləşdirməsi', 'EX sənədi: malların Aİ-dən kənara ixracı', 'EUR.1 mənşə sertifikatı', 'Aİ-yə daxil olmayan ölkələrdən (Çin, ABŞ, Cənubi Koreya və s.) yüklər üçün tranzit bəyannaməsi', 'TIR kitabçası: verilməsi və müşayiət'] },
        { title: 'Anbar və logistika', items: ['Anbarda saxlama', 'Yenidən yükləmə', 'Yüklərin konsolidasiyası və dekonsolidasiyası', 'Nəqliyyat axtarışı', 'Hava və dəniz limanlarından yükün götürülməsi', 'Malların tranzitdə satışı'] },
        { title: 'Sənədlər və məsləhətlər', items: ['Gömrük və nəqliyyat sənədləri üzrə tam dəstək', 'Gömrük prosedurları və beynəlxalq ticarət üzrə məsləhətlər'] },
      ],
      vehicles: ['fura'],
      faq: [
        { q: 'Gömrük rəsmiləşdirməsi neçəyədir?', a: 'Bu, prosedurdan və yükdən asılıdır. Nəyi və hara göndərdiyinizi yazın, hesablayaq.' },
        { q: 'Gömrük və ya saxlamanı daşımasız sifariş etmək olar?', a: 'Bəli, gömrük rəsmiləşdirməsini və ya anbar saxlamanı ayrıca sifariş etmək olar.' },
      ],
    },
    {
      slug: 'asia',
      group: 'international',
      meta: { title: 'Asiyadan Ukraynaya yükdaşıma', description: 'Asiyadan yüklər: Çin, Türkiyə, Hindistan, Vyetnam. Dəniz konteynerləri və hava daşımaları, gömrük rəsmiləşdirməsi ilə.' },
      card: { icon: 'china', title: 'Asiya', text: 'Çin, Türkiyə, Hindistan və s.', price: 'sorğu ilə' },
      h1: 'Asiyadan Ukraynaya yükdaşıma',
      lead: 'Asiya ölkələrindən malları dəniz və ya hava ilə gətiririk: təchizatçıdan götürülməsindən Ukraynadakı anbarınıza qədər.',
      bullets: ['Çin, Türkiyə, Hindistan, Vyetnam', 'Dəniz FCL/LCL və ya hava', 'Broker vasitəsilə gömrük rəsmiləşdirməsi'],
      cargo: { title: 'Nə daşıyırıq', items: ['Kommersiya yükləri', 'Paletlər', 'Avadanlıq', 'Konteynerlər'] },
      sections: [{ title: 'Necə çatdırırıq', text: 'Dənizlə tam və ya qrup konteynerlərdə, təcili yüklər üçün hava ilə, sonra Ukrayna üzrə avtomobillə.' }],
      vehicles: ['fura'],
      faq: [
        { q: 'Asiyadan çatdırılma neçəyədir?', a: 'Hər partiya üçün hesablayırıq: ölkədən, həcmdən, çəkidən və çatdırılma üsulundan asılıdır.' },
        { q: 'Hansı sənədlər lazımdır?', a: 'İnvoys və mal sənədləri; gömrük rəsmiləşdirməsini gömrük brokeri aparır.' },
      ],
    },
    {
      slug: 'usa',
      group: 'international',
      meta: { title: 'Yükdaşıma ABŞ – Ukrayna', description: 'ABŞ-dan Ukraynaya və ABŞ-a yüklər: dəniz konteynerləri və hava daşımaları, gömrük rəsmiləşdirməsi ilə.' },
      card: { icon: 'air', title: 'ABŞ', text: 'Dəniz və hava, hər iki istiqamətdə', price: 'sorğu ilə' },
      h1: 'Yükdaşıma ABŞ – Ukrayna',
      lead: 'ABŞ ilə Ukrayna arasında dəniz və ya hava ilə qapıdan qapıya yük çatdırılmasını təşkil edirik.',
      bullets: ['Dəniz: FCL konteynerlər və LCL qrup yüklər', 'Təcili yüklər üçün hava', 'Broker vasitəsilə gömrük rəsmiləşdirməsi'],
      cargo: { title: 'Nə daşıyırıq', items: ['Kommersiya yükləri', 'Paletlər', 'Avadanlıq', 'Konteynerlər'] },
      sections: [{ title: 'Necə çatdırırıq', text: 'Dənizlə Avropa limanları vasitəsilə və ya hava ilə, sonra avtomobillə ünvanınıza qədər.' }],
      vehicles: ['fura'],
      faq: [
        { q: 'ABŞ-dan çatdırılma neçəyədir?', a: 'Hər partiya üçün hesablayırıq: həcmdən, çəkidən, şəhərdən və çatdırılma üsulundan asılıdır.' },
        { q: 'Hansı sənədlər lazımdır?', a: 'İnvoys və mal sənədləri; gömrük rəsmiləşdirməsini gömrük brokeri aparır.' },
      ],
    },
    {
      slug: 'uae',
      group: 'international',
      meta: { title: 'BƏƏ-dən Ukraynaya və BƏƏ-yə yükdaşıma', description: 'Yüklər BƏƏ – Ukrayna: Dubay, Şarqa, Əbu-Dabi. Cəbəl Əli limanı vasitəsilə FCL və LCL konteynerlərdə dəniz daşımaları, təcili yüklər üçün hava daşımaları, gömrük rəsmiləşdirməsi.' },
      card: { icon: 'sea', title: 'BƏƏ', text: 'Dubay, dəniz və hava', price: 'sorğu ilə' },
      h1: 'Yükdaşıma BƏƏ – Ukrayna',
      lead: 'Malı Dubay, Şarqa və ya Əbu-Dabidəki təchizatçınızdan götürür, dəniz və ya hava ilə göndərir, gömrükdən keçirir və anbarınıza çatdırırıq. Əks istiqamətdə də daşıyırıq — Ukraynadan Əmirliklərə.',
      bullets: ['Dubay, Şarqa, Əbu-Dabi', 'Dəniz FCL/LCL və ya hava', 'Gömrük rəsmiləşdirməsi və qapıya qədər çatdırılma'],
      priceFrom: 'sorğu ilə',
      intro: { title: 'Əmirliklərdən açar təhvil idxal', paragraphs: ['BƏƏ dünyanın ən böyük ticarət mərkəzlərindən biridir. Dubay vasitəsilə Asiya, Yaxın Şərq və Afrikadan mallar keçir, burada minlərlə topdan təchizatçı və azad iqtisadi zonalar var.', 'Bütün zənciri öz üzərimizə götürürük: təchizatçıdan götürmə, dəniz və ya hava daşıması, gömrük rəsmiləşdirməsi və Ukrayna üzrə çatdırılma. Hər iki variantı hesablayıb malınıza hansının uyğun olduğunu deyəcəyik.'] },
      cargo: { title: 'BƏƏ-dən nə gətirirlər', items: ['Elektronika və texnika', 'Avtohissələr və şinlər', 'Avadanlıq', 'Tikinti materialları', 'Marketpleyslər üçün mallar', 'Ərzaq və içkilər', 'Azad zonalardan yüklər'] },
      sections: [
        { title: 'Çatdırılma variantları', items: ['Dəniz — böyük partiyalar üçün əsas variant: Cəbəl Əli limanından (Dubay) Avropa limanları vasitəsilə konteynerlər, sonra avtomobillə Ukraynaya', 'Tam konteyner (FCL) 20’ və ya 40’ — bütün konteyner üçün ödəyirsiniz', 'Qrup yük (LCL) — yalnız öz kubmetrləriniz üçün ödəyirsiniz', 'Hava — Dubay hava limanları vasitəsilə təcili, qiymətli və yüngül yüklər üçün'] },
        { title: 'Çatdırılma necə keçir', items: ['Çəkini, həcmi, mal növünü, invoys dəyərini və təchizatçının ünvanını göndərirsiniz', 'Marşrutu, müddətləri və qiyməti razılaşdırırıq', 'Malı təchizatçıdan və ya azad zonadan götürür və göndərişə hazırlayırıq', 'Dəniz və ya hava ilə göndəririk', 'Ukraynada gömrük brokeri vasitəsilə gömrük rəsmiləşdirməsi: bəyannamə, XİF MN kodları, rüsumlar', 'Anbarınıza və ya ünvanınıza çatdırırıq'] },
      ],
      prices: {
        title: 'Qiymət nədən asılıdır',
        rows: [{ label: 'Çəki və həcm', value: 'kq və ya m³' }, { label: 'Çatdırılma üsulu', value: 'dəniz / hava' }, { label: 'Mal növü və rüsumlar', value: 'XİF MN koduna görə' }, { label: 'Sığorta və qablaşdırma', value: 'sorğu ilə' }],
        note: 'Malınız üçün marşrutu hesabladıqdan sonra qiyməti təsbit edirik.',
      },
      vehicles: ['fura', 'bus'],
      faq: [
        { q: 'BƏƏ-dən çatdırılma neçəyədir?', a: 'Hər partiya üçün hesablayırıq: çəkidən, həcmdən, çatdırılma üsulundan və rüsumlardan asılıdır. Nə göndərdiyinizi yazın, hesablayaq.' },
        { q: 'Dəniz, yoxsa hava?', a: 'Dəniz böyük və ağır partiyalar üçündür: daha ucuz, amma yavaş. Hava mal tez lazım olduqda və ya qiymətli və yüngül olduqda.' },
        { q: 'Gömrük rəsmiləşdirməsinə kömək edirsiniz?', a: 'Bəli, gömrük rəsmiləşdirməsini gömrük brokeri aparır: bəyannamə, malların təsnifatı, rüsumların hesablanması və ödənilməsi.' },
        { q: 'Ukraynadan BƏƏ-yə yük daşıya bilərsiniz?', a: 'Bəli, əks istiqamətdə də çatdırılma təşkil edirik — dəniz və ya hava ilə, ixrac rəsmiyyətləri ilə.' },
        { q: 'Hansı sənədlər lazımdır?', a: 'İnvoys, qablaşdırma vərəqi və mal sənədləri. Digər nəqliyyat və gömrük sənədlərini özümüz hazırlayırıq.' },
      ],
    },
    {
      slug: 'slovenia',
      group: 'international',
      meta: {
        title: 'Yükdaşıma Ukrayna – Sloveniya',
        description:
          'Sloveniyaya və oradan yüklər: Lyublyana, Maribor, Koper. Ayrıca avtomobil, qrup yüklər, Koper limanı vasitəsilə yüklər.',
      },
      card: { icon: 'flag', title: 'Sloveniya', text: 'Lyublyana, Maribor, Koper limanı', price: 'sorğu ilə' },
      h1: 'Yükdaşıma Ukrayna – Sloveniya',
      lead: 'Biz Sloveniyada təmsil olunuruq, ona görə bu marşrutu içəridən bilirik. Ukrayna ilə Sloveniya arasında, həmçinin Sloveniya vasitəsilə Avropanın digər ölkələrinə yük daşıyırıq.',
      bullets: ['Lyublyana, Maribor, Tselye, Koper', 'Ayrıca avtomobil və ya qrup yük', 'Koper limanı vasitəsilə yüklər'],
      cargo: {
        title: 'Nə daşıyırıq',
        items: ['Kommersiya yükləri', 'Paletlər', 'Avadanlıq', 'Köçmə zamanı şəxsi əşyalar', 'Koperdən dəniz konteynerləri'],
      },
      sections: [
        {
          title: 'Koper limanı',
          text: 'Koper Sloveniyanın Adriatikdəki dəniz limanıdır, Asiyadan Mərkəzi Avropaya yüklərin bir hissəsi buradan keçir. Limandan Ukraynaya və ya digər Aİ ölkələrinə çatdırılma təşkil edə bilərik.',
        },
        {
          title: 'Sloveniya vasitəsilə',
          text: 'Sloveniya Avstriya, İtaliya, Xorvatiya və Balkanlara reyslər üçün əlverişli nöqtədir. Ünvanınız üçün marşrutu hesablayacağıq.',
        },
      ],
      vehicles: ['bus', 't5', 't10', 'fura', 'coupler', 'reefer', 'carrier', 'lowbed'],
      faq: [
        {
          q: 'Sloveniyaya daşıma neçəyədir?',
          a: 'Marşrut üzrə hesablayırıq: həcmdən, şəhərdən və formatdan (ayrıca avtomobil və ya qrup yük) asılıdır. Təxmini olaraq Avropa daxilində fura 1,65 $/km təşkil edir.',
        },
      ],
    },
  ],

  pricesPage: {
    meta: {
      title: 'Yükdaşıma qiymətləri: Ukrayna və Avropada km üçün tariflər',
      description:
        'Ukrayna daxilində təxmini yükdaşıma tarifləri: furqon 0,80 $/km-dən, 5 t 1,10 $-dan, 10 t 1,35 $-dan, fura 1,55 $-dan. Avropa, yükləyicilər və köçürmələr üçün tariflər.',
    },
    h1: 'Yükdaşıma qiymətləri',
    lead: 'Büdcəni planlaşdırmaq üçün təxmini tariflər. Dəqiq qiyməti menecer sorğudan sonra deyir və daşıma sifarişinə yazır.',
    ukraineTitle: 'Ukrayna daxilində, ayrıca avtomobil',
    ukraineRows: [
      { label: '2 t-a qədər furqon, 20 m³-ə qədər', value: '0,80 $/km-dən' },
      { label: '5 t-a qədər yük maşını', value: '1,10 $/km-dən' },
      { label: '10 t-a qədər yük maşını', value: '1,35 $/km-dən' },
      { label: '22 t-a qədər fura', value: '1,55 $/km-dən' },
      { label: '120 m³-ə qədər avtoqatar', value: '1,80 $/km-dən' },
      { label: 'Refrijerator 22 t', value: '1,80 $/km-dən' },
      { label: 'Özüboşaldan / taxıldaşıyan', value: '2,20 $/km-dən' },
      { label: 'Avtosistern', value: '2,20 $/km-dən' },
      { label: 'Avtovoz', value: '0,90 $/km-dən' },
      { label: 'Manipulyator', value: '2,20 $/km-dən' },
      { label: 'Tral (qabaritdən kənar)', value: '2,20 $/km-dən' },
      { label: 'Avtokran', value: 'sorğu ilə' },
    ],
    extraTitle: 'Köçürmələr və əlavə xidmətlər',
    extraRows: [
      { label: 'Köçürmə, ayrıca avtomobil 15–20 m³', value: '0,80 $/km-dən' },
      { label: 'Ukrayna daxilində qrup yük', value: '0,35 $/km-dən' },
      { label: 'Yükləyici', value: '6 $/saat-dan', note: 'ən azı 2 saat' },
    ],
    europeTitle: 'Avropa',
    europeRows: [
      { label: '2 t-a qədər furqon', value: '1,30 $/km-dən' },
      { label: 'Fura 22 t', value: '1,65 $/km-dən' },
      { label: '300 kq-a qədər palet (qrup yük)', value: '0,45 $/km-dən' },
      { label: 'Ukrayna – Polşa, fura', value: '1 090 $-dan' },
      { label: 'Ukrayna – Almaniya, fura', value: '2 170 $-dan' },
    ],
    note: 'Qiymətlər təxminidir və dəyişə bilər. Yekun məbləğ yükdən, marşrutdan və tarixdən asılıdır.',
    factorsTitle: 'Qiymətə nə təsir edir',
    factors: [
      'Məsafə və avtomobil növü',
      'Yükün çəkisi, həcmi və xüsusiyyətləri',
      'Yükləmə və boşaltma nöqtələrinin sayı',
      'Yükləyicilər, hidrobort, gözləmə vaxtı',
      'Regionda boş avtomobil və geri yüklər',
      'Təcililik',
    ],
    faq: [
      {
        q: 'Niyə qiymətlər «-dən» kimi göstərilib?',
        a: '«-dən» tarifi populyar marşrutda ayrıca avtomobilin minimal tarifidir. Geri yükü olmayan, bir neçə dayanacaqlı və ya yükləyicili marşrut daha baha olacaq.',
      },
      {
        q: 'Razılaşmadan sonra qiymət dəyişə bilərmi?',
        a: 'Xeyr, yükün məlumatları və marşrut dəyişməzsə: qiyməti daşıma sifarişində təsbit edirik.',
      },
    ],
  },

  contactsPage: {
    meta: {
      title: 'Əlaqə: telefon, Viber, Telegram, WhatsApp',
      description: 'GR Logistics telefonu, Viber, Telegram, WhatsApp və e-poçtu. Kiyev, Ukrayna və Sloveniya.',
    },
    h1: 'Əlaqə',
    lead: 'Zəng edin və ya rahat messencerdə yazın. Hesablama üçün marşrutu, yükün çəkisini və həcmini deyin.',
    aboutTitle: 'Haqqımızda',
    about: [
      'GR Logistics Ukrayna daxilində və xaricə yükdaşıma təşkil edir: avtomobil, dəniz və hava ilə. Avtomobili yükə uyğun seçirik: furqondan furaya, trala, avtovoza və ya manipulyatora qədər. Həmçinin Ukrayna və Avropada gömrük rəsmiləşdirməsi ilə məşğul oluruq.',
      'Biz Ukrayna, Polşa və Sloveniyada təmsil olunuruq. Həm biznes, həm də fərdi müştərilərlə işləyirik.',
    ],
    hours: 'Saytdan gələn sorğular bizə Telegram vasitəsilə dərhal çatır',
  },

  thanksPage: {
    meta: { title: 'Sorğunuz üçün təşəkkür edirik', description: 'Sorğu qəbul edildi.' },
    h1: 'Təşəkkürlər, sorğunuzu aldıq',
    lead: 'Logistika meneceri zəng edəcək, detalları dəqiqləşdirəcək və qiyməti deyəcək. Təcilidirsə, zəng edin və ya yazın.',
    next: 'Bundan sonra nə olacaq',
  },
}
