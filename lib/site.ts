export const SITE = {
  name: "모아계산",
  en: "MOACALC",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://moacalc.kr",
  tagline: "부동산 · 정부지원금 · 생활금융 계산기를 한곳에",
  description:
    "임대수익률·대출이자·DSR·청약가점·중개수수료·취득세부터 연봉 실수령액·퇴직금·예적금 이자·부가세까지, 30초면 끝나는 무료 계산기·가이드 12종과 지원·환급 제도 30종(지원 19 + 환급 11) 정리.",
  email: "lwy090705@gmail.com",
  adsenseClient: "ca-pub-3800755907918334",
  adsenseScript:
    "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-3800755907918334",
  updated: "2026-12-15",
};

export type GroupKey = "real-estate" | "subsidy" | "finance";

export const GROUPS: Record<
  GroupKey,
  { label: string; short: string; path: string; emoji: string; desc: string; tone: string }
> = {
  "real-estate": {
    label: "부동산 계산기",
    short: "부동산",
    path: "/real-estate",
    emoji: "🏢",
    desc: "집을 사고, 빌려주고, 빌릴 때 필요한 숫자를 한 번에",
    tone: "teal",
  },
  subsidy: {
    label: "정부지원금·환급금",
    short: "지원금",
    path: "/subsidy",
    emoji: "🎁",
    desc: "내 조건으로 받을 수 있는 제도와 잠자는 내 돈 찾기",
    tone: "amber",
  },
  finance: {
    label: "생활금융 계산기",
    short: "생활금융",
    path: "/finance",
    emoji: "💳",
    desc: "월급·퇴직금·이자·부가세, 통장에 실제로 들어오는 금액",
    tone: "indigo",
  },
};

export type CalcItem = {
  /** 사이트 안에서의 경로 */
  path: string;
  /** 짧은 이름 (네비·카드) */
  name: string;
  /** 페이지 제목(H1) */
  h1: string;
  /** 카드 설명 */
  desc: string;
  emoji: string;
  group: GroupKey;
  keywords: string[];
};

export const CALCS: CalcItem[] = [
  {
    path: "/real-estate/rental-yield",
    name: "임대수익률",
    h1: "임대수익률 계산기",
    desc: "취득세·공실·대출이자까지 반영한 진짜 수익률과 월 현금흐름",
    emoji: "🏠",
    group: "real-estate",
    keywords: ["임대수익률 계산기", "상가 수익률", "오피스텔 수익률", "월세 수익률", "자기자본수익률"],
  },
  {
    path: "/real-estate/loan",
    name: "대출이자·DSR",
    h1: "대출이자·DSR 계산기",
    desc: "원리금균등·원금균등·만기일시 3가지를 나란히 비교하고 DSR까지",
    emoji: "🏦",
    group: "real-estate",
    keywords: ["대출이자 계산기", "DSR 계산기", "원리금균등", "원금균등", "스트레스 DSR"],
  },
  {
    path: "/real-estate/cheongyak",
    name: "청약 가점",
    h1: "청약 가점 계산기",
    desc: "무주택 기간·부양가족·통장 기간으로 84점 만점 가점을 바로 확인",
    emoji: "📋",
    group: "real-estate",
    keywords: ["청약 가점 계산기", "청약 가점제", "무주택 기간 점수", "민영주택 가점"],
  },
  {
    path: "/real-estate/broker-fee",
    name: "중개수수료",
    h1: "부동산 중개수수료(복비) 계산기",
    desc: "매매·전세·월세별 법정 상한 요율과 한도액으로 복비를 계산",
    emoji: "🤝",
    group: "real-estate",
    keywords: ["중개수수료 계산기", "복비 계산", "부동산 수수료 요율", "월세 복비"],
  },
  {
    path: "/real-estate/acquisition-tax",
    name: "취득세",
    h1: "취득세 계산기",
    desc: "주택 수·조정대상지역·면적에 따른 취득세와 지방교육세·농특세",
    emoji: "🧾",
    group: "real-estate",
    keywords: ["취득세 계산기", "취득세율", "다주택 취득세", "농어촌특별세", "지방교육세"],
  },
  {
    path: "/subsidy",
    name: "지원금 30초 체커",
    h1: "정부지원금·숨은 환급금 30초 체커",
    desc: "나이·가구·일하는 형태·소득 4가지만 고르면 받을 수 있는 제도가 나옵니다",
    emoji: "🎁",
    group: "subsidy",
    keywords: ["정부지원금 조회", "지원금 체커", "숨은 환급금", "2027 정부지원금"],
  },
  {
    path: "/subsidy/refund-guide",
    name: "환급금 가이드",
    h1: "숨은 환급금 찾기 가이드",
    desc: "국세·지방세·건강보험·휴면예금·잠자는 보험금까지 6곳에서 찾는 법",
    emoji: "🔎",
    group: "subsidy",
    keywords: ["숨은 환급금 조회", "국세 환급금", "휴면예금 찾기", "건강보험 환급금"],
  },
  {
    path: "/subsidy/calendar-2027",
    name: "2027 지원금 캘린더",
    h1: "2027년 정부지원금 신청 캘린더",
    desc: "월별로 놓치기 쉬운 신청 시기와 마감을 한 장에 정리",
    emoji: "🗓️",
    group: "subsidy",
    keywords: ["2027 정부지원금 일정", "지원금 신청 시기", "근로장려금 신청", "청년지원금 일정"],
  },
  {
    path: "/finance/salary",
    name: "연봉 실수령액",
    h1: "연봉 실수령액 계산기",
    desc: "4대보험과 소득세를 빼고 통장에 들어오는 월 실수령액",
    emoji: "💰",
    group: "finance",
    keywords: ["연봉 실수령액", "실수령액 계산기", "4대보험 계산", "월급 실수령액"],
  },
  {
    path: "/finance/severance",
    name: "퇴직금",
    h1: "퇴직금 계산기",
    desc: "입사일·퇴사일과 최근 3개월 급여로 법정 퇴직금을 계산",
    emoji: "🧳",
    group: "finance",
    keywords: ["퇴직금 계산기", "평균임금", "퇴직금 산정", "1년 미만 퇴직금"],
  },
  {
    path: "/finance/savings",
    name: "예적금 이자",
    h1: "예적금 이자 계산기",
    desc: "단리·월복리, 이자과세 15.4%까지 반영한 만기 수령액",
    emoji: "🏧",
    group: "finance",
    keywords: ["예금 이자 계산기", "적금 이자 계산", "단리 복리", "이자과세 15.4"],
  },
  {
    path: "/finance/vat",
    name: "부가세·마진",
    h1: "부가세·마진 계산기",
    desc: "판매가에서 부가세를 분리하고 원가 대비 마진율을 확인",
    emoji: "🧮",
    group: "finance",
    keywords: ["부가세 계산기", "마진율 계산", "부가세 포함 가격", "매출 마진"],
  },
];

export const calcsByGroup = (group: GroupKey) => CALCS.filter((c) => c.group === group);

export const calcByPath = (path: string) => CALCS.find((c) => c.path === path);

export const relatedCalcs = (path: string, limit = 3) => {
  const self = calcByPath(path);
  if (!self) return CALCS.slice(0, limit);
  const same = CALCS.filter((c) => c.group === self.group && c.path !== path);
  const others = CALCS.filter((c) => c.group !== self.group);
  return [...same, ...others].slice(0, limit);
};

export const NAV = [
  { href: "/real-estate", label: "부동산" },
  { href: "/subsidy", label: "지원금·환급금" },
  { href: "/finance", label: "생활금융" },
  { href: "/subsidy/calendar-2027", label: "2027 캘린더" },
  { href: "/about", label: "소개" },
];

export const DISCLAIMER =
  "모아계산의 모든 결과는 입력값으로 계산한 참고용 추정치입니다. 세율·요율·금리는 법령과 계약 조건에 따라 달라지므로, 실제 계약·신고 전에는 반드시 공식 기관과 전문가 확인을 받으세요.";
