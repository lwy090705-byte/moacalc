import Link from "next/link";
import { CALCS, SITE } from "@/lib/site";

export default function SiteFooter() {
  const realEstate = CALCS.filter((c) => c.group === "real-estate");
  const finance = CALCS.filter((c) => c.group === "finance");

  return (
    <footer className="site-footer">
      <div className="shell">
        <div className="footer-in">
          <div className="footer-about">
            <h4>{SITE.name} · {SITE.en}</h4>
            <p>
              부동산·정부지원금·생활금융 계산기를 한곳에 모았습니다. 회원가입 없이, 입력한 값은
              서버로 보내지 않고 브라우저 안에서만 계산합니다.
            </p>
          </div>

          <div>
            <h4>부동산</h4>
            <ul>
              {realEstate.map((c) => (
                <li key={c.path}>
                  <Link href={c.path}>{c.name}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4>지원금·생활금융</h4>
            <ul>
              <li>
                <Link href="/subsidy">지원금 30초 체커</Link>
              </li>
              <li>
                <Link href="/subsidy/refund-guide">숨은 환급금 가이드</Link>
              </li>
              <li>
                <Link href="/subsidy/calendar-2027">2027 신청 캘린더</Link>
              </li>
              {finance.map((c) => (
                <li key={c.path}>
                  <Link href={c.path}>{c.name}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4>사이트</h4>
            <ul>
              <li>
                <Link href="/about">소개</Link>
              </li>
              <li>
                <Link href="/privacy">개인정보처리방침</Link>
              </li>
              <li>
                <Link href="/terms">이용약관</Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            <b>모아계산</b>은 정보 제공 사이트이며, 정부·금융기관의 공식 신청 창구가 아닙니다. 모든
            계산 결과는 참고용 추정치입니다.
          </p>
          <p>
            문의 {SITE.email} · 기준일 {SITE.updated} · © {SITE.name} ({SITE.en})
          </p>
        </div>
      </div>
    </footer>
  );
}
