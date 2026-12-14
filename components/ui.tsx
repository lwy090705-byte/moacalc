import Link from "next/link";
import type { ReactNode } from "react";
import { CALCS, GROUPS, relatedCalcs, type CalcItem } from "@/lib/site";

export function Breadcrumb({ trail }: { trail: { label: string; href?: string }[] }) {
  return (
    <nav className="breadcrumb" aria-label="현재 위치">
      <Link href="/">홈</Link>
      {trail.map((t) => (
        <span key={t.label} style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
          <span className="sep" aria-hidden="true">
            /
          </span>
          {t.href ? <Link href={t.href}>{t.label}</Link> : <span>{t.label}</span>}
        </span>
      ))}
    </nav>
  );
}

export function PageHead({
  trail,
  title,
  lead,
  meta,
}: {
  trail: { label: string; href?: string }[];
  title: string;
  lead: ReactNode;
  meta?: ReactNode;
}) {
  return (
    <div className="page-head">
      <Breadcrumb trail={trail} />
      <h1>{title}</h1>
      <div className="lead">{lead}</div>
      {meta ? <div className="meta-line">{meta}</div> : null}
    </div>
  );
}

export function Faq({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="card faq">
      {items.map((f) => (
        <details key={f.q}>
          <summary>{f.q}</summary>
          <p>{f.a}</p>
        </details>
      ))}
    </div>
  );
}

export function JsonLd({ data }: { data: unknown }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function RelatedCalcs({ path, title = "함께 보면 좋은 계산기" }: { path: string; title?: string }) {
  const items = relatedCalcs(path, 3);
  return (
    <section className="section" style={{ paddingBottom: 0 }}>
      <div className="section-head">
        <h2>{title}</h2>
      </div>
      <div className="grid-cards">
        {items.map((c) => (
          <Link key={c.path} href={c.path} className="calc-card">
            <span className="emoji" aria-hidden="true">
              {c.emoji}
            </span>
            <div className="body">
              <h3>{c.name}</h3>
              <p>{c.desc}</p>
              <span className="go">계산하기 →</span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

export function CalcGrid({ items }: { items: CalcItem[] }) {
  return (
    <div className="grid-cards">
      {items.map((c) => (
        <Link key={c.path} href={c.path} className="calc-card">
          <span className="emoji" aria-hidden="true">
            {c.emoji}
          </span>
          <div className="body">
            <h3>{c.name}</h3>
            <p>{c.desc}</p>
            <span className="go">계산하기 →</span>
          </div>
        </Link>
      ))}
    </div>
  );
}

export function GroupCards() {
  const groups = Object.entries(GROUPS) as [keyof typeof GROUPS, (typeof GROUPS)[keyof typeof GROUPS]][];
  return (
    <div className="cat-grid">
      {groups.map(([key, g]) => {
        const items = CALCS.filter((c) => c.group === key);
        return (
          <div key={key} className="cat-card" data-tone={g.tone}>
            <div className="cat-top">
              <span className="cat-emoji" aria-hidden="true">
                {g.emoji}
              </span>
              <h3>
                <Link href={g.path}>{g.label}</Link>
              </h3>
            </div>
            <p>{g.desc}</p>
            <div className="cat-links">
              {items.slice(0, 4).map((c) => (
                <Link key={c.path} href={c.path}>
                  {c.name}
                </Link>
              ))}
              {items.length > 4 ? (
                <Link href={g.path}>+{items.length - 4}개 더</Link>
              ) : null}
            </div>
          </div>
        );
      })}
    </div>
  );
}

export function faqJsonLd(items: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function appJsonLd(name: string, description: string, url: string) {
  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name,
    url,
    applicationCategory: "FinanceApplication",
    operatingSystem: "Web",
    inLanguage: "ko-KR",
    description,
    offers: { "@type": "Offer", price: "0", priceCurrency: "KRW" },
    isAccessibleForFree: true,
  };
}

export function breadcrumbJsonLd(trail: { label: string; href?: string }[], base: string) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((t, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: t.label,
      item: t.href ? `${base}${t.href}` : undefined,
    })),
  };
}
