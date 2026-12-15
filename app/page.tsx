import type { Metadata } from "next";
import Link from "next/link";
import { CALCS, GROUPS, SITE } from "@/lib/site";
import { GroupCards, CalcGrid, Faq, JsonLd, faqJsonLd } from "@/components/ui";

export const metadata: Metadata = {
  title: "모아계산 — 부동산·지원금·생활금융 계산기·가이드 12종 무료",
  description:
    "임대수익률·대출이자·DSR·청약가점·중개수수료·취득세·연봉 실수령액·퇴직금·예적금 이자·부가세까지. 회원가입 없이 30초면 끝나는 무료 계산기와 지원·환급 제도 30종(지원 19 + 환급 11) 정리를 한곳에서.",
  alternates: { canonical: "/" },
};

const HOME_FAQ = [
  {
    q: "모아계산은 무료인가요?",
    a: "네. 모든 계산기와 정부지원금 정리는 무료입니다. 회원가입도, 결제도 없습니다.",
  },
  {
    q: "입력한 금액이 저장되거나 전송되나요?",
    a: "아니요. 모든 계산은 방문자의 브라우저 안에서만 이뤄지고, 입력값을 서버로 보내거나 저장하지 않습니다. 이름·주민등록번호·계좌번호를 요구하지도 않습니다.",
  },
  {
    q: "계산 결과를 그대로 믿어도 되나요?",
    a: "참고용으로만 사용하세요. 세율·요율·금리는 법령과 계약 조건에 따라 달라지고, 금융기관·지자체의 실제 산정 방식과 몇 원 단위에서 차이가 날 수 있습니다. 계약·신고 전에는 공식 기관이나 전문가 확인을 권합니다.",
  },
  {
    q: "정부지원금을 여기서 신청할 수 있나요?",
    a: "아니요. 모아계산은 제도를 정리해 보여 주는 정보 사이트입니다. 각 제도의 공식 신청처(정부24, 복지로, 홈택스, 고용24 등)로 이동해 신청해야 합니다.",
  },
  {
    q: "새 계산기를 요청하고 싶어요.",
    a: `필요한 계산기나 틀린 내용이 있으면 ${SITE.email}로 알려 주세요. 확인 후 반영하겠습니다.`,
  },
];

const STEPS = [
  { n: "01", t: "필요한 계산기를 고릅니다", d: "부동산·지원금·생활금융 세 갈래에서 찾으면 됩니다." },
  { n: "02", t: "몇 개의 숫자만 입력합니다", d: "모르는 항목은 비워 두어도 기본값으로 계산됩니다." },
  { n: "03", t: "결과와 해석을 함께 봅니다", d: "왜 그런 결과가 나왔는지, 무엇을 조심해야 하는지까지 정리했습니다." },
];

export default function HomePage() {
  const popular = [
    "/real-estate/rental-yield",
    "/finance/salary",
    "/subsidy",
    "/real-estate/loan",
    "/real-estate/acquisition-tax",
    "/finance/severance",
    "/real-estate/broker-fee",
    "/finance/savings",
    "/real-estate/cheongyak",
  ]
    .map((p) => CALCS.find((c) => c.path === p))
    .filter((c): c is (typeof CALCS)[number] => Boolean(c));

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: SITE.name,
          alternateName: SITE.en,
          url: SITE.url,
          inLanguage: "ko-KR",
          description: SITE.description,
        }}
      />
      <JsonLd data={faqJsonLd(HOME_FAQ)} />

      <section className="hero">
        <div className="shell hero-in">
          <span className="eyebrow">부동산 · 지원금 · 생활금융 · 계산기·가이드 12종</span>
          <h1>
            숫자만 넣으면
            <br />
            <em>답이 나오는 계산기</em>
          </h1>
          <p className="hero-lead">
            집을 살 때, 빌려줄 때, 월급을 받을 때, 받을 수 있는 지원금이 궁금할 때.
            흩어져 있던 계산기를 <b>모아계산</b> 한곳에 모았습니다. 회원가입 없이, 입력값은
            브라우저 밖으로 나가지 않습니다.
          </p>

          <div className="hero-stats">
            <div className="stat">
              <b>12종</b>
              <span>계산기·가이드 · 무료</span>
            </div>
            <div className="stat">
              <b>30종</b>
              <span>지원 19 · 환급 11</span>
            </div>
            <div className="stat">
              <b>0원</b>
              <span>이용료 · 회원가입</span>
            </div>
          </div>

          <div className="hero-actions">
            <Link href="#popular" className="btn btn-primary">
              계산기 바로 쓰기
            </Link>
            <Link href="/subsidy" className="btn btn-ghost">
              내 지원금 찾기 →
            </Link>
          </div>
        </div>
      </section>

      <div className="shell">
        <GroupCards />
      </div>

      <section className="section shell" id="popular">
        <div className="section-head">
          <div>
            <h2>많이 찾는 계산기</h2>
            <p>검색으로 가장 많이 들어오는 순서대로 모았습니다.</p>
          </div>
        </div>
        <CalcGrid items={popular.slice(0, 6)} />
      </section>

      <section className="section shell">
        <div className="section-head">
          <div>
            <h2>{GROUPS["real-estate"].emoji} 부동산 계산기</h2>
            <p>매수·임대·청약, 계약 전에 확인해야 할 숫자들.</p>
          </div>
          <Link href="/real-estate">전체 보기 →</Link>
        </div>
        <CalcGrid items={CALCS.filter((c) => c.group === "real-estate")} />
      </section>

      <section className="section shell">
        <div className="section-head">
          <div>
            <h2>{GROUPS.subsidy.emoji} 정부지원금 · 숨은 환급금</h2>
            <p>내 조건으로 받을 수 있는 제도와, 잠자고 있는 내 돈.</p>
          </div>
          <Link href="/subsidy">30초 체커 →</Link>
        </div>
        <div className="card card-pad" style={{ background: "linear-gradient(150deg,#fdf8ee,#fff)" }}>
          <div style={{ display: "grid", gap: 10 }}>
            <span className="badge amber">4가지만 고르면 끝</span>
            <h3 style={{ fontSize: 20 }}>나이 · 가구 형태 · 일하는 형태 · 소득</h3>
            <p style={{ fontSize: 14, color: "var(--ink-soft)", maxWidth: 640 }}>
              네 가지만 고르면 받을 수 있는 제도가 바로 추려집니다. 조건과 상관없이 누구나 조회할 수
              있는 숨은 환급금 8곳과 보조금24까지 함께 확인하세요.
            </p>
            <div className="btn-row" style={{ marginTop: 4 }}>
              <Link href="/subsidy" className="btn btn-primary btn-sm">
                지원금 30초 체커
              </Link>
              <Link href="/subsidy/refund-guide" className="btn btn-ghost btn-sm">
                숨은 환급금 가이드
              </Link>
              <Link href="/subsidy/calendar-2027" className="btn btn-ghost btn-sm">
                2027 신청 캘린더
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section shell">
        <div className="section-head">
          <div>
            <h2>{GROUPS.finance.emoji} 생활금융 계산기</h2>
            <p>통장에 실제로 들어오는 돈, 실제로 내는 돈.</p>
          </div>
          <Link href="/finance">전체 보기 →</Link>
        </div>
        <CalcGrid items={CALCS.filter((c) => c.group === "finance")} />
      </section>

      <section className="section shell">
        <div className="section-head">
          <div>
            <h2>쓰는 방법</h2>
            <p>설명서가 필요 없는 계산기를 만들었습니다.</p>
          </div>
        </div>
        <div className="grid-cards">
          {STEPS.map((s) => (
            <div key={s.n} className="card card-pad">
              <span className="badge">{s.n}</span>
              <h3 style={{ fontSize: 16, margin: "10px 0 4px" }}>{s.t}</h3>
              <p style={{ fontSize: 13, color: "var(--ink-soft)" }}>{s.d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section shell">
        <div className="section-head">
          <div>
            <h2>모아계산을 만든 이유</h2>
          </div>
        </div>
        <div className="card card-pad prose" style={{ fontSize: 14.5 }}>
          <p>
            부동산을 알아보다 보면 수익률은 한 사이트, 대출 이자는 은행 앱, 청약 가점은 또 다른
            사이트에서 계산해야 합니다. 계산기는 넘치는데, 내 상황에 맞는 숫자를 한 번에 보여 주는
            곳은 드뭅니다. 그래서 <b>부동산·정부지원금·생활금융</b> 세 갈래의 계산기를 한곳에 모아
            <b> 모아계산</b>을 만들었습니다.
          </p>
          <p>
            모든 계산기는 ① 어떤 값을 넣어야 하는지 ② 결과가 어떤 뜻인지 ③ 무엇을 조심해야 하는지를
            함께 보여 줍니다. 숫자 하나만 던져 주는 계산기보다, 그 숫자를 어떻게 쓸지 판단하는 데
            도움이 되는 계산기를 목표로 합니다.
          </p>
          <p>
            계산기는 계속 늘립니다. 필요한 계산기가 있으면{" "}
            <a href={`mailto:${SITE.email}`}>{SITE.email}</a>로 알려 주세요.
          </p>
        </div>
      </section>

      <section className="section shell">
        <div className="section-head">
          <div>
            <h2>자주 묻는 질문</h2>
          </div>
        </div>
        <Faq items={HOME_FAQ} />
      </section>
    </>
  );
}
