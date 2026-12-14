/** 생활금융 계산 로직 — 화면과 분리된 순수 함수. 금액 단위는 만원입니다. */

/* ── 연봉 실수령액 ─────────────────────────────────────────── */

export type SalaryInput = {
  annualSalary: number; // 연봉(만원)
  dependents: number; // 부양가족 수(본인 포함)
  children: number; // 20세 이하 자녀 수
};

/** 자녀세액공제(만원) */
export function childTaxCredit(children: number): number {
  const n = Math.max(0, Math.floor(children));
  if (n <= 0) return 0;
  if (n === 1) return 25;
  if (n === 2) return 55;
  return 55 + 40 * (n - 2);
}

export type SalaryResult = {
  monthlyGross: number;
  pension: number;
  health: number;
  care: number;
  employment: number;
  insuranceTotal: number;
  incomeTaxYear: number;
  localTaxYear: number;
  taxTotalYear: number;
  monthlyNet: number;
  annualNet: number;
  effectiveRate: number;
};

/** 2025~2026년 기준 4대보험료율(근로자 부담) */
const RATE = {
  pension: 0.045,
  health: 0.03545,
  careOfHealth: 0.1295, // 장기요양 = 건강보험료 × 12.95%
  employment: 0.009,
};

/** 국민연금 기준소득월액 상·하한(만원) */
const PENSION_CAP = 637;
const PENSION_FLOOR = 39;

/** 근로소득공제(만원) */
export function earnedIncomeDeduction(totalSalary: number): number {
  if (totalSalary <= 500) return totalSalary * 0.7;
  if (totalSalary <= 1500) return 350 + (totalSalary - 500) * 0.4;
  if (totalSalary <= 4500) return 550 + (totalSalary - 1500) * 0.15;
  if (totalSalary <= 10000) return 1200 + (totalSalary - 4500) * 0.05;
  return 1475 + (totalSalary - 10000) * 0.02;
}

/** 종합소득세 누진세율(만원 단위 과세표준) */
export function incomeTaxBase(taxBase: number): number {
  const table: { limit: number; rate: number; deduction: number }[] = [
    { limit: 1400, rate: 0.06, deduction: 0 },
    { limit: 5000, rate: 0.15, deduction: 126 },
    { limit: 8800, rate: 0.24, deduction: 576 },
    { limit: 15000, rate: 0.35, deduction: 1544 },
    { limit: 30000, rate: 0.38, deduction: 1994 },
    { limit: 50000, rate: 0.4, deduction: 2594 },
    { limit: 100000, rate: 0.42, deduction: 3594 },
    { limit: Infinity, rate: 0.45, deduction: 6594 },
  ];
  const row = table.find((r) => taxBase <= r.limit) ?? table[table.length - 1];
  return Math.max(0, taxBase * row.rate - row.deduction);
}

/** 근로소득세액공제 한도(총급여 기준) */
function earnedTaxCreditLimit(totalSalary: number): number {
  if (totalSalary <= 3300) return 74;
  if (totalSalary <= 7000) return 66;
  if (totalSalary <= 12000) return 50;
  return 20;
}

export function calcSalary(input: SalaryInput): SalaryResult {
  const annualSalary = Math.max(0, input.annualSalary || 0);
  const dependents = Math.max(1, Math.floor(input.dependents || 1));
  const children = Math.max(0, Math.floor(input.children || 0));
  const monthlyGross = annualSalary / 12;

  const pensionBase = Math.min(PENSION_CAP, Math.max(PENSION_FLOOR, monthlyGross));
  const pension = pensionBase * RATE.pension;
  const health = monthlyGross * RATE.health;
  const care = health * RATE.careOfHealth;
  const employment = monthlyGross * RATE.employment;
  const insuranceTotal = pension + health + care + employment;

  // 연말정산 기준 소득세 추정
  const insuranceYear = insuranceTotal * 12;
  const earnedDeduction = earnedIncomeDeduction(annualSalary);
  const earnedIncome = Math.max(0, annualSalary - earnedDeduction);
  const personalDeduction = 150 * dependents;
  const incomeDeduction = personalDeduction + pension * 12 + health * 12 + care * 12;
  const taxBase = Math.max(0, earnedIncome - incomeDeduction);

  const calculated = incomeTaxBase(taxBase);
  // 근로소득세액공제: 130만원 이하 55%, 초과분 30% (한도 적용)
  const rawCredit =
    calculated <= 130 ? calculated * 0.55 : 71.5 + (calculated - 130) * 0.3;
  const credit = Math.min(rawCredit, earnedTaxCreditLimit(annualSalary));
  const standardCredit = 13; // 표준세액공제(만원)
  const childCredit = childTaxCredit(children);
  const incomeTaxYear = Math.max(0, calculated - credit - standardCredit - childCredit);
  const localTaxYear = incomeTaxYear * 0.1;
  const taxTotalYear = incomeTaxYear + localTaxYear;

  const annualNet = annualSalary - insuranceYear - taxTotalYear;

  return {
    monthlyGross,
    pension,
    health,
    care,
    employment,
    insuranceTotal,
    incomeTaxYear,
    localTaxYear,
    taxTotalYear,
    monthlyNet: annualNet / 12,
    annualNet,
    effectiveRate: annualSalary > 0 ? ((insuranceYear + taxTotalYear) / annualSalary) * 100 : 0,
  };
}

/* ── 퇴직금 ───────────────────────────────────────────────── */

export type SeveranceInput = {
  startDate: string;
  endDate: string;
  last3mSalary: number; // 최근 3개월 급여 총액(만원)
  annualBonus: number; // 연간 상여금(만원, 3개월분만 반영)
  annualLeavePay: number; // 연간 연차수당(만원, 3개월분만 반영)
};

export type SeveranceResult = {
  workDays: number;
  workYears: number;
  periodDays: number;
  bonusPortion: number;
  totalWage3m: number;
  dailyWage: number;
  severance: number;
  eligible: boolean;
};

function datesBetween(a: string, b: string): number {
  if (!a || !b) return 0;
  const from = new Date(`${a}T00:00:00`);
  const to = new Date(`${b}T00:00:00`);
  if (Number.isNaN(from.getTime()) || Number.isNaN(to.getTime())) return 0;
  return Math.max(0, Math.round((to.getTime() - from.getTime()) / 86400000));
}

export function calcSeverance(input: SeveranceInput): SeveranceResult {
  const workDays = datesBetween(input.startDate, input.endDate);
  const workYears = workDays / 365;
  // 퇴직 전 3개월의 실제 일수
  const endDate = input.endDate ? new Date(`${input.endDate}T00:00:00`) : new Date();
  const start3m = new Date(endDate);
  start3m.setMonth(start3m.getMonth() - 3);
  const periodDays = Math.max(1, Math.round((endDate.getTime() - start3m.getTime()) / 86400000));

  const last3m = Math.max(0, input.last3mSalary || 0);
  const bonusPortion = Math.max(0, input.annualBonus || 0) * (3 / 12);
  const leavePortion = Math.max(0, input.annualLeavePay || 0) * (3 / 12);
  const totalWage3m = last3m + bonusPortion + leavePortion;
  const dailyWage = totalWage3m / periodDays;
  const severance = dailyWage * 30 * (workDays / 365);

  return {
    workDays,
    workYears,
    periodDays,
    bonusPortion: bonusPortion + leavePortion,
    totalWage3m,
    dailyWage,
    severance: workDays >= 365 ? severance : 0,
    eligible: workDays >= 365,
  };
}

/* ── 예적금 이자 ──────────────────────────────────────────── */

export type SavingsInput = {
  mode: "lump" | "monthly"; // 거치식 / 적립식
  amount: number; // 예치금 또는 월 납입액(만원)
  annualRate: number; // 연 이율(%)
  months: number; // 기간(개월)
  compound: "simple" | "monthly"; // 단리 / 월복리
  tax: "general" | "none" | "reduced"; // 15.4% / 비과세 / 9.5%
};

export type SavingsResult = {
  principal: number;
  interest: number;
  tax: number;
  afterTaxInterest: number;
  maturity: number;
  annualized: number;
};

const TAX_RATE = { general: 0.154, none: 0, reduced: 0.095 } as const;

export function calcSavings(input: SavingsInput): SavingsResult {
  const amount = Math.max(0, input.amount || 0);
  const rate = Math.max(0, input.annualRate || 0) / 100;
  const months = Math.max(0, Math.floor(input.months || 0));
  const taxRate = TAX_RATE[input.tax] ?? TAX_RATE.general;

  let principal: number;
  let interest: number;

  if (input.mode === "lump") {
    principal = amount;
    if (input.compound === "monthly") {
      const growth = Math.pow(1 + rate / 12, months);
      interest = principal * growth - principal;
    } else {
      interest = principal * rate * (months / 12);
    }
  } else {
    principal = amount * months;
    if (input.compound === "monthly") {
      // 매월 초 납입 후 매월 복리
      let total = 0;
      for (let i = 0; i < months; i += 1) {
        total = (total + amount) * (1 + rate / 12);
      }
      interest = total - principal;
    } else {
      // 매월 납입 단리: 마지막 납입은 이자 없음
      let sum = 0;
      for (let i = 0; i < months; i += 1) {
        sum += amount * rate * ((months - i) / 12);
      }
      interest = sum;
    }
  }

  const tax = interest * taxRate;
  const afterTaxInterest = interest - tax;
  const annualized =
    principal > 0 && months > 0 ? (afterTaxInterest / principal) * (12 / months) * 100 : 0;

  return {
    principal,
    interest,
    tax,
    afterTaxInterest,
    maturity: principal + afterTaxInterest,
    annualized,
  };
}

/* ── 부가세·마진 ──────────────────────────────────────────── */

export type VatInput = {
  salePrice: number; // 판매가(만원)
  saleIncludesVat: boolean;
  purchasePrice: number; // 매입가(만원)
  purchaseIncludesVat: boolean;
  vatRate: number; // 부가세율(%)
};

export type VatResult = {
  saleSupply: number;
  saleVat: number;
  purchaseSupply: number;
  purchaseVat: number;
  vatToPay: number;
  margin: number;
  marginRate: number;
  saleTotal: number;
};

export function calcVat(input: VatInput): VatResult {
  const rate = Math.max(0, input.vatRate || 0) / 100;
  const sale = Math.max(0, input.salePrice || 0);
  const purchase = Math.max(0, input.purchasePrice || 0);

  const saleSupply = input.saleIncludesVat ? sale / (1 + rate) : sale;
  const saleVat = saleSupply * rate;
  const purchaseSupply = input.purchaseIncludesVat ? purchase / (1 + rate) : purchase;
  const purchaseVat = purchaseSupply * rate;

  const margin = saleSupply - purchaseSupply;

  return {
    saleSupply,
    saleVat,
    purchaseSupply,
    purchaseVat,
    vatToPay: saleVat - purchaseVat,
    margin,
    marginRate: purchaseSupply > 0 ? (margin / purchaseSupply) * 100 : 0,
    saleTotal: saleSupply + saleVat,
  };
}

/* ── 중개수수료 ───────────────────────────────────────────── */

export type BrokerDeal = "sale" | "lease";

export type BrokerResult = {
  base: number; // 요율 적용 기준 금액(환산보증금 포함)
  rate: number; // 적용 요율(%)
  cap: number | null; // 한도액(만원)
  uncappedFee: number;
  fee: number;
  vat: number;
  total: number;
  tier: string;
};

const SALE_TIERS = [
  { limit: 5000, rate: 0.6, cap: 25 },
  { limit: 20000, rate: 0.5, cap: 80 },
  { limit: 90000, rate: 0.4, cap: null },
  { limit: 120000, rate: 0.5, cap: null },
  { limit: 150000, rate: 0.6, cap: null },
  { limit: Infinity, rate: 0.7, cap: null },
];

const LEASE_TIERS = [
  { limit: 5000, rate: 0.5, cap: 20 },
  { limit: 10000, rate: 0.4, cap: 30 },
  { limit: 60000, rate: 0.3, cap: null },
  { limit: 120000, rate: 0.4, cap: null },
  { limit: 150000, rate: 0.5, cap: null },
  { limit: Infinity, rate: 0.6, cap: null },
];

export function convertedDeposit(deposit: number, monthlyRent: number): number {
  if (!monthlyRent) return deposit;
  const factor = deposit + monthlyRent * 100 < 5000 ? 70 : 100;
  return deposit + monthlyRent * factor;
}

export function calcBroker(input: {
  deal: BrokerDeal;
  amount: number; // 매매가 또는 보증금(만원)
  monthlyRent?: number;
  customRate?: number; // 협의 요율(%)
  includeVat?: boolean;
}): BrokerResult {
  const monthly = Math.max(0, input.monthlyRent || 0);
  const base = input.deal === "lease" ? convertedDeposit(Math.max(0, input.amount || 0), monthly) : Math.max(0, input.amount || 0);
  const tiers = input.deal === "sale" ? SALE_TIERS : LEASE_TIERS;
  const tier = tiers.find((t) => base < t.limit) ?? tiers[tiers.length - 1];
  const rate = input.customRate && input.customRate > 0 ? input.customRate : tier.rate;
  const uncappedFee = (base * rate) / 100;
  const cap = input.customRate && input.customRate > 0 ? null : tier.cap;
  const fee = cap ? Math.min(uncappedFee, cap) : uncappedFee;
  const vat = input.includeVat ? fee * 0.1 : 0;

  return {
    base,
    rate,
    cap,
    uncappedFee,
    fee,
    vat,
    total: fee + vat,
    tier:
      tier.limit === Infinity
        ? `${(tiers[tiers.length - 2].limit / 10000).toFixed(0)}억원 이상`
        : `${(tier.limit / 10000).toFixed(1)}억원 미만`,
  };
}

/* ── 취득세 ───────────────────────────────────────────────── */

export type AcqType = "house" | "commercial";

export type AcqInput = {
  type: AcqType;
  price: number; // 취득가액(만원)
  houses: number; // 취득 후 보유 주택 수
  regulated: boolean; // 조정대상지역
  over85: boolean; // 전용면적 85㎡ 초과
  firstHome: boolean; // 생애최초
};

export type AcqResult = {
  baseRate: number; // 취득세율(%)
  acquisitionTax: number;
  localEdu: number;
  ruralTax: number;
  total: number;
  totalRate: number;
  discount: number;
  note: string;
};

export function houseRate(price: number, houses: number, regulated: boolean): number {
  if (houses >= 4) return 12;
  if (houses === 3) return 8;
  if (houses === 2) return regulated ? 8 : basicHouseRate(price);
  return basicHouseRate(price);
}

function basicHouseRate(price: number): number {
  if (price <= 60000) return 1;
  if (price <= 90000) return Number(((price / 10000) * (2 / 3) - 3).toFixed(2));
  return 3;
}

export function calcAcquisition(input: AcqInput): AcqResult {
  const price = Math.max(0, input.price || 0);
  let baseRate: number;
  let note = "";

  if (input.type === "commercial") {
    baseRate = 4;
    note = "상가·오피스텔(업무용)·토지는 취득세 4% + 지방교육세 0.4% + 농어촌특별세 0.2%가 적용됩니다.";
  } else {
    baseRate = houseRate(price, Math.max(1, input.houses), input.regulated);
    note =
      input.houses >= 2
        ? `${input.houses}주택 취득 기준입니다. 조정대상지역 여부와 주택 수에 따라 세율이 크게 달라집니다.`
        : "1주택 취득 기준입니다. 6억~9억원 구간은 취득가액에 따라 1~3%로 계산됩니다.";
  }

  const acquisitionTaxRaw = (price * baseRate) / 100;
  const discount =
    input.type === "house" && input.houses === 1 && input.firstHome
      ? Math.min(acquisitionTaxRaw, 200)
      : 0;
  const acquisitionTax = Math.max(0, acquisitionTaxRaw - discount);

  const localEduRate = Math.min(baseRate * 0.1, 0.4);
  const localEdu = (price * localEduRate) / 100;
  const ruralTax =
    input.type === "commercial" || (input.over85 && (input.houses >= 2 || price > 60000))
      ? (price * 0.2) / 100
      : 0;

  const total = acquisitionTax + localEdu + ruralTax;

  if (discount > 0) {
    note += " 생애최초 감면은 지자체 조례에 따라 200만원 한도로 적용했습니다.";
  }

  return {
    baseRate,
    acquisitionTax,
    localEdu,
    ruralTax,
    total,
    totalRate: price > 0 ? (total / price) * 100 : 0,
    discount,
    note,
  };
}
