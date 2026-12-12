import {
  conceptIdPattern, noteBodyLimit, noteTitleLimit, originalMaxBytes, uuidPattern,
  type NoteDraft, type NoteOriginal, type NoteRequest,
} from "@/lib/notes";

export class NoteProblem extends Error {
  constructor(public status: number, message: string, public currentRevision?: number) {
    super(message);
  }
}

function record(value: unknown): Record<string, unknown> {
  if (value && typeof value === "object" && !Array.isArray(value)) return value as Record<string, unknown>;
  throw new NoteProblem(400, "요청 형식을 확인해 주세요.");
}

function noteText(value: unknown, max: number, label: string) {
  if (typeof value !== "string" || /[\u0000\uD800-\uDFFF]/u.test(value)) {
    throw new NoteProblem(400, `${label} 입력에 저장할 수 없는 문자가 있습니다.`);
  }
  if (value.length > max) throw new NoteProblem(400, `${label} 입력은 ${max.toLocaleString("ko-KR")}자까지 저장할 수 있습니다.`);
  return value;
}

function draftFields(value: unknown): NoteDraft {
  const field = record(value);
  if (!Array.isArray(field.sources) || field.sources.length > 20) {
    throw new NoteProblem(400, "출처는 20개까지 저장할 수 있습니다.");
  }
  if (!Array.isArray(field.conceptIds) || field.conceptIds.length > 100 ||
    !field.conceptIds.every(id => typeof id === "string" && id.length <= 100 && conceptIdPattern.test(id))) {
    throw new NoteProblem(400, "연결할 개념을 확인해 주세요. 100개까지 선택할 수 있습니다.");
  }
  const title = noteText(field.title, noteTitleLimit, "제목");
  const body = noteText(field.body, noteBodyLimit, "본문");
  if (!title.trim() && !body.trim()) throw new NoteProblem(400, "제목이나 본문을 입력해 주세요.");
  return {
    title, body, domains: noteText(field.domains, 500, "분야"),
    sources: field.sources.map(value => {
      const source = record(value);
      return {
        title: noteText(source.title, 500, "출처 이름"), url: noteText(source.url, 2000, "출처 URL"),
        checked: noteText(source.checked, 30, "출처 확인일"), scope: noteText(source.scope, 2000, "검토 범위"),
      };
    }),
    conceptIds: [...new Set<string>(field.conceptIds)],
    conceptId: noteText(field.conceptId, 100, "개념 ID"),
    definition: noteText(field.definition, 4000, "정의"),
    summary: noteText(field.summary, 4000, "30초 요약"),
    recallQuestion: noteText(field.recallQuestion, 4000, "회상 질문"),
    recallAnswer: noteText(field.recallAnswer, 4000, "확인할 핵심"),
    aiAssistance: noteText(field.aiAssistance, 4000, "AI 사용 기록"),
  };
}

function originalFile(value: unknown): NoteOriginal {
  const input = record(value);
  const name = noteText(input.name, 255, "원본 파일명");
  const section = noteText(input.section, 500, "분리 후보 제목");
  const text = noteText(input.text, originalMaxBytes, "원본");
  if (!/\.md$/i.test(name) || /[\\/\r\n]/.test(name) || !section.trim() ||
      !text.trim() || Buffer.byteLength(text) > originalMaxBytes) {
    throw new NoteProblem(400, "원본은 384KB 이내의 UTF-8 Markdown 파일이어야 합니다.");
  }
  return { name, text, section };
}

async function readJson(request: Request): Promise<unknown> {
  const byteLimit = 2 * 1024 * 1024;
  if (!request.body || !/^application\/json(?:;|$)/i.test(request.headers.get("content-type") ?? "")) {
    throw new NoteProblem(400, "JSON 요청 형식을 확인해 주세요.");
  }
  if (Number(request.headers.get("content-length")) > byteLimit) {
    throw new NoteProblem(413, "요청이 너무 큽니다.");
  }
  const reader = request.body.getReader();
  const decoder = new TextDecoder("utf-8", { fatal: true });
  const chunks: string[] = [];
  let size = 0;
  try {
    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > byteLimit) {
        await reader.cancel().catch(() => {});
        throw new NoteProblem(413, "요청이 너무 큽니다.");
      }
      chunks.push(decoder.decode(value, { stream: true }));
    }
    chunks.push(decoder.decode());
    return JSON.parse(chunks.join(""));
  } catch (error) {
    if (error instanceof NoteProblem) throw error;
    throw new NoteProblem(400, "요청 형식을 확인해 주세요.");
  } finally {
    reader.releaseLock();
  }
}

export async function readNoteRequest(request: Request): Promise<NoteRequest> {
  const { action, id, revision, requestId, draft, original, digest, confirmed } = record(await readJson(request));
  if (typeof id !== "string" || !uuidPattern.test(id) || typeof revision !== "number" ||
      !Number.isInteger(revision) || revision < 0 || revision >= 2147483647) {
    throw new NoteProblem(400, "노트와 버전을 확인해 주세요.");
  }
  if (action === "preview" && revision > 0) return { action, id, revision };
  if (typeof requestId !== "string" || !uuidPattern.test(requestId)) {
    throw new NoteProblem(400, "요청 식별자를 확인해 주세요.");
  }
  if (action === "save" && (original === undefined || revision === 0)) {
    return { action, id, revision, requestId, draft: draftFields(draft),
      ...(original === undefined ? {} : { original: originalFile(original) }) };
  }
  if (action === "approve" && revision > 0 && typeof digest === "string" &&
      /^[a-f0-9]{64}$/.test(digest) && confirmed === true) {
    return { action, id, revision, requestId, digest, confirmed };
  }
  throw new NoteProblem(400, "노트 저장 또는 승인 요청을 확인해 주세요.");
}
