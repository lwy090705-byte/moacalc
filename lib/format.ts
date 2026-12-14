/** 숫자·금액 표기 도우미 (모두 만원 단위 입력을 받습니다) */

export const num = (v: number, digits = 0) =>
  Number.isFinite(v)
    ? v.toLocaleString("ko-KR", {
        minimumFractionDigits: digits,
        maximumFractionDigits: digits,
      })
    : "-";

/** 만원 단위 숫자를 "1억 2,340만원" 형태로 */
export function wonMan(man: number): string {
  if (!Number.isFinite(man)) return "-";
  const sign = man < 0 ? "-" : "";
  const abs = Math.abs(man);
  if (abs >= 10000) {
    const eok = Math.floor(abs / 10000);
    const rest = Math.round(abs % 10000);
    if (rest === 0) return `${sign}${num(eok)}억원`;
    return `${sign}${num(eok)}억 ${num(rest)}만원`;
  }
  return `${sign}${num(Math.round(abs))}만원`;
}

/** 만원 단위를 "12,340만원" 처럼 단위 유지 */
export function man(v: number, digits = 0): string {
  return `${num(v, digits)}만원`;
}

export function pct(v: number, digits = 2): string {
  if (!Number.isFinite(v)) return "-";
  return `${num(v, digits)}%`;
}

export function years(v: number): string {
  if (!Number.isFinite(v)) return "-";
  return `${num(v, 1)}년`;
}

/** 대한민국 원 단위 금액 */
export function krw(v: number): string {
  return `${num(Math.round(v))}원`;
}

export function daysBetween(fromISO: string, toISO: string): number {
  if (!fromISO || !toISO) return 0;
  const a = new Date(fromISO + "T00:00:00");
  const b = new Date(toISO + "T00:00:00");
  if (Number.isNaN(a.getTime()) || Number.isNaN(b.getTime())) return 0;
  return Math.max(0, Math.round((b.getTime() - a.getTime()) / 86400000));
}

export const todayISO = () => new Date().toISOString().slice(0, 10);
