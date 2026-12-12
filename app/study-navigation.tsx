"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const destinations = [
  ["/", "오늘"], ["/path", "학습 경로"], ["/history", "기록"], ["/exam", "시험 범위"],
  ["/practice", "답안 연습"], ["/notes", "노트"],
];

export function StudyNavigation() {
  const path = usePathname();
  if (path === "/login") return null;

  return <nav className="atlas-nav" aria-label="학습 메뉴">
    <div className="shell">
      {destinations.map(([href, name]) => (
        <Link key={href} href={href} prefetch={false}
          onNavigate={event => {
            // 노트와 답안 화면의 미저장 변경 안내를 거치도록 문서 이동을 사용한다.
            if (path === "/notes" || path === "/practice") {
              event.preventDefault();
              if (path !== href) window.location.assign(href);
            }
          }}
          aria-current={path === href ? "page" : undefined}>{name}</Link>
      ))}
    </div>
  </nav>;
}

export function Logout() {
  return <form action="/api/auth/logout" method="post" onSubmit={() => {
    try { localStorage.removeItem("atlas.offline.v1"); } catch { /* 저장소가 차단돼도 로그아웃 요청은 보낸다. */ }
  }}><button type="submit">로그아웃</button></form>;
}
