"use client";

import { useMemo, useState } from "react";
import { NumberField, SelectField, ResultPanel } from "@/components/fields";
import { calcRental } from "@/lib/calc/realestate";
import { man, num, pct, wonMan } from "@/lib/format";

const PRESETS = [
  { label: "오피스텔 3억·월세 140만", price: 30000, deposit: 3000, rent: 140, loan: 15000, rate: 4.2 },
  { label: "상가 5억·월세 250만", price: 50000, deposit: 5000, rent: 250, loan: 30000, rate: 5 },
  { label: "아파트 6억·월세 150만", price: 60000, deposit: 20000, rent: 150, loan: 30000, rate: 4.0 },
];

export default function RentalCalc() {
  const [price, setPrice] = useState(30000);
  const [deposit, setDeposit] = useState(3000);
  const [rent, setRent] = useState(140);
  const [loan, setLoan] = useState(15000);
  const [rate, setRate] = useState(4.2);
  const [taxRate, setTaxRate] = useState(4.6);
  const [extraCost, setExtraCost] = useState(300);
  const [expense, setExpense] = useState(120);
  const [vacancy, setVacancy] = useState(5);

  const result = useMemo(
    () =>
      calcRental({
        price,
        deposit,
        monthlyRent: rent,
        loan,
        rate,
        taxRate,
        extraCost,
        annualExpense: expense,
        vacancy,
      }),
    [price, deposit, rent, loan, rate, taxRate, extraCost, expense, vacancy],
  );

  return (
    <div className="calc">
      <div className="calc-head">
        <b>매물 정보를 입력하세요</b>
        <span className="hint">입력값은 서버로 전송되지 않습니다</span>
      </div>
      <div className="calc-body">
        <div className="calc-fields">
          <div className="seg" role="group" aria-label="예시 불러오기">
            {PRESETS.map((p) => (
              <button
                key={p.label}
                type="button"
                aria-pressed={false}
                onClick={() => {
                  setPrice(p.price);
                  setDeposit(p.deposit);
                  setRent(p.rent);
                  setLoan(p.loan);
                  setRate(p.rate);
                }}
              >
                {p.label}
              </button>
            ))}
          </div>

          <div className="field-row">
            <NumberField label="매매가" hint="취득가액" value={price} onChange={setPrice} unit="만원" step={100} />
            <NumberField label="보증금" value={deposit} onChange={setDeposit} unit="만원" step={100} />
          </div>

          <div className="field-row">
            <NumberField label="월세" value={rent} onChange={setRent} unit="만원" />
            <NumberField label="대출금" value={loan} onChange={setLoan} unit="만원" step={100} />
          </div>

          <div className="field-row">
            <NumberField label="대출 금리" hint="연" value={rate} onChange={setRate} unit="%" step={0.1} />
            <NumberField label="취득세율" hint="주택 1~3% · 수익형 4.6%" value={taxRate} onChange={setTaxRate} unit="%" step={0.1} />
          </div>

          <div className="field-row">
            <NumberField label="기타 취득비용" hint="등기·법무·중개" value={extraCost} onChange={setExtraCost} unit="만원" step={10} />
            <NumberField label="연간 관리·수선비" value={expense} onChange={setExpense} unit="만원" step={10} />
          </div>

          <SelectField
            label="공실률"
            hint="비어 있는 기간 반영"
            value={String(vacancy)}
            onChange={(v) => setVacancy(Number(v))}
            options={[0, 3, 5, 10, 15].map((v) => ({ value: String(v), label: `${v}%` }))}
          />
        </div>

        <ResultPanel
          label="자기자본 수익률 (레버리지 ROE)"
          value={pct(result.cashOnCash)}
          sub={`연 순수익 ${man(result.annualNet)} · 월 현금흐름 ${man(result.monthlyCashFlow)}`}
          rows={[
            { k: "표면 수익률(매매가 대비)", v: pct(result.grossYield) },
            { k: "순 수익률(총투자 대비)", v: pct(result.netYield) },
            { k: "연 임대수입(공실 반영)", v: man(result.annualRent) },
            { k: "연 이자 비용", v: man(result.annualInterest), tone: "neg" },
            { k: "실투입 자기자본", v: wonMan(result.equity) },
            {
              k: "자기자본 회수 기간",
              v: Number.isFinite(result.paybackYears) ? `${num(result.paybackYears, 1)}년` : "-",
            },
            { k: "LTV", v: pct(result.ltv, 1) },
            { k: "취득세", v: man(result.acquisitionTax) },
          ]}
          note="표면 수익률은 매매가 대비, 순 수익률은 취득세·부대비용을 포함한 총투자 대비입니다. 대출 원금 상환은 현금흐름에 넣지 않았습니다."
        />
      </div>
    </div>
  );
}
