export const practiceFields = [
  { key: "outline", label: "목차", maxLength: 3000, rows: 3 },
  { key: "keywords", label: "핵심 키워드", maxLength: 1000, rows: 2 },
  { key: "body", label: "본문", maxLength: 12000, rows: 6 },
] as const;

export const improvementLimit = 3000;
export const recallTaskId = "recall";

export const practiceChecks = [
  { key: "definition", label: "정의", prompt: "개념의 뜻과 범위를 설명했나요?" },
  { key: "structure", label: "구성", prompt: "핵심 요소와 관계를 설명했나요?" },
  { key: "comparison", label: "비교", prompt: "차이점이나 선택 기준을 구체적으로 썼나요?" },
  { key: "application", label: "적용", prompt: "사용 상황이나 예시를 제시했나요?" },
] as const;

export type PracticeCheck = typeof practiceChecks[number]["key"];
export type PracticeAnswer = Record<typeof practiceFields[number]["key"], string> & {
  improvement: string;
  checks: PracticeCheck[];
};
type PracticeSubmission = PracticeAnswer & { id: string; conceptId: string; taskId: string };
export type PracticeRequest = PracticeSubmission & { taskRevision?: string };
export type PracticeAttempt = PracticeSubmission & { submittedAt: string; taskSnapshot: PracticeTaskSnapshot | null };

export type AttemptSummary = Pick<PracticeAttempt, "id" | "submittedAt"> & { revision: string | null };
export type AttemptedTask = { id: string; title: string | null };

export type PracticePrompt =
  | { kind: "recall"; title: string; question: string }
  | { kind: "exam"; title: string; url: string; location: string };

export type PracticeTaskSnapshot = PracticePrompt & { revision: string };
export type PracticeTask = { id: string; snapshot: PracticeTaskSnapshot; evidence?: { checked: string; review: string; reason: string } };

export const emptyPracticeAnswer: PracticeAnswer = {
  outline: "",
  keywords: "",
  body: "",
  improvement: "",
  checks: [],
};

export function hasPracticeAnswer(answer: Pick<PracticeAnswer, "outline" | "keywords" | "body">) {
  return practiceFields.some(({ key }) => Boolean(answer[key].trim()));
}
