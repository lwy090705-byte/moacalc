import type { Metadata } from "next";
import Link from "next/link";
import { Faq, JsonLd, PageHead, breadcrumbJsonLd, faqJsonLd } from "@/components/ui";
import { CALENDAR_2027 } from "@/lib/content";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "2027년 정부지원금 신청 캘린더 — 월별 일정 총정리",
  description:
    "2027년 정부지원금·환급금 신청 시기를 월별로 정리했습니다. 근로장려금, 청년미래적금, 소상공인 정책자금, 기초연금, 주거급여 등 놓치기 쉬운 신청 시기와 마감.",
  alternates: { canonical: "/subsidy/calendar-2027" },
  keywords: ["2027 정부지원금 일정", "지원금 신청 시기", "근로장려금 신청", "청년미래적금 모집", "기초연금 신청"],
  openGraph: {
    title: "2027년 정부지원금 신청 캘린더",
    description: "월별 신청 시기와 마감을 한 장에 정리했습니다.",
    url: "/subsidy/calendar-2027",
  },
};

const FAQ = [
  {
    q: "2027년 일정이 확정된 건가요?",
    a: "아닙니다. 대부분 해마다 같은 시기에 반복되는 제도를 기준으로 정리한 예상 일정입니다. 정확한 접수 기간은 해당 연도 공고문에서 확인해야 하며, 제도 개편으로 시기가 바뀔 수 있습니다.",
  },
  {
    q: "신청 기간을 놓치면 다음 해에 받을 수 있나요?",
    a: "제도마다 다릅니다. 근로장려금처럼 다음 해에 신청할 수 있는 경우도 있고, 청년월세처럼 예산 소진 시 그해에 끝나는 경우도 있습니다. 캘린더의 시기를 달력에 미리 표시해 두세요.",
  },
  {
    q: "여러 제도를 동시에 신청할 수 있나요?",
    a: "대부분 가능합니다. 다만 같은 목적의 지원(예: 월세 지원과 주거급여)은 중복 수급이 제한될 수 있으니, 신청 전 담당 기관에 확인하세요.",
  },
  {
    q: "가장 놓치기 쉬운 제도는 무엇인가요?",
    a: "근로장려금 반기분 신청(3월·9월)과 청년미래적금 모집입니다. 반기분은 신청해야 상반기분을 받을 수 있고, 청년 적금은 모집 인원이 정해져 있어 조기 마감됩니다.",
  },
];

export default function CalendarPage() {
  return (
    <>
      <JsonLd data={faqJsonLd(FAQ)} />
      <JsonLd
        data={breadcrumbJsonLd(
          [
            { label: "홈", href: "/" },
            { label: "지원금·환급금", href: "/subsidy" },
            { label: "2027 캘린더" },
          ],
          SITE.url,
        )}
      />

      <div className="shell">
        <PageHead
          trail={[{ label: "지원금·환급금", href: "/subsidy" }, { label: "2027 캘린더" }]}
          title="2027년 정부지원금 신청 캘린더"
          lead={
            <>
              지원금은 조건보다 <b>시기</b>가 중요합니다. 그해 신청을 놓치면 다음 해까지 기다려야
              하는 제도를 월별로 정리했습니다.
            </>
          }
          meta={
            <>
              <span className="badge amber">월별 일정</span>
              <span>기준일 {SITE.updated}</span>
              <span>일정은 공고에 따라 변경될 수 있습니다</span>
            </>
          }
        />

        <section className="section" style={{ paddingTop: 12 }}>
          <div className="note note-warn" style={{ marginBottom: 16 }}>
            <b>먼저 확인하세요</b>
            아래 일정은 해마다 반복되는 제도의 통상적인 시기를 정리한 <b>예상 일정</b>입니다. 정확한
            접수 기간·금액은 해당 연도 공고문을 기준으로 확인해야 합니다.
          </div>

          <div className="timeline">
            {CALENDAR_2027.map((m) => (
              <div className="month-card" key={m.month}>
                <div className="m">{m.month}</div>
                <ul>
                  {m.items.map((item) => (
                    <li key={item.name}>
                      <b>{item.name}</b> — {item.detail}
                      {item.slug ? (
                        <>
                          {" "}
                          <Link href={`/subsidy/${item.slug}`} style={{ color: "var(--green)", fontWeight: 700 }}>
                            제도 보기
                          </Link>
                        </>
                      ) : null}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="section">
          <div className="card card-pad prose">
            <h2>캘린더를 활용하는 방법</h2>
            <p>
              ① 지금 내가 받을 수 있는 제도를 <Link href="/subsidy">30초 체커</Link>로 먼저 추리고,
              ② 그 제도의 신청 시기를 이 캘린더에서 찾아 휴대폰 달력에 표시해 두세요. ③ 신청
              시기가 다가오면 공식 사이트에서 최신 공고를 확인합니다.
            </p>
            <p>
              특히 근로장려금은 3월(상반기분)과 9월(하반기분)에 신청해야 그해 분을 받을 수 있고,
              청년미래적금·청년도약계좌는 모집 인원이 정해져 있어 조기 마감되는 경우가 많습니다.
              신청 시작일을 미리 알아 두는 것만으로 받을 수 있는 금액이 달라집니다.
            </p>
          </div>
        </section>

        <section className="section">
          <div className="section-head">
            <h2>자주 묻는 질문</h2>
          </div>
          <Faq items={FAQ} />
        </section>
      </div>
    </>
  );
}
