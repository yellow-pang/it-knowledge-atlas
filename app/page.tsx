import { Sky, stepLabel } from "./sky";
import { chaptersFor } from "./path/chapters";
import "./today.css";
import { recommend } from "@/lib/study-path";
import { ConceptSearch } from "./concept-search";
import Link from "next/link";
import { requireAuth } from "@/lib/auth";
import { domainLabel, getConcepts, type Concept } from "@/lib/concepts";
import { getExamData, getVerifiedExamConnections } from "@/lib/exams";
import { getStates, type State } from "@/lib/progress";
import { seoulDate } from "@/lib/review";

export const dynamic = "force-dynamic";
function ConceptList({ concepts, dates }: { concepts: Concept[]; dates?: Map<string, string> }) {
  return (
    <ul className="concept-list">
      {concepts.map((concept) => {
        const due = dates?.get(concept.id);
        return (
          <li key={concept.id}>
            <Link href={due ? `/practice?concept=${concept.id}` : `/concepts/${concept.id}`}>
              <span>{concept.name}</span>
              <small>{due ? `복습 예정일 ${due}` : concept.domains.map(domainLabel).join(" · ")}</small>
              <span aria-hidden="true">↗</span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

export default async function Home() {
  await requireAuth();
  const concepts = getConcepts().sort((a, b) => a.id.localeCompare(b.id, "en"));
  const exams = getExamData(concepts);
  const search = (
    <ConceptSearch
      concepts={concepts.map(({ id, name, body, aliases, tags }) => {
        const { areas, questions } = getVerifiedExamConnections(exams, id);
        const examSources = [
          ...areas.map(({ area, relation }) => ({
            id: `area:${area.id}`,
            label: `${area.source.title} · ${area.name}`,
            url: area.source.url,
            review: relation.review,
          })),
          ...questions.map(({ paper, relation }) => ({
            id: `paper:${paper.id}`,
            label: [
              exams.tracks.find((track) => track.id === paper.trackId)!.name,
              `제${paper.session}회`,
              paper.period && `${paper.period}교시`,
              paper.question && `${paper.question}번`,
              "공식 문제지",
            ]
              .filter(Boolean)
              .join(" "),
            url: paper.source.url,
            review: relation.review,
          })),
        ];
        return { id, name, body, aliases, tags, examSources };
      })}
    />
  );
  let states: State[];
  try {
    states = await getStates();
  } catch {
    return (
      <main className="shell">
        <h1>학습 기록을 불러오지 못했습니다</h1>
        <p role="alert">연결을 확인하고 새로고침해 주세요. 개념은 계속 읽을 수 있습니다.</p>
        {search}
        <ConceptList concepts={concepts} />
      </main>
    );
  }
  const today = seoulDate(new Date());
  const dates = new Map(states.map((state) => [state.concept_id, state.next_review_date]));
  const due = concepts
    .filter((item) => {
      const date = dates.get(item.id);
      return date && date <= today;
    })
    .sort((a, b) => dates.get(a.id)!.localeCompare(dates.get(b.id)!));
  const fresh = concepts.filter((item) => !dates.has(item.id));
  const chapters = chaptersFor(concepts, states);
  const suggestion = recommend(concepts, states, today);
  const next = suggestion?.concept;
  const chapter = chapters.find((group) => group.steps.some((step) => step.id === next?.id));
  const position = chapter ? chapter.steps.findIndex((step) => step.id === next?.id) + 1 : 0;
  const remaining = due.filter((item) => item.id !== next?.id);
  const firstSteps = new Set(chapters.map(({ steps }) =>
    steps.find((step) => !step.date && !step.unresolved && step.prerequisites.every((link) => link.date))?.id,
  ));
  const otherFresh = fresh.filter((item) => item.id !== next?.id);
  const starters = otherFresh.filter((item) => firstSteps.has(item.id));
  const more = otherFresh.filter((item) => !firstSteps.has(item.id));
  return (
    <main className="shell today">
      <section className="today-start">
        <div>
          <p className="eyebrow">
            오늘의 학습　·　<time>{today}</time>
          </p>
          <h1>{next?.name ?? "오늘 예정된 복습이 없어요"}</h1>
          <p>{suggestion?.reason ?? "기록을 보고 다시 연습할 개념을 고르세요."}</p>
          <div className="inline-actions">
            <Link className="primary" href={next ? `/path?concept=${next.id}` : "/history"}>
              {next ? (due.length ? "회상 문제 풀기" : "개념 읽기") : "학습 기록 보기"}{" "}
              <span aria-hidden="true">→</span>
            </Link>
            <Link href="/path">학습 경로 보기</Link>
          </div>
        </div>
        {chapter && (
          <figure>
            <Sky position={position} count={chapter.steps.length} />
            <figcaption>
              {chapter.title}　·　{stepLabel(position)} / {stepLabel(chapter.steps.length)} 단계
            </figcaption>
          </figure>
        )}
      </section>
      {search}
      <div className="today-grid">
        <div>
          <section id="review">
            <h2>
              오늘의 복습 <span>{due.length}개</span>
            </h2>
            {remaining.length ? (
              <>
                <p className="muted">위 문제에 이어 복습할 개념입니다.</p>
                <ConceptList concepts={remaining} dates={dates} />
              </>
            ) : (
              <p className="muted">
                {due.length
                  ? "위 문제에서 기억 상태를 평가하면 오늘 복습이 끝납니다."
                  : "오늘 복습할 개념이 없습니다."}
              </p>
            )}
          </section>
          <section id="new">
            <h2>
              새로운 학습 <span>{fresh.length}개</span>
            </h2>
            {fresh.length !== otherFresh.length && (
              <p className="muted">위에서 추천한 {next?.name}부터 시작해 보세요.</p>
            )}
            {starters.length > 0 && <ConceptList concepts={starters} />}
            {more.length > 0 && (
              <details>
                <summary>나머지 새 개념 {more.length}개 보기</summary>
                <ConceptList concepts={more} />
              </details>
            )}
            {!fresh.length && <p>모든 개념을 한 번 이상 평가했습니다.</p>}
          </section>
        </div>
        <div>
          <section>
            <h2>
              학습 현황{" "}
              <span>
                {concepts.length - fresh.length} / {concepts.length}
              </span>
            </h2>
            {chapters.map(({ domain, title, steps }) => {
              const started = steps.filter((step) => step.date).length;
              return (
                <div className="domain-count" key={domain}>
                  <label>
                    {title}{" "}
                    <span>
                      {started} / {steps.length}
                    </span>
                    <progress value={started} max={steps.length} />
                  </label>
                </div>
              );
            })}
            <details>
              <summary>집계 기준</summary>처음 평가한 개념부터 집계합니다. 여러 분야에 속한 개념은 각 분야에 한
              번씩 포함됩니다.
            </details>
          </section>
          <section>
            <details>
              <summary>전체 개념 · {concepts.length}</summary>
              <ConceptList concepts={concepts} />
            </details>
            <a className="offline" href="/reader.html">
              오프라인 읽기 ↗
            </a>
          </section>
        </div>
      </div>
    </main>
  );
}
