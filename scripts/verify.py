"""모아계산 로컬 전수 검수: 라우트 200/콘솔에러/가로넘침/폼 상호작용/결과 숫자 검증"""
import json
import os
import sys
from playwright.sync_api import sync_playwright

BASE = sys.argv[1] if len(sys.argv) > 1 else "http://127.0.0.1:3210"
OUT = sys.argv[2] if len(sys.argv) > 2 else "/workspace/downloads/moacalc/local"
os.makedirs(OUT, exist_ok=True)

ROUTES = [
    "/",
    "/real-estate",
    "/real-estate/rental-yield",
    "/real-estate/loan",
    "/real-estate/cheongyak",
    "/real-estate/broker-fee",
    "/real-estate/acquisition-tax",
    "/finance",
    "/finance/salary",
    "/finance/severance",
    "/finance/savings",
    "/finance/vat",
    "/subsidy",
    "/subsidy/national-tax-refund",
    "/subsidy/youth-monthly-rent",
    "/subsidy/basic-pension",
    "/subsidy/refund-guide",
    "/subsidy/calendar-2027",
    "/about",
    "/privacy",
    "/terms",
    "/sitemap.xml",
    "/robots.txt",
    "/ads.txt",
    "/og.png",
]

problems = []
report = []

with sync_playwright() as p:
    browser = p.chromium.launch()
    for width, height, tag in [(390, 844, "m"), (1440, 900, "d")]:
        ctx = browser.new_context(viewport={"width": width, "height": height}, device_scale_factor=2 if tag == "m" else 1)
        page = ctx.new_page()
        console_errors = []
        page_errors = []
        page.on("console", lambda m: console_errors.append(m.text) if m.type == "error" else None)
        page.on("pageerror", lambda e: page_errors.append(str(e)))

        for route in ROUTES:
            console_errors.clear()
            page_errors.clear()
            resp = page.goto(BASE + route, wait_until="networkidle", timeout=30000)
            status = resp.status if resp else 0
            body = page.content()
            title = page.title()
            sw, iw = page.evaluate("[document.documentElement.scrollWidth, window.innerWidth]")
            overflow = sw - iw
            has_h1 = page.locator("h1").count() > 0
            row = {
                "route": route,
                "viewport": tag,
                "status": status,
                "title": title,
                "scrollWidth": sw,
                "innerWidth": iw,
                "overflow": overflow,
                "h1": has_h1,
                "console": [c for c in console_errors if "adsbygoogle" not in c and "Failed to load resource" not in c],
                "pageerror": page_errors,
            }
            report.append(row)
            if route not in ("/sitemap.xml", "/robots.txt", "/ads.txt", "/og.png"):
                if status != 200:
                    problems.append(f"{route} [{tag}] status {status}")
                if overflow > 0:
                    problems.append(f"{route} [{tag}] 가로 넘침 {overflow}px")
                if row["console"]:
                    problems.append(f"{route} [{tag}] 콘솔에러 {row['console'][:2]}")
                if row["pageerror"]:
                    problems.append(f"{route} [{tag}] 페이지에러 {row['pageerror'][:2]}")
            page.screenshot(path=f"{OUT}/{tag}{route.replace('/', '_') or '_home'}.png", full_page=False)
            if tag == "m" and route in ("/", "/subsidy"):
                box = page.evaluate(
                    """(sel) => { const el = document.querySelector(sel); if(!el) return null; const b = el.getBoundingClientRect(); return [Math.round(b.x), Math.round(b.y), Math.round(b.width)]; }""",
                    ".hero h1" if route == "/" else ".checker .result-panel",
                )
                row["box"] = box
                if route == "/" and box and box[0] < 15:
                    problems.append(f"/ [m] 히어로 좌측 여백 {box[0]}px")
                if route == "/subsidy" and box and box[2] < 330:
                    problems.append(f"/subsidy [m] 체커 결과패널 폭 {box[2]}px (한 열로 안 내려감)")
        ctx.close()

    # ── 폼 상호작용 & 숫자 검증 (데스크톱) ──
    ctx = browser.new_context(viewport={"width": 1440, "height": 1000})
    page = ctx.new_page()
    errs = []
    page.on("pageerror", lambda e: errs.append(str(e)))

    def get_result():
        return page.locator(".result-value").first.inner_text().strip()

    # 1) 임대수익률: 기본값(3억/보증금2천/월세90/대출1.8억/4.5%)
    page.goto(BASE + "/real-estate/rental-yield", wait_until="networkidle")
    r1 = get_result()
    page.screenshot(path=f"{OUT}/calc-rental.png", full_page=False)

    # 값 변경 → 결과 변화
    page.locator('input[type="number"]').nth(2).fill("200")
    page.wait_for_timeout(400)
    r1b = get_result()

    # 2) 대출
    page.goto(BASE + "/real-estate/loan", wait_until="networkidle")
    r2 = get_result()
    page.screenshot(path=f"{OUT}/calc-loan.png", full_page=False)
    page.locator('input[type="number"]').nth(0).fill("50000")
    page.wait_for_timeout(400)
    r2b = get_result()

    # 3) 청약
    page.goto(BASE + "/real-estate/cheongyak", wait_until="networkidle")
    r3 = get_result()
    page.screenshot(path=f"{OUT}/calc-cheongyak.png", full_page=False)

    # 4) 중개수수료
    page.goto(BASE + "/real-estate/broker-fee", wait_until="networkidle")
    r4 = get_result()
    page.screenshot(path=f"{OUT}/calc-broker.png", full_page=False)

    # 5) 취득세
    page.goto(BASE + "/real-estate/acquisition-tax", wait_until="networkidle")
    r5 = get_result()
    page.screenshot(path=f"{OUT}/calc-acq.png", full_page=False)

    # 6) 연봉
    page.goto(BASE + "/finance/salary", wait_until="networkidle")
    r6 = get_result()
    page.screenshot(path=f"{OUT}/calc-salary.png", full_page=False)

    # 7) 퇴직금
    page.goto(BASE + "/finance/severance", wait_until="networkidle")
    r7 = get_result()
    page.screenshot(path=f"{OUT}/calc-severance.png", full_page=False)

    # 8) 예적금
    page.goto(BASE + "/finance/savings", wait_until="networkidle")
    r8 = get_result()
    page.screenshot(path=f"{OUT}/calc-savings.png", full_page=False)

    # 9) 부가세
    page.goto(BASE + "/finance/vat", wait_until="networkidle")
    r9 = get_result()
    page.screenshot(path=f"{OUT}/calc-vat.png", full_page=False)

    # 10) 지원금 체커: 청년 + 1인가구 + 구직자 선택
    page.goto(BASE + "/subsidy", wait_until="networkidle")
    page.locator("button.opt", has_text="만 19~34세").click()
    page.wait_for_timeout(200)
    page.locator("button.opt", has_text="1인 가구").click()
    page.wait_for_timeout(200)
    page.locator("button.opt", has_text="구직자").click()
    page.wait_for_timeout(300)
    checker_count = page.locator(".result-value").first.inner_text().strip()
    page.screenshot(path=f"{OUT}/checker-youth.png", full_page=False)

    # 검색 + 분류 필터
    page.locator('input[type="search"]').fill("월세")
    page.wait_for_timeout(300)
    prog_search = page.locator(".program-grid .program-card").count()
    page.locator('input[type="search"]').fill("")
    page.locator("button.chip", has_text="청년 지원").click()
    page.wait_for_timeout(300)
    prog_cat = page.locator(".program-grid .program-card").count()
    page.screenshot(path=f"{OUT}/programs-youth.png", full_page=False)

    results = {
        "rental": [r1, r1b],
        "loan": [r2, r2b],
        "cheongyak": r3,
        "broker": r4,
        "acq": r5,
        "salary": r6,
        "severance": r7,
        "savings": r8,
        "vat": r9,
        "checker_youth_count": checker_count,
        "program_search_monthly": prog_search,
        "program_cat_youth": prog_cat,
        "pageerrors": errs,
    }
    ctx.close()
    browser.close()

with open(f"{OUT}/report.json", "w") as f:
    json.dump({"problems": problems, "rows": report, "results": results}, f, ensure_ascii=False, indent=2)

print("PROBLEMS:", len(problems))
for p in problems:
    print(" -", p)
print(json.dumps(results, ensure_ascii=False, indent=2))
