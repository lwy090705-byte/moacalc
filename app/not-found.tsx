import Link from "next/link";
import { CALCS } from "@/lib/site";

export default function NotFound() {
  return (
    <div className="shell">
      <div className="section" style={{ paddingTop: 60, paddingBottom: 40 }}>
        <span className="badge">404</span>
        <h1 style={{ fontSize: "clamp(26px,4vw,36px)", margin: "12px 0 8px" }}>
          페이지를 찾을 수 없습니다
        </h1>
        <p style={{ color: "var(--ink-soft)", fontSize: 15 }}>
          주소가 바뀌었거나 삭제된 페이지입니다. 아래에서 원하는 계산기를 찾아보세요.
        </p>
        <div className="btn-row" style={{ marginTop: 16 }}>
          <Link href="/" className="btn btn-primary btn-sm">
            홈으로
          </Link>
          <Link href="/subsidy" className="btn btn-ghost btn-sm">
            지원금 체커
          </Link>
        </div>

        <div className="grid-cards" style={{ marginTop: 26 }}>
          {CALCS.slice(0, 6).map((c) => (
            <Link key={c.path} href={c.path} className="calc-card">
              <span className="emoji" aria-hidden="true">
                {c.emoji}
              </span>
              <div className="body">
                <h3>{c.name}</h3>
                <p>{c.desc}</p>
                <span className="go">계산하기 →</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
