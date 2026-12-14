/**
 * 계산 로직 모음 — 화면(React)과 완전히 분리해 두어 숫자 검증이 쉽습니다.
 * 모든 금액 단위는 "만원", 비율은 "%"입니다.
 */

export type RentalInput = {
  price: number; // 매매가
  deposit: number; // 보증금
  monthlyRent: number; // 월세
  loan: number; // 대출금
  rate: number; // 대출 금리(연, %)
  taxRate: number; // 취득세율(%)
  extraCost: number; // 기타 취득비용(등기·중개·법무, 만원)
  annualExpense: number; // 연간 관리비·수선비(만원)
  vacancy: number; // 공실률(%)
};

export type RentalResult = {
  acquisitionTax: number;
  totalCost: number; // 매매가 + 취득세 + 기타비용
  equity: number; // 실제 투입 자기자본
  annualRent: number; // 공실 반영 연 임대수입
  annualInterest: number;
  annualNet: number;
  grossYield: number; // 표면 수익률(연 임대수입 / 총투자)
  netYield: number; // 순수익률(연 순수익 / 총투자)
  cashOnCash: number; // 자기자본수익률(레버리지 ROE)
  monthlyCashFlow: number;
  paybackYears: number; // 자기자본 회수 기간(년)
  ltv: number;
  equityPositive: boolean;
};

export function calcRental(input: RentalInput): RentalResult {
  const price = Math.max(0, input.price || 0);
  const deposit = Math.max(0, input.deposit || 0);
  const monthlyRent = Math.max(0, input.monthlyRent || 0);
  const loan = Math.max(0, input.loan || 0);
  const rate = Math.max(0, input.rate || 0);
  const taxRate = Math.max(0, input.taxRate || 0);
  const extraCost = Math.max(0, input.extraCost || 0);
  const annualExpense = Math.max(0, input.annualExpense || 0);
  const vacancy = Math.min(100, Math.max(0, input.vacancy || 0));

  const acquisitionTax = price * (taxRate / 100);
  const totalCost = price + acquisitionTax + extraCost;
  const equity = totalCost - deposit - loan;
  const annualRent = monthlyRent * 12 * (1 - vacancy / 100);
  const annualInterest = loan * (rate / 100);
  const annualNet = annualRent - annualInterest - annualExpense;

  const equityPositive = equity > 0;
  // 표면 수익률은 관행대로 매매가 대비 연 임대수입으로 계산합니다.
  const grossYield = price > 0 ? (annualRent / price) * 100 : 0;
  const netYield = totalCost > 0 ? (annualNet / totalCost) * 100 : 0;
  const cashOnCash = equityPositive ? (annualNet / equity) * 100 : 0;
  const monthlyCashFlow = annualNet / 12;
  const paybackYears = equityPositive && annualNet > 0 ? equity / annualNet : Infinity;
  const ltv = price > 0 ? (loan / price) * 100 : 0;

  return {
    acquisitionTax,
    totalCost,
    equity,
    annualRent,
    annualInterest,
    annualNet,
    grossYield,
    netYield,
    cashOnCash,
    monthlyCashFlow,
    paybackYears,
    ltv,
    equityPositive,
  };
}

export type RepaymentMethod = "equal-payment" | "equal-principal" | "bullet";

export type LoanInput = {
  principal: number; // 대출금(만원)
  annualRate: number; // 연 금리(%)
  years: number; // 기간(년)
};

export type LoanSummary = {
  method: RepaymentMethod;
  label: string;
  monthlyFirst: number;
  monthlyLast: number;
  monthlyAverage: number;
  totalInterest: number;
  totalPayment: number;
  /** DSR 계산용 연간 원리금 상환액(만원) */
  annualDebtService: number;
};

const round1 = (n: number) => Math.round(n * 10) / 10;

/** 원리금균등: 매월 같은 금액 */
export function equalPayment(P: number, annualRate: number, years: number): LoanSummary {
  const n = Math.max(1, Math.round(years * 12));
  const r = annualRate / 100 / 12;
  const monthly = r === 0 ? P / n : (P * r) / (1 - Math.pow(1 + r, -n));
  const totalPayment = monthly * n;
  return {
    method: "equal-payment",
    label: "원리금균등",
    monthlyFirst: monthly,
    monthlyLast: monthly,
    monthlyAverage: monthly,
    totalInterest: totalPayment - P,
    totalPayment,
    annualDebtService: monthly * 12,
  };
}

/** 원금균등: 원금을 매월 똑같이 나누고, 이자는 남은 잔액에 붙임 */
export function equalPrincipal(P: number, annualRate: number, years: number): LoanSummary {
  const n = Math.max(1, Math.round(years * 12));
  const r = annualRate / 100 / 12;
  const principalPart = P / n;
  const first = principalPart + P * r;
  const last = principalPart + principalPart * r;
  // 매월 잔액에 대한 이자 합 = P*r*(n+1)/2
  const totalInterest = P * r * ((n + 1) / 2);
  const totalPayment = P + totalInterest;
  return {
    method: "equal-principal",
    label: "원금균등",
    monthlyFirst: first,
    monthlyLast: last,
    monthlyAverage: totalPayment / n,
    totalInterest,
    totalPayment,
    annualDebtService: totalPayment / years,
  };
}

/** 만기일시: 매월 이자만, 원금은 만기에 한 번 */
export function bullet(P: number, annualRate: number, years: number): LoanSummary {
  const n = Math.max(1, Math.round(years * 12));
  const r = annualRate / 100 / 12;
  const monthlyInterest = P * r;
  const totalInterest = monthlyInterest * n;
  return {
    method: "bullet",
    label: "만기일시",
    monthlyFirst: monthlyInterest,
    monthlyLast: monthlyInterest,
    monthlyAverage: monthlyInterest,
    totalInterest,
    totalPayment: P + totalInterest,
    // DSR은 만기 상환 원금을 기간으로 나눠 연간 부담에 포함해 계산합니다.
    annualDebtService: monthlyInterest * 12 + P / years,
  };
}

export function compareLoans(input: LoanInput): LoanSummary[] {
  const P = Math.max(0, input.principal || 0);
  const rate = Math.max(0, input.annualRate || 0);
  const years = Math.max(0.5, input.years || 1);
  return [equalPayment(P, rate, years), equalPrincipal(P, rate, years), bullet(P, rate, years)];
}

/** DSR(%) = 연간 원리금 상환액 / 연소득 × 100 */
export function dsr(annualDebtService: number, annualIncome: number): number {
  if (annualIncome <= 0) return 0;
  return (annualDebtService / annualIncome) * 100;
}

/** 스트레스 DSR: 가산금리를 더해 다시 계산 */
export function stressedRate(rate: number, addOn: number): number {
  return Math.max(0, rate + addOn);
}

/* ── 청약 가점 (민영주택 가점제, 84점 만점) ───────────────── */

export type CheongyakInput = {
  homelessMonths: number; // 무주택 기간(개월)
  dependents: number; // 부양가족 수(본인 제외)
  accountMonths: number; // 청약통장 가입 기간(개월)
};

export type CheongyakResult = {
  homelessScore: number;
  dependentScore: number;
  accountScore: number;
  total: number;
};

/** 무주택기간: 1년 미만 2점, 이후 1년마다 2점, 15년 이상 32점 */
export function homelessScore(months: number): number {
  const m = Math.max(0, months);
  if (m < 12) return 2;
  return Math.min(32, 2 + 2 * Math.floor(m / 12));
}

/** 부양가족: 0명 5점, 1명마다 5점, 6명 이상 35점 */
export function dependentScore(count: number): number {
  const c = Math.max(0, Math.floor(count));
  return Math.min(35, 5 + 5 * c);
}

/** 통장 가입기간: 6개월 미만 1점, 6개월~1년 2점, 이후 1년마다 1점, 15년 이상 17점 */
export function accountScore(months: number): number {
  const m = Math.max(0, months);
  if (m < 6) return 1;
  if (m < 12) return 2;
  return Math.min(17, 2 + Math.floor(m / 12));
}

export function calcCheongyak(input: CheongyakInput): CheongyakResult {
  const hs = homelessScore(input.homelessMonths);
  const ds = dependentScore(input.dependents);
  const as = accountScore(input.accountMonths);
  return {
    homelessScore: hs,
    dependentScore: ds,
    accountScore: as,
    total: hs + ds + as,
  };
}

/** 두 날짜 사이 개월 수(만 나이 기준 아님, 단순 개월 차이) */
export function monthsBetween(fromISO: string, toISO: string): number {
  if (!fromISO) return 0;
  const from = new Date(fromISO);
  const to = new Date(toISO);
  if (Number.isNaN(from.getTime()) || Number.isNaN(to.getTime())) return 0;
  let months = (to.getFullYear() - from.getFullYear()) * 12 + (to.getMonth() - from.getMonth());
  if (to.getDate() < from.getDate()) months -= 1;
  return Math.max(0, months);
}

export const round = round1;
