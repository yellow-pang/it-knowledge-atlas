import "server-only";
import type { Pool } from "pg";
import { getDb } from "./db";
import type { Rating } from "./review";

export type StudyState = { concept_id: string; latest_rating: Rating | null };

export const ratingLabels: Record<Rating, string> = {
  again: "다시",
  hard: "어려움",
  remembered: "기억남",
};

export function needsRelearning(rating: Rating | null): rating is "again" | "hard" {
  return rating === "again" || rating === "hard";
}

// 같은 시각의 재시도까지 구별하도록 저장된 학습 상태와 일치하는 평가를 찾는다.
const latestRating = `
    FROM learning_state state
    LEFT JOIN LATERAL (
      SELECT event.rating
      FROM review_event event
      WHERE event.concept_id = state.concept_id
        AND event.reviewed_at = state.last_reviewed_at
        AND event.next_review_date = state.next_review_date
        AND event.rule_version = state.rule_version
      ORDER BY event.id DESC
      LIMIT 1
    ) latest ON true
    WHERE state.concept_id = ANY($1::text[])`;

export async function getExamStates(ids: string[]) {
  if (!ids.length) return [];
  const result = await getDb().query<StudyState>(
    `SELECT state.concept_id, latest.rating AS latest_rating ${latestRating}`, [ids],
  );
  return result.rows;
}

export async function getHistoryStates(db: Pick<Pool, "query">, ids: string[]) {
  const result = await db.query<StudyState & { next_review_date: string }>(`
    SELECT state.concept_id, state.next_review_date::text, latest.rating AS latest_rating
    ${latestRating}
    ORDER BY state.last_reviewed_at DESC, state.concept_id
  `, [ids]);
  return result.rows;
}
