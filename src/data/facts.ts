// The figures the site quotes, in one place. Anything the calculator also uses
// is read from its constants so prose and calculator can never disagree.
// When a figure changes (new year, new Bağ-Kur base), update it here and every
// page that renders <Fact name="..."/> follows.

import { CONSTANTS_BY_YEAR } from '../scripts/constants';

const y2026 = CONSTANTS_BY_YEAR[2026];

export interface FactEntry {
  value: number;
  unit: 'tl' | 'pct' | 'count';
  label: string;
  source?: { label: string; url: string };
}

// Shared sources, so every figure from the same document points at the same page.
const SRC = {
  karar11257: {
    label: '11257 sayılı Cumhurbaşkanı Kararı (RG 30.04.2026, sayı 33239)',
    url: 'https://www.resmigazete.gov.tr/eskiler/2026/04/20260430.htm',
  },
  teblig49: {
    label: "49 Sıra No'lu SMMM ve YMM Kanunu Genel Tebliği (RG 30.12.2025)",
    url: 'https://www.resmigazete.gov.tr/eskiler/2025/12/20251230-8.htm',
  },
  vuk588: {
    label: "VUK Genel Tebliği Sıra No 588 (2026 had ve cezalar, VUK 353/11)",
    url: 'https://www.alomaliye.com/2025/12/31/vergi-usul-kanunu-genel-tebligi-sira-no-588-vuk-588/',
  },
  bagkur2026: {
    label: '2026 4/b prim oranı %35,75, PEK alt sınırı 33.030 ₺',
    url: 'https://www.alomaliye.com/2026/08/18/4-b-bag-kur-5-puan-prim-indirimi-2026/',
  },
  tarife2026: {
    label: "Gelir Vergisi Genel Tebliği Seri No 332 (2026 tarifesi, RG 31.12.2025)",
    url: 'https://www.alomaliye.com/2025/12/31/2026-yili-vergi-dilimleri/',
  },
  turmob2026: {
    label: '2026 SM, SMMM ve YMM Asgari Ücret Tarifesi, Tablo I (RG 17.12.2025, sayı 33110)',
    url: 'https://www.resmigazete.gov.tr/eskiler/2025/12/20251217-2-1.pdf',
  },
} as const;

export const facts = {
  hizmetIhracatiIndirimi: {
    value: y2026.serviceExportExemption * 100,
    unit: 'pct',
    label: 'Hizmet ihracatı kazanç indirimi oranı (2026, GVK 89/1-13)',
    source: SRC.karar11257,
  },
  // Read from the calculator. 2025: 500.000 (Tebliğ 49 md. 4/3-a); 2026 is that
  // amount raised by half the 2025 yeniden değerleme oranı (md. 4/4).
  ymmIndirimEsigi: {
    value: y2026.ymmThreshold ?? 0,
    unit: 'tl',
    label: 'YMM tasdik zorunluluğu: tek bir indirim veya istisna kalemi için eşik (2026 kazançları, tebliğdeki yöntemle hesaplanan)',
    source: SRC.teblig49,
  },
  ymmToplamEsik: {
    value: 1_120_000,
    unit: 'tl',
    label: 'YMM tasdik zorunluluğu: birden fazla istisna ve indirimin toplam eşiği (2026 kazançları, tebliğdeki yöntemle hesaplanan)',
    source: SRC.teblig49,
  },
  ymmCezaAsgari: {
    value: 400_000,
    unit: 'tl',
    label: 'YMM raporu süresinde verilmezse özel usulsüzlük cezasının alt sınırı (2026, üst sınır 4.000.000 ₺)',
    source: SRC.vuk588,
  },
  bagkurAsgariAylik: {
    value: Math.round(y2026.bagkurPremium),
    unit: 'tl',
    label: 'Bağ-Kur (4-B) asgari aylık prim, indirimsiz (2026)',
    source: SRC.bagkur2026,
  },
  bagkurIndirimliAylik: {
    value: 10_157,
    unit: 'tl',
    label: 'Bağ-Kur (4-B) asgari aylık prim, 5 puan indirimle (2026, 10.156,73 ₺)',
    source: SRC.bagkur2026,
  },
  bagkurAzamiAylik: {
    value: 106_274,
    unit: 'tl',
    label: 'Bağ-Kur (4-B) azami aylık prim, indirimsiz (2026)',
    source: SRC.bagkur2026,
  },
  damgaVergisiYillik: {
    value: Math.round(y2026.annualStampTax),
    unit: 'tl',
    label: 'Beyannamelerin yıllık toplam damga vergisi (2026, yaklaşık: 12 KDV, 4 geçici vergi, 1 yıllık beyanname)',
    source: {
      label: 'Damga Vergisi Kanunu Genel Tebliği Seri No 71 (2026 maktu tutarlar)',
      url: 'https://www.alomaliye.com/2025/12/31/damga-vergisi-kanunu-genel-tebligi-seri-no-71-2026-yili-1-sayili-tabloda-yer-alan-maktu-vergiler/',
    },
  },
  // Tablo I, aylık, işçisiz, KDV dahil (tarife notu 2). İstanbul tutarları:
  // 1. grup ve nüfusu 5 milyonun üzerindeki il sütunu (temel 1. grup tutarının
  // %35 fazlası, not 3.4). Temel 1. grup: işletme 2.662, serbest meslek 3.327.
  // Dış ticaret işlemi varsa +%10 (not 3.3); 2026'da ilk kez gerçek usule
  // girenlere ilk iki yıl %50 indirim (not 4.5).
  smmmAsgariAylik: {
    value: 4_492,
    unit: 'tl',
    label: '2026 asgari aylık defter tutma ücreti: serbest meslek kazanç defteri (İstanbul, işçisiz, KDV dahil)',
    source: SRC.turmob2026,
  },
  smmmAsgariIsletme: {
    value: 3_593,
    unit: 'tl',
    label: '2026 asgari aylık defter tutma ücreti: işletme hesabı defteri (İstanbul, işçisiz, KDV dahil)',
    source: SRC.turmob2026,
  },
  // GVK mükerrer 20: istisna tutarı tarifenin ikinci gelir dilimine bağlıdır.
  gencGirisimciIstisnasi: {
    value: y2026.taxBrackets[1][0],
    unit: 'tl',
    label: 'Genç girişimci kazanç istisnası, yıllık (2026, GVK mük. 20)',
    source: {
      label: 'GVK mükerrer 20, 2026 tarifesinin ikinci dilimi',
      url: 'https://www.muhasebenews.com/2026-yili-genc-girisimci-vergi-tesviki-uygulamasi/',
    },
  },
  // GVK mükerrer 20/B: sınır tarifenin dördüncü gelir dilimine (ücret dışı) bağlıdır.
  uygulamaOzelHesapLimiti: {
    value: y2026.taxBrackets[3][0],
    unit: 'tl',
    label: 'Mobil uygulama özel hesap istisnası yıllık sınırı (2026, GVK mük. 20/B)',
    source: {
      label: 'GVK mükerrer 20/B: tarifenin dördüncü gelir dilimi',
      url: 'https://www.mevzuat.gov.tr/mevzuatmetin/1.4.193.pdf',
    },
  },
  uygulamaOzelHesapStopaji: {
    value: 15,
    unit: 'pct',
    label: 'Mobil uygulama özel hesap stopaj oranı (banka keser, GVK mük. 20/B)',
    source: {
      label: 'GVK mükerrer 20/B (ayrıca md. 94 tevkifatı yapılmaz)',
      url: 'https://www.mevzuat.gov.tr/mevzuatmetin/1.4.193.pdf',
    },
  },
  gelirVergisiEnDusukDilim: {
    value: y2026.taxBrackets[0][1] * 100,
    unit: 'pct',
    label: 'Gelir vergisi en düşük dilim oranı',
    source: SRC.tarife2026,
  },
  gelirVergisiEnYuksekDilim: {
    value: y2026.taxBrackets[y2026.taxBrackets.length - 1][1] * 100,
    unit: 'pct',
    label: 'Gelir vergisi en yüksek dilim oranı',
    source: SRC.tarife2026,
  },
} satisfies Record<string, FactEntry>;

export type FactName = keyof typeof facts;

const tl = new Intl.NumberFormat('tr-TR', { maximumFractionDigits: 0 });

export const formatFact = (name: FactName): string => {
  const f: FactEntry = facts[name];
  if (f.unit === 'tl') return `${tl.format(f.value)} ₺`;
  if (f.unit === 'pct') return `%${tl.format(f.value)}`;
  return tl.format(f.value);
};

// The 2026 tariff, formatted for display.
export const taxBrackets2026 = y2026.taxBrackets.map(([limit, rate], i, all) => {
  const from = i === 0 ? 0 : all[i - 1][0];
  return {
    range:
      limit === Number.MAX_SAFE_INTEGER
        ? `${tl.format(from)} ₺ üzeri`
        : `${tl.format(from)} – ${tl.format(limit)} ₺`,
    rate: `%${Math.round(rate * 100)}`,
  };
});
