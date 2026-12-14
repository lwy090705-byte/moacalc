import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Faq, JsonLd, breadcrumbJsonLd, faqJsonLd } from "@/components/ui";
import { CATEGORIES, PROGRAM_LIST, getProgram } from "@/lib/programs";
import { SITE } from "@/lib/site";

export function generateStaticParams() {
  return PROGRAM_LIST.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const p = getProgram(slug);
  if (!p) return { title: "제도를 찾을 수 없습니다" };
  const title = `${p.name} — 대상·금액·신청 방법`;
  const description = `${p.summary} ${p.amount}. ${p.who} 대상. 신청 시기와 공식 신청처를 정리했습니다.`;
  return {
    title,
    description,
    alternates: { canonical: `/subsidy/${p.slug}` },
    openGraph: { title, description, url: `/subsidy/${p.slug}`, type: "article" },
  };
}

export default async function ProgramPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getProgram(slug);
  if (!p) notFound();

  const cat = CATEGORIES[p.category];
  const related = PROGRAM_LIST.filter((x) => x.category === p.category && x.slug !== p.slug).slice(0, 3);

  return (
    <>
      <JsonLd data={faqJsonLd(p.faq)} />
      <JsonLd
        data={breadcrumbJsonLd(
          [
            { label: "홈", href: "/" },
            { label: "지원금·환급금", href: "/subsidy" },
            { label: p.name },
          ],
          SITE.url,
        )}
      />

      <div className="shell">
        <div className="page-head">
          <nav className="breadcrumb" aria-label="현재 위치">
            <Link href="/">홈</Link>
            <span className="sep" aria-hidden="true">
              /
            </span>
            <Link href="/subsidy">지원금·환급금</Link>
            <span className="sep" aria-hidden="true">
              /
            </span>
            <span>{p.name}</span>
          </nav>
          <h1>{p.name}</h1>
          <div className="lead">{p.summary}</div>
          <div className="meta-line">
            <span className="badge amber">
              {cat.icon} {cat.label}
            </span>
            <span className="badge">{p.amount}</span>
            <span>기준: {p.basis}</span>
          </div>
        </div>

        <div className="section" style={{ paddingTop: 10 }}>
          <div className="card card-pad">
            <h2 style={{ fontSize: 17, marginBottom: 12 }}>한눈에 보기</h2>
            <div className="scroll-x">
              <table className="tbl plain">
                <tbody>
                  <tr>
                    <th scope="row">대상</th>
                    <td>{p.who}</td>
                  </tr>
                  <tr>
                    <th scope="row">지원 내용</th>
                    <td>{p.amount}</td>
                  </tr>
                  <tr>
                    <th scope="row">신청 시기</th>
                    <td>{p.timing}</td>
                  </tr>
                  <tr>
                    <th scope="row">신청 방법</th>
                    <td>{p.method[0]}</td>
                  </tr>
                  <tr>
                    <th scope="row">공식 신청처</th>
                    <td>
                      <a
                        href={p.link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{ color: "var(--green)", fontWeight: 700, textDecoration: "underline" }}
                      >
                        {p.link.label} ↗
                      </a>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="btn-row" style={{ marginTop: 14 }}>
              <a className="btn btn-primary btn-sm" href={p.link.url} target="_blank" rel="noopener noreferrer">
                {p.link.label}에서 확인하기 ↗
              </a>
              <Link className="btn btn-ghost btn-sm" href="/subsidy">
                내 조건으로 진단하기
              </Link>
            </div>
          </div>
        </div>

        <section className="section">
          <div className="card card-pad prose">
            {p.guide.map((g) => (
              <section key={g.h}>
                <h2>{g.h}</h2>
                <p>{g.p}</p>
              </section>
            ))}
          </div>
        </section>

        <section className="section">
          <div className="grid-cards">
            <div className="card card-pad">
              <h2 style={{ fontSize: 15.5, marginBottom: 8 }}>지원 대상</h2>
              <ul style={{ margin: 0, paddingLeft: 18, fontSize: 13.5, lineHeight: 1.75, color: "var(--ink-soft)" }}>
                {p.target.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
            <div className="card card-pad">
              <h2 style={{ fontSize: 15.5, marginBottom: 8 }}>지원 내용</h2>
              <ul style={{ margin: 0, paddingLeft: 18, fontSize: 13.5, lineHeight: 1.75, color: "var(--ink-soft)" }}>
                {p.benefit.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </div>
            <div className="card card-pad">
              <h2 style={{ fontSize: 15.5, marginBottom: 8 }}>신청 방법</h2>
              <ol style={{ margin: 0, paddingLeft: 18, fontSize: 13.5, lineHeight: 1.75, color: "var(--ink-soft)" }}>
                {p.method.map((m) => (
                  <li key={m}>{m}</li>
                ))}
              </ol>
            </div>
            {p.documents && p.documents.length > 0 ? (
              <div className="card card-pad">
                <h2 style={{ fontSize: 15.5, marginBottom: 8 }}>준비 서류</h2>
                <ul style={{ margin: 0, paddingLeft: 18, fontSize: 13.5, lineHeight: 1.75, color: "var(--ink-soft)" }}>
                  {p.documents.map((d) => (
                    <li key={d}>{d}</li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>
        </section>

        <div className="note note-warn">
          <b>주의사항</b>
          <ul>
            {p.cautions.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </div>

        <section className="section">
          <div className="section-head">
            <h2>자주 묻는 질문</h2>
          </div>
          <Faq items={p.faq} />
        </section>

        {related.length > 0 ? (
          <section className="section">
            <div className="section-head">
              <h2>함께 보면 좋은 {cat.label}</h2>
            </div>
            <div className="grid-cards">
              {related.map((r) => (
                <Link key={r.slug} href={`/subsidy/${r.slug}`} className="program-card">
                  <span className="cat">
                    {cat.icon} {cat.label}
                  </span>
                  <h3>{r.name}</h3>
                  <span className="amount">{r.amount}</span>
                  <p>{r.summary}</p>
                </Link>
              ))}
            </div>
          </section>
        ) : null}

        <p style={{ marginTop: 18, fontSize: 12, color: "var(--muted)", lineHeight: 1.7 }}>
          기준: {p.basis}. 금액과 조건은 매년 바뀔 수 있으므로 신청 전 공식 사이트에서 최신 공고를
          확인하세요. 모아계산은 신청을 대신하지 않습니다.
        </p>
      </div>
    </>
  );
}
