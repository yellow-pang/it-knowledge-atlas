import Link from "next/link";
import { useState } from "react";
import { stepLabel } from "../sky";
import { StudyLink } from "../study-navigation";
import type { Chapter } from "./chapters";

export type ExamLink = { id: string; name: string; href: string; label: string; reason: string };

type IndexProps = {
  chapters: Chapter[];
  today: string;
  unavailable: boolean;
  domain: string;
  selectedId: string;
  inLesson: boolean;
  select: (domain: string, id: string) => void;
  examLinks: ExamLink[];
};

function Evidence({
  group,
  unavailable,
  examLinks,
}: Pick<IndexProps, "unavailable" | "examLinks"> & { group: Chapter }) {
  const links = examLinks.filter((link) => group.steps.some((step) => step.id === link.id));
  return (
    <>
      <details>
        <summary>선행 관계 확인</summary>
        <p>번호는 분야 안에서 읽는 순서입니다. 먼저 알아둘 개념은 아래에서 확인하세요.</p>
        {group.steps.map((item) => (
          <p key={item.id}>
            {item.name} ·{" "}
            {item.prerequisites.length
              ? item.prerequisites.map((link) =>
                  link.name ? (
                    <Link key={link.id} target="_blank" href={`/concepts/${link.id}`}>
                      {link.name}
                      {!unavailable && (link.date ? " (평가함)" : " (미학습)")} ↗{" "}
                    </Link>
                  ) : (
                    `원본 없음 · ${link.id}`
                  ),
                )
              : "선행 개념 없음"}
          </p>
        ))}
      </details>
      <details>
        <summary>이 분야의 기술사 영역 연결</summary>
        {links.length ? (
          links.map((link) => (
            <div key={link.id + link.href}>
              <StudyLink href={link.href}>
                {link.name} · {link.label}
              </StudyLink>
              <p>{link.reason}</p>
            </div>
          ))
        ) : (
          <p>확인된 연결이 없습니다.</p>
        )}
      </details>
    </>
  );
}

export function RouteIndex({
  chapters,
  today,
  unavailable,
  domain,
  selectedId,
  inLesson,
  select,
  examLinks,
}: IndexProps) {
  const [browsing, setBrowsing] = useState(domain);
  const group = chapters.find((chapter) => chapter.domain === browsing) ?? chapters[0];
  return (
    <aside className="route-index">
      <h2>질문별 학습 순서</h2>
      <label>
        둘러볼 분야
        <select value={group.domain} onChange={(event) => setBrowsing(event.target.value)}>
          {chapters.map((chapter) => (
            <option key={chapter.domain} value={chapter.domain}>
              {chapter.title} · {chapter.steps.length}개
            </option>
          ))}
        </select>
      </label>
      <section aria-label={group.title}>
        {group.sections.map(({ id, question, start, end }) => (
          <details
            key={group.domain + "/" + id}
            className="topic"
            open={group.domain === domain
              ? group.steps.slice(start, end).some(item => item.id === selectedId)
              : start === 0}
          >
            <summary>{question}</summary>
            <ol className="steps" start={start + 1}>
              {group.steps.slice(start, end).map((item, i) => {
                const active = group.domain === domain && item.id === selectedId;
                const review = item.date && item.date <= today;
                const status = unavailable ? "확인 불가" : review ? "복습" : item.date ? "평가함" : "새 개념";
                const label = (
                  <>
                    <span className="step-number">{stepLabel(start + i + 1)}</span>
                    <strong>{item.name}</strong>
                    <small>{item.unresolved ? "순서 확인 필요" : status}</small>
                  </>
                );
                return (
                  <li key={item.id}>
                    {inLesson ? (
                      <button
                        aria-current={active ? "step" : undefined}
                        onClick={() => select(group.domain, item.id)}
                      >
                        {label}
                      </button>
                    ) : (
                      <Link
                        aria-current={active ? "step" : undefined}
                        prefetch={false}
                        href={`/path?concept=${item.id}&domain=${group.domain}`}
                      >
                        {label}
                      </Link>
                    )}
                  </li>
                );
              })}
            </ol>
          </details>
        ))}
      </section>
      <Evidence key={group.domain} group={group} unavailable={unavailable} examLinks={examLinks} />
    </aside>
  );
}
