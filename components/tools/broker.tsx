"use client";

import { useMemo, useState } from "react";
import { NumberField, ResultPanel, SelectField, Segmented } from "@/components/fields";
import { calcBroker, type BrokerDeal } from "@/lib/calc/finance";
import { krw, man, num, pct } from "@/lib/format";

export default function BrokerCalc() {
  const [deal, setDeal] = useState<BrokerDeal>("sale");
  const [amount, setAmount] = useState(50000);
  const [monthlyRent, setMonthlyRent] = useState(0);
  const [customRate, setCustomRate] = useState(0);
  const [withVat, setWithVat] = useState(false);

  const result = useMemo(
    () =>
      calcBroker({
        deal,
        amount,
        monthlyRent: deal === "lease" ? monthlyRent : 0,
        customRate,
        includeVat: withVat,
      }),
    [deal, amount, monthlyRent, customRate, withVat],
  );

  // 만원 → 원 단위 환산 (1만원 = 10,000원)
  const toWon = (v: number) => v * 10000;

  return (
    <div className="calc">
      <div className="calc-head">
        <b>거래 조건을 입력하세요</b>
        <span className="hint">2021년 개정 상한 요율 기준</span>
      </div>
      <div className="calc-body">
        <div className="calc-fields">
          <Segmented
            label="거래 종류"
            value={deal}
            onChange={(v) => setDeal(v)}
            options={[
              { value: "sale" as BrokerDeal, label: "매매" },
              { value: "lease" as BrokerDeal, label: "전세·월세" },
            ]}
          />

          <NumberField
            label={deal === "sale" ? "매매가" : "보증금"}
            value={amount}
            onChange={setAmount}
            unit="만원"
            step={100}
          />

          {deal === "lease" ? (
            <NumberField
              label="월세"
              hint="전세는 0"
              value={monthlyRent}
              onChange={setMonthlyRent}
              unit="만원"
            />
          ) : null}

          <div className="field-row">
            <NumberField
              label="협의 요율"
              hint="0이면 법정 상한"
              value={customRate}
              onChange={setCustomRate}
              unit="%"
              step={0.05}
              max={2}
            />
            <SelectField
              label="부가세"
              hint="개인 일반과세자 10%"
              value={withVat ? "yes" : "no"}
              onChange={(v) => setWithVat(v === "yes")}
              options={[
                { value: "no", label: "없음" },
                { value: "yes", label: "10% 포함" },
              ]}
            />
          </div>

          {deal === "lease" && monthlyRent > 0 ? (
            <div className="note" style={{ fontSize: 12.5 }}>
              <b>환산보증금</b>
              월세는 보증금 + (월세 × 100)으로 환산해 요율을 적용합니다. 환산보증금이 5,000만원
              미만이면 월세 × 70을 적용합니다. 현재 환산보증금은 {man(result.base)}입니다.
            </div>
          ) : null}
        </div>

        <ResultPanel
          label="중개수수료 (법정 상한)"
          value={`${num(Math.round(toWon(result.total)))}`}
          unit="원"
          sub={`요율 ${pct(result.rate, 2)} · 기준금액 ${man(result.base)}`}
          rows={[
            { k: "상한 요율", v: pct(result.rate, 2) },
            { k: "한도액", v: result.cap ? `${num(result.cap)}만원` : "없음" },
            { k: "요율 계산액", v: krw(toWon(result.uncappedFee)) },
            { k: "중개보수", v: krw(toWon(result.fee)) },
            { k: "부가세", v: krw(toWon(result.vat)) },
            { k: "총 지급액", v: krw(toWon(result.total)) },
          ]}
          note="중개보수는 법정 상한 안에서 의뢰인과 협의해 정합니다. 상한을 넘겨 받을 수 없고, 실제 금액은 계약서에 적힌 요율을 따릅니다."
        />
      </div>
    </div>
  );
}
