import Link from "next/link";
import { requireAuth } from "@/lib/auth";
import { domainLabel, getConcepts, type Concept } from "@/lib/concepts";
import { getExamData, getVerifiedExamConnections } from "@/lib/exams";
import { getStates, type State } from "@/lib/progress";
import { seoulDate } from "@/lib/review";
import { orderStudyPath, prerequisiteIds, recommend } from "@/lib/study-path";
import { StudyDataUnavailable, StudyScreen } from "../study-screen";

export const dynamic = "force-dynamic";
export const metadata = { title: "학습 경로 · IT Knowledge Atlas" };

function PathConcept({ concept, conceptsById, states, today, recommended, unresolved }: {
  concept: Concept;
  conceptsById: Map<string, Concept>;
  states: Map<string, State> | undefined;
  today: string;
  recommended: boolean;
  unresolved: boolean;
}) {
  const state = states?.get(concept.id);
  const due = state && state.next_review_date <= today;
  const prerequisites = prerequisiteIds(concept);
  return (
    <li className="study-path-node" data-recommended={recommended || undefined}>
      <div className="study-list-line">
        <Link className="study-link" href={due ? `/practice?concept=${concept.id}` : `/concepts/${concept.id}`}>{concept.name}{due && " 복습하기"}</Link>
        <span className="study-status">{states ? due ? "복습 필요" : state ? "학습 시작" : "미학습" : "학습 상태 확인 불가"}</span>
      </div>
      {prerequisites.length ? (
        <div className="study-prerequisites">
          <p className="study-muted">선행 개념</p>
          <ul>
            {prerequisites.map(id => {
              const prerequisite = conceptsById.get(id);
              return (
                <li key={id}>
                  {prerequisite ? <Link className="study-link" href={`/concepts/${id}`}>{prerequisite.name}</Link> : <span>원본 없음 · {id}</span>}
                  {states && prerequisite && <span className="study-muted"> · {states.has(id) ? "학습 시작" : "미학습"}</span>}
                </li>
              );
            })}
          </ul>
        </div>
      ) : <p className="study-muted">등록된 선행 개념 없음</p>}
      {unresolved && <p className="study-muted">선행 관계 순서 확인 필요</p>}
    </li>
  );
}

export default async function PathPage() {
  await requireAuth();
  const today = seoulDate(new Date());
  let concepts: Concept[];
  try {
    concepts = getConcepts();
  } catch {
    return (
      <StudyScreen title="학습 경로">
        <p role="alert" className="study-data-unavailable">개념과 선행 관계를 불러오지 못했습니다. 개념 원본에서 선행 개념 ID와 대상 파일이 있는지 확인해 주세요.</p>
      </StudyScreen>
    );
  }
  const conceptsById = new Map(concepts.map(concept => [concept.id, concept]));
  const exams = getExamData(concepts);
  const states = await getStates().catch(() => undefined);
  const byId = states && new Map(states.map(state => [state.concept_id, state]));
  const next = states && recommend(concepts, states, today);
  const nextState = next && byId?.get(next.concept.id);
  const allStarted = concepts.length > 0 && concepts.every(concept => byId?.has(concept.id));
  const { ordered, unresolved } = orderStudyPath(concepts);
  const unresolvedIds = new Set(unresolved.map(concept => concept.id));
  const nodes = [...ordered, ...unresolved];
  const domains = [...new Set(concepts.flatMap(concept => concept.domains))].sort();
  const examLinks = concepts.flatMap(concept => {
    const { areas } = getVerifiedExamConnections(exams, concept.id);
    return areas.length ? [{ concept, areas }] : [];
  });

  return (
    <StudyScreen title="학습 경로" description="분야별 선행 개념과 내 학습 상태를 확인하세요.">
      {!states && <StudyDataUnavailable message="선행 관계는 아래에서 확인할 수 있습니다." />}
      {states && (
        <section className="study-panel study-recommended" aria-labelledby="path-next-title">
          <h2 id="path-next-title">다음 학습 추천</h2>
          {next ? (
            <>
              <Link className="study-primary-link" href={nextState ? `/practice?concept=${next.concept.id}` : `/concepts/${next.concept.id}`}>
                {next.concept.name} {nextState ? "복습하기" : "학습하기"}
              </Link>
              <p>{next.reason}</p>
            </>
          ) : allStarted ? (
            <p>모든 개념을 한 번 이상 평가했습니다. 오늘 복습할 개념이 없습니다.</p>
          ) : <p>지금 추천할 개념이 없습니다. 아래 경로에서 공부할 개념을 고를 수 있습니다.</p>}
        </section>
      )}
      <section className="study-panel" aria-labelledby="path-graph-title">
        <h2 id="path-graph-title">분야별 선행 관계</h2>
        <p className="study-muted">원본에 명시된 선행 개념이 먼저 보입니다. 평가는 학습 시작으로 집계합니다.</p>
        {unresolved.length > 0 && <p>순환하거나 대상을 확인할 수 없는 선행 관계가 있습니다. 해당 개념은 아래 목록에서 직접 열 수 있습니다.</p>}
        {domains.length ? domains.map(domain => (
          <div className="study-path-domain" key={domain}>
            <h3>{domainLabel(domain)}</h3>
            <ul className="study-list">
              {nodes.filter(concept => concept.domains.includes(domain)).map(concept => (
                <PathConcept key={concept.id} concept={concept} conceptsById={conceptsById} states={byId} today={today}
                  recommended={next?.concept.id === concept.id} unresolved={unresolvedIds.has(concept.id)} />
              ))}
            </ul>
          </div>
        )) : <p>표시할 개념이 없습니다.</p>}
      </section>
      <section className="study-panel" aria-labelledby="path-exam-title">
        <h2 id="path-exam-title">확인된 기술사 영역 연결</h2>
        {examLinks.length ? (
          <ul className="study-list">
            {examLinks.map(({ concept, areas }) => (
              <li key={concept.id}>
                <Link className="study-link" href={`/concepts/${concept.id}`}>{concept.name}</Link>
                <ul className="study-evidence-list">
                  {areas.map(({ area, syllabus, relation }) => (
                    <li key={area.id}>
                      <Link className="study-link" href={`/exam?version=${syllabus.id}#${area.id}`}>
                        {syllabus.start.slice(0, 4)} ~ {syllabus.end.slice(0, 4)} · {area.name}
                      </Link>
                      <p className="study-muted">{relation.reason}</p>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        ) : <p>현재 개념에서 확인된 기술사 영역 연결이 없습니다.</p>}
      </section>
    </StudyScreen>
  );
}
