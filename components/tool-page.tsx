import type { ReactNode } from "react";
import Link from "next/link";
import { Faq, JsonLd, PageHead, RelatedCalcs, appJsonLd, breadcrumbJsonLd, faqJsonLd } from "@/components/ui";
import { DISCLAIMER, GROUPS, SITE, calcByPath } from "@/lib/site";

export default function ToolPage({
  path,
  lead,
  tags,
  children,
  guideTitle = "결과를 이렇게 읽으세요",
  guide,
  faq,
  note,
}: {
  path: string;
  lead: ReactNode;
  tags?: string[];
  children: ReactNode;
  guideTitle?: string;
  guide: ReactNode;
  faq: { q: string; a: string }[];
  note?: ReactNode;
}) {
  const calc = calcByPath(path);
  if (!calc) return null;
  const group = GROUPS[calc.group];
  const trail = [
    { label: group.short, href: group.path },
    { label: calc.name },
  ];

  return (
    <>
      <JsonLd data={appJsonLd(calc.h1, calc.desc, `${SITE.url}${path}`)} />
      <JsonLd data={faqJsonLd(faq)} />
      <JsonLd data={breadcrumbJsonLd([{ label: "홈", href: "/" }, ...trail], SITE.url)} />

      <div className="shell">
        <PageHead
          trail={trail}
          title={calc.h1}
          lead={lead}
          meta={
            <>
              <span className="badge">{group.emoji} {group.label}</span>
              <span>기준일 {SITE.updated}</span>
              <span>무료 · 회원가입 없음</span>
            </>
          }
        />

        {children}

        {tags && tags.length > 0 ? (
          <div className="chip-row" style={{ marginTop: 14 }}>
            {tags.map((t) => (
              <span key={t} className="badge gray">
                #{t}
              </span>
            ))}
          </div>
        ) : null}

        <section className="section">
          <div className="card card-pad prose">
            <h2>{guideTitle}</h2>
            {guide}
          </div>
        </section>

        {note ? <div className="note note-warn">{note}</div> : null}

        <section className="section" style={{ paddingBottom: 0 }}>
          <div className="section-head">
            <h2>자주 묻는 질문</h2>
          </div>
          <Faq items={faq} />
        </section>

        <p style={{ marginTop: 18, fontSize: 12, color: "var(--muted)", lineHeight: 1.7 }}>
          {DISCLAIMER}
        </p>

        <div className="section" style={{ paddingTop: 8 }}>
          <Link href={group.path} className="badge">
            ← {group.label} 전체 보기
          </Link>
        </div>

        <RelatedCalcs path={path} />
      </div>
    </>
  );
}
