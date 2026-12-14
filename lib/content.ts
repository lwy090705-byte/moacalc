export const FAQ_GENERAL: { q: string; a: string }[] = [
  {
    q: "이 사이트에서 지원금을 직접 신청할 수 있나요?",
    a: "아니요. 모아계산은 제도를 정리해 보여 주는 정보 사이트입니다. 각 항목의 '공식 신청처' 링크를 누르면 정부24, 복지로, 홈택스, 고용24 등 실제 신청 기관으로 이동합니다. 신청·심사·지급은 해당 기관이 담당합니다.",
  },
  {
    q: "30초 진단 결과가 실제 수급 가능성과 같은가요?",
    a: "아닙니다. 나이·가구 형태·일하는 형태·소득 구간만으로 대략적인 대상을 추려 주는 참고 결과입니다. 실제 수급 여부는 소득인정액, 재산, 가구원 구성, 거주 요건 등을 종합해 담당 기관이 심사합니다.",
  },
  {
    q: "2027년 기준인가요? 금액이 사이트와 다를 수 있나요?",
    a: "각 제도 카드에 적힌 기준연도를 함께 표시했습니다. 대부분 2025~2026년에 공표된 최신 안내를 바탕으로 했고, 2027년부터 시행 예정인 개편안은 '개정안'이라고 따로 표시했습니다. 금액과 소득 기준은 매년 바뀌므로 신청 전 공식 사이트에서 최신 내용을 확인하세요.",
  },
  {
    q: "개인정보를 입력하거나 저장하나요?",
    a: "아니요. 체커는 선택한 조건을 서버로 보내지 않고 브라우저 안에서만 계산합니다. 회원가입도 없고, 이름·주민등록번호·계좌번호를 요구하지 않습니다.",
  },
  {
    q: "숨은 환급금은 정말 찾을 수 있나요?",
    a: "국세·지방세 미환급금, 건강보험 환급금, 휴면예금, 잠자는 보험금, 카드포인트, 미환급 통신비는 본인 인증만으로 조회할 수 있습니다. 다만 소멸시효가 지난 금액은 청구가 제한될 수 있습니다.",
  },
  {
    q: "청년 기준은 만 나이인가요?",
    a: "네. 대부분 제도가 만 나이를 기준으로 하며, 청년은 만 19~34세가 일반적입니다. 병역을 마친 경우 복무기간을 최대 6년까지 나이에서 빼 주는 제도(청년미래적금 등)도 있습니다.",
  },
  {
    q: "소득이 기준을 넘으면 아무것도 못 받나요?",
    a: "그렇지 않습니다. 소득 기준이 없는 제도(카드포인트, 휴면예금, 국세·지방세 환급금 등)가 많고, 소상공인 정책자금이나 전세자금대출처럼 소득이 높아도 자산·사업 요건으로 판단하는 제도도 있습니다.",
  },
  {
    q: "지자체 지원금은 왜 적게 나오나요?",
    a: "지자체 사업은 지역·연도별로 수백 가지가 있어 변동이 심합니다. 이 사이트는 전국 공통 제도를 중심으로 정리하고, 지역 사업은 온통청년과 정부24 보조금24에서 확인하도록 안내합니다.",
  },
  {
    q: "신청했다가 거절되면 어떻게 하나요?",
    a: "거절 사유를 확인하고 소득·재산 정정, 추가 서류 제출, 이의신청 절차를 이용할 수 있습니다. 담당 기관 상담(복지로 129, 국세상담 126, 고용노동 1350)을 먼저 받는 것이 빠릅니다.",
  },
  {
    q: "정보가 틀렸거나 제안하고 싶은 제도가 있습니다.",
    a: "lwy090705@gmail.com으로 알려 주세요. 공식 출처와 함께 보내 주시면 확인 후 반영하겠습니다.",
  },
];

export interface CalendarMonth {
  month: string;
  items: { name: string; detail: string; slug?: string }[];
}

export const CALENDAR_2027: CalendarMonth[] = [
  {
    month: "1월",
    items: [
      { name: "근로·자녀장려금 반기분 신청 안내", detail: "전년 하반기 소득분 정산, 3월 신청 대상 확인" },
      { name: "청년미래적금 3차 모집", detail: "2027년 1분기 예정 · 정확한 일정은 공고 확인", slug: "youth-future-savings" },
      { name: "소상공인 정책자금 접수 시작", detail: "대리대출 1월 초, 직접대출 1월 중순경", slug: "smallbiz-policy-fund" },
    ],
  },
  {
    month: "2월",
    items: [
      { name: "기초연금 수급희망 이력관리 신청", detail: "65세 도래 예정자·탈락자 재신청 안내" },
      { name: "주거급여·생계급여 연간 조사", detail: "소득·재산 변동 신고", slug: "housing-benefit" },
    ],
  },
  {
    month: "3월",
    items: [
      { name: "근로장려금 상반기분 신청(3.1~3.15)", detail: "전년 하반기 근로소득 기준", slug: "earned-income-tax-credit" },
      { name: "국민취업지원제도 신규 참여", detail: "연중 상시, 예산 소진 시 조기 마감", slug: "national-employment-support" },
    ],
  },
  {
    month: "4월",
    items: [
      { name: "청년월세 특별지원 모집 확인", detail: "2026년부터 계속사업 · 연도별 공고", slug: "youth-monthly-rent" },
      { name: "종합소득세 신고 준비", detail: "5월 신고 전 공제·경비 점검", slug: "income-tax-correction" },
    ],
  },
  {
    month: "5월",
    items: [
      { name: "근로·자녀장려금 정기신청(5.1~6.1)", detail: "1년에 한 번, 놓치면 12월 기한 후 신청", slug: "earned-income-tax-credit" },
      { name: "종합소득세 신고·납부", detail: "5월 31일까지, 경정청구는 5년 이내" },
      { name: "청년내일저축계좌 모집", detail: "5월 초·중순 모집이 일반적", slug: "youth-savings" },
    ],
  },
  {
    month: "6월",
    items: [
      { name: "에너지바우처 신청 시작(6.15~12.31)", detail: "수급 가구는 반드시 직접 신청", slug: "energy-voucher" },
      { name: "주거급여 신규 신청", detail: "이사·계약 변경 시 즉시 신청", slug: "housing-benefit" },
    ],
  },
  {
    month: "7월",
    items: [
      { name: "에너지바우처 하절기 사용", detail: "7.1~9.30 냉방비 사용" },
      { name: "소상공인 정책자금 추가 공고", detail: "예산 소진 상황에 따라 수시", slug: "smallbiz-policy-fund" },
    ],
  },
  {
    month: "8월",
    items: [
      { name: "근로장려금 지급", detail: "정기신청분 심사 후 지급(연도별 상이)", slug: "earned-income-tax-credit" },
      { name: "청년미래적금 가입심사 결과 확인", detail: "가구원 동의 미이행 시 심사 중단", slug: "youth-future-savings" },
    ],
  },
  {
    month: "9월",
    items: [
      { name: "근로장려금 하반기분 신청(9.1~9.15)", detail: "해당 연도 상반기 소득분", slug: "earned-income-tax-credit" },
      { name: "국민내일배움카드 하반기 훈련과정", detail: "인기 과정은 조기 마감", slug: "tomorrow-card" },
    ],
  },
  {
    month: "10월",
    items: [
      { name: "에너지바우처 동절기 사용 시작", detail: "10.1부터 난방비 사용" },
      { name: "기초연금·생계급여 소득 변동 신고", detail: "연말 정산 전 확인" },
    ],
  },
  {
    month: "11월",
    items: [
      { name: "연말정산 미리보기", detail: "놓친 공제 확인, 경정청구 대상 점검", slug: "income-tax-correction" },
      { name: "노인일자리 다음 연도 모집 안내", detail: "연초 모집 전 사전 안내", slug: "senior-jobs" },
    ],
  },
  {
    month: "12월",
    items: [
      { name: "근로·자녀장려금 기한 후 신청(12.1까지)", detail: "기한 후 신청은 95%만 지급", slug: "earned-income-tax-credit" },
      { name: "에너지바우처 신청 마감(12.31)", detail: "사용은 다음 해 5.31까지", slug: "energy-voucher" },
      { name: "국세·지방세 미환급금 연말 정리", detail: "5년 소멸 전 조회", slug: "national-tax-refund" },
    ],
  },
];

export const REFUND_CHECKLIST: { name: string; where: string; slug: string; note: string }[] = [
  { name: "국세 미환급금", where: "홈택스", slug: "national-tax-refund", note: "종합소득세·부가세 신고 후 미수령분" },
  { name: "지방세 미환급금", where: "위택스", slug: "local-tax-refund", note: "자동차세·재산세 과오납" },
  { name: "건강보험 환급금", where: "국민건강보험공단", slug: "health-insurance-refund", note: "본인부담상한액 초과금 포함" },
  { name: "휴면예금·숨은 계좌", where: "내계좌 한눈에", slug: "dormant-money", note: "1천만 원 이하 즉시 지급" },
  { name: "잠자는 보험금", where: "파인", slug: "sleeping-insurance", note: "해지환급금·만기보험금" },
  { name: "카드포인트", where: "카드포인트 통합조회", slug: "card-point", note: "1포인트부터 계좌 입금" },
  { name: "미환급 통신비", where: "스마트초이스", slug: "telecom-refund", note: "해지·번호이동 후 정산금" },
  { name: "놓친 소득공제", where: "홈택스 경정청구", slug: "income-tax-correction", note: "5년 이내 환급 청구" },
];
