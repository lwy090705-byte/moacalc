"use client";

import { useMemo, useState } from "react";
import { NumberField, ResultPanel, Segmented } from "@/components/fields";
import { calcVat } from "@/lib/calc/finance";
import { man, pct, wonMan } from "@/lib/format";

export default function VatCalc() {
  const [salePrice, setSalePrice] = useState(1100);
  const [saleIncludes, setSaleIncludes] = useState(true);
  const [purchasePrice, setPurchasePrice] = useState(700);
  const [purchaseIncludes, setPurchaseIncludes] = useState(true);
  const [vatRate, setVatRate] = useState(10);

  const result = useMemo(
    () =>
      calcVat({
        salePrice,
        saleIncludesVat: saleIncludes,
        purchasePrice,
        purchaseIncludesVat: purchaseIncludes,
        vatRate,
      }),
    [salePrice, saleIncludes, purchasePrice, purchaseIncludes, vatRate],
  );

  return (
    <div className="calc">
      <div className="calc-head">
        <b>판매·매입 금액을 입력하세요</b>
        <span className="hint">부가세율 10% 기본</span>
      </div>
      <div className="calc-body">
        <div className="calc-fields">
          <NumberField label="판매가" value={salePrice} onChange={setSalePrice} unit="만원" step={10} />
          <Segmented
            label="판매가 부가세"
            value={saleIncludes}
            onChange={(v) => setSaleIncludes(v)}
            options={[
              { value: true, label: "부가세 포함" },
              { value: false, label: "부가세 별도" },
            ]}
          />

          <NumberField label="매입가(원가)" value={purchasePrice} onChange={setPurchasePrice} unit="만원" step={10} />
          <Segmented
            label="매입가 부가세"
            value={purchaseIncludes}
            onChange={(v) => setPurchaseIncludes(v)}
            options={[
              { value: true, label: "부가세 포함" },
              { value: false, label: "부가세 별도" },
            ]}
          />

          <NumberField
            label="부가세율"
            hint="간이과세 등"
            value={vatRate}
            onChange={setVatRate}
            unit="%"
            step={0.5}
            max={30}
          />
        </div>

        <ResultPanel
          label="납부할 부가세"
          value={wonMan(result.vatToPay)}
          sub={`마진 ${man(result.margin)} · 마진율 ${pct(result.marginRate, 1)}`}
          rows={[
            { k: "매출 공급가액", v: man(result.saleSupply) },
            { k: "매출 부가세", v: man(result.saleVat) },
            { k: "매입 공급가액", v: man(result.purchaseSupply) },
            { k: "매입세액(공제)", v: man(result.purchaseVat), tone: "pos" },
            { k: "납부세액", v: man(result.vatToPay) },
            { k: "부가세 포함 판매가", v: man(result.saleTotal) },
          ]}
          note="부가세 신고는 1기(1~6월) 7월 25일, 2기(7~12월) 다음 해 1월 25일까지입니다. 간이과세자는 업종별 부가율이 적용돼 계산이 달라집니다."
        />
      </div>
    </div>
  );
}
