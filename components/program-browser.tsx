"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { CATEGORIES, PROGRAM_LIST, type CategoryKey } from "@/lib/programs";

const FILTERS: { key: CategoryKey | "all"; label: string }[] = [
  { key: "all", label: `전체 ${PROGRAM_LIST.length}` },
  ...(Object.keys(CATEGORIES) as CategoryKey[]).map((k) => ({
    key: k,
    label: `${CATEGORIES[k].icon} ${CATEGORIES[k].label}`,
  })),
];

export default function ProgramBrowser() {
  const [cat, setCat] = useState<CategoryKey | "all">("all");
  const [q, setQ] = useState("");

  const items = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return PROGRAM_LIST.filter((p) => {
      if (cat !== "all" && p.category !== cat) return false;
      if (!needle) return true;
      return (
        p.name.toLowerCase().includes(needle) ||
        p.summary.toLowerCase().includes(needle) ||
        p.who.toLowerCase().includes(needle)
      );
    });
  }, [cat, q]);

  return (
    <div>
      <div className="chip-row" role="group" aria-label="분류 필터">
        {FILTERS.map((f) => (
          <button
            key={f.key}
            type="button"
            className="chip"
            aria-pressed={cat === f.key}
            onClick={() => setCat(f.key)}
          >
            {f.label}
          </button>
        ))}
      </div>

      <label className="field" style={{ marginTop: 12 }}>
        <span className="sr-only">제도 검색</span>
        <span className="input-box">
          <input
            type="search"
            value={q}
            placeholder="제도 이름·대상으로 검색 (예: 청년, 환급, 월세)"
            onChange={(e) => setQ(e.target.value)}
          />
        </span>
      </label>

      <p style={{ marginTop: 10, fontSize: 12.5, color: "var(--muted)" }}>
        {items.length}개 제도 · 항목을 누르면 대상·금액·신청 방법을 볼 수 있습니다.
      </p>

      <div className="program-grid">
        {items.map((p) => (
          <Link key={p.slug} href={`/subsidy/${p.slug}`} className="program-card">
            <span className="cat">
              {CATEGORIES[p.category].icon} {CATEGORIES[p.category].label}
            </span>
            <h3>{p.name}</h3>
            <span className="amount">{p.amount}</span>
            <p>{p.summary}</p>
          </Link>
        ))}
      </div>

      {items.length === 0 ? (
        <div className="note" style={{ marginTop: 14 }}>
          <b>검색 결과가 없습니다.</b>
          다른 단어로 검색하거나 분류를 ‘전체’로 바꿔 보세요.
        </div>
      ) : null}
    </div>
  );
}
