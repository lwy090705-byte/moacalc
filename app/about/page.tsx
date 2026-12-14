import type { Metadata } from "next";
import Link from "next/link";
import { PageHead, JsonLd, breadcrumbJsonLd } from "@/components/ui";
import { CALCS, SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "모아계산 소개 — 왜 만들었고 무엇을 계산하나",
  description:
    "모아계산은 부동산·정부지원금·생활금융 계산기를 한곳에 모은 무료 정보 사이트입니다. 만든 이유, 계산 기준, 정보의 한계와 문의 방법을 안내합니다.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ label: "홈", href: "/" }, { label: "소개" }], SITE.url)} />
      <div className="shell">
        <PageHead
          trail={[{ label: "소개" }]}
          title="모아계산을 소개합니다"
          lead={
            <>
              부동산·정부지원금·생활금융 계산기를 한곳에 모은 <b>무료 정보 사이트</b>입니다. 회원가입도
              결제도 없고, 입력한 값은 브라우저 밖으로 나가지 않습니다.
            </>
          }
          meta={
            <>
              <span className="badge">계산기·가이드 {CALCS.length}종</span>
              <span>기준일 {SITE.updated}</span>
              <span>{SITE.email}</span>
            </>
          }
        />

        <section className="section">
          <div className="card card-pad prose">
            <h2>만든 이유</h2>
            <p>
              부동산을 알아보다 보면 수익률은 한 사이트, 대출 이자는 은행 앱, 청약 가점은 또 다른
              사이트에서 계산해야 합니다. 계산기는 넘치는데, 내 상황에 맞는 숫자를 한 번에 보여 주는
              곳은 드뭅니다. 그래서 부동산·정부지원금·생활금융 세 갈래의 계산기를 한곳에 모았습니다.
            </p>
            <p>
              숫자만 던져 주는 계산기보다, <b>어떤 값을 넣어야 하는지 / 결과가 어떤 뜻인지 / 무엇을
              조심해야 하는지</b>를 함께 보여 주는 계산기를 목표로 합니다.
            </p>

            <h2>무엇을 계산할 수 있나요</h2>
            <ul>
              {CALCS.map((c) => (
                <li key={c.path}>
                  <Link href={c.path}>{c.name}</Link> — {c.desc}
                </li>
              ))}
            </ul>

            <h2>계산 기준과 한계</h2>
            <p>
              모든 계산은 공개된 법령·요율·통계를 바탕으로 한 <b>추정치</b>입니다. 세율과 요율은
              법령·조례·금융기관 약관에 따라 달라지고, 개별 사안의 특례·감면은 반영하지 못합니다.
              계약·신고·대출 실행 전에는 반드시 공식 기관과 전문가의 확인을 받으세요.
            </p>
            <p>
              정부지원금 정보는 전국 공통 제도를 중심으로 정리했고, 금액·조건은 매년 바뀝니다. 신청
              전 해당 기관의 최신 공고를 확인하는 것이 안전합니다.
            </p>

            <h2>개인정보</h2>
            <p>
              계산기에 입력한 값은 서버로 전송되거나 저장되지 않습니다. 이름·주민등록번호·계좌번호를
              요구하지 않습니다. 자세한 내용은 <Link href="/privacy">개인정보처리방침</Link>을
              확인하세요.
            </p>

            <h2>문의·제안</h2>
            <p>
              필요한 계산기, 틀린 내용, 개선 의견은 <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
              로 보내 주세요. 공식 출처와 함께 알려 주시면 확인 후 반영하겠습니다.
            </p>
          </div>
        </section>

        <div className="section" style={{ paddingTop: 0 }}>
          <div className="btn-row">
            <Link href="/" className="btn btn-primary btn-sm">
              계산기 전체 보기
            </Link>
            <Link href="/subsidy" className="btn btn-ghost btn-sm">
              지원금 30초 체커
            </Link>
            <Link href="/terms" className="btn btn-ghost btn-sm">
              이용약관
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
