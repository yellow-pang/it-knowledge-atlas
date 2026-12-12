export const originalMaxBytes = 384 * 1024;
export const noteBodyLimit = 128 * 1024;
export const noteTitleLimit = 160;

export type NoteSource = { title: string; url: string; checked: string; scope: string };

export type NoteDraft = {
  title: string;
  body: string;
  domains: string;
  sources: NoteSource[];
  conceptIds: string[];
  conceptId: string;
  definition: string;
  summary: string;
  recallQuestion: string;
  recallAnswer: string;
  aiAssistance: string;
};

export type NoteConcept = { id: string; name: string; aliases?: string[] };
export type NoteOriginal = { name: string; text: string; section: string };
export type NoteApproval = { filename: string; approvedAt: string; sha256?: string };

export type NoteSummary = {
  id: string;
  title: string;
  revision: number;
  updatedAt: string;
  approval: NoteApproval | null;
};
export type NoteListItem = Pick<NoteSummary, "id" | "title" | "updatedAt"> & { approved: boolean };
export type NotePage = { items: NoteListItem[]; more: boolean };

export type StudyNote = NoteSummary & {
  draft: NoteDraft;
  original: { name: string; section: string } | null;
};
export type NotePreview = { filename: string; markdown: string; digest: string; warnings: string[] };

export type NoteSave = {
  action: "save";
  requestId: string;
  id: string;
  revision: number;
  draft: NoteDraft;
  original?: NoteOriginal;
};
export type NoteApprovalRequest = {
  action: "approve";
  requestId: string;
  id: string;
  revision: number;
  digest: string;
  confirmed: true;
};
export type NoteMutation = NoteSave | NoteApprovalRequest;
export type NoteRequest = NoteMutation | { action: "preview"; id: string; revision: number };

export const uuidPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;
export const conceptIdPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
export const emptySource: NoteSource = { title: "", url: "", checked: "", scope: "" };

export function emptyDraft(conceptId?: string): NoteDraft {
  return {
    title: "", body: "", domains: "", sources: [], conceptIds: conceptId ? [conceptId] : [],
    conceptId: "", definition: "", summary: "", recallQuestion: "", recallAnswer: "", aiAssistance: "",
  };
}

export const developmentTemplate = [
  "## 기술과 상황", "", "## 선택한 설계와 이유", "", "## 문제와 해결 과정", "",
  "## 확인한 결과와 남은 의문", "", "## 다른 상황에 적용할 점",
].join("\n");

export function normalizedTitle(title: string) {
  return title.trim().normalize("NFKC").toLowerCase();
}
