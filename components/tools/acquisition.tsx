"use client";

import { useMemo, useState } from "react";
import { NumberField, ResultPanel, Segmented } from "@/components/fields";
import { calcAcquisition, type AcqType } from "@/lib/calc/finance";
import { man, num, pct, wonMan } from "@/lib/format";

export default function AcquisitionCalc() {
  const [type, setType] = useState<AcqType>("house");
  const [price, setPrice] = useState(60000);
  const [houses, setHouses] = useState(1);
  const [regulated, setRegulated] = useState(false);
  const [over85, setOver85] = useState(true);
  const [firstHome, setFirstHome] = useState(false);

  const result = useMemo(
    () => calcAcquisition({ type, price, houses, regulated, over85, firstHome }),
    [type, price, houses, regulated, over85, firstHome],
  );

  return (
    <div className="calc">
      <div className="calc-head">
        <b>취득 조건을 입력하세요</b>
        <span className="hint">취득세·지방교육세·농특세 합계</span>
      </div>
      <div className="calc-body">
        <div className="calc-fields">
          <Segmented
            label="취득 대상"
            value={type}
            onChange={(v) => setType(v)}
            options={[
              { value: "house" as AcqType, label: "주택" },
              { value: "commercial" as AcqType, label: "상가·오피스텔·토지" },
            ]}
          />

          <NumberField label="취득가액" value={price} onChange={setPrice} unit="만원" step={500} />

          {type === "house" ? (
            <>
              <Segmented
                label="취득 후 보유 주택 수"
                hint="본인 기준"
                value={houses}
                onChange={(v) => setHouses(v)}
                options={[1, 2, 3, 4].map((n) => ({
                  value: n,
                  label: n === 4 ? "4주택 이상" : `${n}주택`,
                }))}
              />

              <Segmented
                label="조정대상지역"
                value={regulated}
                onChange={(v) => setRegulated(v)}
                options={[
                  { value: false, label: "아니요" },
                  { value: true, label: "예" },
                ]}
              />

              <div className="field-row">
                <Segmented
                  label="전용면적 85㎡ 초과"
                  value={over85}
                  onChange={(v) => setOver85(v)}
                  options={[
                    { value: false, label: "85㎡ 이하" },
                    { value: true, label: "초과" },
                  ]}
                />
                <Segmented
                  label="생애최초"
                  hint="1주택 한정"
                  value={firstHome}
                  onChange={(v) => setFirstHome(v)}
                  options={[
                    { value: false, label: "아니요" },
                    { value: true, label: "예" },
                  ]}
                />
              </div>
            </>
          ) : (
            <div className="note" style={{ fontSize: 12.5 }}>
              <b>상가·업무용 오피스텔·토지</b>
              취득세 4.0% + 지방교육세 0.4% + 농어촌특별세 0.2% = 총 4.6%가 적용됩니다. 주거용
              오피스텔은 주택 세율이 적용될 수 있으니 계약 전 확인하세요.
            </div>
          )}
        </div>

        <ResultPanel
          label="총 취득 부대비용"
          value={wonMan(result.total)}
          sub={`취득가액의 ${pct(result.totalRate, 2)} · 취득세율 ${pct(result.baseRate, 2)}`}
          rows={[
            { k: "취득세", v: man(result.acquisitionTax) },
            { k: "지방교육세", v: man(result.localEdu) },
            { k: "농어촌특별세", v: man(result.ruralTax) },
            { k: "감면액", v: result.discount > 0 ? `-${man(result.discount)}` : "없음", tone: result.discount > 0 ? "pos" : undefined },
            { k: "총액", v: wonMan(result.total) },
            { k: "적용 세율", v: pct(result.totalRate, 2) },
          ]}
          note={`${result.note} 취득세는 취득일로부터 60일 이내에 신고·납부해야 합니다.`}
        />
      </div>

      <div style={{ padding: "0 22px 22px" }}>
        <div className="scroll-x">
          <table className="tbl">
            <caption className="sr-only">주택 취득세율 표</caption>
            <thead>
              <tr>
                <th scope="col">취득 상황</th>
                <th scope="col">취득세율</th>
                <th scope="col">비고</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">1주택 (6억원 이하)</th>
                <td>1%</td>
                <td>생애최초는 200만원 한도 감면</td>
              </tr>
              <tr>
                <th scope="row">1주택 (6~9억원)</th>
                <td>1~3%</td>
                <td>취득가액에 따라 자동 계산</td>
              </tr>
              <tr>
                <th scope="row">1주택 (9억원 초과)</th>
                <td>3%</td>
                <td>-</td>
              </tr>
              <tr>
                <th scope="row">2주택 (조정대상지역)</th>
                <td>8%</td>
                <td>중과세율</td>
              </tr>
              <tr>
                <th scope="row">3주택</th>
                <td>8%</td>
                <td>조정·비조정 동일</td>
              </tr>
              <tr>
                <th scope="row">4주택 이상·법인</th>
                <td>12%</td>
                <td>중과세율</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p style={{ marginTop: 10, fontSize: 12, color: "var(--muted)" }}>
          지방교육세는 취득세율의 10%(최대 0.4%p), 농어촌특별세는 85㎡ 초과 주택에 0.2%를
          적용했습니다. 세부 감면·가산은 지방자치단체 조례와 개별 사안에 따라 달라질 수 있습니다.
        </p>
      </div>
    </div>
  );
}
