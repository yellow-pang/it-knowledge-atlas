import "server-only";
import { createHash } from "node:crypto";
import { lstatSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { parseConcepts } from "@/lib/concepts";
import { conceptIdPattern, normalizedTitle, type NoteDraft, type NotePreview } from "@/lib/notes";
import { NoteProblem } from "@/lib/notes-request";

export function reviewMarkdown(draft: NoteDraft): NotePreview {
  const id = draft.conceptId.trim();
  if (!conceptIdPattern.test(id)) throw new NoteProblem(422, "개념 ID는 영문 소문자, 숫자, 하이픈으로 입력해 주세요.");
  if (draft.conceptIds.includes(id)) throw new NoteProblem(422, "개념에서 자기 자신을 참조할 수 없습니다.");
  const filename = `${id}.md`;
  const metadata = {
    id, name: draft.title.trim(), domains: [...new Set(draft.domains.split(",").map(value => value.trim()).filter(Boolean))],
    definition: draft.definition.trim(), summary: draft.summary.trim(),
    recall: { question: draft.recallQuestion.trim(), answer: draft.recallAnswer.trim() },
    relations: draft.conceptIds.map(id => ({ type: "related", id })), examAreaIds: [],
    sources: draft.sources.map(source => ({
      title: source.title.trim(), url: source.url.trim(), checked: source.checked.trim(), scope: source.scope.trim(),
    })),
    verification: "needs_review", aiAssistance: draft.aiAssistance.trim(),
  };
  const markdown = `---\n${JSON.stringify(metadata, null, 2)}\n---\n\n${draft.body.trim()}\n`;
  const dir = join(process.cwd(), "content", "concepts");
  const existing = readdirSync(dir).filter(name => name.endsWith(".md")).sort().map(name => ({
    name, text: readFileSync(join(dir, name), "utf8"),
  }));
  try {
    lstatSync(join(dir, filename));
    throw new NoteProblem(422, "같은 파일명이 이미 사용 중입니다. 개념 ID를 변경해 주세요.");
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== "ENOENT") throw error;
  }
  let all;
  try {
    all = parseConcepts([...existing, { name: filename, text: markdown }]);
  } catch (error) {
    if (error instanceof Error) throw new NoteProblem(422, error.message);
    throw error;
  }
  const warnings = all.slice(0, -1)
    .filter(concept => [concept.name, ...(concept.aliases ?? [])].some(name => normalizedTitle(name) === normalizedTitle(metadata.name)))
    .map(concept => `같은 제목 또는 별칭을 쓰는 개념이 있습니다. ${concept.name} (${concept.id})`);
  if (/^(?:\s{0,3}(?:#{1,6}\s|[-*+]\s|\d+\.\s|>|\x60{3})|.*\[[^\]]+\]\([^)]+\))/m.test(draft.body)) {
    warnings.push("제목·목록·링크 등 일부 Markdown 서식은 개념 화면에서 일반 텍스트로 표시됩니다.");
  }
  const digest = createHash("sha256").update(JSON.stringify([markdown, warnings])).digest("hex");
  return { filename, markdown, digest, warnings };
}
