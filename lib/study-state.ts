import "server-only";
import type { Pool } from "pg";
import { getDb } from "./db";
import type { State } from "./progress";
import type { Rating } from "./review";

export type StudyState = State & { latest_rating: Rating | null };

export const ratingLabels: Record<Rating, string> = {
  again: "다시",
  hard: "어려움",
  remembered: "기억남",
};

export function needsRelearning(rating: Rating | null): rating is "again" | "hard" {
  return rating === "again" || rating === "hard";
}

export async function getStudyStates(db: Pick<Pool, "query"> = getDb()) {
  const result = await db.query<StudyState>(`
    SELECT state.concept_id, state.first_reviewed_at, state.last_reviewed_at,
      state.next_review_date::text, state.rule_version, latest.rating AS latest_rating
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
  `);
  return result.rows;
}
