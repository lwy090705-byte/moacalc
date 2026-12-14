"use client";

import { useMemo, useState } from "react";
import { NumberField, ResultPanel } from "@/components/fields";
import { calcSeverance } from "@/lib/calc/finance";
import { man, num, wonMan } from "@/lib/format";

export default function SeveranceCalc() {
  const [startDate, setStartDate] = useState("2021-03-02");
  const [endDate, setEndDate] = useState("2026-12-31");
  const [last3m, setLast3m] = useState(900); // 3개월 급여 합계(만원)
  const [bonus, setBonus] = useState(600); // 연간 상여금(만원)
  const [leave, setLeave] = useState(120); // 연간 연차수당(만원)

  const result = useMemo(
    () =>
      calcSeverance({
        startDate,
        endDate,
        last3mSalary: last3m,
        annualBonus: bonus,
        annualLeavePay: leave,
      }),
    [startDate, endDate, last3m, bonus, leave],
  );

  return (
    <div className="calc">
      <div className="calc-head">
        <b>재직 정보를 입력하세요</b>
        <span className="hint">평균임금 × 30일 × 재직일수/365</span>
      </div>
      <div className="calc-body">
        <div className="calc-fields">
          <div className="field-row">
            <label className="field">
              <span className="field-label">입사일</span>
              <span className="input-box">
                <input type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} />
              </span>
            </label>
            <label className="field">
              <span className="field-label">퇴사일</span>
              <span className="input-box">
                <input type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} />
              </span>
            </label>
          </div>

          <NumberField
            label="최근 3개월 급여 합계"
            hint="세전 기본급+수당"
            value={last3m}
            onChange={setLast3m}
            unit="만원"
            step={10}
          />

          <div className="field-row">
            <NumberField
              label="연간 상여금"
              hint="3개월분만 반영"
              value={bonus}
              onChange={setBonus}
              unit="만원"
              step={10}
            />
            <NumberField
              label="연간 연차수당"
              hint="3개월분만 반영"
              value={leave}
              onChange={setLeave}
              unit="만원"
              step={10}
            />
          </div>

          <div className="note" style={{ fontSize: 12.5 }}>
            <b>퇴직금 요건</b>
            계속 근로기간이 1년 이상이고 주 15시간 이상 근무했다면 퇴직금을 받을 수 있습니다.
            퇴직금은 퇴직일로부터 14일 이내에 지급해야 합니다.
          </div>
        </div>

        <ResultPanel
          label="예상 퇴직금"
          value={result.eligible ? wonMan(result.severance) : "0원"}
          sub={
            result.eligible
              ? `재직 ${num(result.workDays)}일 (${num(result.workYears, 2)}년) · 1일 평균임금 ${num(Math.round(result.dailyWage * 10000))}원`
              : "계속 근로기간 1년 미만이라 법정 퇴직금이 발생하지 않습니다"
          }
          rows={[
            { k: "재직일수", v: `${num(result.workDays)}일` },
            { k: "3개월 임금총액", v: man(result.totalWage3m) },
            { k: "3개월 일수", v: `${num(result.periodDays)}일` },
            { k: "1일 평균임금", v: `${num(Math.round(result.dailyWage * 10000))}원` },
            { k: "1개월분", v: wonMan(result.dailyWage * 30) },
            { k: "퇴직금", v: wonMan(result.severance) },
          ]}
          note="평균임금은 퇴직 전 3개월 동안 받은 임금 총액을 그 기간의 일수로 나눈 값입니다. 상여금·연차수당은 연간 금액의 3/12만 반영했습니다. 취업규칙이 더 유리하면 그 기준을 따릅니다."
        />
      </div>
    </div>
  );
}
