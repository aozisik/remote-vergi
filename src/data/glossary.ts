// Plain-language glossary. Each `short` is one sentence that fits in an inline
// tooltip (<Terim id="dab">DAB</Terim>); `long` is the /sozluk/ entry.

export interface Term {
  id: string;
  term: string;
  short: string;
  long?: string;
  guide?: string;
}

export const glossary: Term[] = [
  {
    id: 'hizmet-ihracati',
    term: 'Hizmet ihracatı',
    short:
      'Türkiye\'den yurt dışındaki bir müşteriye verdiğin ve müşterinin yurt dışında faydalandığı hizmet.',
    long: 'Yazılım geliştirme, tasarım, mühendislik gibi işleri yurt dışındaki bir şirkete veya kişiye yapıp ona fatura kestiğinde hizmet ihraç etmiş olursun. Şartları sağlarsan 2026\'da kazancının tamamını vergi matrahından düşebilirsin. KDV tarafında ayrı bir istisna (302 kodu) ve ayrı şartlar vardır.',
    guide: '/hizmet-ihracati/',
  },
  {
    id: 'kazanc-indirimi',
    term: 'Kazanç indirimi',
    short:
      'Hizmet ihracatı kazancının 2026\'da %100\'ünü vergi matrahından düşebilmen; şartlar sağlanırsa bu kazanca gelir vergisi çıkmaz.',
    long: 'Halk arasında "%100 istisna" denir; 2025\'te oran %80\'di. Şartlar: müşteri yurt dışında, hizmetten yalnızca yurt dışında yararlanılıyor ve kazancın tamamı beyanname son tarihine kadar Türkiye\'ye getirilmiş. TL ya da döviz fark etmez; Wise veya Payoneer bakiyesi sayılmaz.',
    guide: '/hizmet-ihracati-istisnasi/',
  },
  {
    id: 'matrah',
    term: 'Matrah',
    short:
      'Verginin üzerinden hesaplandığı tutar: gelirden giderler ve indirimler düşüldükten sonra kalan.',
  },
  {
    id: 'beyanname',
    term: 'Beyanname',
    short:
      'Vergi dairesine kazancını veya işlemlerini bildirdiğin form; yıllık gelir vergisi beyannamesi mart ayında verilir.',
  },
  {
    id: 'gecici-vergi',
    term: 'Geçici vergi',
    short:
      'Yıl içinde üçer aylık dönemlerin kazancı üzerinden peşin ödenen vergi; yıl sonunda yıllık vergiden düşülür.',
    long: 'Yılda dört kez verilir: 17 Mayıs, 17 Ağustos, 17 Kasım ve 17 Şubat. Kazancı o tarihe kadar Türkiye\'ye getirdiysen hizmet ihracatı indirimi geçici vergide de uygulanır.',
    guide: '/vergi-takvimi/',
  },
  {
    id: 'smmm',
    term: 'SMMM (mali müşavir)',
    short:
      'Serbest Muhasebeci Mali Müşavir: defterini tutan, beyannamelerini senin adına veren meslek mensubu.',
    guide: '/sahis-sirketi-maliyet/',
  },
  {
    id: 'ymm',
    term: 'YMM tasdik raporu',
    short:
      'Yeminli Mali Müşavirin kazanç indirimini doğru uyguladığını onayladığı rapor; indirim tutarı eşiği aşarsa zorunlu.',
    long: 'Eşik ciroya değil indirim tutarına bakar: 2026 kazançları için 560.000 ₺ (toplam 1.120.000 ₺), 2025 için 500.000 ₺. Rapor süresinde verilmezse indirim kaybedilebilir ve en az 400.000 ₺ ceza kesilir. Ücreti piyasada yıllık 40.000–60.000 ₺.',
    guide: '/ymm-tasdik-ucreti/',
  },
  {
    id: 'bagkur',
    term: 'Bağ-Kur (4-B)',
    short:
      'Kendi işini yapanların, örneğin şahıs şirketi sahiplerinin, ödediği sosyal güvenlik primi.',
    long: 'Vergi kaydın açılınca Bağ-Kur tescilin otomatik başlar. 2026\'da asgari prim aylık 11.808,23 ₺; zamanında öder ve borcun yoksa 5 puan indirimle 10.156,73 ₺ ödersin.',
    guide: '/sahis-sirketi-maliyet/',
  },
  {
    id: 'sahis-sirketi',
    term: 'Şahıs şirketi',
    short:
      'Ayrı tüzel kişiliği olmayan tek kişilik ticari işletme; kazancı doğrudan senin gelirin sayılır.',
    guide: '/sahis-sirketi/',
  },
  {
    id: 'serbest-meslek',
    term: 'Serbest meslek',
    short:
      'Kişisel uzmanlığa dayanan işlerin bağımsız yapılması; fatura yerine serbest meslek makbuzu düzenlenir.',
    long: 'Doktor, avukat, mimar, mühendis tipik örnektir. Hizmet ihracatı kazanç indirimi iki yapıda da uygulanır; hangisinin sana uyduğunu mali müşavirinle belirle.',
  },
  {
    id: 'mukim',
    term: 'Mukim (tam mükellef)',
    short:
      'İkametgâhı Türkiye\'de olan veya bir takvim yılında Türkiye\'de 6 aydan fazla kalan kişi; dünya çapındaki geliri Türkiye\'de vergilenir.',
  },
  {
    id: 'e-arsiv',
    term: 'e-Arşiv fatura',
    short:
      'e-Fatura sistemine kayıtlı olmayan alıcılara, yurt dışı müşteriler dahil, kesilen elektronik fatura.',
    guide: '/302-11-1-a-fatura-ornegi/',
  },
  {
    id: '302',
    term: '302 istisna kodu',
    short:
      'Hizmet ihracatı KDV istisnasının faturadaki kodu; seçilince faturaya KDV eklenmez.',
    guide: '/302-11-1-a-fatura-ornegi/',
  },
  {
    id: '20b',
    term: 'Mük. 20/B istisnası',
    short:
      'Mobil uygulama ve sosyal içerik gelirini bankadaki tek hesapta toplayanlar için istisna; banka %15 stopaj keser.',
    guide: '/20b-istisnasi/',
  },
  {
    id: 'genc-girisimci',
    term: 'Genç girişimci istisnası',
    short:
      '29 yaşını doldurmadan ilk kez mükellef olanların kazancının bir kısmını 3 yıl boyunca gelir vergisinden muaf tutan istisna.',
    guide: '/genc-girisimci-istisnasi/',
  },
  {
    id: 'kdv',
    term: 'KDV',
    short:
      'Katma değer vergisi; hizmet ihracatında istisnadır, faturaya eklenmez.',
  },
  {
    id: 'dab',
    term: 'DAB (Döviz Alım Belgesi)',
    short:
      'Bankanın, yurt dışından gelen dövizi aldığını gösteren belge; hizmet bedelinin Türkiye\'ye geldiğini kanıtlar.',
    long: 'Döviz TL\'ye çevrilince banka düzenler; dövizi hesapta tutarsan havale dekontu aynı işi görür. KDV iadesi ve kazanç indiriminin transfer şartı için sakla.',
    guide: '/yurtdisindan-odeme-alma/',
  },
  {
    id: 'stopaj',
    term: 'Stopaj',
    short:
      'Ödemeyi yapanın vergiyi kesip senin adına devlete ödemesi (tevkifat).',
  },
  {
    id: 'damga-vergisi',
    term: 'Damga vergisi',
    short:
      'Verdiğin her beyanname için ödenen sabit tutarlı vergi.',
    long: '2026\'da KDV beyannamesi başına 791 ₺, yıllık gelir vergisi beyannamesi için 1.189,50 ₺.',
  },
  {
    id: 'munhasiran',
    term: 'Münhasıran yurt dışı',
    short:
      'Hizmetten "yalnızca yurt dışında faydalanılması" şartı; uygulama mağazası gelirlerinde tartışmalıdır.',
    guide: '/app-store-play-store-vergi/',
  },
  {
    id: 'contractor',
    term: 'Contractor (sözleşmeli)',
    short:
      'Yabancı şirkete çalışan değil hizmet sağlayıcı olarak bağlanman; bordro yerine fatura kesersin.',
    guide: '/yurtdisina-remote-calismak/',
  },
  {
    id: 'eor',
    term: 'EOR (Employer of Record)',
    short:
      'Seni bordrolu çalışan olarak işe alan aracı; Türkiye\'de bordrolu olursan gelirin ücret sayılır ve hizmet ihracatı indirimi uygulanmaz.',
    guide: '/yurtdisina-remote-calismak/',
  },
  {
    id: 'mor',
    term: 'Merchant of Record',
    short:
      'Satışı kendi adına yapıp son müşteriye faturayı kesen ve satış vergilerini üstlenen aracı (Paddle, Polar gibi).',
    guide: '/merchant-of-record-vergi/',
  },
];

export const termById = (id: string): Term | undefined =>
  glossary.find((t) => t.id === id);
