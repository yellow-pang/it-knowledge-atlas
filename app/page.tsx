import { Logout } from "./study-navigation";
import { recommend } from "@/lib/study-path";
import { ConceptSearch } from "./concept-search";
import Link from "next/link";
import { requireAuth } from "@/lib/auth";
import { domainLabel, getConcepts, type Concept } from "@/lib/concepts";
import { getExamData, getVerifiedExamConnections } from "@/lib/exams";
import { getStates, type State } from "@/lib/progress";
import { seoulDate } from "@/lib/review";

export const dynamic = "force-dynamic";
function Cards({ concepts, dates }: { concepts: Concept[]; dates?: Map<string, string> }) {
  return <div className="concept-list">{concepts.map((concept, index) => {
    const due = dates?.get(concept.id);
    return <Link className="concept-card" key={concept.id}
      href={due ? `/practice?concept=${concept.id}` : `/concepts/${concept.id}`}>
      <span className="card-number">{String(index + 1).padStart(2, "0")}</span>
      <div>
        {concept.domains.map(domain => <span className="tag" key={domain}>{domainLabel(domain)}</span>)}
        <h3>{concept.name}</h3>
        {due ? <p>복습 예정일: {due} · 문제부터 보기</p> : <p>{concept.definition}</p>}
      </div>
      <span className="arrow" aria-hidden="true">↗</span>
    </Link>;
  })}</div>;
}

export default async function Home() {
  await requireAuth();
  const concepts = getConcepts().sort((a, b) => a.id.localeCompare(b.id, "en"));
  const exams = getExamData(concepts);
  const search = <ConceptSearch concepts={concepts.map(({ id, name, body, aliases, tags }) => {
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
        label: [exams.tracks.find(track => track.id === paper.trackId)!.name, `제${paper.session}회`,
          paper.period && `${paper.period}교시`, paper.question && `${paper.question}번`, "공식 문제지"].filter(Boolean).join(" "),
        url: paper.source.url,
        review: relation.review,
      })),
    ];
    return { id, name, body, aliases, tags, examSources };
  })} />;
  let states: State[];
  try { states = await getStates(); } catch {
    return <main className="shell"><header className="site-header"><span className="brand">IT KNOWLEDGE ATLAS</span></header><section className="intro"><h1>학습 기록을 불러오지 못했습니다</h1><p>데이터베이스 연결을 확인한 뒤 새로고침해 주세요. 개념은 아래에서 계속 읽을 수 있습니다.</p></section>{search}<Cards concepts={concepts} /></main>;
  }
  const today = seoulDate(new Date());
  const stateMap = new Map(states.map((state) => [state.concept_id, state]));
  const due = concepts.filter((c) => { const state = stateMap.get(c.id); return state && state.next_review_date <= today; }).sort((a, b) => stateMap.get(a.id)!.next_review_date.localeCompare(stateMap.get(b.id)!.next_review_date) || a.id.localeCompare(b.id));
  const fresh = concepts.filter((c) => !stateMap.has(c.id));
  const started = concepts.length - fresh.length;
  const domains = [...new Set(concepts.flatMap((c) => c.domains))].sort();
  const suggestion = recommend(concepts, states, today);
  const next = suggestion?.concept;
  const reason = due.length
    ? `예정일이 빠른 항목부터 ${due.length}개를 복습해요. 먼저 답을 떠올려 보세요.`
    : suggestion?.reason;
  return <main className="shell"><header className="site-header"><span className="brand">IT KNOWLEDGE ATLAS</span><Logout /></header>
    <section className="today-start">
      <p>{today} · 오늘의 학습</p>
      <h1>{next?.name ?? "오늘 예정된 복습이 없어요"}</h1>
      <p>{next ? reason : "지난 평가를 살펴보고 다시 연습할 개념을 선택할 수 있어요."}</p>
      <Link href={next ? (due.length ? `/practice?concept=${next.id}` : `/concepts/${next.id}`) : "/history"}>
        {next ? (due.length ? "회상 문제 풀기" : "개념 읽기") : "학습 기록 보기"} →
      </Link>
    </section>
    {search}
    <div className="quick-actions">
      <a href="#review">복습 {due.length}개</a>
      <a href="#new">새 개념 {fresh.length}개</a>
      <a href="/reader.html">오프라인 읽기</a>
    </div>
    <section className="home-section" id="review"><div className="section-heading"><div><p className="eyebrow">REVIEW · {today}</p><h2>오늘의 복습</h2></div><span>{due.length}개</span></div><p className="section-description">오늘 또는 이전에 복습하기로 한 개념입니다.</p>{due.length ? <Cards concepts={due} dates={new Map(states.map((s) => [s.concept_id, s.next_review_date]))} /> : <p className="empty">오늘 복습할 개념이 없습니다. 새 개념을 살펴보세요.</p>}</section>
    <section className="home-section" id="new"><div className="section-heading"><div><p className="eyebrow">NEW</p><h2>새로운 학습</h2></div><span>{fresh.length}개</span></div><p className="section-description">아직 평가하지 않은 개념을 ID 순서로 표시합니다.</p>{fresh.length ? <Cards concepts={fresh} /> : <p className="empty">새 개념을 모두 시작했습니다. 아래 전체 개념에서 다시 학습할 수 있습니다.</p>}</section>
    <section className="home-section"><div className="section-heading"><div><p className="eyebrow">PROGRESS</p><h2>학습 현황</h2></div></div><p className="section-description">전체 {concepts.length}개 · 학습 시작 {started}개 · 미학습 {fresh.length}개 · 복습 필요 {due.length}개</p><ul className="progress-list">{domains.map((domain) => { const items = concepts.filter((c) => c.domains.includes(domain)); return <li key={domain}>{domainLabel(domain)}: {items.filter((c) => stateMap.has(c.id)).length} / {items.length}개 학습 시작</li>; })}</ul><p className="section-description">한 개념이 여러 분야에 속할 수 있어 분야별 합계는 전체 개념 수와 다를 수 있습니다.</p></section>
    <section className="home-section"><div className="section-heading"><div><p className="eyebrow">EXPLORE</p><h2>전체 개념</h2></div></div><p className="section-description">언제든 개념을 다시 읽고 평가할 수 있습니다.</p><Cards concepts={concepts} /></section><footer>IT KNOWLEDGE ATLAS <span>·</span> 이해하고 연결하는 학습</footer></main>;
}
