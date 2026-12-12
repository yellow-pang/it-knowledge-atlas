import "server-only";
import { getDb } from "@/lib/db";
import { practiceFields, type PracticeAttempt, type PracticeCheck, type PracticeRequest } from "@/lib/practice";

type AttemptRow = {
  id: string;
  concept_id: string;
  task_id: string;
  outline: string;
  keywords: string;
  body: string;
  improvement: string;
  checks: PracticeCheck[];
  submitted_at: Date;
};

const attemptColumns = "id, concept_id, task_id, outline, keywords, body, improvement, checks, submitted_at";

function toAttempt(row: AttemptRow): PracticeAttempt {
  const { id, concept_id, task_id, outline, keywords, body, improvement, checks, submitted_at } = row;
  return { id, conceptId: concept_id, taskId: task_id, outline, keywords, body, improvement, checks, submittedAt: submitted_at.toISOString() };
}

export async function listPracticeAttempts(conceptId: string): Promise<PracticeAttempt[]> {
  const result = await getDb().query<AttemptRow>(
    `SELECT ${attemptColumns} FROM practice_attempt WHERE concept_id = $1 ORDER BY submitted_at DESC, id DESC`,
    [conceptId],
  );
  return result.rows.map(toAttempt);
}

async function findPracticeAttempt(id: string) {
  const result = await getDb().query<AttemptRow>(
    `SELECT ${attemptColumns} FROM practice_attempt WHERE id = $1`,
    [id],
  );
  return result.rows[0];
}

function matchStoredRequest(row: AttemptRow, attempt: PracticeRequest) {
  const sameAnswer = practiceFields.every(({ key }) => row[key] === attempt[key]);
  const sameChecks = row.checks.length === attempt.checks.length && row.checks.every((check) => attempt.checks.includes(check));
  if (row.concept_id !== attempt.conceptId || row.task_id !== attempt.taskId || row.improvement !== attempt.improvement || !sameAnswer || !sameChecks) {
    return { status: "conflict" } as const;
  }
  return { status: "saved", submittedAt: row.submitted_at.toISOString() } as const;
}

export async function savePracticeAttempt(attempt: PracticeRequest, taskExists: boolean) {
  if (!taskExists) {
    // A committed request can still be retried after its task is removed from the content.
    const previous = await findPracticeAttempt(attempt.id);
    return previous ? matchStoredRequest(previous, attempt) : { status: "missing" } as const;
  }

  const { id, conceptId, taskId, outline, keywords, body, improvement, checks } = attempt;
  const result = await getDb().query<{ submitted_at: Date }>(
    `INSERT INTO practice_attempt (id, concept_id, task_id, outline, keywords, body, improvement, checks)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
     ON CONFLICT (id) DO NOTHING
     RETURNING submitted_at`,
    [id, conceptId, taskId, outline, keywords, body, improvement, checks],
  );
  if (result.rows[0]) return { status: "saved", submittedAt: result.rows[0].submitted_at.toISOString() } as const;

  // The separate read sees the committed row even when a concurrent insert won the conflict.
  const previous = await findPracticeAttempt(id);
  if (!previous) throw new Error("답안 시도 저장 결과를 찾을 수 없습니다.");
  return matchStoredRequest(previous, attempt);
}
