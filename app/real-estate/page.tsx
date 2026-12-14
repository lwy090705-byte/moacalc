import type { Metadata } from "next";
import Link from "next/link";
import { CALCS, GROUPS, SITE } from "@/lib/site";
import { CalcGrid, Faq, JsonLd, PageHead, breadcrumbJsonLd, faqJsonLd } from "@/components/ui";

const group = GROUPS["real-estate"];

export const metadata: Metadata = {
  title: "부동산 계산기 5종 — 임대수익률·대출·청약·복비·취득세",
  description:
    "부동산 계약 전에 필요한 계산기를 모았습니다. 임대수익률, 대출이자·DSR, 청약 가점, 중개수수료(복비), 취득세를 한곳에서 무료로 계산하세요.",
  alternates: { canonical: "/real-estate" },
  openGraph: {
    title: "부동산 계산기 5종 — 모아계산",
    description: "임대수익률·대출·청약·복비·취득세를 한곳에서.",
    url: "/real-estate",
  },
};

const FAQ = [
  {
    q: "부동산 계산기는 어떤 순서로 보면 좋나요?",
    a: "매수 전이라면 ① 취득세로 초기 비용을 확인하고 ② 대출이자·DSR로 월 부담을 계산한 뒤 ③ 임대수익률로 수익성을 판단하세요. 계약 단계라면 중개수수료를 미리 계산해 두면 협의할 때 도움이 됩니다.",
  },
  {
    q: "수익률은 어느 정도면 좋은가요?",
    a: "표면 수익률 기준으로 상가·오피스텔은 연 5% 이상을, 아파트 임대는 3% 안팎을 기준으로 보는 경우가 많습니다. 다만 금리와 공실률에 따라 실제 수익은 크게 달라지므로 순 수익률과 자기자본 수익률을 함께 보세요.",
  },
  {
    q: "청약 가점이 낮으면 어떻게 하나요?",
    a: "가점제는 일반공급 물량의 일부에만 적용됩니다. 추첨제 물량, 특별공급(신혼부부·생애최초·다자녀), 가점제 미적용 단지를 함께 노리는 것이 현실적입니다.",
  },
  {
    q: "계산 결과와 실제 금액이 다른 이유는?",
    a: "세율·요율은 법령과 지자체 조례에 따라 달라지고, 금리는 신용도·상품·시점에 따라 바뀝니다. 이 사이트의 계산은 참고용이며, 계약 전 공식 기관과 전문가 확인이 필요합니다.",
  },
];

export default function RealEstateIndex() {
  return (
    <>
      <JsonLd data={faqJsonLd(FAQ)} />
      <JsonLd data={breadcrumbJsonLd([{ label: "홈", href: "/" }, { label: group.short }], SITE.url)} />
      <div className="shell">
        <PageHead
          trail={[{ label: group.short }]}
          title="부동산 계산기"
          lead={
            <>
              집을 사고, 빌려주고, 빌릴 때 필요한 숫자를 한곳에 모았습니다. 계약서에 도장을 찍기 전에{" "}
              <b>초기 비용과 매달 나가는 돈, 남는 돈</b>을 먼저 확인하세요.
            </>
          }
          meta={
            <>
              <span className="badge">{group.emoji} 계산기 5종</span>
              <span>기준일 {SITE.updated}</span>
              <span>무료 · 회원가입 없음</span>
            </>
          }
        />

        <section className="section">
          <CalcGrid items={CALCS.filter((c) => c.group === "real-estate")} />
        </section>

        <section className="section">
          <div className="section-head">
            <div>
              <h2>매수 전 3단계 점검</h2>
              <p>이 순서로 계산하면 빠뜨리는 항목이 줄어듭니다.</p>
            </div>
          </div>
          <div className="grid-cards">
            <div className="card card-pad">
              <span className="badge">STEP 1</span>
              <h3 style={{ fontSize: 16, margin: "10px 0 4px" }}>
                <Link href="/real-estate/acquisition-tax">취득세로 초기 비용 확인</Link>
              </h3>
              <p style={{ fontSize: 13, color: "var(--ink-soft)" }}>
                취득세·지방교육세·농특세를 합친 실제 부대비용. 주택 수와 지역에 따라 1~12%까지
                달라집니다.
              </p>
            </div>
            <div className="card card-pad">
              <span className="badge">STEP 2</span>
              <h3 style={{ fontSize: 16, margin: "10px 0 4px" }}>
                <Link href="/real-estate/loan">대출이자·DSR로 월 부담 확인</Link>
              </h3>
              <p style={{ fontSize: 13, color: "var(--ink-soft)" }}>
                상환방식에 따라 총 이자가 수백만원 차이. 내 소득으로 DSR 40%를 넘지 않는지 확인합니다.
              </p>
            </div>
            <div className="card card-pad">
              <span className="badge">STEP 3</span>
              <h3 style={{ fontSize: 16, margin: "10px 0 4px" }}>
                <Link href="/real-estate/rental-yield">임대수익률로 수익성 판단</Link>
              </h3>
              <p style={{ fontSize: 13, color: "var(--ink-soft)" }}>
                취득세·공실·이자를 모두 반영한 순 수익률과 자기자본 수익률을 확인합니다.
              </p>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="card card-pad prose" style={{ fontSize: 14.5 }}>
            <h2>부동산 계산, 무엇부터 봐야 할까요</h2>
            <p>
              매매 광고에는 ‘수익률 6%’, ‘월세 200만원’ 같은 숫자가 크게 적혀 있습니다. 하지만 실제로
              손에 남는 돈은 취득세, 대출이자, 공실, 수선비에 따라 크게 달라집니다. 그래서 모아계산은
              계산기를 따로 두지 않고 <b>초기 비용 → 월 부담 → 수익성</b> 순서로 이어 볼 수 있게
              배치했습니다.
            </p>
            <p>
              전세·월세 계약이라면 중개수수료가 얼마인지 먼저 확인하세요. 법정 상한이 있음에도
              모르고 계약하면 수십만원을 더 내는 경우가 흔합니다. 청약을 준비 중이라면 가점을
              계산해 두고, 부족하면 특별공급 요건을 함께 살펴보는 것이 현실적입니다.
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
      </div>
    </>
  );
}
