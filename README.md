# 모아계산 (MOACALC)

부동산 · 정부지원금 · 생활금융 계산기를 한곳에 모은 무료 계산기 사이트입니다.
운영 주소: **https://moacalc.kr**

## 계산기

| 분류 | 계산기 | 경로 |
| --- | --- | --- |
| 부동산 | 임대수익률 | `/real-estate/rental-yield` |
| 부동산 | 대출이자·DSR | `/real-estate/loan` |
| 부동산 | 청약 가점 | `/real-estate/cheongyak` |
| 부동산 | 중개수수료(복비) | `/real-estate/broker-fee` |
| 부동산 | 취득세 | `/real-estate/acquisition-tax` |
| 지원금 | 30초 조건 체커 + 제도 30종 | `/subsidy`, `/subsidy/[slug]` |
| 지원금 | 숨은 환급금 가이드 | `/subsidy/refund-guide` |
| 지원금 | 2027 신청 캘린더 | `/subsidy/calendar-2027` |
| 생활금융 | 연봉 실수령액 | `/finance/salary` |
| 생활금융 | 퇴직금 | `/finance/severance` |
| 생활금융 | 예적금 이자 | `/finance/savings` |
| 생활금융 | 부가세·마진 | `/finance/vat` |

## 기술 구성

- Next.js 16 (App Router) + React 19 + TypeScript, 정적 생성(SSG)
- 스타일: `app/globals.css` (자체 CSS, Tailwind 미사용)
- 계산 로직: `lib/calc/realestate.ts`, `lib/calc/finance.ts` (UI와 분리된 순수 함수)
- 지원금 데이터: `lib/programs.ts` (제도 30종), `lib/content.ts` (캘린더·환급금 체크리스트)
- SEO: 페이지별 `metadata`, `app/sitemap.ts`, `app/robots.ts`, `app/opengraph-image` 대신 `public/og.png`
- 애드센스: `public/ads.txt`, `ca-pub-3800755907918334` 메타태그 + 스크립트

## 로컬 실행

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # 프로덕션 빌드
npm run typecheck  # tsc --noEmit
```

## 검수 스크립트

```bash
python3 scripts/verify.py http://127.0.0.1:3210 /workspace/downloads/moacalc/local
```

390px(모바일)과 1440px(PC)에서 전 라우트의 HTTP 상태, 콘솔 에러, 페이지 가로 넘침(0px),
폼 상호작용과 계산 결과를 확인하고 스크린샷을 저장합니다.

## 배포

Vercel 프로젝트로 GitHub `main` 브랜치와 연결되어 있으며, `main`에 푸시하면 자동 배포됩니다.
도메인 `moacalc.kr`(+ `www`)은 Vercel 프로젝트 도메인으로 연결되어 있고, DNS는 가비아에서 관리합니다.
