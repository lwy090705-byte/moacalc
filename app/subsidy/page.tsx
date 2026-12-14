import type { Metadata } from "next";
import Link from "next/link";
import SubsidyChecker from "@/components/subsidy-checker";
import ProgramBrowser from "@/components/program-browser";
import { Faq, JsonLd, PageHead, appJsonLd, breadcrumbJsonLd, faqJsonLd } from "@/components/ui";
import { CATEGORIES, PROGRAM_LIST } from "@/lib/programs";
import { FAQ_GENERAL } from "@/lib/content";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "정부지원금·숨은 환급금 30초 체커 — 30종 제도 정리",
  description:
    "나이·가구 형태·일하는 형태·소득 4가지만 고르면 받을 수 있는 정부지원금이 바로 추려집니다. 청년·구직·소상공인·주거·기초생활 30종 제도와 숨은 환급금 8종을 한곳에서 확인하세요.",
  alternates: { canonical: "/subsidy" },
  keywords: ["정부지원금 조회", "지원금 체커", "숨은 환급금", "청년 지원금", "소상공인 지원금", "2027 정부지원금"],
  openGraph: {
    title: "정부지원금·숨은 환급금 30초 체커",
    description: "4가지만 고르면 내가 받을 수 있는 제도가 추려집니다. 30종 제도 정리.",
    url: "/subsidy",
  },
};

const EXTRA_FAQ = [
  {
    q: "체커 결과에 나온 제도는 신청만 하면 받을 수 있나요?",
    a: "아닙니다. 체커는 나이·가구·일하는 형태·소득만으로 대상을 추려 주는 참고 도구입니다. 실제 수급 여부는 소득인정액, 재산, 가구원 구성, 거주 요건 등을 담당 기관이 심사해 결정합니다.",
  },
  {
    q: "30종 제도는 어떤 기준으로 골랐나요?",
    a: "전국 공통으로 신청할 수 있고, 금액이 크거나 신청자가 많은 제도를 중심으로 골랐습니다. 지자체 사업은 지역·연도별로 수백 가지라 별도로 정리하지 않았습니다.",
  },
  {
    q: "환급금은 왜 ‘누구나 조회’인가요?",
    a: "국세·지방세 미환급금, 건강보험 환급금, 휴면예금, 잠자는 보험금, 카드포인트, 미환급 통신비는 소득·나이와 상관없이 본인 인증만 하면 조회할 수 있습니다. 조건 없이 확인해 볼 가치가 있습니다.",
  },
];

export default function SubsidyPage() {
  return (
    <>
      <JsonLd data={appJsonLd("정부지원금 30초 체커", "나이·가구·일하는 형태·소득으로 받을 수 있는 정부지원금을 추려 주는 무료 도구", `${SITE.url}/subsidy`)} />
      <JsonLd data={faqJsonLd([...EXTRA_FAQ, ...FAQ_GENERAL.slice(0, 4)])} />
      <JsonLd data={breadcrumbJsonLd([{ label: "홈", href: "/" }, { label: "지원금·환급금" }], SITE.url)} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "정부지원금·환급금 제도 30종",
          numberOfItems: PROGRAM_LIST.length,
          itemListElement: PROGRAM_LIST.map((p, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: p.name,
            url: `${SITE.url}/subsidy/${p.slug}`,
          })),
        }}
      />

      <div className="shell">
        <PageHead
          trail={[{ label: "지원금·환급금" }]}
          title="정부지원금·숨은 환급금 30초 체커"
          lead={
            <>
              내가 받을 수 있는 제도는 나이·가구·일하는 형태·소득에 따라 갈립니다.{" "}
              <b>네 가지만 고르면 30종 제도에서 조건에 맞는 것</b>이 바로 추려집니다.
            </>
          }
          meta={
            <>
              <span className="badge">🎁 제도 {PROGRAM_LIST.length}종</span>
              <span>기준일 {SITE.updated}</span>
              <span>개인정보 입력 없음</span>
            </>
          }
        />

        <div className="section" style={{ paddingTop: 8 }}>
          <SubsidyChecker />
        </div>

        <section className="section" id="program-list">
          <div className="section-head">
            <div>
              <h2>제도 30종 한눈에 보기</h2>
              <p>분류를 고르거나 이름으로 검색해 보세요.</p>
            </div>
          </div>
          <ProgramBrowser />
        </section>

        <section className="section">
          <div className="section-head">
            <div>
              <h2>분류별로 보기</h2>
              <p>여섯 갈래로 나눠 정리했습니다.</p>
            </div>
          </div>
          <div className="grid-cards">
            {(Object.keys(CATEGORIES) as (keyof typeof CATEGORIES)[]).map((k) => {
              const list = PROGRAM_LIST.filter((p) => p.category === k);
              return (
                <div key={k} className="card card-pad">
                  <span className="badge amber">
                    {CATEGORIES[k].icon} {CATEGORIES[k].label}
                  </span>
                  <h3 style={{ fontSize: 15.5, margin: "10px 0 4px" }}>{list.length}개 제도</h3>
                  <p style={{ fontSize: 12.8, color: "var(--ink-soft)" }}>{CATEGORIES[k].desc}</p>
                  <ul style={{ margin: "8px 0 0", paddingLeft: 16, fontSize: 12.5, color: "var(--ink-soft)" }}>
                    {list.slice(0, 3).map((p) => (
                      <li key={p.slug}>
                        <Link href={`/subsidy/${p.slug}`} style={{ textDecoration: "underline" }}>
                          {p.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </section>

        <section className="section">
          <div className="grid-cards">
            <Link href="/subsidy/refund-guide" className="calc-card">
              <span className="emoji" aria-hidden="true">
                🔎
              </span>
              <div className="body">
                <h3>숨은 환급금 찾기 가이드</h3>
                <p>국세·지방세·건강보험·휴면예금·보험금·카드포인트, 6곳에서 찾는 방법.</p>
                <span className="go">가이드 보기 →</span>
              </div>
            </Link>
            <Link href="/subsidy/calendar-2027" className="calc-card">
              <span className="emoji" aria-hidden="true">
                🗓️
              </span>
              <div className="body">
                <h3>2027년 신청 캘린더</h3>
                <p>월별 신청 시기와 마감을 한 장에. 놓치면 그해에 못 받는 제도들.</p>
                <span className="go">캘린더 보기 →</span>
              </div>
            </Link>
          </div>
        </section>

        <section className="section">
          <div className="card card-pad prose" style={{ fontSize: 14.5 }}>
            <h2>지원금은 ‘조건’보다 ‘시기’가 중요합니다</h2>
            <p>
              같은 제도라도 신청 기간이 지나면 그해에는 받을 수 없습니다. 근로장려금처럼 정해진
              기간에만 접수하는 제도가 있는 반면, 청년월세처럼 예산이 소진되면 조기 마감되는
              제도도 있습니다. 그래서 모아계산은 제도 소개와 함께 <b>신청 시기</b>와{" "}
              <Link href="/subsidy/calendar-2027">월별 캘린더</Link>를 같이 제공합니다.
            </p>
            <p>
              또 하나, 대부분의 지원금은 <b>본인이 신청해야</b> 받을 수 있습니다. 조건에 맞는데도
              몰라서 못 받는 경우가 가장 많습니다. 체커로 후보를 추린 뒤, 각 제도의 공식 신청처에서
              최신 공고를 확인하세요.
            </p>
            <p>
              소득·재산 기준은 매년 바뀝니다. 올해 기준으로 정리했더라도 신청 전 공식 사이트에서
              다시 확인하는 것이 안전합니다.
            </p>
          </div>
        </section>

        <section className="section">
          <div className="section-head">
            <div>
              <h2>자주 묻는 질문</h2>
            </div>
          </div>
          <Faq items={[...EXTRA_FAQ, ...FAQ_GENERAL.slice(0, 4)]} />
        </section>

        <p style={{ marginTop: 18, fontSize: 12, color: "var(--muted)", lineHeight: 1.7 }}>
          모아계산은 정부·공공기관의 공식 사이트가 아니며, 신청을 대신하지 않습니다. 제도 내용과
          금액은 변경될 수 있으므로 신청 전 담당 기관의 최신 공고를 확인하세요.
        </p>
      </div>
    </>
  );
}
