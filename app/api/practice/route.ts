import { authenticated, sameOrigin } from "@/lib/auth";
import { getConcepts } from "@/lib/concepts";
import { getExamData } from "@/lib/exams";
import {
  hasPracticeAnswer, improvementLimit, practiceChecks, practiceFields, recallTaskId, type PracticeRequest,
} from "@/lib/practice";
import { savePracticeAttempt } from "@/lib/practice-storage";
import { getPracticeTasks } from "@/lib/practice-tasks";

const requestId = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const contentId = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

function validText(value: unknown, limit: number): value is string {
  return typeof value === "string" && value.length <= limit && !value.includes("\0") && !/\p{Surrogate}/u.test(value);
}

function parseRequest(value: unknown): PracticeRequest | null {
  if (!value || typeof value !== "object" || Array.isArray(value)) return null;
  const data = value as Record<string, unknown>;
  const { id, conceptId, taskId, improvement, checks } = data;
  if (typeof id !== "string" || !requestId.test(id) ||
      typeof conceptId !== "string" || !contentId.test(conceptId) ||
      typeof taskId !== "string" || !contentId.test(taskId) ||
      !validText(improvement, improvementLimit) ||
      !Array.isArray(checks) || checks.length > practiceChecks.length || new Set(checks).size !== checks.length ||
      !checks.every((check) => practiceChecks.some(({ key }) => key === check))) return null;
  if (!practiceFields.every(({ key, maxLength }) => validText(data[key], maxLength))) return null;

  const attempt = {
    id, conceptId, taskId, improvement,
    outline: data.outline as string, keywords: data.keywords as string, body: data.body as string,
    checks: practiceChecks.map(({ key }) => key).filter((key) => checks.includes(key)),
  };
  return hasPracticeAnswer(attempt) ? attempt : null;
}

export async function POST(request: Request) {
  if (!sameOrigin(request)) return Response.json({ error: "요청을 확인해 주세요." }, { status: 403 });
  if (!await authenticated()) return Response.json({ error: "로그인이 필요합니다." }, { status: 401 });

  const attempt = parseRequest(await request.json().catch(() => null));
  if (!attempt) return Response.json({ error: "답안 입력과 요청 형식을 확인해 주세요." }, { status: 400 });

  try {
    const concepts = getConcepts();
    const concept = concepts.find(({ id }) => id === attempt.conceptId);
    const taskExists = Boolean(concept && (
      attempt.taskId === recallTaskId || getPracticeTasks(concept, getExamData(concepts)).some(({ id }) => id === attempt.taskId)
    ));
    const result = await savePracticeAttempt(attempt, taskExists);
    if (result.status === "missing") return Response.json({ error: "현재 선택할 수 없는 연습 과제입니다." }, { status: 404 });
    if (result.status === "conflict") return Response.json({ error: "이미 사용된 답안 저장 요청입니다." }, { status: 409 });
    return Response.json({ submittedAt: result.submittedAt }, { headers: { "Cache-Control": "no-store" } });
  } catch {
    return Response.json({ error: "저장 여부를 확인하지 못했습니다." }, { status: 503 });
  }
}
