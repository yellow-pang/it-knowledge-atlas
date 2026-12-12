import Link from "next/link";
import { requireAuth } from "@/lib/auth";
import { getCatalog } from "@/lib/catalog";
import { domainLabel, type Concept } from "@/lib/concepts";
import { seoulDate } from "@/lib/review";
import { pageSize } from "@/lib/pagination";
import { getStudyHistory, historyDate } from "@/lib/study-history";
import { needsRelearning, ratingLabels } from "@/lib/study-state";
import { StudyDataUnavailable, StudyScreen } from "../study-screen";
import { Calendar } from "./calendar";
import { ReviewEvents } from "./review-events";

export const dynamic = "force-dynamic";
export const metadata = { title: "학습 기록 · IT Knowledge Atlas" };

export default async function HistoryPage({ searchParams }: { searchParams: Promise<{ date?: string | string[]; offset?: string }> }) {
  await requireAuth();
  const today = seoulDate(new Date());
  const query = await searchParams;
  const selected = historyDate(query.date, today);
  const offset = Number(query.offset);
  const { byId, domains, ids } = getCatalog();
  const history = await getStudyHistory(selected, today, ids, Number.isSafeInteger(offset) && offset > 0 ? offset : 0).catch(() => undefined);

  return (
    <StudyScreen title="학습 기록" description="서울 시간으로 평가한 날과 복습할 날을 찾아보세요.">
      {history ? <HistoryContent history={history} today={today} selected={selected} concepts={byId} totals={domains} /> : (
        <StudyDataUnavailable message="잠시 후 새로고침해 주세요." />
      )}
    </StudyScreen>
  );
}

function HistoryContent({ history, today, selected, concepts, totals }: {
  history: Awaited<ReturnType<typeof getStudyHistory>>;
  today: string;
  selected: string;
  concepts: Map<string, Concept>;
  totals: { domain: string; count: number }[];
}) {
  const { states, offset, reviewCounts, selectedReviews, recentReviews, week } = history;
  const difficult = states.filter(state => needsRelearning(state.latest_rating));
  const dayCount = reviewCounts.get(selected) ?? 0;
  const scheduled = new Map<string, number>();
  for (const { next_review_date: date } of states) {
    scheduled.set(date, (scheduled.get(date) ?? 0) + 1);
  }
  const weekReviews = [...reviewCounts].reduce((total, [date, count]) => date >= week.start && date <= week.end ? total + count : total, 0);
  const weekScheduled = states.filter(state => state.next_review_date >= week.start && state.next_review_date <= week.end).length;
  const overdue = states.filter(state => state.next_review_date < today).length;
  const daySchedule = states.filter(state => state.next_review_date === selected);
  const domains = new Map(totals.map(({ domain, count }) => [domain, { started: 0, total: count }]));
  for (const { concept_id: id } of states) {
    for (const domain of new Set(concepts.get(id)!.domains)) domains.get(domain)!.started++;
  }

  return (
    <>
      <div className="study-columns study-schedule-overview">
        <section className="study-panel">
          <h2>오늘</h2>
          <p>평가 <strong>{reviewCounts.get(today) ?? 0}건</strong> · 복습 예정 <strong>{scheduled.get(today) ?? 0}개</strong></p>
          {overdue > 0 && <p className="study-muted">예정일이 지난 복습 {overdue}개</p>}
        </section>
        <section className="study-panel">
          <h2>이번 주</h2>
          <p>평가 <strong>{weekReviews}건</strong> · 복습 예정 <strong>{weekScheduled}개</strong></p>
          <p className="study-muted"><time dateTime={week.start}>{week.start}</time> ~ <time dateTime={week.end}>{week.end}</time></p>
        </section>
      </div>
      <div className="study-columns">
        <Calendar selected={selected} today={today} reviews={reviewCounts} scheduled={scheduled} />
        <section id="day" className="study-panel" aria-labelledby="history-day-title">
          <h2 id="history-day-title"><time dateTime={selected}>{selected}</time>{selected === today && " · 오늘"}</h2>
          <h3>평가 기록</h3>
          {selectedReviews.length ? <ReviewEvents events={selectedReviews} concepts={concepts} /> : <p className="study-muted">이 날의 평가 기록이 없습니다.</p>}
          {(offset > 0 || dayCount > pageSize) && (
            <nav className="inline-actions" aria-label="평가 기록 쪽">
              {offset > 0 && <Link prefetch={false} href={`/history?date=${selected}&offset=${Math.max(0, offset - pageSize)}#day`}>← 이전</Link>}
              {offset + pageSize < dayCount && <Link prefetch={false} href={`/history?date=${selected}&offset=${offset + pageSize}#day`}>다음 →</Link>}
            </nav>
          )}
          <h3>현재 복습 예정{selected < today && daySchedule.length > 0 && " · 날짜 지남"}</h3>
          {daySchedule.length ? (
            <ul className="study-list">
              {daySchedule.map(state => (
                <li key={state.concept_id}>
                  <Link prefetch={false} className="study-link" href={`/practice?concept=${state.concept_id}`}>{concepts.get(state.concept_id)!.name}</Link>
                </li>
              ))}
            </ul>
          ) : <p className="study-muted">이 날을 예정일로 둔 복습이 없습니다.</p>}
        </section>
      </div>
      <p className="study-muted">이력에는 원본이 사라진 개념도 ID로 표시합니다. 예정과 학습 현황은 현재 개념 기준입니다.</p>
      <div className="study-columns">
        <section id="difficult" className="study-panel" aria-labelledby="history-difficult-title">
          <h2 id="history-difficult-title">어려운 개념 다시 학습하기</h2>
          <p className="study-muted">가장 최근 평가가 ‘다시’ 또는 ‘어려움’인 개념입니다.</p>
          {difficult.length ? (
            <ul className="study-list">
              {difficult.map(state => (
                <li key={state.concept_id}>
                  <div className="study-list-line">
                    <Link prefetch={false} className="study-link" href={`/practice?concept=${state.concept_id}`}>{concepts.get(state.concept_id)!.name} 다시 학습하기</Link>
                    <span className="study-status">{ratingLabels[state.latest_rating!]}</span>
                  </div>
                  <p className="study-muted">복습 예정일 <time dateTime={state.next_review_date}>{state.next_review_date}</time></p>
                </li>
              ))}
            </ul>
          ) : <p>다시 학습할 개념이 없습니다.</p>}
        </section>
        <section className="study-panel" aria-labelledby="history-recent-title">
          <h2 id="history-recent-title">최근 평가</h2>
          {recentReviews.length ? <ReviewEvents events={recentReviews} concepts={concepts} showDate /> : <p>아직 평가 기록이 없습니다.</p>}
        </section>
      </div>
      <section className="study-panel" aria-labelledby="history-domains-title">
        <h2 id="history-domains-title">분야별 학습 현황</h2>
        <p>현재 개념 <strong>{concepts.size}개 중 {states.length}개</strong> 학습 시작</p>
        <ul className="study-list">
          {[...domains].sort(([a], [b]) => a.localeCompare(b)).map(([domain, count]) => (
            <li className="study-list-line" key={domain}><span>{domainLabel(domain)}</span><strong>{count.started} / {count.total}개</strong></li>
          ))}
        </ul>
        {domains.size > 0 && <p className="study-muted">여러 분야에 속한 개념은 해당 분야마다 집계됩니다.</p>}
      </section>
    </>
  );
}
