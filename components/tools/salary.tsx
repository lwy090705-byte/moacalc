"use client";

import { useMemo, useState } from "react";
import { NumberField, ResultPanel } from "@/components/fields";
import { calcSalary } from "@/lib/calc/finance";
import { man, num, pct } from "@/lib/format";

export default function SalaryCalc() {
  const [annual, setAnnual] = useState(4000);
  const [dependents, setDependents] = useState(1);
  const [children, setChildren] = useState(0);

  const result = useMemo(
    () => calcSalary({ annualSalary: annual, dependents, children }),
    [annual, dependents, children],
  );

  return (
    <div className="calc">
      <div className="calc-head">
        <b>연봉 조건을 입력하세요</b>
        <span className="hint">2025~2026년 4대보험료율 기준</span>
      </div>
      <div className="calc-body">
        <div className="calc-fields">
          <NumberField
            label="연봉"
            hint="세전"
            value={annual}
            onChange={setAnnual}
            unit="만원"
            step={100}
          />

          <div className="field-row">
            <NumberField
              label="부양가족 수"
              hint="본인 포함"
              value={dependents}
              onChange={setDependents}
              unit="명"
              min={1}
            />
            <NumberField
              label="20세 이하 자녀"
              hint="자녀세액공제 참고"
              value={children}
              onChange={setChildren}
              unit="명"
              max={5}
            />
          </div>

          <div className="note" style={{ fontSize: 12.5 }}>
            <b>계산 기준</b>
            국민연금 4.5%(기준소득월액 상한 637만원) · 건강보험 3.545% · 장기요양 건강보험료의
            12.95% · 고용보험 0.9%. 소득세는 연말정산(근로소득공제·기본공제·사회보험료 공제·표준세액공제·근로소득세액공제)을
            단순화해 추정했습니다.
          </div>
        </div>

        <ResultPanel
          label="월 실수령액"
          value={man(result.monthlyNet)}
          sub={`세전 월급 ${man(result.monthlyGross)} · 공제율 ${pct(result.effectiveRate, 1)}`}
          rows={[
            { k: "국민연금", v: man(result.pension), tone: "neg" },
            { k: "건강보험", v: man(result.health), tone: "neg" },
            { k: "장기요양보험", v: man(result.care), tone: "neg" },
            { k: "고용보험", v: man(result.employment), tone: "neg" },
            { k: "소득세(월)", v: man(result.incomeTaxYear / 12), tone: "neg" },
            { k: "지방소득세(월)", v: man(result.localTaxYear / 12), tone: "neg" },
            { k: "연 실수령액", v: man(result.annualNet) },
            { k: "4대보험 합계(월)", v: man(result.insuranceTotal) },
          ]}
          note={`연간 소득세는 약 ${num(result.incomeTaxYear)}만원, 4대보험은 약 ${num(result.insuranceTotal * 12)}만원으로 추정됩니다. 실제 금액은 회사 급여 규정, 비과세액, 공제 항목에 따라 달라집니다.`}
        />
      </div>
    </div>
  );
}
