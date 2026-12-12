import "server-only";
import { getDb } from "./db";
import type { Rating } from "./review";
import { pageSize } from "./pagination";
import { getHistoryStates } from "./study-state";

const isoDatePattern = /^\d{4}-\d{2}-\d{2}$/;

export function historyDate(value: string | string[] | undefined, today: string) {
  if (typeof value !== "string" || !isoDatePattern.test(value) || value.startsWith("0000")) return today;
  const date = new Date(value + "T00:00:00Z");
  return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value ? value : today;
}

export function firstOfMonth(date: string) {
  return date.slice(0, 7) + "-01";
}

export function calendarMonth(date: string) {
  const first = new Date(firstOfMonth(date) + "T00:00:00Z");
  const month = first.getUTCMonth();
  const year = first.getUTCFullYear();
  const end = new Date(first);
  end.setUTCMonth(month + 1, 0);
  const previous = new Date(first);
  previous.setUTCMonth(month - 1);
  const next = new Date(first);
  next.setUTCMonth(month + 1);
  return {
    year,
    month: month + 1,
    leadingDays: (first.getUTCDay() + 6) % 7,
    days: Array.from({ length: end.getUTCDate() }, (_, i) => date.slice(0, 8) + String(i + 1).padStart(2, "0")),
    previous: year === 1 && month === 0 ? undefined : previous.toISOString().slice(0, 10),
    next: year === 9999 && month === 11 ? undefined : next.toISOString().slice(0, 10),
  };
}

export function seoulWeek(today: string) {
  const start = new Date(today + "T00:00:00Z");
  start.setUTCDate(start.getUTCDate() - (start.getUTCDay() + 6) % 7);
  const end = new Date(start);
  end.setUTCDate(end.getUTCDate() + 6);
  return { start: start.toISOString().slice(0, 10), end: end.toISOString().slice(0, 10) };
}

export type ReviewEvent = {
  id: string;
  concept_id: string;
  rating: Rating;
  reviewed_at: Date;
  next_review_date: string;
};

export async function getStudyHistory(date: string, today: string, ids: string[], offset: number) {
  const month = firstOfMonth(date);
  const week = seoulWeek(today);
  const db = await getDb().connect();
  try {
    await db.query("BEGIN ISOLATION LEVEL REPEATABLE READ, READ ONLY");
    const states = await getHistoryStates(db, ids);
    const counts = await db.query<{ day: string; count: number }>(`
      SELECT (reviewed_at AT TIME ZONE 'Asia/Seoul')::date::text AS day, count(*)::integer AS count
      FROM review_event
      WHERE (
        reviewed_at >= ($1::date::timestamp AT TIME ZONE 'Asia/Seoul')
        AND reviewed_at < (($1::date + interval '1 month') AT TIME ZONE 'Asia/Seoul')
      ) OR (
        reviewed_at >= ($2::date::timestamp AT TIME ZONE 'Asia/Seoul')
        AND reviewed_at < (($3::date + interval '1 day') AT TIME ZONE 'Asia/Seoul')
      )
      GROUP BY day
    `, [month, week.start, week.end]);
    const reviewCounts = new Map(counts.rows.map(row => [row.day, row.count]));
    const selected = !reviewCounts.has(date) ? [] : (await db.query<ReviewEvent>(`
      SELECT id, concept_id, rating, reviewed_at, next_review_date::text
      FROM review_event
      WHERE reviewed_at >= ($1::date::timestamp AT TIME ZONE 'Asia/Seoul')
        AND reviewed_at < (($1::date + interval '1 day') AT TIME ZONE 'Asia/Seoul')
      ORDER BY reviewed_at DESC, id DESC
      LIMIT $2 OFFSET $3
    `, [date, pageSize, offset])).rows;
    const recent = await db.query<ReviewEvent>(`
      SELECT id, concept_id, rating, reviewed_at, next_review_date::text
      FROM review_event
      ORDER BY reviewed_at DESC, id DESC
      LIMIT 8
    `);
    await db.query("COMMIT");
    return {
      states,
      reviewCounts, offset,
      selectedReviews: selected,
      recentReviews: recent.rows,
      week,
    };
  } catch (error) {
    await db.query("ROLLBACK").catch(() => {});
    throw error;
  } finally {
    db.release();
  }
}
