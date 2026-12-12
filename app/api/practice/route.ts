import { authenticated, sameOrigin } from "@/lib/auth";
import { getCatalog } from "@/lib/catalog";
import {
  hasPracticeAnswer, improvementLimit, practiceChecks, practiceFields, recallTaskId, type PracticeRequest,
} from "@/lib/practice";
import { getPracticeAttempt, listAttemptedTasks, listPracticeAttempts, savePracticeAttempt } from "@/lib/practice-storage";
import { getPracticeTasks, getRecallPracticeTask } from "@/lib/practice-tasks";

const requestId = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const taskRevisionFormat = /^[0-9a-f]{64}$/;
const contentId = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

function validText(value: unknown, limit: number): value is string {
  return typeof value === "string" && value.length <= limit && !value.includes("\0") && !/\p{Surrogate}/u.test(value);
}

function parseRequest(value: unknown): PracticeRequest | null {
  if (!value || typeof value !== "object" || Array.isArray(value)) return null;
  const data = value as Record<string, unknown>;
  const { id, conceptId, taskId, taskRevision, improvement, checks } = data;
  if (typeof id !== "string" || !requestId.test(id) ||
      typeof conceptId !== "string" || !contentId.test(conceptId) ||
      typeof taskId !== "string" || !contentId.test(taskId) ||
      (taskRevision !== undefined && (typeof taskRevision !== "string" || !taskRevisionFormat.test(taskRevision))) ||
      !validText(improvement, improvementLimit) ||
      !Array.isArray(checks) || checks.length > practiceChecks.length || new Set(checks).size !== checks.length ||
      !checks.every((check) => practiceChecks.some(({ key }) => key === check))) return null;
  if (!practiceFields.every(({ key, maxLength }) => validText(data[key], maxLength))) return null;

  const attempt = {
    id, conceptId, taskId, taskRevision, improvement,
    outline: data.outline as string, keywords: data.keywords as string, body: data.body as string,
    checks: practiceChecks.map(({ key }) => key).filter((key) => checks.includes(key)),
  };
  return hasPracticeAnswer(attempt) ? attempt : null;
}

export async function GET(request: Request) {
  if (!await authenticated()) return new Response(null, { status: 401 });
  const params = new URL(request.url).searchParams;
  const concept = params.get("concept");
  const task = params.get("task");
  const id = params.get("id");
  if (!concept || !contentId.test(concept) || (task !== null && !contentId.test(task)) ||
    (id !== null && (!task || !requestId.test(id)))) return new Response(null, { status: 400 });
  if (!task) return Response.json(await listAttemptedTasks(concept));
  if (!id) return Response.json(await listPracticeAttempts(concept, task));
  const attempt = await getPracticeAttempt(concept, task, id);
  return attempt ? Response.json(attempt) : new Response(null, { status: 404 });
}

export async function POST(request: Request) {
  if (!sameOrigin(request)) return Response.json({ error: "요청을 확인해 주세요." }, { status: 403 });
  if (!await authenticated()) return Response.json({ error: "로그인이 필요합니다." }, { status: 401 });

  const attempt = parseRequest(await request.json().catch(() => null));
  if (!attempt) return Response.json({ error: "답안 입력과 요청 형식을 확인해 주세요." }, { status: 400 });

  try {
    const { byId, exams } = getCatalog();
    const concept = byId.get(attempt.conceptId);
    const currentTask = concept && (attempt.taskId === recallTaskId
      ? getRecallPracticeTask(concept)
      : getPracticeTasks(concept, exams).find(({ id }) => id === attempt.taskId));
    const result = await savePracticeAttempt(attempt, currentTask?.snapshot);
    if (result.status === "missing") return Response.json({
      error: "현재 선택할 수 없는 연습 과제입니다. 작성한 답안이 있다면 복사한 뒤 연습 목록을 다시 열어 주세요.",
    }, { status: 404 });
    if (result.status === "revised") return Response.json({
      error: "문항이 바뀌었습니다. 작성한 답안을 복사한 뒤 새로고침해 새 문항을 확인해 주세요.",
    }, { status: 409 });
    if (result.status === "conflict") return Response.json({ error: "이미 사용된 답안 저장 요청입니다." }, { status: 409 });
    return Response.json({ submittedAt: result.submittedAt }, { headers: { "Cache-Control": "no-store" } });
  } catch {
    return Response.json({ error: "저장 여부를 확인하지 못했습니다." }, { status: 503 });
  }
}
