// Версия сайта: Türkçe. Та же структура и факты, что в ua.ts, цены в USD те же, что в en.ts.
// Перевод сделан Claude, носитель языка его пока не читал. Ставки ориентировочные, Александр их поправит.
import type { LangContent } from './types'

export const tr: LangContent = {
  ui: {
    skip: 'Teklif formuna geç',
    menu: 'Menü',
    nav: { services: 'Hizmetler', ukraine: 'Ukrayna içi', international: 'Uluslararası', prices: 'Fiyatlar', contacts: 'İletişim' },
    menuGroups: { special: 'Özel araçlar', cargo: 'Yük ve işler', europe: 'Avrupa', overseas: 'Asya ve ABD' },
    cta: 'Fiyat al',
    ctaShort: 'Teklif',
    call: 'Ara',
    write: 'Yazın',
    breadcrumbHome: 'Ana sayfa',
    city: 'Kiev',
    location: 'Ukrayna · Polonya · Slovenya',
    from: 'en az',
    more: 'Devamı',
    allServices: 'Tüm hizmetler',
    perKm: '$/km',
    orderVehicle: 'Talep gönder',
    footerAbout:
      'Ukrayna içinde ve yurt dışına yük taşımacılığı: panelvandan tıra, gabari dışı yükler, oto taşıyıcılar, vinçler. Asya ve ABD\'den deniz ve hava taşımacılığı.',
    footerNote: 'Sitedeki fiyatlar bilgi amaçlıdır. Kesin fiyatı lojistik uzmanımız talebinizden sonra bildirir ve taşıma siparişine yazar.',
    rights: 'Tüm hakları saklıdır.',
    notFound: {
      title: 'Sayfa bulunamadı',
      text: 'Sayfa taşınmış olabilir. Ana sayfadan başlayın veya hemen taşıma talebi gönderin.',
    },
    routesHead: { route: 'Güzergâh', km: 'Mesafe', bus: 'Panelvan 2 t\'a kadar', fura: 'Tır 22 t' },
    langSwitch: 'Site dili',
    langNote: 'Yöneticilerimiz İngilizce, İspanyolca, Ukraynaca ve Rusça konuşmaktadır.',
    prev: 'Geri',
    next: 'İleri',
    theme: 'Koyu tema',
    units: { km: 'km', uah: '$' },
  },

  blocks: {
    truck: 'Tırı hareket ettir',
    trustStrip: [
      { title: 'Panelvandan lowbed\'e', text: 'Ağırlık ve hacme göre araç' },
      { title: 'Ukrayna, Avrupa, Asya, ABD', text: 'Kara, deniz, hava' },
      { title: 'Fiyat siparişte yazılı', text: 'Yüklemeden önce kararlaştırılır' },
      { title: 'Tek lojistik uzmanı', text: 'Talepten boşaltmaya kadar' },
    ],
    transport: {
      eyebrow: 'Araçlar',
      title: 'Yükünüze uygun araç',
      sub: 'Kasaların tipik ölçüleri. Her sipariş için gereken taşıma kapasitesine, hacme ve yükleme şekline uygun aracı seçeriz.',
    },
    steps: {
      eyebrow: 'Nasıl çalışıyoruz',
      title: 'Teslimata dört adım',
      sub: 'İlk aramadan boşaltmaya kadar taşımanızı tek bir lojistik uzmanı yürütür.',
      items: [
        { title: 'Talep', text: 'Formu doldurun, arayın veya yazın: nereden, nereye ve ne taşıyoruz.' },
        { title: 'Teklif ve sipariş', text: 'Lojistik uzmanı aracı ve güzergâhı seçer, fiyatı bildirir. Koşulları taşıma siparişine yazarız.' },
        { title: 'Yükleme', text: 'Araç kararlaştırılan saatte yüklemeye gelir. Sürücü yükün güvenli şekilde sabitlenmesini sağlar.' },
        { title: 'Teslimat', text: 'Yükün nerede olduğunu size düzenli olarak bildiririz. Mücbir sebepleri ve her türlü sorunu hızla çözmek için her zaman ulaşılabiliriz.' },
      ],
      note: 'Ödemenin tamamı boşaltma başlamadan önce yapılır. Yönetici, aracı ayırtmak için ön ödeme isteyebilir.',
    },
    why: {
      eyebrow: 'Neden biz',
      title: 'Yükünüz kontrol altında',
      sub: 'Boş vaat yok: taşımanın sorunsuz geçmesi için gerçekten yaptıklarımız bunlar.',
      items: [
        { icon: 'check', title: 'Her sorunu çözeriz', text: 'Deneyimimiz sayesinde yolda çıkan sorunların çoğunu çözeriz: belgeler, izinler, sınırda ve gümrükte beklemeler.' },
        { icon: 'contract', title: 'Fiyat yolda değişmez', text: 'Güzergâh, süreler ve fiyat daha yüklemeden önce siparişe yazılır.' },
        { icon: 'chat', title: 'Lojistik uzmanına her zaman ulaşılır', text: 'Telefon, Viber, Telegram, WhatsApp. Aracın nerede olduğunu ve ne zaman varacağını söyleriz.' },
        { icon: 'clock', title: 'Hemen araç', text: 'Parsiyel siparişlerin %95\'inde araç 2 saat içinde yükleme yerindedir. Lojistik uzmanını istediğiniz zaman arayabilirsiniz: gece gündüz çalışıyoruz.' },
        { icon: 'shield', title: 'Yük sigortası', text: 'Yükü güvenilir ortaklarımız aracılığıyla hasara karşı 1.000.000 €\'ya kadar teminatla sigortalarız.' },
        { icon: 'docs', title: 'Uluslararası taşıma belgeleri', text: 'Uluslararası güzergâhlarda CMR, eşlik eden belgeler ve gümrük müşaviri aracılığıyla gümrükleme.' },
      ],
    },
    routes: {
      eyebrow: 'Yaklaşık fiyatlar',
      title: 'Kiev\'den popüler güzergâhlar',
      sub: 'Hesap, komple aracın en düşük tarifesine göredir. Parsiyel daha ucuza gelir.',
      note: 'En düşük tarifeye göre yaklaşık hesaptır. Fiyatı ağırlık, hacim, yükleme ve güzergâhın yoğunluğu etkiler. Kesin tutarı lojistik uzmanı bildirir.',
      list: [
        { from: 'Kiev', to: 'Lviv', km: 540 },
        { from: 'Kiev', to: 'Odesa', km: 475 },
        { from: 'Kiev', to: 'Dnipro', km: 480 },
        { from: 'Kiev', to: 'Harkiv', km: 480 },
        { from: 'Kiev', to: 'Vinnıtsya', km: 270 },
        { from: 'Kiev', to: 'Rivne', km: 330 },
        { from: 'Kiev', to: 'Çernivtsi', km: 530 },
        { from: 'Kiev', to: 'Ujhorod', km: 790 },
      ],
    },
    faq: { eyebrow: 'Sorular', title: 'Sık sorulan sorular' },
    clients: {
      eyebrow: 'Kimler için taşıyoruz',
      title: 'Yüklerini bize emanet ediyorlar',
      sub: 'Büyük şirketler, küçük işletmeler ve bireysel müşteriler için taşıyoruz. Her yüke uygun aracı ve en iyi güzergâhı buluruz.',
      logosTitle: 'Müşterilerimiz arasında',
      items: [
        { icon: 'business', title: 'Küçük ve orta ölçekli işletmeler', text: 'Düzenli sevkiyatlar, paletli mal, Ukrayna genelinde müşterilere dağıtım.' },
        { icon: 'store', title: 'Şahıs işletmeleri ve internet mağazaları', text: 'Asya, ABD ve Avrupa\'dan gönderiler, depoya veya doğrudan alıcıya teslimat.' },
        { icon: 'factory', title: 'Üreticiler', text: 'Fabrikaya hammadde, distribütöre hazır ürün, ekipman.' },
        { icon: 'build', title: 'İnşaat şirketleri', text: 'İnşaat malzemesi, lowbed ile iş makineleri, şantiyeye hiyaplı kamyon ve mobil vinç.' },
        { icon: 'agro', title: 'Tarım', text: 'Tarım makineleri, tahıl, gübre, damperli araçlarla dökme yük.' },
        { icon: 'home', title: 'Bireysel müşteriler', text: 'Taşınma, mobilya ve ev aletleri, Avrupa\'dan otomobiller.' },
      ],
    },
    cta: {
      title: 'Yükünüzün taşıma fiyatını hesaplayalım',
      text: 'Telefonunuzu ve güzergâhı bırakın. Lojistik uzmanı sizi arar, aracı seçer ve fiyatı bildirir.',
      button: 'Fiyat al',
      or: 'veya bize yazın',
      orMobile: 'Bize şuradan yazın',
    },
    related: 'Diğer hizmetler',
    cargoTitle: 'Neler taşıyoruz',
    pricesTitle: 'Fiyatlar',
  },

  home: {
    meta: {
      title: 'Türkiye – Ukrayna ve Avrupa yük taşımacılığı | GR Logistics',
      description:
        'Türkiye, Avrupa ve Ukrayna arasında ve Ukrayna içinde yük taşımacılığı: panelvan, tır, gabari dışı yük, oto taşıyıcı. Deniz ve hava taşımacılığı.',
    },
    eyebrow: 'Kara · Hava · Deniz',
    h1: 'Yük taşımacılığı',
    h1Accent: 'Ukrayna içinde ve yurt dışına',
    lead: 'Yükünüze uygun aracı bulur ve 2 saat içinde yükleme yerine göndeririz, nerede olursa olsun. Ukrayna ve Avrupa genelinde taşır, Asya ve ABD\'den deniz ve hava yoluyla getirir, gümrüklemeyi hallederiz.',
    bullets: ['Avrupa\'da panelvan 1,30 $/km\'den, tır 1,65 $/km\'den başlar', 'Komple araç veya sizin yönünüze parsiyel', 'Lojistik uzmanına 24 saat ulaşabilirsiniz', 'Koşullar siparişte yazılı'],
    faq: [
      {
        q: 'Taşıma fiyatını nasıl öğrenirim?',
        a: 'Formu doldurun veya arayın. Lojistik uzmanı güzergâhı, ağırlığı ve hacmi kontrol eder, aracı seçer ve fiyatı bildirir. Onayınızdan sonra taşıma siparişini imzalar, aracı istediğiniz tarihe ayırırız.',
      },
      {
        q: 'Fiyat nelerden oluşur?',
        a: 'Temel olan mesafe ve araç tipidir. Ağırlık ve hacim, yükün özellikleri (kırılgan, gabari dışı), yükleme noktalarının sayısı, hamallar ve güzergâhın yoğunluğu da etkiler: dönüş yükü olmayan sefer daha pahalıdır.',
      },
      {
        q: 'Daha ucuza nasıl taşıtabilirim?',
        a: 'Yük aracın yalnızca bir kısmını kaplıyorsa parsiyel daha uygundur: sadece kendi yeriniz için ödersiniz. Buna karşılık ana seferin tarihine uymanız gerekir.',
      },
      {
        q: 'Yolda yükten kim sorumlu?',
        a: 'Siparişe göre yükten taşıyıcı sorumludur. Sürücü yüklemede yükün durumunu ve sabitlenmesini kontrol eder. Uluslararası seferlerde CMR sigortası geçerlidir, genişletilmiş sigorta istek üzerine yapılır.',
      },
      {
        q: 'Ödeme nasıl yapılır?',
        a: 'Ödeme şeklini taşıma siparişinde belirtiriz. Ödemenin tamamı boşaltma başlamadan önce yapılır. Yönetici, aracı ayırtmak için ön ödeme isteyebilir.',
      },
      {
        q: 'Hamal da isteyebilir miyim?',
        a: 'Evet. Yükleme ve boşaltma için ekip sağlarız, taşınmalarda mobilya sökümü ve paketleme de yaparız.',
      },
      {
        q: 'Yükle birlikte gidebilir miyim?',
        a: 'Evet, panelvanlarda ve kamyonlarda genellikle yolcu yeri olur. Uygun aracı seçebilmemiz için talepte belirtin.',
      },
      {
        q: 'Ukrayna dışına da taşıyor musunuz?',
        a: 'Evet. Ukrayna\'dan Avrupa ülkelerine ve geri, Avrupa içinde taşıyoruz; Asya ve ABD\'den deniz ve hava yoluyla yük getiriyoruz.',
      },
    ],
  },

  vehicles: [
    {
      id: 'bus',
      name: 'Panelvan',
      use: 'Taşınma, mobilya, ev aletleri, küçük partiler',
      specs: [
        { label: 'Taşıma kapasitesi', value: '1–2 t' },
        { label: 'Hacim', value: 'en fazla 20 m³' },
        { label: 'Yük alanı, U×G×Y', value: 'en fazla 4,8×2,2×2,2 m' },
        { label: 'Palet', value: 'en fazla 8–10' },
      ],
      price: '0,80 $/km’den',
    },
    {
      id: 't5',
      name: 'Kamyon 5 t',
      use: 'Ticari yük, palet, ofis taşıma',
      specs: [
        { label: 'Taşıma kapasitesi', value: 'en fazla 5 t' },
        { label: 'Hacim', value: 'en fazla 36–45 m³' },
        { label: 'Yük alanı, U×G×Y', value: 'en fazla 7,2×2,45×2,5 m' },
        { label: 'Palet', value: 'en fazla 15–18' },
      ],
      price: '1,10 $/km’den',
    },
    {
      id: 't10',
      name: 'Kamyon 10 t',
      use: 'İnşaat malzemesi, ekipman, daha büyük partiler',
      specs: [
        { label: 'Taşıma kapasitesi', value: 'en fazla 10 t' },
        { label: 'Hacim', value: 'en fazla 50 m³' },
        { label: 'Yük alanı, U×G×Y', value: 'en fazla 9×2,45×2,7 m' },
        { label: 'Palet', value: 'en fazla 22' },
      ],
      price: '1,35 $/km’den',
    },
    {
      id: 'fura',
      name: 'Tır (tenteli)',
      use: 'Ukrayna içinde ve Avrupa\'ya komple yükler',
      specs: [
        { label: 'Taşıma kapasitesi', value: 'en fazla 22 t' },
        { label: 'Hacim', value: '86–92 m³' },
        { label: 'Yük alanı, U×G×Y', value: '13,6×2,45×2,7 m' },
        { label: 'Palet', value: 'en fazla 33–34' },
      ],
      price: '1,55 $/km’den',
    },
    {
      id: 'coupler',
      name: 'Römorklu kamyon (tandem)',
      use: 'Metreküpün önemli olduğu hafif ve hacimli yük',
      specs: [
        { label: 'Taşıma kapasitesi', value: 'en fazla 22 t' },
        { label: 'Hacim', value: '110–120 m³' },
        { label: 'Yük alanı', value: '2 × 7,7 m' },
        { label: 'Palet', value: 'en fazla 36–38' },
      ],
      price: '1,80 $/km’den',
    },
    {
      id: 'carrier',
      name: 'Oto taşıyıcı',
      use: 'Yeni ve ikinci el araçlar, tek seferde birden fazla araç',
      specs: [
        { label: 'Kapasite', value: '8 otomobile kadar' },
        { label: 'Seçenekler', value: 'çekici, açık, kapalı' },
        { label: 'Ayrıca', value: 'motosikletler, kazalı araçlar' },
      ],
      price: '0,90 $/km’den',
    },
    {
      id: 'lowbed',
      name: 'Lowbed',
      use: 'İş ve tarım makineleri, gabari dışı yük',
      specs: [
        { label: 'Taşıma kapasitesi', value: 'en fazla 400 t' },
        { label: 'Platform', value: 'alçak, uzayabilir' },
        { label: 'İzinler', value: 'güzergâh için alırız' },
      ],
      price: '2,20 $/km’den',
    },
    {
      id: 'manipulator',
      name: 'Hiyaplı kamyon',
      use: 'Ayrı vinç olmadan yükleme: bloklar, büfeler, ekipman',
      specs: [
        { label: 'Platform', value: '6–8 m' },
        { label: 'Vinç', value: '3 ila 7 t' },
        { label: 'Taşıma', value: 'en fazla 10 t' },
      ],
      price: '2,20 $/km’den',
    },
    {
      id: 'reefer',
      name: 'Frigorifik araç',
      use: 'Doğru sıcaklıkta gıda, ilaç, çiçek',
      specs: [
        { label: 'Taşıma kapasitesi', value: '1,5 ila 22 t' },
        { label: 'Sıcaklık', value: '−20 ile +20 °C arası' },
        { label: 'Palet', value: 'en fazla 33' },
      ],
      price: '1,80 $/km’den',
    },
    {
      id: 'tipper',
      name: 'Damperli kamyon / tahıl aracı',
      use: 'Kum, mıcır, toprak, tahıl, gübre',
      specs: [
        { label: 'Hacim', value: '20–60 m³' },
        { label: 'Taşıma kapasitesi', value: 'en fazla 25–40 t' },
        { label: 'Boşaltma', value: 'damperle' },
      ],
      price: '2,20 $/km’den',
    },
    {
      id: 'tanker',
      name: 'Tanker',
      use: 'Gıda ve teknik sıvılar, yağ, akaryakıt',
      specs: [
        { label: 'Hacim', value: '20–40 m³' },
        { label: 'Tipler', value: 'gıda, kimyasal, akaryakıt' },
      ],
      price: '2,20 $/km’den',
    },
    {
      id: 'crane',
      name: 'Mobil vinç',
      use: 'Ağır yüklerin yerinde kaldırılması ve montajı',
      specs: [
        { label: 'Vinç kapasitesi', value: '25–50 t' },
        { label: 'Hesaplama', value: 'saatlik, asgari süreyle' },
      ],
      price: 'talep üzerine',
    },
  ],

  hubs: [
    {
      slug: 'ukraine',
      meta: {
        title: 'Ukrayna içi yük taşımacılığı',
        description:
          'Ukrayna\'da şehirler arası taşıma: 2 t\'a kadar panelvan, 5–10 t kamyon, 22 t tır, gabari dışı yük. 0,80 $/km\'den başlar, komple veya parsiyel.',
      },
      h1: 'Ukrayna içi yük taşımacılığı',
      lead: 'Ukrayna\'nın tüm şehir ve köyleri arasında taşıyoruz: birkaç kolilik parsiyelden dolu tıra veya lowbed üzerinde gabari dışı yüke kadar.',
      bullets: ['Panelvan, 5–10 t kamyon, 22 t tır', 'Komple araç veya parsiyel', 'İhtiyaca göre hamal'],
      sections: [
        {
          title: 'Neler yapıyoruz',
          items: [
            'Şehirler arası taşıma: Kiev, Lviv, Odesa, Dnipro, Harkiv, Vinnıtsya, Ujhorod ve diğer tüm yerler',
            'Anahtar teslim ev ve ofis taşıma',
            'Ticari yük: palet, ekipman, inşaat malzemesi',
            'Küçük partiler için parsiyel',
            'Gabari dışı yük, iş makineleri, oto taşıyıcılar, hiyaplı kamyonlar, mobil vinçler',
            'Frigorifik araçlar, damperli ve tahıl araçları, tankerler',
          ],
        },
        {
          title: 'Fiyatı nasıl hesaplıyoruz',
          text: 'Tarife araç tipine ve mesafeye bağlıdır. Tutarı ağırlık ve hacim, yükleme noktalarının sayısı, hamal ihtiyacı ve güzergâhın yoğunluğu da etkiler. Sitedeki başlangıç tarifeleri bilgi amaçlıdır, kesin fiyatı lojistik uzmanı talepten sonra bildirir.',
        },
      ],
      faq: [
        {
          q: 'Ukrayna içi taşıma ne kadar tutar?',
          a: 'Komple araç olarak 2 t\'a kadar panelvan 0,80 $/km\'den, 5 t kamyon 1,10\'dan, 10 t kamyon 1,35\'ten, 22 t tır 1,55 $/km\'den başlar. Kesin fiyat yüke ve güzergâha bağlıdır.',
        },
        {
          q: 'Araç ne kadar çabuk gelebilir?',
          a: 'Bölgedeki boş araçlara bağlıdır. Çoğu zaman aynı gün veya ertesi gün buluruz; kesin bir tarih için önceden ayırtmak daha iyidir.',
        },
        {
          q: 'Küçük yerleşimlere ve köylere de gidiyor musunuz?',
          a: 'Evet, yükleme ve boşaltma adresi aktif çatışma bölgeleri dışında her yer olabilir.',
        },
        {
          q: 'Yükle birlikte refakatçi gidebilir mi?',
          a: 'Evet, panelvanlarda ve kamyonlarda genellikle bir refakatçi yeri olur. Talepte belirtin.',
        },
      ],
    },
    {
      slug: 'international',
      meta: {
        title: 'Uluslararası taşıma: Ukrayna – Avrupa, Asya, ABD',
        description:
          'Türkiye ve Avrupa\'dan Ukrayna\'ya ve geri taşıma, Avrupa içi seferler, Asya ve ABD\'den deniz ve hava yoluyla ithalat. Komple, parsiyel, konteyner.',
      },
      h1: 'Uluslararası yük taşımacılığı',
      lead: 'Ukrayna\'dan Avrupa\'ya ve geri, Avrupa içinde yük taşıyor, Asya ve ABD\'den deniz veya hava yoluyla mal teslimatını organize ediyoruz.',
      bullets: ['Ukrayna ↔ Avrupa, AB içi seferler', 'Asya ve ABD\'den ithalat: deniz, hava', 'Belgeler ve gümrükleme'],
      sections: [
        {
          title: 'Ülkeler',
          text: 'Türkiye, Polonya, Almanya, Çekya, Slovakya, Macaristan, Romanya, Bulgaristan, Avusturya, Slovenya, Hırvatistan, İtalya, Fransa, İspanya, Hollanda, Belçika, Baltık ülkeleri ve diğerleri. Her güzergâh için aracı ve taşıma şeklini seçeriz.',
        },
        {
          title: 'Kapıdan kapıya',
          items: [
            'Yükün ağırlığına, hacmine ve türüne göre araç',
            'Göndericinin adresinden yükleme',
            'CMR ve eşlik eden belgeler, gümrük müşaviri aracılığıyla gümrükleme',
            'Alıcının kapısına teslimat',
          ],
        },
      ],
      faq: [
        {
          q: 'Uluslararası taşımanın fiyatı nasıl hesaplanır?',
          a: 'Karayolunda kilometre başına veya güzergâh için sabit fiyatla: 2 t\'a kadar panelvan yaklaşık 1,30 $/km, 22 t tır 1,65 $/km, parsiyel palet 0,45 $/km\'den. Deniz ve havada metreküp veya kilogram başına.',
        },
        {
          q: 'Gümrük işlemlerini kim yapar?',
          a: 'Gümrükleme, ortağımız olan gümrük müşaviri aracılığıyla yapılır. Sizden fatura, çeki listesi ve mala ait diğer belgeler gerekir.',
        },
        {
          q: 'Küçük bir parti gönderebilir miyim?',
          a: 'Evet, parsiyel olarak her ağırlıkta. Çin\'den grupaj konteynerle veya hava yoluyla.',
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
        title: 'Ukrayna içinde 2 t\'a kadar panelvan 0,80 $/km\'den',
        description:
          'Taşınma, mobilya ve küçük partiler için 2 t ve 20 m³\'e kadar panelvan. Komple araç veya parsiyel, yükle birlikte gitme imkânı, hamal.',
      },
      card: { icon: 'bus', title: 'Panelvan 2 t\'a kadar', text: 'Taşınma, mobilya, ev aletleri, küçük partiler', price: '0,80 $/km’den' },
      h1: '2 tona kadar panelvanla taşıma',
      lead: 'Sprinter, Crafter veya Master tipi panelvan: Ukrayna genelinde küçük yükler için geniş, hızlı ve ekonomik.',
      bullets: ['2 t\'a ve 20 m³\'e kadar', 'Yükle birlikte gidebilirsiniz', 'İhtiyaca göre hamal'],
      priceFrom: '0,80 $/km’den',
      intro: {
        title: 'Küçük yükler için panelvan',
        paragraphs: [
          '2 tona kadar yükler için en sık seçilen araç panelvandır. Yolda hızlıdır, avluya ve bina girişine kolayca yanaşır; 20 m³ bir daire taşımaya veya bir mağazanın mal partisine yeter.',
          'Araç adresinize gelir, sürücü yükü kayışlarla sabitler ve aktarma yapmadan doğrudan varış yerine gider. Gerekirse kabinde refakatçi yolculuk eder, yüklemeye hamallar gelir.',
        ],
      },
      cargo: {
        title: 'Panelvanla neler taşıyoruz',
        items: ['Taşınmada eşya ve mobilya', 'Ev aletleri', 'Koliler, paketler', '1–8 paletli mal', 'Yedek parça', 'Mağaza veya ofis ekipmanı'],
      },
      sections: [
        {
          title: 'Panelvan ne zaman yeterli',
          text: 'Panelvan bir veya iki odalı daire, küçük ofis ya da 2 tona kadar mal partisi için uygundur. Yük alanın yarısından azını kaplıyorsa daha ucuz olan parsiyeli öneririz.',
        },
        {
          title: 'Fiyata neler dahil',
          items: ['Adresinize geliş', 'Yükü sabitlemek için kayışlar', 'Refakatçi yeri', 'Anlaşmaya göre ek yükleme noktası'],
        },
      ],
      prices: {
        title: 'Panelvan fiyatları',
        rows: [
          { label: 'Komple panelvan 2 t\'a kadar', value: '0,80 $/km’den' },
          { label: 'Eşya ve mobilya (taşınma)', value: '0,80 $/km’den' },
          { label: 'Parsiyel', value: '0,35 $/km’den' },
          { label: 'Hamal', value: '6 $/saatten', note: 'en az 2 saat' },
        ],
        note: 'Tarifeler bilgi amaçlıdır. Kesin fiyatı lojistik uzmanı talepten sonra bildirir.',
      },
      vehicles: ['bus', 't5'],
      faq: [
        {
          q: 'Panelvana ne kadar yük sığar?',
          a: '20 m³\'e kadar alan yaklaşık bir stüdyo dairenin eşyasıdır: dolap, kanepe, yatak, buzdolabı, çamaşır makinesi ve 15–20 koli.',
        },
        {
          q: 'Yükle birlikte gidebilir miyim?',
          a: 'Evet, kabinde genellikle bir veya iki yolcu yeri olur. Talepte belirtin.',
        },
        {
          q: 'Sürücü yüklemeye yardım eder mi?',
          a: 'Sürücü yükü araçta sabitler. Taşımak için hamal istemek daha iyidir: hem yükleme hem boşaltma için sağlarız.',
        },
      ],
    },
    {
      slug: 'trucks',
      group: 'ukraine',
      meta: {
        title: 'Ukrayna\'da 5 ve 10 t kamyonla taşıma 1,10 $/km\'den',
        description:
          'Ticari yük, palet, ekipman ve inşaat malzemesi için 5 t ve 10 t kamyonlar. Tenteli, izotermik kasa, hidrolik lift. 1,10 $/km\'den.',
      },
      card: { icon: 'truck', title: 'Kamyonlar 5–10 t', text: 'Ticari yük, palet, ekipman', price: '1,10 $/km’den' },
      h1: '5 ve 10 tonluk kamyonla taşıma',
      lead: 'Şirketler için orta boy kamyonlar: mal partileri, palet, ekipman, inşaat malzemesi. Kasayı yüke ve yükleme şekline göre seçeriz.',
      bullets: ['10 t\'a ve 50 m³\'e kadar', 'Tenteli, izotermik, hidrolik liftli', 'Üstten, yandan, arkadan yükleme'],
      priceFrom: '1,10 $/km’den',
      intro: {
        title: 'Şirketler için kamyonlar',
        paragraphs: [
          '5 ve 10 tonluk kamyonlar şirket ihtiyaçlarının çoğunu karşılar: depo ikmali, müşterilere dağıtım, ekipman ve inşaat malzemesi taşıma. Fiyat ve kapasite olarak panelvan ile tır arasındadırlar.',
          'Kasayı yüke göre seçeriz: yandan veya üstten yükleniyorsa tenteli, tozdan etkilenen mal için kapalı kasa, gıda için izotermik veya frigorifik, yerinde forklift yoksa hidrolik liftli.',
        ],
      },
      cargo: {
        title: 'Neler taşıyoruz',
        items: ['Paletli mal', 'İnşaat malzemesi', 'Ekipman ve tezgâhlar', 'Jeneratörler', 'Kablo ve demir çelik', 'Büyük miktarda mobilya ve ev aleti', 'Koli, çuval ve big bag içinde mal', 'Tarım ürünleri'],
      },
      sections: [
        {
          title: 'Kasa tipleri',
          items: ['Tenteli: çok amaçlı, tamamen açılır', 'Kapalı metal kasa', 'Gıda için izotermik ve frigorifik', 'Forkliftsiz yükleme için hidrolik lift'],
        },
        {
          title: 'Şirketler için',
          text: 'Depo ve mağazalara düzenli sevkiyatı, üreticiden müşteriye taşımayı, ofis ve depo taşımalarını üstleniriz. Koşullar ve ödeme şekli sözleşmede yer alır.',
        },
      ],
      prices: {
        title: 'Kamyon fiyatları',
        rows: [
          { label: 'Kamyon 5 t\'a kadar', value: '1,10 $/km’den' },
          { label: 'Kamyon 10 t\'a kadar', value: '1,35 $/km’den' },
          { label: 'Parsiyel', value: 'anlaşmaya göre' },
        ],
        note: 'Tarifeler bilgi amaçlıdır. Fiyat ağırlığa, hacme, kasa tipine ve güzergâha bağlıdır.',
      },
      vehicles: ['t5', 't10'],
      faq: [
        {
          q: 'Hangi kamyon gerekli: 5 mi 10 ton mu?',
          a: 'Ağırlığa ve palet sayısına bakın: 15–18 palete ve 5 t\'a kadar beş tonluk, 22 palete ve 10 t\'a kadar on tonluk. Lojistik uzmanı yük bilgilerine göre yardımcı olur.',
        },
        {
          q: 'Hidrolik liftli aracınız var mı?',
          a: 'Evet, yerinde forklift yoksa hidrolik liftli kamyon buluruz. Talepte belirtin.',
        },
        {
          q: 'Gıda taşıyabilir misiniz?',
          a: 'Evet, gıda için doğru sıcaklıkta izotermik veya frigorifik araç seçeriz.',
        },
      ],
    },
    {
      slug: 'fura',
      group: 'ukraine',
      meta: {
        title: 'Tır 22 t: Ukrayna\'da komple yük 1,55 $/km\'den',
        description:
          'Tır 22 t, 86–92 m³, 33 palet; ayrıca 120 m³\'e kadar tandem. Ukrayna içinde ve Avrupa\'ya komple yükler. 1,55 $/km\'den.',
      },
      card: { icon: 'trailer', title: 'Tır 22 t ve tandem', text: 'Komple yükler, 34 palete kadar', price: '1,55 $/km’den' },
      h1: 'Tırla komple yük taşıma, 22 ton',
      lead: 'Büyük partiler için tenteli yarı römorklar ve tandemler: 22 tona, 34 palete veya 120 m³ hafif hacimli yüke kadar.',
      bullets: ['22 t\'a kadar, 86–120 m³', '33–38 palete kadar', 'Tente tamamen açılır'],
      priceFrom: '1,55 $/km’den',
      intro: {
        title: 'Komple yük tek araçta',
        paragraphs: [
          'Büyük bir partiyi taşımanın en ucuz yolu tırdır: ton veya palet başına küçük kamyondan daha az ödersiniz.',
          'Tırlarla Ukrayna geneline ve Avrupa ülkelerine gidiyoruz. Hafif ama hacimli yük için 120 m³\'e kadar tandem, gıda için frigorifik araç sunuyoruz.',
        ],
      },
      cargo: {
        title: 'Tırla neler taşıyoruz',
        items: ['Paletli mal', 'İnşaat malzemesi', 'Çelik konstrüksiyon', 'Ambalaj', 'Mobilya', 'Big bag içinde tahıl', 'Gıda (soğutmalı)', 'Hafif hacimli yük (tandem)'],
      },
      sections: [
        {
          title: 'Yarı römork mu tandem mi',
          text: 'Standart yarı römork 13,6 m uzunluğunda ve 86–92 m³ hacmindedir. Yük hafif ama hacimliyse tandem daha uygundur: 7,7 m\'lik iki alan 120 m³\'e kadar yer sağlar.',
        },
        {
          title: 'Yükleme şekilleri',
          items: ['Rampadan, arkadan', 'Açık tenteyle yandan', 'Dikme ve traverssiz üstten', 'Birden fazla yükleme veya boşaltma noktası'],
        },
      ],
      prices: {
        title: 'Tır fiyatları',
        rows: [
          { label: 'Tır 22 t (tenteli)', value: '1,55 $/km’den' },
          { label: 'Tandem 120 m³\'e kadar', value: '1,80 $/km’den' },
          { label: 'Avrupa içinde tır', value: '1,65 $/km’den' },
        ],
        note: 'Tarifeler bilgi amaçlıdır. Fiyat güzergâha, sezona ve dönüş yüküne bağlıdır.',
      },
      vehicles: ['fura', 'coupler'],
      faq: [
        {
          q: 'Bir tıra kaç palet sığar?',
          a: '13,6 m\'lik standart yarı römorka 33–34 euro palet, tandeme 36–38 palete kadar sığar.',
        },
        {
          q: 'Bir yerde yükleyip birkaç yerde boşaltabilir miyim?',
          a: 'Evet, çok duraklı güzergâhı önceden kararlaştırır ve fiyata dahil ederiz.',
        },
        {
          q: 'Tırla yurt dışına gidiyor musunuz?',
          a: 'Evet, Avrupa ülkelerine gidip geliyoruz. Yaklaşık tarife 1,65 $/km.',
        },
      ],
    },
    {
      slug: 'negabaryt',
      group: 'ukraine',
      meta: {
        title: 'Lowbed ile gabari dışı taşıma 2,20 $/km\'den',
        description:
          '400 t\'a kadar gabari dışı ve ağır yük: iş ve tarım makineleri, ekipman, modüler yapılar. Lowbed, platform, izinler ve güzergâh planı.',
      },
      card: { icon: 'oversized', title: 'Gabari dışı taşıma', text: '400 t\'a kadar makine ve ekipman', price: '2,20 $/km’den' },
      h1: 'Gabari dışı yük taşımacılığı',
      lead: 'Normal araca sığmayanları lowbed ve platformlarla taşırız: iş makineleri, ekipman, konstrüksiyonlar, rüzgâr türbini kanatları ve trafolar. Ukrayna içinde ve yurt dışına. İzinleri alır, güzergâhı planlarız.',
      bullets: ['400 t\'a kadar', 'Lowbed ve uzayabilir römorklar', 'Yükünüz için izinler ve güzergâh', 'Ukrayna içinde ve yurt dışına'],
      priceFrom: '2,20 $/km’den',
      cargo: {
        title: 'Neler taşıyoruz',
        items: ['Ekskavatör, yükleyici, dozer', 'Traktör ve biçerdöver', 'Yol yapım makineleri', 'Sanayi ekipmanı ve üretim hatları', 'Çelik konstrüksiyon, tanklar', 'Büfeler, konteynerler, modüler yapılar', 'Beton elemanlar, plakalar', 'Rüzgâr türbini kanatları', 'Trafolar ve enerji ekipmanı'],
      },
      sections: [
        {
          title: 'Süreç nasıl işler',
          items: [
            'Yükün ölçülerini, ağırlığını ve fotoğraflarını gönderirsiniz',
            'Lowbed veya platform seçeriz',
            'Güzergâhı köprülere, enerji hatlarına ve kısıtlamalara göre planlarız',
            'Taşıma izinlerini alırız',
            'Gerekirse eskort ve yükleme için vinç ayarlarız',
          ],
        },
      ],
      prices: {
        title: 'Gabari dışı taşıma fiyatları',
        rows: [
          { label: 'Ukrayna içinde lowbed', value: '2,20 $/km’den' },
          { label: 'İzinler ve eskort', value: 'ayrıca hesaplanır' },
        ],
        note: 'Her taşımayı ayrı hesaplarız: fiyat ölçülere, ağırlığa ve güzergâha bağlıdır.',
      },
      vehicles: ['lowbed', 'manipulator', 'crane'],
      faq: [
        {
          q: 'Gabari dışı yük nedir?',
          a: '2,6 m\'den geniş, araçla birlikte 4 m\'den yüksek, 22 m\'den uzun veya izin verilen dingil yükünden ağır yüktür. İzin ve onaylı güzergâh gerektirir.',
        },
        {
          q: 'İzinler ne kadar sürer?',
          a: 'Ölçülere ve güzergâha bağlıdır. Bu yüzden gabari dışı yük için önceden başvurmanız iyi olur.',
        },
        {
          q: 'Avrupa\'dan makine getirebilir misiniz?',
          a: 'Evet, lowbed ile Türkiye, Polonya, Almanya ve diğer ülkelerden Ukrayna\'ya taşıyoruz.',
        },
      ],
    },
    {
      slug: 'avtovoz',
      group: 'ukraine',
      meta: {
        title: 'Ukrayna\'ya ve Ukrayna içinde araç taşıma',
        description:
          'Ukrayna içinde ve Avrupa\'dan oto taşıyıcı ve çekiciyle araç taşıma: otomobil, motosiklet, elektrikli araç, kazalı araç. Açık ve kapalı.',
      },
      card: { icon: 'car', title: 'Oto taşıyıcı', text: 'Ukrayna içinde ve Avrupa\'dan araçlar', price: '0,90 $/km’den' },
      h1: 'Araç taşıma',
      lead: 'Tek aracı çekiciyle, birden fazlasını oto taşıyıcıyla taşırız: Ukrayna içinde, Avrupa\'dan Ukrayna\'ya ve geri.',
      bullets: ['1–2 araç için çekici, 8 araca kadar taşıyıcı', 'Açık ve kapalı taşıyıcılar', 'Kazalı ve çalışmayan araçlar'],
      priceFrom: '0,90 $/km’den',
      cargo: {
        title: 'Neler taşıyoruz',
        items: ['Otomobiller', 'SUV ve minivanlar', 'Elektrikli araçlar', 'Motosiklet ve ATV', 'Kazalı araçlar', 'Bayilerden yeni araçlar'],
      },
      sections: [
        {
          title: 'Seçenekler',
          items: ['Bir veya iki araç için çekici: hızlı, tam yük beklenmez', '8 araca kadar taşıyıcı: araç başına daha ucuz', 'Pahalı ve klasik araçlar için kapalı taşıyıcı'],
        },
        {
          title: 'Avrupa\'dan',
          text: 'Türkiye, Litvanya, Polonya, Almanya ve diğer ülkelerden araç getiriyoruz: müzayededen, bayiden veya şahıstan. Sınır geçişi belgelerinde yardımcı oluruz.',
        },
      ],
      prices: {
        title: 'Araç taşıma fiyatları',
        rows: [
          { label: 'Ukrayna içi', value: '0,90 $/km’den' },
          { label: 'Litvanya\'dan Ukrayna\'ya', value: '920 $’dan' },
        ],
        note: 'Fiyat modele, ağırlığa, güzergâha ve araç sayısına bağlıdır.',
      },
      vehicles: ['carrier'],
      faq: [
        {
          q: 'Çalışmayan bir aracı taşır mısınız?',
          a: 'Evet, çektirme vinciyle yükleriz. Aracın durumunu talepte anlatın.',
        },
        {
          q: 'Araç yolda sigortalı mı?',
          a: 'Sözleşmeye göre araçtan taşıyıcı sorumludur. İstek üzerine ek sigorta yapılabilir.',
        },
      ],
    },
    {
      slug: 'manipulator',
      group: 'ukraine',
      meta: {
        title: 'Kiev\'de ve Ukrayna genelinde hiyaplı kamyon',
        description:
          '6–8 m kasalı ve 7 t\'a kadar vinçli kamyon: blok, büfe, ekipman ve inşaat malzemesini ayrı vinç olmadan yükler ve taşır.',
      },
      card: { icon: 'manipulator', title: 'Hiyaplı kamyon', text: 'Kendi yükler, kendi taşır', price: '2,20 $/km’den' },
      h1: 'Hiyaplı kamyon',
      lead: 'Kendi vinci olan kamyon, forklift veya mobil vinç bulunmayan yerde de yükü kendisi yükler, taşır ve boşaltır.',
      bullets: ['Kasa 6–8 m', 'Vinç 3 ila 7 t', 'Kiev, çevresi ve tüm Ukrayna'],
      priceFrom: '2,20 $/km’den',
      cargo: {
        title: 'Neler taşıyoruz',
        items: ['Paletli inşaat malzemesi', 'Beton halka, blok, plaka', 'Büfeler, şantiye konteynerleri', 'Jeneratörler, ekipman', 'Konteynerler', 'Kasalar ve ağır eşyalar'],
      },
      sections: [
        {
          title: 'Neden hiyaplı kamyon',
          text: 'Vinci ve kamyonu ayrı ayrı çağırmanız gerekmez: tek araç hepsini yapar. Küçük şantiyelerde zaman ve para kazandırır.',
        },
      ],
      prices: {
        title: 'Fiyatlar',
        rows: [
          { label: 'Hiyaplı kamyon (taşıma)', value: '2,20 $/km’den' },
          { label: 'Şehir içi çalışma', value: 'saatlik, talep üzerine' },
        ],
        note: 'Fiyat vincin kapasitesine, çalışma süresine ve mesafeye bağlıdır.',
      },
      vehicles: ['manipulator', 'crane'],
      faq: [
        {
          q: 'Vinç ne kadar kaldırır?',
          a: 'Vince ve bomun açılımına bağlıdır: aracın hemen yanında 7 t\'a kadar, tam açılımda çok daha az. Ağırlığı ve araçtan bırakma yerine olan mesafeyi söyleyin, uygun aracı seçelim.',
        },
      ],
    },
    {
      slug: 'avtokran',
      group: 'ukraine',
      meta: {
        title: 'Kiev ve çevresinde 25–50 t mobil vinç kiralama',
        description:
          'Montaj, yükleme ve ağır yük kaldırma için mobil vinç. 25–50 t kapasite, saatlik hesap, lowbed ile birlikte kullanılabilir.',
      },
      card: { icon: 'crane', title: 'Mobil vinç', text: '50 t\'a kadar kaldırma ve montaj', price: 'talep üzerine' },
      h1: 'Mobil vinç kiralama',
      lead: 'Yükleme, boşaltma ve montaj için 25–50 ton kapasiteli mobil vinç. Taşıma için lowbed veya tırla birlikte kullanılabilir.',
      bullets: ['25–50 t', 'Saatlik hesap', 'Taşımayla birlikte'],
      cargo: {
        title: 'Ne için kullanılır',
        items: ['Makinelerin lowbed\'e yüklenmesi', 'Çelik konstrüksiyon montajı', 'Ekipmanın yerine konması', 'İnşaat malzemesinin boşaltılması', 'Modüler yapıların montajı'],
      },
      sections: [
        {
          title: 'Teklif için neler gerekli',
          items: ['Yükün ağırlığı ve ölçüleri', 'Vinçten montaj yerine mesafe', 'Adres ve ulaşım yolu', 'Tahmini çalışma süresi'],
        },
      ],
      vehicles: ['crane', 'lowbed'],
      faq: [
        {
          q: 'Mobil vinç nasıl hesaplanır?',
          a: 'Saatlik, asgari süreyle. Şehir dışındaki yere geliş ayrıca hesaplanır.',
        },
      ],
    },
    {
      slug: 'pereizd',
      group: 'ukraine',
      meta: {
        title: 'Ukrayna içinde ve Avrupa\'ya taşınma',
        description:
          'Anahtar teslim taşınma: 15–20 m³ panelvan, hamal 6 $/saatten, paketleme, başka şehre veya yurt dışına taşınma. Komple araç 0,80 $/km\'den.',
      },
      card: { icon: 'moving', title: 'Taşınma', text: 'Ev, ofis, başka şehir veya yurt dışı', price: '0,80 $/km’den' },
      h1: 'Ev ve ofis taşıma',
      lead: 'Eşyanızı, mobilyanızı ve ev aletlerinizi başka şehre veya ülkeye taşırız. İstek üzerine hamal, paketleme ve mobilya sökümü.',
      bullets: ['Komple araç 0,80 $/km\'den', 'Hamal 6 $/saatten', 'Ukrayna içinde ve Avrupa\'ya'],
      priceFrom: '0,80 $/km’den',
      intro: {
        title: 'Dertsiz taşınma',
        paragraphs: [
          'Başka şehre taşınmak yalnızca bir araç demek değildir. Mobilya sökülmeli, eşyalar paketlenmeli, hepsi dışarı çıkarılmalı ve yeni yerde aynı özenle içeri alınmalıdır. Sadece araçtan anahtar teslim taşınmaya kadar istediğiniz kadarını üstleniriz.',
          'Aracı eşya miktarına göre seçeriz: stüdyo daireye 15–20 m³ panelvan yeter, fazlası için kamyon gerekir. Eşyanızla gidebilir veya her şeyi bize bırakabilirsiniz.',
        ],
      },
      cargo: {
        title: 'Neleri taşırız',
        items: ['Mobilya', 'Ev aletleri', 'Koli içinde kişisel eşya', 'Ofis mobilyası ve ekipmanı', 'Belgeler ve arşivler', 'Ev bitkileri'],
      },
      sections: [
        {
          title: 'Anahtar teslim taşınma',
          items: ['Eşya miktarına göre araç', 'Yükleme ve boşaltma ekibi', 'Mobilya sökümü ve montajı', 'Paketleme malzemesi', 'Kata çıkarma'],
        },
        {
          title: 'Yurt dışına taşınma',
          text: 'Türkiye\'ye, Polonya\'ya, Almanya\'ya, Çekya\'ya, Slovenya\'ya ve diğer Avrupa ülkelerine eşya taşır, sınır belgelerinde yardımcı oluruz. Fiyatı ayrı hesaplarız: ülkeye, hacme ve şekle göre, komple araç veya parsiyel.',
        },
      ],
      prices: {
        title: 'Taşınma fiyatları',
        rows: [
          { label: 'Komple araç 15–20 m³', value: '0,80 $/km’den' },
          { label: 'Parsiyel', value: '0,35 $/km’den' },
          { label: 'Hamal', value: '6 $/saatten', note: 'en az 2 saat' },
          { label: 'Avrupa\'ya taşınma', value: '0,35 $/km’den' },
        ],
        note: 'Tarifeler bilgi amaçlıdır. Hacmi öğrenince kesin fiyatı bildiririz.',
      },
      vehicles: ['bus', 't5'],
      faq: [
        {
          q: 'Hangi aracın gerektiğini nasıl anlarım?',
          a: 'Büyük parçaları (dolap, kanepe, ev aletleri) ve yaklaşık koli sayısını yazın veya mesajla fotoğraf gönderin. Lojistik uzmanı uygun aracı seçer.',
        },
        {
          q: 'Daha ucuza taşınabilir miyim?',
          a: 'Evet, parsiyel olarak: yalnızca eşyanın kapladığı yer için ödersiniz. Bu durumda tarih ana sefere bağlıdır.',
        },
        {
          q: 'Evcil hayvan da gidebilir mi?',
          a: 'Lojistik uzmanıyla görüşün: bazı araçlarda refakatçiyle mümkündür.',
        },
      ],
    },
    {
      slug: 'zbirni',
      group: 'ukraine',
      meta: {
        title: 'Ukrayna içinde ve Avrupa\'ya parsiyel taşıma',
        description:
          'Küçük partiler için parsiyel: yalnızca kendi yerinizi ödersiniz. Ukrayna içinde 0,35 $/km\'den, Avrupa\'ya palet başına 0,45 $/km\'den.',
      },
      card: { icon: 'groupage', title: 'Parsiyel', text: 'Yalnızca kendi yerinizi ödersiniz', price: '0,35 $/km’den' },
      h1: 'Parsiyel taşıma',
      lead: 'Küçük bir parti için ayrı araca gerek yok. Yükünüzü aynı yöne giden sefere ekleriz, siz yalnızca kapladığı yer için ödersiniz.',
      bullets: ['Asgari ağırlık yok', 'Ukrayna içinde ve Avrupa\'ya', 'Komple araçtan daha ucuz'],
      priceFrom: '0,35 $/km’den',
      sections: [
        {
          title: 'Kimlere uygun',
          items: ['Birkaç palet veya koli', 'Küçük taşınma', 'Düzenli küçük sevkiyatlar', 'Tarih acil değilse'],
        },
        {
          title: 'Nelere dikkat etmeli',
          text: 'Parsiyel daha ucuzdur ama yükleme tarihi ana sefere bağlıdır. Yükün belirli bir günde varması gerekiyorsa komple araç daha iyidir.',
        },
      ],
      prices: {
        title: 'Parsiyel fiyatları',
        rows: [
          { label: 'Ukrayna içinde parsiyel', value: '0,35 $/km’den' },
          { label: 'Avrupa\'ya 300 kg\'a kadar palet', value: '0,45 $/km’den' },
        ],
        note: 'Tarifeler bilgi amaçlıdır, güzergâha ve hacme bağlıdır.',
      },
      vehicles: ['bus', 'fura'],
      faq: [
        {
          q: 'Parsiyel ne kadar daha ucuz?',
          a: 'Hacme ve güzergâha bağlıdır. Yük ne kadar az yer kaplarsa, komple araca göre o kadar çok tasarruf edersiniz.',
        },
      ],
    },
    {
      slug: 'palety',
      group: 'ukraine',
      meta: {
        title: 'Ukrayna\'da palet taşıma: 1–34 palet',
        description:
          'Paletli mal taşıma: panelvan 8–10 palete, kamyon 22 palete, tır 34 palete kadar. Tenteli, izotermik, hidrolik lift, yandan yükleme.',
      },
      card: { icon: 'pallet', title: 'Palet', text: 'Tek seferde 1–34 palet', price: '0,80 $/km’den' },
      h1: 'Palet taşıma',
      lead: 'Parsiyel tek paletten 34 paletli dolu tıra kadar. Aracı palet sayısına, ağırlığa ve yükleme şekline göre seçeriz.',
      bullets: ['1–34 palet', 'Hidrolik lift ve açılır tente', 'Gıda için izotermik kasa'],
      priceFrom: '0,80 $/km’den',
      cargo: {
        title: 'Paletle neler taşıyoruz',
        items: ['Gıda ve içecek', 'İnşaat malzemesi', 'Ev aletleri', 'Market zincirleri için mal', 'Elektrik malzemesi, kablo', 'Hammadde ve hazır ürün'],
      },
      sections: [
        {
          title: 'Kaç palet sığar',
          items: ['Panelvan: 8–10 palete kadar', 'Kamyon 5 t: 15–18 palete kadar', 'Kamyon 10 t: 22 palete kadar', 'Tır: 33–34 palete kadar'],
        },
      ],
      vehicles: ['bus', 't5', 't10', 'fura'],
      faq: [
        {
          q: 'Tek palet gönderebilir miyim?',
          a: 'Evet, sizin yönünüze giden araçta parsiyel olarak.',
        },
      ],
    },

    {
      slug: 'kyiv',
      group: 'ukraine',
      meta: {
        title: 'Kiev\'de yük taşıma: şehir, çevre, tüm Ukrayna',
        description:
          'Kiev ve çevresinde taşıma: panelvan 8 $/saatten, hamal, taşınma. Kiev\'den tüm Ukrayna\'ya 0,80 $/km\'den. Her semtten alım.',
      },
      card: { icon: 'city', title: 'Kiev\'de taşıma', text: 'Şehir, çevre ve Kiev\'den seferler', price: '8 $/saatten' },
      h1: 'Kiev\'de yük taşımacılığı',
      lead: 'Kiev içinde, çevresine veya Kiev\'den Ukrayna\'nın herhangi bir şehrine taşıyoruz. Panelvan, kamyon, hamal: işe göre.',
      bullets: ['Şehir içinde saatlik hesap', 'Kiev bölgesi ve tüm Ukrayna', 'Hamal ve taşınma'],
      priceFrom: '8 $/saatten',
      intro: {
        title: 'Kiev\'de panelvan',
        paragraphs: [
          'Şehir içinde saatlik hesaplarız: en az 2 saat, sonrasında gerçek süre için ödersiniz. Şehir dışında kilometre tarifesi geçerlidir.',
          'Dnipro nehrinin iki yakasına, Brovarı, İrpin, Buça, Vışneve, Borıspil ve bölgenin diğer şehirlerine gidiyoruz. Kiev\'den diğer şehirlere seferlerde Ukrayna için olağan tarifelerimiz geçerlidir.',
        ],
      },
      cargo: {
        title: 'Kiev\'de neler taşıyoruz',
        items: ['Ev ve ofis taşıma', 'Mağazalardan mobilya ve ev aletleri', 'İnşaat malzemesi', 'Depo ve mağazalara mal', 'Eski mobilyanın kaldırılması', 'Ekipman'],
      },
      sections: [
        {
          title: 'Nasıl tasarruf edilir',
          items: [
            'Özellikle ay sonu ve hafta sonu için önceden ayırtın',
            'Gereğinden büyük araca para vermemek için ölçüleri ve ağırlığı doğru verin',
            'Araç gelmeden her şeyi hazırlayın: bekleme de ücretlidir',
            'Ev aletlerini ve vitrifiyeyi orijinal ambalajında bırakın',
          ],
        },
      ],
      prices: {
        title: 'Kiev fiyatları',
        rows: [
          { label: 'Şehir içinde panelvan', value: '8 $/saatten', note: 'en az 2 saat' },
          { label: 'Şehir içinde kamyon 3–5 t', value: '13 $/saatten', note: 'en az 2 saat' },
          { label: 'Şehir dışı', value: '0,40 $/km’den' },
          { label: 'Hamal', value: '6 $/saatten' },
          { label: 'Kiev\'den tüm Ukrayna\'ya', value: '0,80 $/km’den' },
        ],
        note: 'Tarifeler bilgi amaçlıdır. Kesin fiyatı lojistik uzmanı talepten sonra bildirir.',
      },
      vehicles: ['bus', 't5', 'manipulator'],
      faq: [
        {
          q: 'Şehir içi sefer nasıl hesaplanır?',
          a: 'Saatlik: en az 2 saat, sonrasında gerçek süre. Araç şehirden çıkarsa kilometre tarifesi eklenir.',
        },
        {
          q: 'Bugün için araç isteyebilir miyim?',
          a: 'Boş araç varsa çoğu zaman evet. İstediğiniz saatten emin olmak için önceden ayırtın.',
        },
        {
          q: 'Kiev bölgesinde de çalışıyor musunuz?',
          a: 'Evet: Brovarı, Borıspil, İrpin, Buça, Vışneve, Obuhiv, Bila Tserkva ve diğer yerler.',
        },
      ],
    },
    {
      slug: 'refrigerator',
      group: 'ukraine',
      meta: {
        title: 'Ukrayna içinde ve Avrupa\'ya frigorifik taşıma',
        description:
          'Gıda ve sıcaklığa duyarlı yük için 1,5 ila 22 t frigorifik araçlar. −20 ile +20 °C arası. Ukrayna içinde 1,80 $/km\'den.',
      },
      card: { icon: 'reefer', title: 'Frigorifik taşıma', text: 'Gıda ve sıcaklığa duyarlı yük', price: '1,80 $/km’den' },
      h1: 'Frigorifik taşıma',
      lead: 'Gıda, ilaç, çiçek ve sabit sıcaklık gerektiren diğer yükleri taşıyoruz: Ukrayna içinde ve Avrupa ülkelerine.',
      bullets: ['1,5 ila 22 t', '−20 ile +20 °C arası', 'Yüklemeden önce soğutulmuş'],
      priceFrom: '1,80 $/km’den',
      cargo: {
        title: 'Neler taşıyoruz',
        items: ['Et ve balık', 'Süt ürünleri', 'Meyve ve sebze', 'Dondurulmuş ürünler', 'Şekerleme', 'İlaçlar', 'Çiçekler ve bitkiler', 'İçecekler'],
      },
      sections: [
        {
          title: 'Sıcaklığı nasıl koruyoruz',
          items: [
            'Sıcaklığı yüklemeden önce kararlaştırır ve taşıma siparişine yazarız',
            'Araç gereken sıcaklığa soğutulmuş olarak gelir',
            'Sıcaklık boşaltmaya kadar korunur',
          ],
        },
        {
          title: 'İzotermik mi frigorifik mi',
          text: 'İzotermik kasa sıcaklığı yalnızca muhafaza eder; kısa seferlere ve sıkı gereklilik olmayan yüke uygundur. Frigorifik araçta soğutma ünitesi vardır ve ayarlanan sıcaklığı uzun yolda da korur.',
        },
      ],
      prices: {
        title: 'Frigorifik taşıma fiyatları',
        rows: [
          { label: 'Frigorifik kamyon 5 t\'a kadar', value: '1,35 $/km’den' },
          { label: 'Frigorifik tır 22 t', value: '1,80 $/km’den' },
        ],
        note: 'Tarifeler bilgi amaçlıdır, sıcaklığa ve güzergâha bağlıdır.',
      },
      vehicles: ['reefer', 't5'],
      faq: [
        {
          q: 'Farklı gıdalar birlikte taşınabilir mi?',
          a: 'Yalnızca aynı sıcaklığa ihtiyaç duyuyor ve birbirine koku geçirmiyorlarsa. Hangi mal olduğunu talepte yazın.',
        },
        {
          q: 'Gıda için belge gerekir mi?',
          a: 'Evet, gıda için göndericinin eşlik eden belgeleri gerekir. Uluslararası seferlerde daha fazlası istenir, hangileri olduğunu lojistik uzmanı söyler.',
        },
      ],
    },
    {
      slug: 'bulk',
      group: 'ukraine',
      meta: {
        title: 'Damperli araçlarla dökme malzeme taşıma',
        description:
          'Kum, mıcır, toprak, tahıl, gübre: Ukrayna genelinde 20–60 m³ damperli ve tahıl araçları. 2,20 $/km\'den, komple yükler.',
      },
      card: { icon: 'bulk', title: 'Dökme yük', text: 'Damperli ve tahıl araçları 20–60 m³', price: '2,20 $/km’den' },
      h1: 'Dökme yük taşımacılığı',
      lead: 'Dökme inşaat malzemesi, tahıl ve gübre için damperli ve tahıl araçları. Şantiyeye, siloya veya depoya komple yükler.',
      bullets: ['Kasa 20–60 m³', 'Damperli ve tahıl araçları', 'Ukrayna genelinde'],
      priceFrom: '2,20 $/km’den',
      cargo: {
        title: 'Neler taşıyoruz',
        items: ['Kum, mıcır, kırma taş, çakıl', 'Toprak ve verimli toprak', 'Genleştirilmiş kil', 'Buğday, mısır, arpa', 'Ayçiçeği, kanola, soya', 'Mineral gübre', 'Çimento, tuz', 'Turba, kömür'],
      },
      sections: [
        {
          title: 'Araçlar',
          items: ['Damperli kamyon: inşaat malzemesi ve toprak için', 'Tahıl aracı: tahıl, yağlı tohum ve gübre için', 'Damperli yarı römork: büyük hacimler için'],
        },
      ],
      prices: {
        title: 'Fiyatlar',
        rows: [{ label: 'Damperli kamyon / tahıl aracı', value: '2,20 $/km’den' }],
        note: 'Fiyat hacme, mesafeye ve sefer sayısına bağlıdır.',
      },
      vehicles: ['tipper'],
      faq: [
        {
          q: 'Aynı anda birkaç araç isteyebilir miyim?',
          a: 'Evet, büyük hacimlerde aynı yükleme noktasına birkaç araç göndeririz. Hacmi talepte belirtin.',
        },
      ],
    },
    {
      slug: 'liquid',
      group: 'ukraine',
      meta: {
        title: 'Tankerle sıvı taşıma',
        description:
          'Gıda ve teknik sıvılar, yağ, su, akaryakıt: Ukrayna içinde ve Avrupa\'ya 20–40 m³ tankerler. Yüke uygun tank.',
      },
      card: { icon: 'liquid', title: 'Sıvı yük', text: 'Tankerler 20–40 m³', price: '2,20 $/km’den' },
      h1: 'Sıvı yük taşımacılığı',
      lead: 'Tankeri sıvının türüne, özelliklerine ve hacmine göre seçeriz: gıda, kimyasal veya akaryakıt. Ukrayna içinde ve AB\'ye komple yükler.',
      bullets: ['Tankerler 20–40 m³', 'gıda, kimyasal, akaryakıt', 'Ukrayna içinde ve Avrupa\'ya'],
      priceFrom: '2,20 $/km’den',
      cargo: {
        title: 'Neler taşıyoruz',
        items: ['Bitkisel yağ', 'Süt ve süt hammaddesi', 'Melas', 'İçme ve kullanma suyu', 'Teknik sıvılar', 'Sıvı gübre', 'Akaryakıt ve petrol ürünleri', 'Bitüm'],
      },
      sections: [
        {
          title: 'Tanker tipleri',
          items: ['Gıda: paslanmaz çelik, gıda için', 'Kimyasal: teknik sıvılar ve gübre için', 'Akaryakıt: petrol ürünleri için', 'Bitüm: ısıtmalı'],
        },
      ],
      prices: {
        title: 'Fiyatlar',
        rows: [{ label: 'Tanker', value: '2,20 $/km’den' }],
        note: 'Fiyat tanker tipine, hacme ve güzergâha bağlıdır.',
      },
      vehicles: ['tanker'],
      faq: [
        {
          q: 'Tankerin yıkanması gerekir mi?',
          a: 'Gıda için tank temiz ve ürüne hazırlanmış olmalıdır. Yıkama gerekliliklerini önceden kararlaştırırız.',
        },
      ],
    },

    // ——— International ———
    {
      slug: 'europe',
      group: 'international',
      meta: {
        title: 'Ukrayna ile Avrupa arasında taşıma',
        description:
          'Ukrayna ile Türkiye, Polonya, Almanya, Çekya, Slovenya ve diğer ülkeler arasında taşıma. Panelvan 1,30 $/km\'den, tır 1,65 $/km\'den, parsiyel.',
      },
      card: { icon: 'europe', title: 'Avrupa', text: 'Ukrayna ↔ AB ve Avrupa içi seferler', price: '1,30 $/km’den' },
      h1: 'Ukrayna – Avrupa yük taşımacılığı',
      lead: 'Ukrayna\'dan AB ülkelerine ve geri, ayrıca Avrupa ülkeleri arasında yük taşıyoruz. Komple araçla veya her ağırlıkta parsiyel olarak.',
      bullets: ['Panelvan, tır, lowbed, oto taşıyıcı', 'Her ağırlıkta parsiyel', 'CMR ve gümrükleme'],
      priceFrom: '1,30 $/km’den',
      intro: {
        title: 'Ukrayna ile AB arasında taşıma',
        paragraphs: [
          'Ukrayna\'dan Avrupa ülkelerine ve geri ticari yük, kişisel eşya, makine ve araç taşıyoruz. Tarih önemliyse komple araç, parti küçükse ve tasarruf istiyorsanız parsiyel uygundur.',
          'Sınır belgelerini ve gümrük müşaviri aracılığıyla gümrüklemeyi biz hallederiz. Siz yükü yükleme yerinde teslim edersiniz, alıcı da kapısında alır.',
        ],
      },
      cargo: {
        title: 'Neler taşıyoruz',
        items: ['Ticari yük', 'Palet ve parsiyel', 'Ekipman ve makineler', 'Taşınmada kişisel eşya', 'Araçlar', 'Gabari dışı yük'],
      },
      sections: [
        {
          title: 'Ülkeler',
          text: 'Türkiye, Almanya, Avusturya, Polonya, Çekya, Slovakya, Macaristan, Slovenya, Hırvatistan, İtalya, Fransa, İspanya, Hollanda, Belçika, Litvanya, Letonya, Estonya, Romanya, Bulgaristan ve diğerleri.',
        },
        {
          title: 'Kapıdan kapıya',
          items: ['Yükünüze uygun araç', 'Adresinizden yükleme', 'CMR ve eşlik eden belgeler', 'Gümrük müşaviri aracılığıyla gümrükleme', 'Alıcının kapısına teslimat'],
        },
      ],
      prices: {
        title: 'Yaklaşık fiyatlar',
        rows: [
          { label: 'Panelvan 2 t\'a kadar', value: '1,30 $/km’den' },
          { label: 'Tır 22 t', value: '1,65 $/km’den' },
          { label: '300 kg\'a kadar palet (parsiyel)', value: '0,45 $/km’den' },
          { label: 'Ukrayna – Polonya, tır', value: '1.090 $’dan' },
          { label: 'Ukrayna – Almanya, tır', value: '2.170 $’dan' },
        ],
        note: 'Fiyatlar bilgi amaçlıdır: hacme, güzergâha, sezona ve dönüş yüküne bağlıdır.',
      },
      vehicles: ['bus', 'fura', 'carrier', 'lowbed'],
      faq: [
        {
          q: 'Hangi belgeler gerekli?',
          a: 'Ticari yük için fatura, çeki listesi ve mala ait belgeler; CMR\'yi biz düzenleriz. Kişisel eşyada liste daha kısadır, lojistik uzmanı yardımcı olur.',
        },
        {
          q: 'Avrupa\'ya teslimat ne kadar sürer?',
          a: 'Ülkeye ve sınırdaki beklemeye bağlıdır. Güzergâhınız için tahmini süreyi lojistik uzmanı bildirir.',
        },
        {
          q: 'Ukrayna\'ya girmeden Avrupa içinde de taşıyor musunuz?',
          a: 'Evet, AB ülkeleri arasında da taşıma organize ediyoruz.',
        },
      ],
    },
    {
      slug: 'china',
      group: 'international',
      meta: {
        title: 'Çin\'den Ukrayna\'ya deniz ve hava yoluyla taşıma',
        description:
          'Çin\'den kapıdan kapıya: denizle 55 günden, havayla 14 günden. Grupaj ve komple konteyner, gümrükleme, kapıya teslim.',
      },
      card: { icon: 'china', title: 'Çin\'den taşıma', text: 'Deniz ve hava, kapıdan kapıya', price: 'talep üzerine' },
      h1: 'Çin\'den taşıma',
      lead: 'Malı Çin\'deki tedarikçiden alır, Avrupa üzerinden deniz veya hava yoluyla getirir, gümrükler ve deponuza teslim ederiz.',
      bullets: ['Her ağırlık', 'Denizle 55 günden, havayla 14 günden', 'Gümrükleme ve kapıya teslimat'],
      priceFrom: 'talep üzerine',
      intro: {
        title: 'Çin\'den kapıdan kapıya ithalat',
        paragraphs: [
          'Çin; pazar yerleri, mağazalar ve üreticiler için başlıca tedarik kaynağıdır. Tüm zinciri organize ederiz: Çin\'deki tedarikçinin deposundan Ukrayna\'daki deponuza.',
          'Seçim aciliyete ve bütçeye bağlıdır. Deniz daha ucuz ama yavaş, hava hızlı ama pahalıdır. İki seçeneği de hesaplar, malınız için hangisinin uygun olduğunu söyleriz.',
        ],
      },
      cargo: {
        title: 'Çin\'den neler getirilir',
        items: ['Ekipman ve tezgâhlar', 'Elektronik', 'İnşaat malzemesi', 'Oto aksesuarı ve yedek parça', 'Mobilya ve hırdavat', 'Ev aletleri', 'Online pazar yerleri için mal'],
      },
      sections: [
        {
          title: 'Taşıma şekilleri',
          items: [
            'Deniz: en ucuzu, Avrupa limanları (Gdańsk, Gdynia, Köstence) üzerinden 55–60 günden, sonra karayoluyla Ukrayna\'ya',
            'Hava: Kiev\'e 14 günden, acil ve değerli yük için, denizden birkaç kat pahalı',
            'Komple konteyner (FCL) 20’ veya 40’: konteynerin tamamını ödersiniz',
            'Grupaj konteyner (LCL): malınız başkalarınınkiyle gider, kendi metreküpünüzü ödersiniz',
          ],
        },
        {
          title: 'Süreç nasıl işler',
          items: [
            'Ağırlığı, hacmi, mal türünü, fatura değerini ve istediğiniz taşıma şeklini gönderirsiniz',
            'Güzergâhı, süreyi ve fiyatı kararlaştırırız',
            'Malı tedarikçiden alır, kontrol eder, gerekirse Çin\'deki depoda birleştiririz',
            'Deniz veya hava yoluyla göndeririz',
            'Ukrayna\'da gümrükleme: beyanname, GTİP kodları, vergilerin ödenmesi',
            'Deponuza veya adresinize teslim ederiz, ödemenin tamamı boşaltmadan önce yapılır',
          ],
        },
      ],
      prices: {
        title: 'Fiyat neye bağlı',
        rows: [
          { label: 'Ağırlık ve hacim', value: 'kg veya m³' },
          { label: 'Taşıma şekli', value: 'deniz / hava' },
          { label: 'Mal türü ve gümrük vergisi', value: 'GTİP koduna göre' },
          { label: 'Sigorta ve paketleme', value: 'istek üzerine' },
        ],
        note: 'Fiyatı, malınız için güzergâhı hesapladıktan sonra belirleriz.',
      },
      vehicles: ['fura', 'bus'],
      faq: [
        {
          q: 'En küçük parti ne kadar?',
          a: 'Grupaj olarak her ağırlık. Büyük miktarda komple konteyner daha uygundur.',
        },
        {
          q: 'Deniz mi hava mı?',
          a: 'Deniz, planlı alımlar ve ağır yük içindir: ucuz ama 55 günden. Hava, mal acil gerekiyorsa veya değerli ve hafifse uygundur.',
        },
        {
          q: 'Gümrüklemede yardımcı olur musunuz?',
          a: 'Evet, işlemler gümrük müşaviri aracılığıyla yapılır: beyanname, malın sınıflandırılması, vergilerin hesaplanması ve ödenmesi.',
        },
        {
          q: 'Demiryoluyla taşıyor musunuz?',
          a: 'Hayır, demiryolu taşımacılığı sunmuyoruz. Yalnızca deniz, hava ve kara.',
        },
      ],
    },
    {
      slug: 'sea',
      group: 'international',
      meta: {
        title: 'Deniz konteyner taşımacılığı: FCL ve LCL',
        description:
          'Avrupa limanları üzerinden 20’ ve 40’ konteynerle ve grupajla deniz taşımacılığı, Ukrayna\'ya teslim. Kapıdan kapıya gümrükleme.',
      },
      card: { icon: 'sea', title: 'Deniz taşımacılığı', text: 'FCL konteyner ve LCL', price: 'm³ başına' },
      h1: 'Deniz konteyner taşımacılığı',
      lead: 'Büyük partiler denizden konteynerle veya grupajla Avrupa limanları üzerinden, sonra karayoluyla deponuza.',
      bullets: ['Konteynerler 20’, 40’, 40’ HC', '1 m³\'ten grupaj', 'Limandan depoya, kapıdan kapıya'],
      cargo: {
        title: 'Denizle neler taşınır',
        items: ['Büyük mal partileri', 'Hammadde', 'Ekipman ve tezgâhlar', 'Open top konteynerde gabari dışı yük', 'Soğutmalı konteynerde gıda'],
      },
      sections: [
        {
          title: 'FCL mi LCL mi',
          items: [
            'FCL (full container load): konteynerin tamamı sizin, 15–20 m³\'ten itibaren uygundur',
            'LCL (less than container load): kendi metreküpünüzü veya tonunuzu ödersiniz, kalanı diğer müşterilerin yükü doldurur',
          ],
        },
        {
          title: 'Konteyner tipleri',
          items: ['20’: ~28 t\'a kadar, ~33 m³', '40’: ~27 t\'a kadar, ~67 m³', '40’ High Cube: ~76 m³', 'Gabari dışı yük için Open Top, gıda için soğutmalı konteyner'],
        },
      ],
      vehicles: ['fura'],
      faq: [
        {
          q: 'Deniz taşımacılığı ne kadar sürer?',
          a: 'Çin\'den Ukrayna\'ya, Avrupa limanından teslimat dahil 55–60 günden. Kesin süre yükleme limanına ve gemi programına bağlıdır.',
        },
        {
          q: 'Hangi limanları kullanıyorsunuz?',
          a: 'En çok Gdańsk, Gdynia ve Köstence; sonra yük karayoluyla Ukrayna\'ya gider.',
        },
      ],
    },
    {
      slug: 'air',
      group: 'international',
      meta: {
        title: 'Ukrayna\'ya hava kargo',
        description:
          'Avrupa havalimanları üzerinden hava taşımacılığı, karayoluyla Ukrayna\'ya teslim. Çin\'den 14 günden, acil ve değerli yük için. Fiyat kg başına.',
      },
      card: { icon: 'air', title: 'Hava taşımacılığı', text: 'Acil ve değerli yük', price: 'kg başına' },
      h1: 'Hava taşımacılığı',
      lead: 'Mal hızlı gerektiğinde. Uçakla Avrupa havalimanlarına, sonra karayoluyla sınıra, gümrükten geçerek kapınıza.',
      bullets: ['Çin\'den 14 günden', 'Kilogram başına fiyat', 'Gümrükleme'],
      cargo: {
        title: 'Havayla neler taşınır',
        items: ['Elektronik', 'Yedek parça', 'Mal numuneleri', 'Sağlık ürünleri', 'Giyim ve aksesuar', 'Acil yedek parçalar'],
      },
      sections: [
        {
          title: 'Ne zaman hava yolu seçilmeli',
          text: 'Hava taşımacılığı denizden birkaç kat pahalı ama çok daha hızlıdır. Beklemenin taşımadan pahalıya geleceği hafif, değerli ve acil yüklere uygundur.',
        },
        {
          title: 'Ağırlık nasıl hesaplanır',
          text: 'İki ağırlıktan büyük olanı esas alınır: gerçek veya hacimsel (kilograma çevrilmiş hacim). Bu yüzden hafif ama büyük koliler daha pahalıdır.',
        },
      ],
      vehicles: ['bus'],
      faq: [
        {
          q: 'Havayla neler gönderilemez?',
          a: 'Tehlikeli maddeler, bazı bataryalar ve sıvılar için özel kurallar vardır veya kabul edilmezler. Hangi mal olduğunu talepte yazın.',
        },
      ],
    },
    {
      slug: 'poland',
      group: 'international',
      meta: {
        title: 'Ukrayna – Polonya ve Polonya – Ukrayna taşıma',
        description:
          'Polonya\'ya ve Polonya\'dan taşıma: Varşova, Wrocław, Poznań, Gdańsk, Lublin. Tır 1.090 $\'dan, panelvan 430 $\'dan, her ağırlıkta parsiyel.',
      },
      card: { icon: 'flag', title: 'Polonya', text: 'En popüler güzergâhımız', price: '430 $’dan' },
      h1: 'Ukrayna – Polonya yük taşımacılığı',
      lead: 'Polonya\'ya her hafta gidip geliyoruz: panelvan, tır veya parsiyel. Varşova, Wrocław, Poznań, Krakov, Gdańsk, Lublin ve diğer şehirler.',
      bullets: ['Panelvan 430 $\'dan, tır 1.090 $\'dan', 'Her ağırlıkta parsiyel', 'CMR ve gümrük'],
      priceFrom: '430 $’dan',
      cargo: {
        title: 'Neler taşıyoruz',
        items: ['Paletli mal', 'Ekipman', 'Mobilya', 'İnşaat malzemesi', 'Kişisel eşya', 'Araçlar ve makineler'],
      },
      sections: [
        {
          title: 'Şehirler',
          text: 'Varşova, Krakov, Wrocław, Poznań, Łódź, Gdańsk, Gdynia, Szczecin, Lublin, Rzeszów, Chełm, Katowice ve Polonya\'daki diğer tüm adresler.',
        },
        {
          title: 'Polonya limanları üzerinden',
          text: 'Gdańsk ve Gdynia, Çin\'den gelen deniz konteynerlerinin ana kapılarıdır. Konteyneri limandan alır, yükü karayoluyla Ukrayna\'ya getiririz.',
        },
      ],
      prices: {
        title: 'Yaklaşık fiyatlar',
        rows: [
          { label: 'Panelvan 2 t\'a kadar', value: '430 $’dan' },
          { label: 'Tır 22 t', value: '1.090 $’dan' },
          { label: 'Parsiyel', value: 'palet başına 0,45 $/km\'den' },
        ],
        note: 'Fiyat şehre, hacme ve dönüş yüküne bağlıdır.',
      },
      vehicles: ['bus', 'fura'],
      faq: [
        {
          q: 'Polonya\'ya teslimat ne kadar sürer?',
          a: 'Şehre ve sınırdaki beklemeye bağlıdır. Güzergâhınız için tahmini süreyi lojistik uzmanı bildirir.',
        },
      ],
    },
    {
      slug: 'customs',
      group: 'international',
      meta: {
        title: 'Polonya sınırında gümrükleme ve depo',
        description: 'Ukrayna–Polonya sınırında ithalat ve ihracat gümrüklemesi, T1, EUR.1, TIR, depolama ve aktarma.',
      },
      card: { icon: 'docs', title: 'Gümrük ve depo', text: 'Gümrükleme, depolama, aktarma', price: 'talep üzerine' },
      h1: 'Polonya sınırında gümrükleme ve depo',
      lead: 'Polonya sınırındaki ortaklarımızla belgeleri hazırlar ve yükü depolarız; böylece yük beklemeden yoluna devam eder.',
      bullets: ['İthalat, ihracat, transit', 'T1, EUR.1, EX, TIR', 'Depolama, aktarma, konsolidasyon'],
      sections: [
        {
          title: 'Gümrükleme',
          items: [
            'T1 belgesi: transitin düzenlenmesi ve takibi',
            'İthalat: malın AB\'ye girişinde gümrükleme',
            'EX belgesi: malın AB\'den ihracı',
            'EUR.1 menşe belgesi',
            'AB dışı ülkelerden (Çin, ABD, Güney Kore ve diğerleri) gelen yük için transit beyannamesi',
            'TIR karnesi: düzenleme ve takip',
          ],
        },
        {
          title: 'Depo ve lojistik',
          items: ['Depolama', 'Aktarma', 'Yük birleştirme ve ayırma', 'Taşıma aracı bulma', 'Havalimanı ve limanlardan yük alma', 'Transitteki malın satışı'],
        },
        {
          title: 'Belgeler ve danışmanlık',
          items: ['Gümrük ve taşıma belgelerinde tam destek', 'Gümrük işlemleri ve dış ticaret danışmanlığı'],
        },
      ],
      vehicles: ['fura'],
      faq: [
        { q: 'Gümrükleme ne kadar tutar?', a: 'İşleme ve yüke bağlıdır. Neyi nereye taşıdığınızı yazın, fiyatı bildirelim.' },
        { q: 'Taşıma olmadan yalnızca gümrük veya depo alabilir miyim?', a: 'Evet, gümrükleme ve depolama ayrı olarak da alınabilir.' },
      ],
    },
    {
      slug: 'asia',
      group: 'international',
      meta: {
        title: 'Asya\'dan Ukrayna\'ya yük taşıma',
        description: 'Asya\'dan yük: Türkiye, Çin, Hindistan, Vietnam. Gümrükleme dahil deniz konteyneri ve hava taşımacılığı.',
      },
      card: { icon: 'china', title: 'Asya', text: 'Türkiye, Çin, Hindistan ve diğerleri', price: 'talep üzerine' },
      h1: 'Asya\'dan Ukrayna\'ya yük taşıma',
      lead: 'Asya ülkelerinden deniz veya hava yoluyla mal getiriyoruz: tedarikçiden almaktan Ukrayna\'daki deponuza kadar.',
      bullets: ['Türkiye, Çin, Hindistan, Vietnam', 'Deniz FCL/LCL veya hava', 'Gümrük müşaviri aracılığıyla gümrükleme'],
      cargo: { title: 'Neler taşıyoruz', items: ['Ticari yük', 'Palet', 'Ekipman', 'Konteynerler'] },
      sections: [{ title: 'Nasıl taşıyoruz', text: 'Denizle komple veya grupaj konteynerde, acil yükte havayla, sonra karayoluyla Ukrayna içinde.' }],
      vehicles: ['fura'],
      faq: [
        { q: 'Asya\'dan taşıma ne kadar tutar?', a: 'Her gönderiyi ayrı hesaplarız: ülkeye, hacme, ağırlığa ve taşıma şekline göre.' },
        { q: 'Hangi belgeler gerekir?', a: 'Fatura ve mala ait belgeler; gümrüklemeyi gümrük müşaviri yapar.' },
      ],
    },
    {
      slug: 'usa',
      group: 'international',
      meta: {
        title: 'ABD – Ukrayna yük taşımacılığı',
        description: 'ABD\'den Ukrayna\'ya ve ABD\'ye yük: gümrükleme dahil deniz konteyneri ve hava taşımacılığı.',
      },
      card: { icon: 'air', title: 'ABD', text: 'Deniz ve hava, iki yönde', price: 'talep üzerine' },
      h1: 'ABD – Ukrayna yük taşımacılığı',
      lead: 'ABD ile Ukrayna arasında deniz veya hava yoluyla kapıdan kapıya taşıma organize ediyoruz.',
      bullets: ['Deniz: FCL konteyner ve LCL grupaj', 'Acil yük için hava', 'Gümrük müşaviri aracılığıyla gümrükleme'],
      cargo: { title: 'Neler taşıyoruz', items: ['Ticari yük', 'Palet', 'Ekipman', 'Konteynerler'] },
      sections: [{ title: 'Nasıl taşıyoruz', text: 'Avrupa limanları üzerinden denizle veya havayla, sonra karayoluyla adresinize.' }],
      vehicles: ['fura'],
      faq: [
        { q: 'ABD\'den taşıma ne kadar tutar?', a: 'Her gönderiyi ayrı hesaplarız: hacme, ağırlığa, şehre ve taşıma şekline göre.' },
        { q: 'Hangi belgeler gerekir?', a: 'Fatura ve mala ait belgeler; gümrüklemeyi gümrük müşaviri yapar.' },
      ],
    },
    {
      slug: 'uae',
      group: 'international',
      meta: {
        title: 'BAE\'den Ukrayna\'ya ve geri yük taşıma',
        description:
          'BAE – Ukrayna taşıma: Dubai, Şarika, Abu Dabi. Jebel Ali limanından deniz FCL ve LCL konteyner, acil yük havayla, gümrükleme.',
      },
      card: { icon: 'sea', title: 'BAE', text: 'Dubai, deniz ve hava', price: 'talep üzerine' },
      h1: 'BAE – Ukrayna yük taşımacılığı',
      lead: 'Malı Dubai, Şarika veya Abu Dabi\'deki tedarikçiden alır, deniz veya hava yoluyla getirir, gümrükler ve deponuza teslim ederiz. Ters yönde de: Ukrayna\'dan Emirlikler\'e.',
      bullets: ['Dubai, Şarika, Abu Dabi', 'Deniz FCL/LCL veya hava', 'Gümrükleme ve kapıya teslimat'],
      priceFrom: 'talep üzerine',
      intro: {
        title: 'Emirlikler\'den anahtar teslim ithalat',
        paragraphs: [
          'BAE dünyanın en büyük ticaret merkezlerinden biridir. Asya, Orta Doğu ve Afrika\'dan mallar Dubai üzerinden geçer; orada binlerce toptancı ve serbest bölge vardır.',
          'Tüm zinciri üstleniriz: tedarikçiden alma, deniz veya hava taşımacılığı, gümrükleme ve Ukrayna içinde teslimat. İki seçeneği de hesaplar, malınız için hangisinin uygun olduğunu söyleriz.',
        ],
      },
      cargo: {
        title: 'BAE\'den neler getirilir',
        items: ['Elektronik ve ev aletleri', 'Oto yedek parça ve lastik', 'Ekipman', 'İnşaat malzemesi', 'Online pazar yerleri için mal', 'Gıda ve içecek', 'Serbest bölgelerden yük'],
      },
      sections: [
        {
          title: 'Taşıma şekilleri',
          items: [
            'Deniz: büyük partiler için ana seçenek, Jebel Ali limanından (Dubai) Avrupa limanları üzerinden konteyner, sonra karayoluyla Ukrayna\'ya',
            'Komple konteyner (FCL) 20’ veya 40’: konteynerin tamamını ödersiniz',
            'Grupaj (LCL): yalnızca kendi metreküpünüzü ödersiniz',
            'Hava: Dubai havalimanları üzerinden acil, değerli ve hafif yük için',
          ],
        },
        {
          title: 'Süreç nasıl işler',
          items: [
            'Ağırlığı, hacmi, mal türünü, fatura değerini ve tedarikçinin adresini gönderirsiniz',
            'Güzergâhı, süreyi ve fiyatı kararlaştırırız',
            'Malı tedarikçiden veya serbest bölgeden alır ve sevke hazırlarız',
            'Deniz veya hava yoluyla göndeririz',
            'Gümrük müşaviri aracılığıyla Ukrayna\'da gümrükleme: beyanname, GTİP kodları, vergiler',
            'Deponuza veya adresinize teslim ederiz',
          ],
        },
      ],
      prices: {
        title: 'Fiyat neye bağlı',
        rows: [
          { label: 'Ağırlık ve hacim', value: 'kg veya m³' },
          { label: 'Taşıma şekli', value: 'deniz / hava' },
          { label: 'Mal türü ve gümrük vergisi', value: 'GTİP koduna göre' },
          { label: 'Sigorta ve paketleme', value: 'istek üzerine' },
        ],
        note: 'Fiyatı, malınız için güzergâhı hesapladıktan sonra belirleriz.',
      },
      vehicles: ['fura', 'bus'],
      faq: [
        { q: 'BAE\'den taşıma ne kadar tutar?', a: 'Her gönderiyi ayrı hesaplarız: ağırlığa, hacme, taşıma şekline ve vergilere göre. Ne taşıdığınızı yazın, hesaplayalım.' },
        { q: 'Deniz mi hava mı?', a: 'Deniz büyük ve ağır partiler içindir: daha ucuz ama yavaş. Hava, mal acil gerekiyorsa veya değerli ve hafifse uygundur.' },
        { q: 'Gümrüklemede yardımcı olur musunuz?', a: 'Evet, işlemler gümrük müşaviri aracılığıyla yapılır: beyanname, malın sınıflandırılması, vergilerin hesaplanması ve ödenmesi.' },
        { q: 'Ukrayna\'dan BAE\'ye de yük gönderiyor musunuz?', a: 'Evet, ters yönü de ihracat gümrüklemesiyle birlikte deniz veya hava yoluyla organize ediyoruz.' },
        { q: 'Hangi belgeler gerekir?', a: 'Fatura, çeki listesi ve mala ait belgeler. Diğer taşıma ve gümrük belgelerini biz hazırlarız.' },
      ],
    },
    {
      slug: 'slovenia',
      group: 'international',
      meta: {
        title: 'Ukrayna – Slovenya taşıma',
        description: 'Slovenya\'ya ve Slovenya\'dan taşıma: Ljubljana, Maribor, Koper. Komple araç, parsiyel, Koper limanı üzerinden yük.',
      },
      card: { icon: 'flag', title: 'Slovenya', text: 'Ljubljana, Maribor, Koper limanı', price: 'talep üzerine' },
      h1: 'Ukrayna – Slovenya yük taşımacılığı',
      lead: 'Slovenya\'da temsilciliğimiz var, bu yüzden bu güzergâhı iyi biliyoruz. Ukrayna ile Slovenya arasında ve Slovenya üzerinden Avrupa\'nın geri kalanına taşıyoruz.',
      bullets: ['Ljubljana, Maribor, Celje, Koper', 'Komple araç veya parsiyel', 'Koper limanı üzerinden yük'],
      cargo: {
        title: 'Neler taşıyoruz',
        items: ['Ticari yük', 'Palet', 'Ekipman', 'Taşınmada kişisel eşya', 'Koper\'den deniz konteynerleri'],
      },
      sections: [
        {
          title: 'Koper limanı',
          text: 'Koper, Slovenya\'nın Adriyatik\'teki deniz limanıdır; Asya\'dan Orta Avrupa\'ya giden yüklerin bir kısmı buradan geçer. Limandan Ukrayna\'ya veya diğer AB ülkelerine taşımayı organize ederiz.',
        },
        {
          title: 'Slovenya üzerinden',
          text: 'Slovenya; Avusturya, İtalya, Hırvatistan ve Balkanlar\'a seferler için elverişli bir noktadır. Güzergâhı adresinize göre hesaplarız.',
        },
      ],
      vehicles: ['bus', 't5', 't10', 'fura', 'coupler', 'reefer', 'carrier', 'lowbed'],
      faq: [
        {
          q: 'Slovenya\'ya taşıma ne kadar tutar?',
          a: 'Güzergâha göre hesaplarız: hacme, şehre ve şekle (komple veya parsiyel) bağlıdır. Fikir vermesi için Avrupa\'da tır 1,65 $/km\'dir.',
        },
      ],
    },
  ],

  pricesPage: {
    meta: {
      title: 'Ukrayna ve Avrupa\'da km başına taşıma fiyatları',
      description:
        'Ukrayna için yaklaşık tarifeler: panelvan 0,80 $/km\'den, 5 t 1,10\'dan, 10 t 1,35\'ten, tır 1,55\'ten. Avrupa, hamal ve taşınma fiyatları.',
    },
    h1: 'Yük taşıma fiyatları',
    lead: 'Bütçe planlamak için yaklaşık tarifeler. Kesin fiyatı lojistik uzmanı talepten sonra bildirir ve taşıma siparişine yazar.',
    ukraineTitle: 'Ukrayna içinde, komple araç',
    ukraineRows: [
      { label: 'Panelvan 2 t\'a, 20 m³\'e kadar', value: '0,80 $/km’den' },
      { label: 'Kamyon 5 t\'a kadar', value: '1,10 $/km’den' },
      { label: 'Kamyon 10 t\'a kadar', value: '1,35 $/km’den' },
      { label: 'Tır 22 t\'a kadar', value: '1,55 $/km’den' },
      { label: 'Tandem 120 m³\'e kadar', value: '1,80 $/km’den' },
      { label: 'Frigorifik tır 22 t', value: '1,80 $/km’den' },
      { label: 'Damperli kamyon / tahıl aracı', value: '2,20 $/km’den' },
      { label: 'Tanker', value: '2,20 $/km’den' },
      { label: 'Oto taşıyıcı', value: '0,90 $/km’den' },
      { label: 'Hiyaplı kamyon', value: '2,20 $/km’den' },
      { label: 'Lowbed (gabari dışı yük)', value: '2,20 $/km’den' },
      { label: 'Mobil vinç', value: 'talep üzerine' },
    ],
    extraTitle: 'Taşınma ve ek hizmetler',
    extraRows: [
      { label: 'Taşınma, komple araç 15–20 m³', value: '0,80 $/km’den' },
      { label: 'Ukrayna içinde parsiyel', value: '0,35 $/km’den' },
      { label: 'Hamal', value: '6 $/saatten', note: 'en az 2 saat' },
    ],
    europeTitle: 'Avrupa',
    europeRows: [
      { label: 'Panelvan 2 t\'a kadar', value: '1,30 $/km’den' },
      { label: 'Tır 22 t', value: '1,65 $/km’den' },
      { label: '300 kg\'a kadar palet (parsiyel)', value: '0,45 $/km’den' },
      { label: 'Ukrayna – Polonya, tır', value: '1.090 $’dan' },
      { label: 'Ukrayna – Almanya, tır', value: '2.170 $’dan' },
    ],
    note: 'Fiyatlar bilgi amaçlıdır ve değişebilir. Son tutar yüke, güzergâha ve tarihe bağlıdır.',
    factorsTitle: 'Fiyatı neler etkiler',
    factors: [
      'Mesafe ve araç tipi',
      'Yükün ağırlığı, hacmi ve özellikleri',
      'Yükleme ve boşaltma noktalarının sayısı',
      'Hamal, hidrolik lift, bekleme',
      'Bölgedeki boş araçlar ve dönüş yükleri',
      'Aciliyet',
    ],
    faq: [
      {
        q: 'Fiyatlar neden başlangıç fiyatı olarak yazılı?',
        a: 'Başlangıç tarifesi, talep gören bir güzergâhta komple araç için en düşük fiyattır. Dönüş yükü yoksa, birkaç durak veya hamal varsa daha pahalı olur.',
      },
      {
        q: 'Anlaşmadan sonra fiyat değişebilir mi?',
        a: 'Yük bilgileri ve güzergâh aynı kalırsa hayır: fiyatı taşıma siparişine yazarız.',
      },
    ],
  },

  contactsPage: {
    meta: {
      title: 'İletişim: telefon, Viber, Telegram, WhatsApp',
      description: 'GR Logistics telefon, Viber, Telegram, WhatsApp ve e-posta. Kiev, Ukrayna ve Slovenya.',
    },
    h1: 'İletişim',
    lead: 'Arayın veya sevdiğiniz mesajlaşma uygulamasından yazın. Teklif için güzergâhı, yükün ağırlığını ve hacmini belirtin.',
    aboutTitle: 'Hakkımızda',
    about: [
      'GR Logistics, Ukrayna içinde ve yurt dışına kara, deniz ve hava yoluyla yük taşımacılığı organize eder. Aracı yüke göre seçeriz: panelvandan tıra, lowbed, oto taşıyıcı veya hiyaplı kamyona. Ukrayna ve Avrupa\'da gümrüklemeyi de hallederiz.',
      'Ukrayna, Polonya ve Slovenya\'da varız. Hem şirketlerle hem bireysel müşterilerle çalışıyoruz.',
    ],
    hours: 'Siteden gelen talepler anında Telegram\'ımıza düşer',
  },

  thanksPage: {
    meta: { title: 'Talebiniz için teşekkürler', description: 'Talep alındı.' },
    h1: 'Teşekkürler, talebiniz bize ulaştı',
    lead: 'Lojistik uzmanı sizi arar, ayrıntıları netleştirir ve fiyatı bildirir. Acilse arayın veya yazın.',
    next: 'Bundan sonra ne olacak',
  },
}
