"use client";

import { useMemo, useState } from "react";
import { NumberField, ResultPanel, Segmented, SelectField } from "@/components/fields";
import { calcSavings, type SavingsInput } from "@/lib/calc/finance";
import { man, num, pct } from "@/lib/format";

export default function SavingsCalc() {
  const [mode, setMode] = useState<SavingsInput["mode"]>("lump");
  const [amount, setAmount] = useState(1000);
  const [rate, setRate] = useState(3.5);
  const [months, setMonths] = useState(12);
  const [compound, setCompound] = useState<SavingsInput["compound"]>("simple");
  const [tax, setTax] = useState<SavingsInput["tax"]>("general");

  const result = useMemo(
    () => calcSavings({ mode, amount, annualRate: rate, months, compound, tax }),
    [mode, amount, rate, months, compound, tax],
  );

  return (
    <div className="calc">
      <div className="calc-head">
        <b>예금 조건을 입력하세요</b>
        <span className="hint">이자과세 15.4% 반영</span>
      </div>
      <div className="calc-body">
        <div className="calc-fields">
          <Segmented
            label="가입 방식"
            value={mode}
            onChange={(v) => setMode(v)}
            options={[
              { value: "lump" as const, label: "거치식(목돈)" },
              { value: "monthly" as const, label: "적립식(매월)" },
            ]}
          />

          <div className="field-row">
            <NumberField
              label={mode === "lump" ? "예치금" : "월 납입액"}
              value={amount}
              onChange={setAmount}
              unit="만원"
              step={10}
            />
            <NumberField label="연 이율" value={rate} onChange={setRate} unit="%" step={0.1} />
          </div>

          <div className="field-row">
            <NumberField label="기간" value={months} onChange={setMonths} unit="개월" max={120} />
            <SelectField
              label="과세 방식"
              value={tax}
              onChange={(v) => setTax(v as SavingsInput["tax"])}
              options={[
                { value: "general", label: "일반과세 15.4%" },
                { value: "reduced", label: "세금우대 9.5%" },
                { value: "none", label: "비과세" },
              ]}
            />
          </div>

          <Segmented
            label="이자 계산"
            value={compound}
            onChange={(v) => setCompound(v)}
            options={[
              { value: "simple" as const, label: "단리" },
              { value: "monthly" as const, label: "월복리" },
            ]}
          />
        </div>

        <ResultPanel
          label="만기 수령액"
          value={man(result.maturity)}
          sub={`세후 이자 ${man(result.afterTaxInterest)} · 연환산 수익률 ${pct(result.annualized, 2)}`}
          rows={[
            { k: "납입 원금", v: man(result.principal) },
            { k: "세전 이자", v: man(result.interest) },
            { k: "이자과세", v: man(result.tax), tone: "neg" },
            { k: "세후 이자", v: man(result.afterTaxInterest), tone: "pos" },
            { k: "만기 수령액", v: man(result.maturity) },
            { k: "월평균 이자", v: man(result.afterTaxInterest / Math.max(1, months)) },
          ]}
          note={`${months}개월 기준이며, 적립식은 매월 같은 금액을 납입한다고 가정했습니다. 실제 이자는 금융기관의 일수 계산 방식(365/366일)에 따라 몇 원 단위로 달라집니다.`}
        />
      </div>

      <div style={{ padding: "0 22px 22px" }}>
        <div className="scroll-x">
          <table className="tbl">
            <caption className="sr-only">이자 방식별 차이</caption>
            <thead>
              <tr>
                <th scope="col">구분</th>
                <th scope="col">계산 방식</th>
                <th scope="col">유리한 경우</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">단리</th>
                <td>원금에만 이자</td>
                <td>1년 이하 짧은 예금</td>
              </tr>
              <tr>
                <th scope="row">월복리</th>
                <td>이자에 이자가 다시 붙음</td>
                <td>3년 이상 장기 예금</td>
              </tr>
              <tr>
                <th scope="row">적립식</th>
                <td>납입한 금액마다 기간이 다름</td>
                <td>매달 여유자금을 모을 때</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p style={{ marginTop: 10, fontSize: 12, color: "var(--muted)" }}>
          같은 이율이라도 복리 주기가 짧을수록 유리합니다. 다만 예금은 예금자보호 한도(1인당 5,000만원,
          원리금 기준)가 있으니 금액이 크면 나눠 가입하세요.
        </p>
      </div>
    </div>
  );
}
