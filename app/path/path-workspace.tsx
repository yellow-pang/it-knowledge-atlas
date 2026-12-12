"use client";

import Link from "next/link";
import { useRef, useState, type ReactNode } from "react";
import type { Concept } from "@/lib/concepts";
import { ConceptComparison } from "../concepts/[id]/concept-comparison";
import { RouteIndex, type ExamLink } from "./route-index";
import { Sky, stepLabel } from "../sky";
import { StudyLink } from "../study-navigation";
import type { Chapter } from "./chapters";

type Reading = Pick<Concept, "id" | "name" | "definition" | "summary" | "body" | "comparisonTable">;
type PathProps = {
  currentId: string;
  chapters: Chapter[];
  initialDomain?: string;
  today: string;
  unavailable: boolean;
  practice: boolean;
  open: boolean;
  recommendedId?: string;
  reason?: string;
  invalid: boolean;
  readings: Reading[];
  examLinks: ExamLink[];
  children: ReactNode;
};

function Principles({ reading }: { reading: Reading }) {
  return (
    <article className="reading">
      <p className="definition">{reading.definition}</p>
      <h3>30초 요약</h3>
      <p>{reading.summary}</p>
      <h3>원리와 사례</h3>
      {reading.body.split(/\n\s*\n/).map((paragraph, index) => (
        <p key={index}>{paragraph}</p>
      ))}
      <ConceptComparison table={reading.comparisonTable} />
      <Link href={`/concepts/${reading.id}`} target="_blank" rel="noopener">
        출처·검토 상태와 연결된 개념 ↗
      </Link>
    </article>
  );
}

export function PathWorkspace({
  currentId,
  chapters,
  initialDomain,
  today,
  unavailable,
  practice,
  open,
  recommendedId,
  reason,
  invalid,
  readings,
  examLinks,
  children,
}: PathProps) {
  const groups = chapters.filter((group) => group.steps.some((step) => step.id === currentId));
  const current = groups.find((group) => group.domain === initialDomain) ?? groups[0];
  const initial = current.steps.find((step) => step.id === currentId)!;
  const [trail, setTrail] = useState<{ domain: string; id: string }[]>([]);
  const selection = trail.at(-1) ?? { domain: current.domain, id: currentId };
  const [studying, setStudying] = useState(open);
  const [reading, setReading] = useState(!practice && (!initial.date || initial.date > today));
  const lesson = useRef<HTMLElement>(null);
  const chapter = chapters.find((group) => group.domain === selection.domain)!;
  const position = chapter.steps.findIndex((item) => item.id === selection.id) + 1;
  const step = chapter.steps[position - 1];
  const topic = chapter.sections.find(section => section.start < position && position <= section.end);
  const nextReading = topic?.id && position < topic.end ? chapter.steps[position] : undefined;
  const preview = step.id !== currentId;
  const due = step.date && step.date <= today;
  const mode = preview && due ? "review" : preview || reading ? "read" : "recall";
  const modeLabel = { review: "복습", read: "개념 읽기", recall: "회상" };
  const recommendation =
    reason ??
    (unavailable ? "경로에서 읽을 개념을 선택하세요." : "추천할 개념이 없습니다. 원하는 단계를 선택하세요.");

  function focusLesson() {
    requestAnimationFrame(() => {
      lesson.current?.focus({ preventScroll: true });
      lesson.current?.scrollIntoView({ block: "start" });
    });
  }

  function select(domain: string, id: string, follow = false) {
    const previous = follow ? trail.findIndex(item => item.id === id && item.domain === domain) : -1;
    const history = follow ? trail : [];
    const path = previous < 0 ? [...history, { domain, id }] : history.slice(0, previous + 1);
    setTrail(id === currentId && domain === current.domain ? [] : path);
    setStudying(true);
    focusLesson();
  }

  function switchMode(read: boolean) {
    setReading(read);
    focusLesson();
  }

  function showPath() {
    setStudying(false);
    requestAnimationFrame(() => {
      const currentStep = document.querySelector<HTMLElement>(".steps [aria-current=step]");
      currentStep?.focus({ preventScroll: true });
      currentStep?.scrollIntoView({ block: "center" });
    });
  }

  return (
    <main className="shell path" data-studying={studying}>
      {invalid && <p role="alert">해당 개념을 찾을 수 없습니다. 경로에서 다시 선택하세요.</p>}
      {unavailable && <p role="alert">학습 기록을 불러오지 못했습니다. 학습 상태와 추천을 표시할 수 없습니다.</p>}
      <header className="chapter">
        <div>
          <p className="eyebrow">{open ? "선택한 단계" : "학습 경로"}　/　{stepLabel(position)}</p>
          <h1>{chapter.title}</h1>
          {!unavailable && (
            <p className="muted">
              평가한 개념　{chapter.steps.filter((item) => item.date).length} / {chapter.steps.length}
            </p>
          )}
          {!open && (
            <p className="mobile-reason">
              {recommendedId && <strong>{step.name} · </strong>}
              {recommendation}
            </p>
          )}
        </div>
        <Sky position={position} count={chapter.steps.length} />
      </header>
      <div className="spread">
        <RouteIndex
          key={`${chapter.domain}-${studying}`}
          chapters={chapters}
          today={today}
          unavailable={unavailable}
          domain={chapter.domain}
          selectedId={step.id}
          inLesson={open}
          select={select}
          examLinks={examLinks}
        />
        <section className="lesson" tabIndex={-1} ref={lesson} aria-label="선택한 단계">
          <div className="lesson-tools">
            <button onClick={showPath}>← 전체 경로</button>
            {preview && <button onClick={() => select(current.domain, currentId)}>{initial.name} 복귀 ↩</button>}
          </div>
          <p className="eyebrow">
            {chapter.title}　/　{stepLabel(position)} 단계　·　{modeLabel[mode]}
          </p>
          <h2>{step.name}</h2>
          {trail.length > 1 && (
            <button className="reading-link" onClick={() => {
              setTrail(trail.slice(0, -1));
              focusLesson();
            }}>← 직전에 읽던 글로</button>
          )}
          {!open && (
            <>
              <p>{recommendation}</p>
              {recommendedId && (
                <Link className="primary" href={`/path?concept=${step.id}&domain=${chapter.domain}`}>
                  {due ? "회상 문제 풀기" : "원리와 사례 읽기"} <span aria-hidden="true">→</span>
                </Link>
              )}
            </>
          )}
          {mode === "review" && (
            <>
              <StudyLink className="primary" href={`/path?concept=${step.id}&domain=${chapter.domain}`}>
                회상 문제 풀기 →
              </StudyLink>
              <details key={step.id}>
                <summary>원리와 사례 먼저 읽기</summary>
                <Principles reading={readings.find(item => item.id === step.id)!} />
              </details>
            </>
          )}
          {open && mode === "read" && (
            <>
              {!unavailable && step.prerequisites.map(link => !link.date && link.domain && (
                <button className="reading-link" key={link.id} onClick={() => select(link.domain ?? chapter.domain, link.id, true)}>
                  먼저 읽기 · {link.name} →
                </button>
              ))}
              <Principles reading={readings.find((item) => item.id === step.id)!} />
              {preview ? (
                <StudyLink className="primary" href={`/practice?concept=${step.id}&domain=${chapter.domain}`}>
                  본문 가리고 회상하기 →
                </StudyLink>
              ) : (
                <button className="primary" onClick={() => switchMode(false)}>
                  본문 가리고 회상하기 →
                </button>
              )}
            </>
          )}
          <div hidden={!open || mode !== "recall"}>
            {children}
            <div className="inline-actions">
              <button onClick={() => switchMode(true)}>원리와 사례 보기</button>
              <Link href={`/concepts/${currentId}#connections`} target="_blank" rel="noopener">
                연결된 개념 ↗
              </Link>
            </div>
          </div>
          {open && nextReading && (
            <div className="topic-next">
              <p>{topic?.question}</p>
              <button className="reading-link" onClick={() => select(chapter.domain, nextReading.id, true)}>
                이어 읽기 · {nextReading.name} →
              </button>
            </div>
          )}
          {open && preview && (
            <button className="return" onClick={() => select(current.domain, currentId)}>
              ← {initial.name} 학습으로 돌아가기
            </button>
          )}
        </section>
      </div>
    </main>
  );
}
