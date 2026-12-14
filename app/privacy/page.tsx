import type { Metadata } from "next";
import Link from "next/link";
import { PageHead } from "@/components/ui";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "개인정보처리방침",
  description:
    "모아계산의 개인정보처리방침입니다. 계산기 입력값은 서버로 전송되지 않으며, 쿠키와 광고(Google AdSense) 관련 내용을 안내합니다.",
  alternates: { canonical: "/privacy" },
  robots: { index: true, follow: true },
};

export default function PrivacyPage() {
  return (
    <div className="shell">
      <PageHead
        trail={[{ label: "개인정보처리방침" }]}
        title="개인정보처리방침"
        lead={`${SITE.name}(${SITE.en})은 이용자의 개인정보를 소중히 다루며, 아래와 같이 처리 방침을 안내합니다.`}
        meta={<span>시행일 {SITE.updated}</span>}
      />

      <section className="section">
        <div className="card card-pad prose">
          <h2>1. 수집하는 개인정보</h2>
          <p>
            모아계산은 회원가입 기능이 없으며, 계산기 이용 과정에서 이름·주민등록번호·전화번호·계좌번호
            등 개인을 식별할 수 있는 정보를 수집하지 않습니다. 계산기에 입력한 금액·기간 등의 값은
            이용자의 브라우저 안에서만 사용되고 서버로 전송되거나 저장되지 않습니다.
          </p>

          <h2>2. 자동으로 수집되는 정보</h2>
          <p>
            서비스 운영과 통계를 위해 접속 기록(IP 주소, 브라우저 종류, 방문 페이지, 방문 시각)이
            호스팅 사업자(Vercel Inc.)와 웹 분석 도구에 의해 자동으로 기록될 수 있습니다. 이 정보는
            개인을 식별하는 데 사용되지 않으며, 통계적 목적으로만 활용됩니다.
          </p>

          <h2>3. 쿠키 및 광고</h2>
          <p>
            본 사이트는 Google AdSense를 통해 광고를 게재할 수 있습니다. Google을 포함한 제3자 광고
            사업자는 쿠키를 사용하여 이용자의 이전 방문 기록을 기반으로 광고를 표시할 수 있습니다.
            Google의 광고 쿠키 사용에 대한 자세한 내용과 거부 방법은 Google 광고 설정
            (adssettings.google.com)에서 확인할 수 있습니다.
          </p>
          <p>
            이용자는 브라우저 설정에서 쿠키 저장을 거부할 수 있습니다. 다만 쿠키를 거부하면 일부
            기능 이용에 제한이 있을 수 있습니다.
          </p>

          <h2>4. 개인정보의 제3자 제공</h2>
          <p>
            모아계산은 이용자의 개인정보를 제3자에게 제공하지 않습니다. 다만 법령에 따라 수사기관이
            요구하는 경우는 예외로 합니다.
          </p>

          <h2>5. 외부 링크</h2>
          <p>
            본 사이트에는 정부24, 홈택스, 복지로, 금융기관 등 외부 사이트로 이동하는 링크가
            포함됩니다. 외부 사이트의 개인정보 처리 방침은 해당 기관의 방침을 따르며, 모아계산은 그
            내용에 대해 책임지지 않습니다.
          </p>

          <h2>6. 이용자의 권리</h2>
          <p>
            계산기 입력값은 서버에 저장되지 않으므로 열람·정정·삭제를 요구할 대상 정보가 없습니다.
            문의나 삭제 요청이 필요한 경우 아래 연락처로 알려 주세요.
          </p>

          <h2>7. 개인정보 보호 책임자 및 문의</h2>
          <p>
            이메일: <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
            <br />
            사이트: {SITE.url}
          </p>

          <h2>8. 방침의 변경</h2>
          <p>
            이 방침은 법령·서비스 변경에 따라 개정될 수 있으며, 개정 시 본 페이지에 게시합니다.
            시행일은 {SITE.updated}입니다.
          </p>

          <p style={{ marginTop: 18 }}>
            <Link href="/terms">이용약관 보기 →</Link>
          </p>
        </div>
      </section>
    </div>
  );
}
