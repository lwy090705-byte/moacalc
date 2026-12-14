"use client";

import { useMemo, useState } from "react";
import { NumberField, ResultPanel } from "@/components/fields";
import { compareLoans, dsr, stressedRate } from "@/lib/calc/realestate";
import { man, num, pct } from "@/lib/format";

export default function LoanCalc() {
  const [principal, setPrincipal] = useState(30000);
  const [rate, setRate] = useState(4.2);
  const [years, setYears] = useState(30);
  const [income, setIncome] = useState(6000); // 연소득(만원)
  const [addOn, setAddOn] = useState(0.75); // 스트레스 가산금리(%p)
  const [stress, setStress] = useState(true);

  const summaries = useMemo(
    () => compareLoans({ principal, annualRate: rate, years }),
    [principal, rate, years],
  );

  const stressed = useMemo(
    () => compareLoans({ principal, annualRate: stressedRate(rate, stress ? addOn : 0), years }),
    [principal, rate, years, addOn, stress],
  );

  const equalPayment = summaries[0];
  const appliedDsr = dsr(
    stress ? stressed[0].annualDebtService : equalPayment.annualDebtService,
    income,
  );

  return (
    <div className="calc">
      <div className="calc-head">
        <b>대출 조건을 입력하세요</b>
        <span className="hint">3가지 상환방식을 한 번에 비교합니다</span>
      </div>
      <div className="calc-body">
        <div className="calc-fields">
          <div className="field-row">
            <NumberField label="대출금" value={principal} onChange={setPrincipal} unit="만원" step={100} />
            <NumberField label="금리" hint="연" value={rate} onChange={setRate} unit="%" step={0.1} />
          </div>
          <div className="field-row">
            <NumberField label="기간" value={years} onChange={setYears} unit="년" step={1} />
            <NumberField label="연소득" hint="DSR 계산용" value={income} onChange={setIncome} unit="만원" step={100} />
          </div>
          <div className="field-row">
            <NumberField label="스트레스 가산금리" value={addOn} onChange={setAddOn} unit="%p" step={0.05} />
            <div className="field">
              <span className="field-label">
                스트레스 DSR
                <span className="hint">가산금리 반영</span>
              </span>
              <div className="seg" role="group" aria-label="스트레스 DSR 적용">
                <button type="button" aria-pressed={stress} onClick={() => setStress(true)}>
                  적용
                </button>
                <button type="button" aria-pressed={!stress} onClick={() => setStress(false)}>
                  미적용
                </button>
              </div>
            </div>
          </div>

          <div className="note" style={{ fontSize: 12.5 }}>
            <b>DSR이란</b>
            연소득 대비 모든 대출의 연간 원리금 상환액 비율입니다. 은행권은 보통 40%, 스트레스
            DSR을 적용하면 가산금리까지 더해 심사합니다.
          </div>
        </div>

        <ResultPanel
          label="원리금균등 월 상환액"
          value={man(equalPayment.monthlyFirst)}
          sub={`총 이자 ${man(equalPayment.totalInterest)} · DSR ${pct(appliedDsr, 1)}`}
          rows={[
            { k: "총 상환액", v: man(equalPayment.totalPayment) },
            { k: `연간 원리금(${stress ? "스트레스" : "일반"})`, v: man(stress ? stressed[0].annualDebtService : equalPayment.annualDebtService) },
            { k: "DSR 판정", v: appliedDsr <= 40 ? "은행권 40% 이내" : "40% 초과", tone: appliedDsr <= 40 ? "pos" : "neg" },
            { k: "원금균등 첫 달", v: man(summaries[1].monthlyFirst) },
            { k: "만기일시 월 이자", v: man(summaries[2].monthlyFirst) },
            { k: "만기일시 총 이자", v: man(summaries[2].totalInterest), tone: "neg" },
          ]}
          note="실제 심사에서는 기존 대출·신용대출·마이너스통장의 연간 원리금이 합산됩니다. DSR은 참고용으로만 사용하세요."
        />
      </div>

      <div className="card" style={{ margin: "0 0 0", border: 0, borderRadius: 0, boxShadow: "none" }}>
        <div className="shell" style={{ padding: "0 22px 22px" }}>
          <div className="scroll-x">
            <table className="tbl">
              <caption className="sr-only">상환방식별 비교</caption>
              <thead>
                <tr>
                  <th scope="col">상환 방식</th>
                  <th scope="col">첫 달</th>
                  <th scope="col">마지막 달</th>
                  <th scope="col">총 이자</th>
                  <th scope="col">총 상환액</th>
                </tr>
              </thead>
              <tbody>
                {summaries.map((s) => (
                  <tr key={s.method}>
                    <th scope="row">{s.label}</th>
                    <td className="num">{man(s.monthlyFirst)}</td>
                    <td className="num">{man(s.monthlyLast)}</td>
                    <td className="num">{man(s.totalInterest)}</td>
                    <td className="num">{man(s.totalPayment)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p style={{ marginTop: 10, fontSize: 12, color: "var(--muted)" }}>
            원금균등은 매달 원금을 같게 나눠 이자가 줄어드는 방식으로 총 이자가 가장 적고, 만기일시는
            월 부담이 가장 적지만 총 이자가 가장 많습니다. (연 {num(rate, 2)}% · {num(years)}년 기준)
          </p>
        </div>
      </div>
    </div>
  );
}
