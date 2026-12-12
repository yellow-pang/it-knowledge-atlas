import Link from "next/link";
import { Disclosure } from "./disclosure";
import { useState } from "react";
import { stepLabel } from "../sky";
import { StudyLink } from "../study-navigation";
import type { Chapter, Domain } from "@/lib/chapters";
import { useResource } from "../use-resource";

type IndexProps = {
  domains: Domain[];
  today: string;
  activeChapter: Chapter;
  selectedId: string;
  inLesson: boolean;
  select: (chapter: Chapter, id: string) => void;
};

function Evidence({ group }: { group: Chapter }) {
  const { examLinks: links, unavailable } = group;
  return (
    <>
      <Disclosure title="선행 관계 확인">
        <p>번호는 분야 안에서 읽는 순서입니다. 먼저 알아둘 개념은 아래에서 확인하세요.</p>
        {group.steps.map((item) => (
          <p key={item.id}>
            {item.name} ·{" "}
            {item.prerequisites.length
              ? item.prerequisites.map((link) =>
                  link.name ? (
                    <Link prefetch={false} key={link.id} target="_blank" href={`/concepts/${link.id}`}>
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
      </Disclosure>
      <Disclosure title="이 분야의 기술사 영역 연결">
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
      </Disclosure>
    </>
  );
}

export function RouteIndex({
  domains,
  today,
  activeChapter,
  selectedId,
  inLesson,
  select,
}: IndexProps) {
  const domain = activeChapter.domain;
  const [browsing, setBrowsing] = useState(domain);
  const result = useResource<Chapter>(browsing === domain ? null : `/api/chapters?domain=${encodeURIComponent(browsing)}`);
  const group = browsing === domain ? activeChapter : result.data;
  return (
    <aside className="route-index">
      <h2>질문별 학습 순서</h2>
      <label>
        둘러볼 분야
        <select value={browsing} onChange={(event) => setBrowsing(event.target.value)}>
          {domains.map((chapter) => (
            <option key={chapter.domain} value={chapter.domain}>
              {chapter.title} · {chapter.count}개
            </option>
          ))}
        </select>
      </label>
      {!group ? (
        <p role="status">{result.error
          ? <>{result.error} <button onClick={result.retry}>다시 시도</button></>
          : "목차를 불러오는 중입니다."}</p>
      ) : <section aria-label={group.title}>
        {group.sections.map(({ id, question, start, end }) => (
          <Disclosure
            key={group.domain + "/" + id + "/" + selectedId}
            title={question}
            className="topic"
            active={group.domain === domain
              ? group.steps.slice(start, end).some(item => item.id === selectedId)
              : start === 0}
          >
            <ol className="steps" start={start + 1}>
              {group.steps.slice(start, end).map((item, i) => {
                const active = group.domain === domain && item.id === selectedId;
                const review = item.date && item.date <= today;
                const status = group.unavailable ? "확인 불가" : review ? "복습" : item.date ? "평가함" : "새 개념";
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
                        onClick={() => select(group, item.id)}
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
          </Disclosure>
        ))}
      </section>}
      {group && <Evidence key={group.domain} group={group} />}
    </aside>
  );
}
