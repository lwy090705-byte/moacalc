"use client";

import { useMemo, useState } from "react";
import { NumberField, ResultPanel } from "@/components/fields";
import { calcCheongyak, monthsBetween } from "@/lib/calc/realestate";
import { num, pct } from "@/lib/format";

const TODAY = "2026-12-15";

export default function CheongyakCalc() {
  const [homelessFrom, setHomelessFrom] = useState("2018-01-01");
  const [accountFrom, setAccountFrom] = useState("2019-06-01");
  const [dependents, setDependents] = useState(2);

  const homelessMonths = monthsBetween(homelessFrom, TODAY);
  const accountMonths = monthsBetween(accountFrom, TODAY);

  const result = useMemo(
    () =>
      calcCheongyak({
        homelessMonths,
        dependents,
        accountMonths,
      }),
    [homelessMonths, dependents, accountMonths],
  );

  return (
    <div className="calc">
      <div className="calc-head">
        <b>가점 항목을 입력하세요</b>
        <span className="hint">민영주택 가점제 84점 만점 기준</span>
      </div>
      <div className="calc-body">
        <div className="calc-fields">
          <label className="field">
            <span className="field-label">
              무주택 기간 시작일
              <span className="hint">{num(homelessMonths / 12, 1)}년</span>
            </span>
            <span className="input-box">
              <input type="date" value={homelessFrom} onChange={(e) => setHomelessFrom(e.target.value)} />
            </span>
          </label>

          <label className="field">
            <span className="field-label">
              청약통장 가입일
              <span className="hint">{num(accountMonths / 12, 1)}년</span>
            </span>
            <span className="input-box">
              <input type="date" value={accountFrom} onChange={(e) => setAccountFrom(e.target.value)} />
            </span>
          </label>

          <NumberField
            label="부양가족 수"
            hint="본인 제외, 만 30세 미만 미혼 자녀 제외"
            value={dependents}
            onChange={setDependents}
            unit="명"
            max={6}
          />

          <div className="note" style={{ fontSize: 12.5 }}>
            <b>점수 구성</b>
            무주택 기간 최대 32점 + 부양가족 수 최대 35점 + 통장 가입기간 최대 17점 = 84점. 청약
            가점제는 점수가 높은 순으로 당첨자를 정합니다.
          </div>
        </div>

        <ResultPanel
          label="나의 청약 가점"
          value={`${num(result.total)}`}
          unit="/ 84점"
          sub={`상위 약 ${pct((result.total / 84) * 100, 0)} 수준의 점수`}
          rows={[
            { k: "무주택 기간", v: `${num(result.homelessScore)}점` },
            { k: "부양가족 수", v: `${num(result.dependentScore)}점` },
            { k: "통장 가입기간", v: `${num(result.accountScore)}점` },
            { k: "총점", v: `${num(result.total)}점 / 84점` },
          ]}
          note="무주택 기간은 만 30세(또는 혼인신고일)부터 계산하는 것이 원칙입니다. 실제 청약 시에는 공고문의 기준일을 확인하세요."
        />
      </div>
    </div>
  );
}
