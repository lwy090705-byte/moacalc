import type { Metadata } from "next";
import Link from "next/link";
import { CALCS, GROUPS, SITE } from "@/lib/site";
import { CalcGrid, Faq, JsonLd, PageHead, breadcrumbJsonLd, faqJsonLd } from "@/components/ui";

const group = GROUPS["finance"];

export const metadata: Metadata = {
  title: "생활금융 계산기 4종 — 연봉 실수령액·퇴직금·예적금·부가세",
  description:
    "월급에서 실제로 남는 돈을 계산합니다. 연봉 실수령액(4대보험·소득세), 퇴직금, 예적금 이자, 부가세·마진을 한곳에서 무료로 계산하세요.",
  alternates: { canonical: "/finance" },
  openGraph: {
    title: "생활금융 계산기 4종 — 모아계산",
    description: "연봉 실수령액·퇴직금·예적금 이자·부가세를 한곳에서.",
    url: "/finance",
  },
};

const FAQ = [
  {
    q: "월급 실수령액은 왜 회사마다 다른가요?",
    a: "비과세액(식대·차량지원), 복지포인트, 상여금 지급 방식, 부양가족 공제가 회사마다 다르기 때문입니다. 같은 연봉이라도 실수령액이 월 10만원 이상 차이 날 수 있습니다.",
  },
  {
    q: "퇴직금과 퇴직연금은 무엇이 다른가요?",
    a: "퇴직금은 회사가 직접 적립·지급하는 제도이고, 퇴직연금(DB·DC)은 금융기관에 적립하는 제도입니다. DC형은 운용 결과에 따라 금액이 달라지고, DB형은 퇴직금과 같은 방식으로 계산됩니다.",
  },
  {
    q: "이자 높은 예금이 무조건 유리한가요?",
    a: "세전 금리만 보면 안 됩니다. 비과세·저율과세 상품은 금리가 조금 낮아도 세후 수익이 더 높을 수 있고, 우대금리는 조건을 채워야 적용됩니다. 기간과 중도해지 조건도 함께 보세요.",
  },
  {
    q: "부가세를 못 내면 어떻게 되나요?",
    a: "납부기한을 넘기면 3%의 납부지연 가산세에 일별 가산세가 더해집니다. 부득이한 사유가 있으면 기한연장 신청이나 분납을 고려하고, 홈택스에서 납부 내역을 확인하세요.",
  },
];

export default function FinanceIndex() {
  return (
    <>
      <JsonLd data={faqJsonLd(FAQ)} />
      <JsonLd data={breadcrumbJsonLd([{ label: "홈", href: "/" }, { label: group.short }], SITE.url)} />
      <div className="shell">
        <PageHead
          trail={[{ label: group.short }]}
          title="생활금융 계산기"
          lead={
            <>
              연봉 계약서의 숫자, 통장에 찍히는 숫자는 다릅니다. <b>실제로 들어오고 실제로 나가는
              돈</b>을 기준으로 계산하세요.
            </>
          }
          meta={
            <>
              <span className="badge">{group.emoji} 계산기 4종</span>
              <span>기준일 {SITE.updated}</span>
              <span>무료 · 회원가입 없음</span>
            </>
          }
        />

        <section className="section">
          <CalcGrid items={CALCS.filter((c) => c.group === "finance")} />
        </section>

        <section className="section">
          <div className="card card-pad prose" style={{ fontSize: 14.5 }}>
            <h2>‘세전’과 ‘세후’를 구분하는 것에서 시작합니다</h2>
            <p>
              연봉 4,000만원과 월 300만원은 같은 말이 아닙니다. 4대보험과 소득세를 빼면 월 290만원
              안팎이 들어오고, 여기에 식대·교통비 같은 비과세 항목이 있으면 조금 달라집니다. 이직이나
              연봉 협상을 앞두고 있다면 실수령액으로 비교해야 생활비 계획이 어긋나지 않습니다.
            </p>
            <p>
              사업자라면 부가세와 마진을 함께 봐야 합니다. 고객에게 받은 부가세는 내 돈이 아니라
              잠시 맡아 둔 돈이므로, 매출이 늘 때 납부할 현금을 따로 준비해 두는 것이 안전합니다.
            </p>
            <p>
              퇴직을 앞두고 있다면 퇴직금을 미리 계산해 보세요. 평균임금에 상여금·연차수당이
              포함되므로 생각보다 금액이 클 수 있고, 14일 이내 지급 의무도 확인해 둘 필요가 있습니다.
            </p>
          </div>
        </section>

        <section className="section">
          <div className="section-head">
            <div>
              <h2>자주 묻는 질문</h2>
            </div>
          </div>
          <Faq items={FAQ} />
        </section>

        <section className="section">
          <div className="note">
            <b>다른 계산기도 필요하신가요?</b>
            <ul>
              <li>
                부동산 관련 계산은 <Link href="/real-estate">부동산 계산기</Link>에서.
              </li>
              <li>
                받을 수 있는 지원금은 <Link href="/subsidy">정부지원금 30초 체커</Link>에서.
              </li>
            </ul>
          </div>
        </section>
      </div>
    </>
  );
}
