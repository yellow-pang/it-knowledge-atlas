"use client";

import Link from "next/link";
import { useRef, useState, type ReactNode } from "react";
import type { Reading } from "@/lib/catalog";
import { signInAgain, useResource } from "../use-resource";
import { ReadingContent } from "../reading-content";
import { ConceptMap } from "../concept-map";
import { Disclosure } from "./disclosure";
import { RouteIndex } from "./route-index";
import { Sky, stepLabel } from "../sky";
import { StudyLink } from "../study-navigation";
import type { Chapter, Domain } from "@/lib/chapters";

type PathProps = {
  currentId: string;
  current: Chapter;
  domains: Domain[];
  today: string;
  open: boolean;
  recommendedId?: string;
  reason?: string;
  invalid: boolean;
  initialReading?: Reading;
  children: ReactNode;
};

function Principles({ id, initial }: { id: string; initial?: Reading }) {
  const { data, error, retry } = useResource<Reading>(initial ? null : `/api/reading?view=path&id=${id}`);
  const reading = initial ?? data;
  if (!reading) return (
    <p role="status">{error
      ? <>{error} <button onClick={retry}>다시 시도</button></>
      : "본문을 불러오는 중입니다."}</p>
  );
  return (
    <article className="reading">
      <ReadingContent reading={reading} />
      <Link prefetch={false} href={`/concepts/${reading.id}`} target="_blank" rel="noopener">
        출처·검토 상태와 연결된 개념 ↗
      </Link>
    </article>
  );
}

export function PathWorkspace({
  currentId,
  current,
  domains,
  today,
  open,
  recommendedId,
  reason,
  invalid,
  initialReading,
  children,
}: PathProps) {
  const initial = current.steps.find((step) => step.id === currentId)!;
  const [trail, setTrail] = useState<{ chapter: Chapter; id: string }[]>([]);
  const selection = trail.at(-1) ?? { chapter: current, id: currentId };
  const [studying, setStudying] = useState(open);
  const [reading, setReading] = useState(open ? Boolean(initialReading) : !initial.date || initial.date > today);
  const [practiceStarted, setPracticeStarted] = useState(open && !initialReading);
  const lesson = useRef<HTMLElement>(null);
  const { chapter } = selection;
  const unavailable = chapter.unavailable;
  const pending = useRef<AbortController | null>(null);
  const [message, setMessage] = useState("");
  const position = chapter.steps.findIndex((item) => item.id === selection.id) + 1;
  const step = chapter.steps[position - 1];
  const topic = chapter.sections.find(section => section.start < position && position <= section.end);
  const nextReading = topic?.id && position < topic.end ? chapter.steps[position] : undefined;
  const preview = step.id !== currentId;
  const principles = <Principles id={step.id} initial={preview ? undefined : initialReading} />;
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

  function cancelPending() {
    pending.current?.abort();
    setMessage("");
  }

  async function followPrerequisite(domain: string, id: string) {
    const known = [current, ...trail.map(item => item.chapter)].find(group => group.domain === domain);
    if (known) return select(known, id, true);
    cancelPending();
    const controller = new AbortController();
    pending.current = controller;
    setMessage("선행 분야를 불러오는 중입니다.");
    try {
      const response = await fetch(`/api/chapters?domain=${encodeURIComponent(domain)}`, { signal: controller.signal });
      if (controller.signal.aborted) return;
      if (response.status === 401) return setMessage(signInAgain);
      if (!response.ok) throw new Error();
      const group: Chapter = await response.json();
      if (!controller.signal.aborted) select(group, id, true);
    } catch {
      if (!controller.signal.aborted) setMessage("선행 분야를 불러오지 못했습니다. 먼저 읽기를 다시 눌러 주세요.");
    }
  }

  function select(chapter: Chapter, id: string, follow = false) {
    cancelPending();
    if (!chapter.steps.some(step => step.id === id)) {
      setMessage("목차가 변경되었습니다. 작성 중인 답안을 보관한 뒤 새로고침해 주세요.");
      return;
    }
    const previous = follow ? trail.findIndex(item => item.id === id && item.chapter.domain === chapter.domain) : -1;
    const history = follow ? trail : [];
    const path = previous < 0 ? [...history, { chapter, id }] : history.slice(0, previous + 1);
    setTrail(id === currentId && chapter.domain === current.domain ? [] : path);
    setStudying(true);
    focusLesson();
  }

  function switchMode(read: boolean) {
    cancelPending();
    if (!read) setPracticeStarted(true);
    setReading(read);
    focusLesson();
  }

  function showPath() {
    cancelPending();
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
          domains={domains}
          today={today}
          activeChapter={chapter}
          selectedId={step.id}
          inLesson={open}
          select={select}
        />
        <section className="lesson" tabIndex={-1} ref={lesson} aria-label="선택한 단계">
          <div className="lesson-tools">
            <button onClick={showPath}>← 전체 경로</button>
            {preview && <button onClick={() => select(current, currentId)}>{initial.name} 복귀 ↩</button>}
          </div>
          <p className="eyebrow">
            {chapter.title}　/　{stepLabel(position)} 단계　·　{modeLabel[mode]}
          </p>
          <h2>{step.name}</h2>
          {open && mode !== "recall" && (
            <ConceptMap originVisible={mode === "read"} key={step.id} origin={{ id: step.id, name: step.name }} onOpen={cancelPending} />
          )}
          {message && <p role="status">{message}</p>}
          {trail.length > 1 && (
            <button className="reading-link" onClick={() => {
              cancelPending();
              setTrail(trail.slice(0, -1));
              focusLesson();
            }}>← 직전에 읽던 글로</button>
          )}
          {!open && (
            <>
              <p>{recommendation}</p>
              {recommendedId && (
                <Link prefetch={false} className="primary" href={`/path?concept=${step.id}&domain=${chapter.domain}`}>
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
              <Disclosure key={step.id} title="원리와 사례 먼저 읽기">
                {principles}
              </Disclosure>
            </>
          )}
          {open && mode === "read" && (
            <>
              {!unavailable && step.prerequisites.map(link => !link.date && link.domain && (
                <button className="reading-link" key={link.id} onClick={() => followPrerequisite(link.domain ?? chapter.domain, link.id)}>
                  먼저 읽기 · {link.name} →
                </button>
              ))}
              {principles}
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
            {practiceStarted && children}
            <div className="inline-actions">
              <button onClick={() => switchMode(true)}>원리와 사례 보기</button>
              {mode === "recall" && <ConceptMap origin={{ id: currentId, name: initial.name }} onOpen={cancelPending} />}
              <Link prefetch={false} href={`/concepts/${currentId}#connections`} target="_blank" rel="noopener">
                연결된 개념 ↗
              </Link>
            </div>
          </div>
          {open && nextReading && (
            <div className="topic-next">
              <p>{topic?.question}</p>
              <button className="reading-link" onClick={() => select(chapter, nextReading.id, true)}>
                이어 읽기 · {nextReading.name} →
              </button>
            </div>
          )}
          {open && preview && (
            <button className="return" onClick={() => select(current, currentId)}>
              ← {initial.name} 학습으로 돌아가기
            </button>
          )}
        </section>
      </div>
    </main>
  );
}
