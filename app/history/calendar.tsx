import Link from "next/link";
import { calendarMonth } from "@/lib/study-history";

const weekdays = ["월", "화", "수", "목", "금", "토", "일"];

export function Calendar({ selected, today, reviews, scheduled }: {
  selected: string;
  today: string;
  reviews: Map<string, number>;
  scheduled: Map<string, number>;
}) {
  const { year, month, leadingDays, days, previous, next } = calendarMonth(selected);
  return (
    <section id="calendar" className="study-panel study-calendar" aria-labelledby="calendar-title">
      <div className="study-calendar-nav">
        {previous ? <Link prefetch={false} href={`/history?date=${previous}#calendar`} aria-label="이전 달">←</Link> : <span />}
        <h2 id="calendar-title">{year}년 {month}월</h2>
        {next ? <Link prefetch={false} href={`/history?date=${next}#calendar`} aria-label="다음 달">→</Link> : <span />}
      </div>
      <div className="study-calendar-grid">
        {weekdays.map(day => <span className="study-weekday" key={day}>{day}</span>)}
        {Array.from({ length: leadingDays }, (_, index) => <span key={`blank-${index}`} aria-hidden="true" />)}
        {days.map(day => {
          const reviewed = reviews.get(day) ?? 0;
          const due = scheduled.get(day) ?? 0;
          return (
            <Link
              key={day}
              href={`/history?date=${day}#day`}
              aria-label={`${day}${day === today ? " 오늘" : ""}, 평가 ${reviewed}건, 복습 예정 ${due}개`}
              aria-current={day === selected ? "date" : undefined}
              className={`study-calendar-day${day === today ? " study-calendar-today" : ""}`}
              prefetch={false}
            >
              <span>{Number(day.slice(-2))}</span>
              <span className="study-calendar-counts" aria-hidden="true">
                {reviewed > 0 && <span className="study-calendar-reviewed">{reviewed}</span>}
                {due > 0 && <span className="study-calendar-due">{due}</span>}
              </span>
            </Link>
          );
        })}
      </div>
      <div className="study-calendar-tools">
        <p className="study-calendar-legend">
          <span className="study-calendar-reviewed">평가</span>
          <span className="study-calendar-due">복습 예정</span>
        </p>
        <Link prefetch={false} className="study-link" href="/history#calendar">오늘로 이동</Link>
      </div>
      <form className="study-calendar-form" action="/history#day">
        <label htmlFor="history-date">날짜</label>
        <input id="history-date" name="date" type="date" min="0001-01-01" max="9999-12-31" defaultValue={selected} required />
        <button type="submit">이동</button>
      </form>
    </section>
  );
}
