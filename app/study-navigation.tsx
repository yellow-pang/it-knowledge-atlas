"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { usePathname } from "next/navigation";

const destinations = [
  ["/", "오늘"], ["/path", "학습 경로"], ["/history", "기록"], ["/exam", "시험 범위"],
  ["/practice", "답안 연습"], ["/notes", "노트"],
];

// 입력 화면을 떠날 때는 beforeunload가 미저장 내용과 재시도 요청을 보호하도록 문서 이동을 사용한다.
export function StudyLink({ href, current, className, children }: {
  href: string;
  current?: boolean;
  className?: string;
  children: ReactNode;
}) {
  const path = usePathname();
  return <Link href={href} className={className} prefetch={false} aria-current={current ? "page" : undefined}
    onNavigate={event => {
      if (path === "/notes" || path === "/practice") {
        event.preventDefault();
        if (path !== href) window.location.assign(href);
      }
    }}>{children}</Link>;
}

export function StudyNavigation() {
  const path = usePathname();
  if (path === "/login") return null;

  return <nav className="atlas-nav" aria-label="학습 메뉴">
    <div className="shell">
      {destinations.map(([href, name]) => (
        <StudyLink key={href} href={href} current={path === href}>{name}</StudyLink>
      ))}
    </div>
  </nav>;
}

export function Logout() {
  return <form action="/api/auth/logout" method="post" onSubmit={() => {
    try { localStorage.removeItem("atlas.offline.v1"); } catch { /* 저장소가 차단돼도 로그아웃 요청은 보낸다. */ }
  }}><button type="submit">로그아웃</button></form>;
}
