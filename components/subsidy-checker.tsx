"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  AGE_OPTIONS,
  CATEGORIES,
  HOUSE_OPTIONS,
  INCOME_OPTIONS,
  PROGRAM_LIST,
  WORK_OPTIONS,
  answerLabels,
  matchPrograms,
  type Answers,
} from "@/lib/programs";

type Group = {
  field: keyof Answers;
  title: string;
  desc: string;
  options: { key: string; label: string; sub: string }[];
};

const GROUPS: Group[] = [
  { field: "age", title: "나이", desc: "만 나이 기준", options: AGE_OPTIONS },
  { field: "house", title: "가구 형태", desc: "함께 사는 사람", options: HOUSE_OPTIONS },
  { field: "work", title: "일하는 형태", desc: "현재 상태", options: WORK_OPTIONS },
  { field: "income", title: "연 소득", desc: "본인 기준 대략", options: INCOME_OPTIONS },
];

export default function SubsidyChecker() {
  const [answers, setAnswers] = useState<Answers>({});

  const results = useMemo(() => matchPrograms(answers), [answers]);
  const always = useMemo(() => PROGRAM_LIST.filter((p) => p.tags.always), []);
  const answered = Object.values(answers).filter(Boolean).length;
  const high = results.filter((r) => r.level === "high");

  return (
    <div className="checker">
      <div className="calc-head">
        <b>4가지만 고르면 끝</b>
        <span className="hint">
          {answered > 0 ? `${answered}/4 선택` : "선택한 조건은 서버로 전송되지 않습니다"}
        </span>
      </div>

      <div className="calc-body checker-body">
        <div className="calc-fields">
          {GROUPS.map((g) => (
            <div className="q-block" key={g.field}>
              <div className="q-title">{g.title}</div>
              <div className="q-desc">{g.desc}</div>
              <div className="opt-row">
                {g.options.map((o) => (
                  <button
                    key={`${g.field}-${o.key}-${o.label}`}
                    type="button"
                    className="opt"
                    aria-pressed={answers[g.field] === o.key}
                    onClick={() =>
                      setAnswers((prev) => ({
                        ...prev,
                        [g.field]: prev[g.field] === o.key ? undefined : (o.key as never),
                      }))
                    }
                  >
                    {o.label}
                    <span>{o.sub}</span>
                  </button>
                ))}
              </div>
            </div>
          ))}

          <div className="btn-row">
            <button type="button" className="btn btn-ghost btn-sm" onClick={() => setAnswers({})}>
              조건 초기화
            </button>
          </div>
        </div>

        <div className="result-panel" aria-live="polite">
          <div className="result-main">
            <div className="result-label">조건에 맞는 제도</div>
            <div className="result-value">
              {results.length}
              <small>개</small>
            </div>
            <div className="result-sub">
              {answered === 0
                ? "조건을 고르면 바로 추려 드립니다"
                : `${answerLabels(answers).join(" · ")}`}
            </div>
          </div>

          {answered === 0 ? (
            <div className="result-note" style={{ lineHeight: 1.8 }}>
              나이·가구·일하는 형태만 골라도 절반은 걸러집니다. 소득은 몰라도 괜찮습니다.
              <br />
              <br />
              조건과 상관없이 누구나 조회할 수 있는 <b>숨은 환급금 {always.length}종</b>은 항상
              결과에 포함됩니다.
            </div>
          ) : (
            <>
              <div className="stack-sm">
                {results.slice(0, 7).map((r) => (
                  <div className="match-item" key={r.program.slug} style={{ background: "rgba(255,255,255,.06)", borderColor: "rgba(255,255,255,.12)" }}>
                    <span className={`level-dot ${r.level === "high" ? "high" : ""}`} aria-hidden="true" />
                    <div style={{ minWidth: 0 }}>
                      <b style={{ color: "#f1f4ef", fontSize: 13.5 }}>{r.program.name}</b>
                      <p style={{ color: "rgba(238,242,238,.66)", fontSize: 11.5 }}>{r.program.amount}</p>
                    </div>
                  </div>
                ))}
                {results.length > 7 ? (
                  <p className="result-note">외 {results.length - 7}개가 더 있습니다. 아래 전체 목록에서 확인하세요.</p>
                ) : null}
                {high.length > 0 ? (
                  <p className="result-note">
                    <span style={{ color: "#8fe0bf" }}>●</span> 조건이 정확히 맞는 제도 {high.length}개
                  </p>
                ) : null}
              </div>

              <Link href="#program-list" className="btn btn-primary btn-sm" style={{ alignSelf: "flex-start" }}>
                전체 {results.length}개 제도 보기 →
              </Link>
            </>
          )}

          <div className="result-note">
            참고용 결과입니다. 실제 수급 여부는 소득인정액·재산·가구원·거주 요건을 담당 기관이
            종합 심사해 결정합니다.
          </div>
        </div>
      </div>

      <div style={{ padding: "16px 22px 20px" }}>
        <div className="chip-row">
          <span className="badge gray">누구나 조회</span>
          {always.map((p) => (
            <Link key={p.slug} href={`/subsidy/${p.slug}`} className="chip" style={{ textDecoration: "none" }}>
              {CATEGORIES[p.category].icon} {p.name}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
