import type { Metadata } from "next";
import Link from "next/link";
import { Faq, JsonLd, PageHead, appJsonLd, breadcrumbJsonLd, faqJsonLd } from "@/components/ui";
import { getProgram } from "@/lib/programs";
import { REFUND_CHECKLIST } from "@/lib/content";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "숨은 환급금 찾기 — 국세·지방세·휴면예금 8곳 총정리",
  description:
    "내 이름으로 잠자고 있는 돈을 찾는 방법을 8곳으로 정리했습니다. 국세·지방세 미환급금, 건강보험 환급금, 휴면예금, 잠자는 보험금, 카드포인트, 미환급 통신비까지 조회처와 주의사항.",
  alternates: { canonical: "/subsidy/refund-guide" },
  keywords: ["숨은 환급금 조회", "국세 환급금", "휴면예금 찾기", "건강보험 환급금", "잠자는 보험금", "카드포인트 현금화"],
  openGraph: {
    title: "숨은 환급금 찾기 — 8곳 총정리",
    description: "본인 인증만으로 조회할 수 있는 내 돈 8곳을 정리했습니다.",
    url: "/subsidy/refund-guide",
  },
};

const FAQ = [
  {
    q: "환급금은 정말 있나요?",
    a: "있습니다. 국세 미환급금은 수천억원 규모로 남아 있고, 휴면예금·잠자는 보험금도 매년 수백억원이 주인을 찾지 못합니다. 대부분 본인 인증만 하면 5분 안에 조회됩니다.",
  },
  {
    q: "돈을 내야 조회할 수 있나요?",
    a: "아닙니다. 홈택스, 위택스, 내계좌 한눈에, 파인, 카드포인트 통합조회, 스마트초이스는 모두 무료입니다. 조회를 이유로 수수료를 요구하면 사기입니다.",
  },
  {
    q: "소멸시효가 지나면 못 받나요?",
    a: "국세 환급금은 5년, 지방세는 5년, 휴면예금은 5년(은행에 따라 다름)의 청구권 소멸시효가 있습니다. 지나면 서민금융진흥원을 통해 일부를 찾을 수 있지만, 먼저 조회하는 것이 확실합니다.",
  },
  {
    q: "가족 것도 조회할 수 있나요?",
    a: "본인 인증이 필요하므로 원칙적으로 본인만 조회할 수 있습니다. 다만 사망한 가족의 휴면예금·보험금은 상속인 조회 절차로 확인할 수 있습니다.",
  },
];

export default function RefundGuide() {
  return (
    <>
      <JsonLd
        data={appJsonLd(
          "숨은 환급금 찾기 가이드",
          "국세·지방세·건강보험·휴면예금·보험금·카드포인트 등 숨은 환급금을 찾는 방법",
          `${SITE.url}/subsidy/refund-guide`,
        )}
      />
      <JsonLd data={faqJsonLd(FAQ)} />
      <JsonLd
        data={breadcrumbJsonLd(
          [
            { label: "홈", href: "/" },
            { label: "지원금·환급금", href: "/subsidy" },
            { label: "숨은 환급금 가이드" },
          ],
          SITE.url,
        )}
      />

      <div className="shell">
        <PageHead
          trail={[{ label: "지원금·환급금", href: "/subsidy" }, { label: "숨은 환급금" }]}
          title="숨은 환급금 찾기 가이드"
          lead={
            <>
              내가 낸 세금, 해지한 보험, 잊고 있던 계좌에 <b>내 돈이 남아 있을 수 있습니다.</b>{" "}
              본인 인증만 하면 5분 안에 확인할 수 있는 8곳을 정리했습니다.
            </>
          }
          meta={
            <>
              <span className="badge amber">누구나 조회</span>
              <span>기준일 {SITE.updated}</span>
              <span>무료 조회</span>
            </>
          }
        />

        <section className="section">
          <div className="section-head">
            <div>
              <h2>8곳 체크리스트</h2>
              <p>위에서부터 순서대로 확인하면 대부분 찾을 수 있습니다.</p>
            </div>
          </div>
          <div className="grid-cards">
            {REFUND_CHECKLIST.map((r, i) => {
              const p = getProgram(r.slug);
              return (
                <Link key={r.slug} href={`/subsidy/${r.slug}`} className="program-card">
                  <span className="cat">
                    {String(i + 1).padStart(2, "0")} · {r.where}
                  </span>
                  <h3>{r.name}</h3>
                  <p>{r.note}</p>
                  {p ? <span className="amount">{p.amount}</span> : null}
                </Link>
              );
            })}
          </div>
        </section>

        <section className="section">
          <div className="card card-pad prose">
            <h2>왜 내 돈이 남아 있을까요</h2>
            <p>
              세금은 신고·납부 과정에서 실제로 내야 할 금액보다 많이 걷히는 경우가 생깁니다. 연말정산
              공제가 빠지지 않았거나, 중간예납을 과다하게 냈거나, 감면·경정 결정으로 세액이 줄어든
              경우입니다. 국세청은 이런 금액을 환급 대상으로 잡아 두지만, <b>계좌를 등록하지 않으면
              지급되지 않고 그대로 남습니다.</b>
            </p>
            <p>
              휴면예금은 5년 이상 거래가 없어 은행이 별도로 관리하는 예금입니다. 잠자는 보험금은
              해지환급금이나 만기보험금을 받지 않아 남은 금액입니다. 카드포인트와 미환급 통신비도
              소액이지만 찾지 않으면 사라집니다.
            </p>

            <h2>조회할 때 주의할 점</h2>
            <ul>
              <li>
                <b>조회는 무료입니다.</b> 수수료를 요구하거나 앱 설치를 강요하면 사기입니다.
              </li>
              <li>
                <b>공식 앱·사이트에서 직접</b> 조회하세요. 문자로 온 링크는 피하세요.
              </li>
              <li>
                계좌 비밀번호·공인인증서 비밀번호를 전화로 알려 달라는 요구는 절대 응하지 마세요.
              </li>
              <li>본인 명의 계좌로만 환급됩니다. 타인 계좌로 받아 달라는 요청은 사기입니다.</li>
            </ul>

            <h2>한 번에 확인하는 순서</h2>
            <p>
              ① 홈택스에서 국세 미환급금 → ② 위택스에서 지방세 미환급금 → ③ 내계좌 한눈에에서
              휴면예금 → ④ 파인에서 잠자는 보험금 → ⑤ 카드포인트 통합조회 → ⑥ 스마트초이스에서
              미환급 통신비 순서로 확인하면 20분 안에 끝납니다. 건강보험 환급금은 국민건강보험공단
              앱에서 따로 확인합니다.
            </p>

            <h2>5년이 지나면 사라집니다</h2>
            <p>
              국세 환급금은 5년의 소멸시효가 있습니다. 오래된 직장, 잠깐 했던 사업, 프리랜서로 일했던
              해의 신고 내역까지 한 번에 조회되므로, 이직이나 폐업이 있었던 해가 있다면 특히 확인해
              볼 만합니다. 1년에 한 번, 연말정산 시즌에 맞춰 조회하는 습관이 좋습니다.
            </p>
          </div>
        </section>

        <section className="section">
          <div className="section-head">
            <h2>자주 묻는 질문</h2>
          </div>
          <Faq items={FAQ} />
        </section>

        <div className="section" style={{ paddingTop: 0 }}>
          <div className="btn-row">
            <Link href="/subsidy" className="btn btn-primary btn-sm">
              지원금 30초 체커
            </Link>
            <Link href="/subsidy/calendar-2027" className="btn btn-ghost btn-sm">
              2027 신청 캘린더
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
