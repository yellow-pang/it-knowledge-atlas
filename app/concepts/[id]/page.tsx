import "./detail.css";
import { seoulDate } from "@/lib/review";
import Link from "next/link";
import { requireAuth } from "@/lib/auth";
import { notFound } from "next/navigation";
import { domainLabel, getConcepts } from "@/lib/concepts";
import { getExamData, getVerifiedExamConnections } from "@/lib/exams";
import { Connections } from "./connections";
import { ConceptComparison } from "./concept-comparison";
import { ReviewForm } from "./review-form";

export const dynamic = "force-dynamic";
export default async function ConceptPage({ params }: { params: Promise<{ id: string }> }) {
  await requireAuth();
  const { id } = await params;
  const concepts = getConcepts();
  const concept = concepts.find((item) => item.id === id);
  if (!concept) notFound();
  const exams = getExamData(concepts);
  const { areas, questions } = getVerifiedExamConnections(exams, concept.id);
  const today = seoulDate(new Date());
  return (
    <main className="shell detail-shell">
      <article>
        <div className="detail-title">
          {concept.domains.map((domain) => (
            <span className="eyebrow" key={domain}>
              {domainLabel(domain)}
            </span>
          ))}
          <h1>{concept.name}</h1>
          <p className="definition">{concept.definition}</p>
          <nav className="quick-actions" aria-label="개념 학습">
            <a href="#principles">원리와 사례</a>
            <a href="#recall">회상·평가</a>
            <a href="#connections">연결된 개념</a>
          </nav>
        </div>
        <div className="detail-grid">
          <div>
            <section className="reading">
              <h2>30초 요약</h2>
              <p>{concept.summary}</p>
            </section>
            <section id="principles" className="reading">
              <h2>원리와 사례</h2>
              {concept.body.split(/\n\s*\n/).map((paragraph, index) => (
                <p key={index}>{paragraph.replace(/\n/g, " ")}</p>
              ))}
              <ConceptComparison table={concept.comparisonTable} />
            </section>
            <Link className="primary" href={`/practice?concept=${id}`}>
              본문 가리고 회상하기 →
            </Link>
            <section id="recall" className="recall">
              <p className="eyebrow">일반 회상 과제</p>
              <h2>내 언어로 설명해 볼까요?</h2>
              <p>{concept.recall.question}</p>
              <details>
                <summary>생각한 뒤 핵심 내용 확인하기</summary>
                <p>{concept.recall.answer}</p>
              </details>
              <p className="recall-note">일반 연습입니다. 여기서는 기억 상태만 저장합니다.</p>
            </section>
            <ReviewForm conceptId={concept.id} />
            <nav className="quick-actions" aria-label="이어 학습하기">
              <Link href={`/notes?concept=${id}`}>노트 쓰기</Link>
              <a href={`/reader.html?pick=${id}`}>오프라인 보관</a>
            </nav>
            <section className="reading">
              <p className="eyebrow">공식 자료</p>
              <h2>기술사와 연결하기</h2>
              {exams.syllabi
                .filter((s) => s.verification === "verified")
                .map((s) => {
                  const track = exams.tracks.find((t) => t.id === s.trackId)!;
                  const links = areas.filter(({ syllabus }) => syllabus.id === s.id);
                  return (
                    <details key={s.id}>
                      <summary>
                        {track.name} · {s.start} ~ {s.end} ·{" "}
                        {today < s.start ? "적용 전" : today > s.end ? "적용 종료" : "적용 중"}
                      </summary>
                      <p>
                        적용 기간: {s.start} ~ {s.end} · <a href={s.source.url}>공식 출제기준 자료 ↗</a>
                      </p>
                      <p>
                        {s.source.scope} · 확인 {s.source.checked}
                      </p>
                      {links.length ? (
                        <ul>
                          {links.map(({ area, relation }) => (
                            <li key={area.id}>
                              {area.parentId && `${exams.areas.find((a) => a.id === area.parentId)?.name} → `}
                              {area.name} · 연결 근거: {relation.reason} · 검토: {relation.review} ·{" "}
                              <a href={area.source.url}>출처 ↗</a> · {area.source.scope} · 확인{" "}
                              {area.source.checked}
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <p>이 버전에서 확인된 개념 연결이 없습니다. 출제 여부는 미확인입니다.</p>
                      )}
                    </details>
                  );
                })}
              <h3>관련 공식 기출문제</h3>
              {questions.map(({ relation, paper }) => (
                <p key={paper.id}>
                  {exams.tracks.find((t) => t.id === paper.trackId)?.name} · {paper.year}년 제{paper.session}회{" "}
                  {paper.period && `${paper.period}교시`} {paper.question && `${paper.question}번`} · 연결 근거:{" "}
                  {relation.reason} · 검토: {relation.review} · <a href={paper.source.url}>공식 자료 ↗</a> ·{" "}
                  {paper.location} · 확인 {paper.source.checked}
                </p>
              ))}
              {!questions.length && <p>확인된 개념별 기출문제 연결이 없습니다. 출제 여부는 미확인입니다.</p>}
              <details>
                <summary>공식 문제지 자료실 참고</summary>
                {exams.papers
                  .filter((p) => p.period === undefined)
                  .map((p) => (
                    <p key={p.id}>
                      <a href={p.source.url}>
                        {exams.tracks.find((t) => t.id === p.trackId)?.name} 제{p.session}회 문제지 ↗
                      </a>{" "}
                      · {p.source.scope} · 확인 {p.source.checked}
                    </p>
                  ))}
              </details>
            </section>
            <section className="sources">
              <h2>출처와 검토 상태</h2>
              <p>
                {
                  ({ draft: "초안", needs_review: "검토 필요", verified: "검증 완료" } as const)[
                    concept.verification
                  ]
                }{" "}
                · AI 작성 보조: {concept.aiAssistance}
              </p>
              <ul>
                {concept.sources.map((source) => (
                  <li key={source.url}>
                    <a href={source.url}>{source.title} ↗</a>
                    <br />
                    <span>
                      {source.scope} · 확인 {source.checked}
                    </span>
                  </li>
                ))}
              </ul>
            </section>
          </div>
          <Connections
            originId={id}
            concepts={concepts.map(({ id, name, definition, body, relations, comparisonTable }) => ({
              id,
              name,
              definition,
              body,
              relations,
              comparisonTable,
            }))}
          />
        </div>
      </article>
    </main>
  );
}
