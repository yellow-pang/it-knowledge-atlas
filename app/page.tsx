import Link from "next/link";
import { requireAuth } from "@/lib/auth";
import { getCatalog } from "@/lib/catalog";
import { pageSize } from "@/lib/pagination";
import { getProgressSummary } from "@/lib/progress";
import { seoulDate } from "@/lib/review";
import { listItem, todayPlan } from "@/lib/today";
import { CatalogList, ConceptList } from "./catalog-list";
import { ConceptSearch } from "./concept-search";
import { Sky, stepLabel } from "./sky";
import "./today.css";

export const dynamic = "force-dynamic";

export default async function Home() {
  await requireAuth();
  const catalog = getCatalog();
  const total = catalog.byId.size;
  const all = <CatalogList list="all" summary={`전체 개념 · ${total}`} />;
  const today = seoulDate(new Date());
  const states = await getProgressSummary(catalog.ids, today, pageSize + 1).catch(() => undefined);
  if (!states) {
    return (
      <main className="shell">
        <h1>학습 기록을 불러오지 못했습니다</h1>
        <p role="alert">연결을 확인하고 새로고침해 주세요. 개념은 계속 읽을 수 있습니다.</p>
        <ConceptSearch />
        {all}
      </main>
    );
  }
  const { dueCount, due } = states;
  const { suggestion, fresh, more, starters, counts } = todayPlan(catalog, states, today);
  const next = suggestion?.concept;
  const chapter = next && catalog.byDomain.get(next.domains.slice().sort()[0]);
  const position = chapter ? chapter.steps.findIndex(step => step.id === next?.id) + 1 : 0;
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
            <Link prefetch={false} className="primary" href={next ? `/path?concept=${next.id}` : "/history"}>
              {next ? (dueCount ? "회상 문제 풀기" : "개념 읽기") : "학습 기록 보기"}{" "}
              <span aria-hidden="true">→</span>
            </Link>
            <Link prefetch={false} href="/path">학습 경로 보기</Link>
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
      <ConceptSearch />
      <div className="today-grid">
        <div>
          <section id="review">
            <h2>
              오늘의 복습 <span>{dueCount}개</span>
            </h2>
            {dueCount > 1 ? (
              <>
                <p className="muted">위 문제에 이어 복습할 개념입니다.</p>
                <CatalogList list="due" first={{
                  items: due.slice(1).map(row => listItem(catalog.byId.get(row.concept_id)!, row.next_review_date)),
                  total: dueCount - 1,
                }} />
              </>
            ) : (
              <p className="muted">
                {dueCount
                  ? "위 문제에서 기억 상태를 평가하면 오늘 복습이 끝납니다."
                  : "오늘 복습할 개념이 없습니다."}
              </p>
            )}
          </section>
          <section id="new">
            <h2>
              새로운 학습 <span>{fresh}개</span>
            </h2>
            {next && !dueCount && (
              <p className="muted">위에서 추천한 {next?.name}부터 시작해 보세요.</p>
            )}
            {starters.length > 0 && <ConceptList items={starters} />}
            {more > 0 && <CatalogList list="fresh" summary={`나머지 새 개념 ${more}개 보기`} />}
            {!fresh && <p>모든 개념을 한 번 이상 평가했습니다.</p>}
          </section>
        </div>
        <div>
          <section>
            <h2>
              학습 현황{" "}
              <span>
                {total - fresh} / {total}
              </span>
            </h2>
            {catalog.domains.map(({ domain, title, count }) => {
              const started = counts.get(domain) ?? 0;
              return (
                <div className="domain-count" key={domain}>
                  <label>
                    {title}{" "}
                    <span>
                      {started} / {count}
                    </span>
                    <progress value={started} max={count} />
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
            {all}
            <a className="offline" href="/reader.html">
              오프라인 읽기 ↗
            </a>
          </section>
        </div>
      </div>
    </main>
  );
}
