"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV, SITE } from "@/lib/site";

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(href + "/");
}

export default function SiteHeader() {
  const pathname = usePathname() || "/";

  return (
    <header className="site-header">
      <div className="shell header-in">
        <Link href="/" className="brand" aria-label={`${SITE.name} 홈`}>
          <span className="brand-mark" aria-hidden="true">
            모
          </span>
          <span className="brand-text">
            <b>{SITE.name}</b>
            <span>{SITE.en}</span>
          </span>
        </Link>

        <nav className="nav-desktop" aria-label="주요 메뉴">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={isActive(pathname, item.href) ? "is-active" : undefined}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>

      <nav className="nav-mobile" aria-label="주요 메뉴 (모바일)">
        <Link href="/" className={pathname === "/" ? "is-active" : undefined}>
          홈
        </Link>
        {NAV.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={isActive(pathname, item.href) ? "is-active" : undefined}
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
