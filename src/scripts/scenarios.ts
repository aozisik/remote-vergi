// Plain-number models of the two ways app income can be taxed, used by the
// mode-based calculator (src/components/Hesaplayici.astro) and its chart.
// Rates and limits come from constants.ts so they follow the yearly update.
//
// The şahıs şirketi model mirrors calculate() in calculator.ts (same costs,
// same YMM trigger) for the case with no domestic income.

import { CONSTANTS_BY_YEAR, DEFAULT_TAX_YEAR } from './constants';

const yc = CONSTANTS_BY_YEAR[DEFAULT_TAX_YEAR];

/** GVK mük. 20/B: banks withhold this share of what reaches the account. */
export const STOPAJ_20B = 0.15;
/** GVK mük. 20/B yearly limit: the fourth bracket of the income tax tariff. */
export const LIMIT_20B = yc.taxBrackets[3][0];
export const YMM_THRESHOLD = yc.ymmThreshold;
export const STAMP_TAX_YEARLY = yc.annualStampTax;
export const DEFAULTS = {
  bagkurMonthly: Math.round(yc.bagkurPremium),
  accountingMonthly: Number(yc.defaults.accountingCost),
  ymmCost: Number(yc.defaults.ymmCost),
  rates: yc.defaults.currencyRates,
};

export interface Inputs {
  /** Yearly income in TL as it reaches the account. */
  gross: number;
  bagkurMonthly: number;
  accountingMonthly: number;
  ymmCost: number;
}

export interface Outcome {
  gross: number;
  incomeTax: number;
  bagkur: number;
  accounting: number;
  stamp: number;
  ymm: number;
  net: number;
  /** 20/B only: income is over the yearly limit, so the regime does not apply. */
  overLimit: boolean;
}

/** Income tax by the progressive tariff. */
export const tariffTax = (amount: number): number => {
  let tax = 0;
  let previous = 0;
  for (const [limit, rate] of yc.taxBrackets) {
    if (amount <= previous) break;
    tax += (Math.min(amount, limit) - previous) * rate;
    previous = limit;
  }
  return tax;
};

/**
 * Mük. 20/B: 15% withheld on everything that reaches the account, no expense
 * deduction. Over the yearly limit the regime does not apply for that year and
 * the whole income is declared; shown here at the plain tariff, as an upper
 * bound without deductions.
 */
export const outcome20b = (i: Inputs): Outcome => {
  const overLimit = i.gross > LIMIT_20B;
  const incomeTax = overLimit ? tariffTax(i.gross) : i.gross * STOPAJ_20B;
  const bagkur = i.bagkurMonthly * 12;
  return {
    gross: i.gross,
    incomeTax,
    bagkur,
    accounting: 0,
    stamp: 0,
    ymm: 0,
    net: i.gross - incomeTax - bagkur,
    overLimit,
  };
};

/**
 * Şahıs şirketi with the service-export deduction, assuming its conditions
 * hold. Fixed costs are deducted first; a YMM report is needed when the
 * deduction passes the threshold.
 */
export const outcomeSahis = (i: Inputs): Outcome => {
  const bagkur = i.bagkurMonthly * 12;
  const accounting = i.accountingMonthly * 12;
  const stamp = STAMP_TAX_YEARLY;
  const fixed = bagkur + accounting + stamp;
  const provisional = (i.gross - fixed) * yc.serviceExportExemption;
  const ymm =
    YMM_THRESHOLD !== null && provisional > YMM_THRESHOLD ? i.ymmCost : 0;
  const profit = Math.max(0, i.gross - fixed - ymm);
  const taxable = profit * (1 - yc.serviceExportExemption);
  const incomeTax = tariffTax(taxable);
  return {
    gross: i.gross,
    incomeTax,
    bagkur,
    accounting,
    stamp,
    ymm,
    net: i.gross - fixed - ymm - incomeTax,
    overLimit: false,
  };
};

/** Everything that leaves the pocket except Bağ-Kur, which both routes pay. */
export const routeCost = (o: Outcome): number =>
  o.incomeTax + o.accounting + o.stamp + o.ymm;

/**
 * Yearly incomes at which the cheaper route changes, scanned up to `max`.
 * Usually one point; a second can appear where the YMM report starts.
 */
export const crossings = (
  base: Omit<Inputs, 'gross'>,
  max: number,
  step = 1_000,
): number[] => {
  const points: number[] = [];
  let previous = 0;
  for (let gross = step; gross <= max; gross += step) {
    const diff =
      outcomeSahis({ ...base, gross }).net - outcome20b({ ...base, gross }).net;
    if (
      previous !== 0 &&
      Math.sign(diff) !== Math.sign(previous) &&
      diff !== 0
    ) {
      points.push(gross);
    }
    if (diff !== 0) previous = diff;
  }
  return points;
};
