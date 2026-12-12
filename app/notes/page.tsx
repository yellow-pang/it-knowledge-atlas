import Link from "next/link";
import { requireAuth } from "@/lib/auth";
import { getCatalog } from "@/lib/catalog";
import { uuidPattern } from "@/lib/notes";
import { getNote, listNotes } from "@/lib/notes-store";
import { NotesWorkspace } from "./notes-workspace";
import "./notes.css";

export const dynamic = "force-dynamic";
export const metadata = { title: "학습 노트 | IT Knowledge Atlas" };

export default async function NotesPage({ searchParams }: {
  searchParams: Promise<{ note?: string | string[]; concept?: string | string[] }>;
}) {
  await requireAuth();
  const query = await searchParams;
  const noteId = typeof query.note === "string" ? query.note : undefined;
  let data;
  try {
    const { byId, domains } = getCatalog();
    const [notes, active] = await Promise.all([
      listNotes(),
      noteId && uuidPattern.test(noteId) ? getNote(noteId) : null,
    ]);
    const selected = typeof query.concept === "string" && byId.get(query.concept);
    const concept = selected ? { id: selected.id, name: selected.name } : undefined;
    const ids = new Set([...(active?.draft.conceptIds ?? []), ...(concept ? [concept.id] : [])]);
    const concepts = [...ids].map(id => ({ id, name: byId.get(id)?.name ?? `${id} (현재 목록에 없음)` }));
    data = { notes, active, concepts, domains, concept, missing: noteId !== undefined && !active };
  } catch {
    return (
      <main className="shell notes-shell">
        <Link className="back" href="/">← 학습 홈</Link>
        <h1>학습 노트</h1>
        <p role="alert">노트를 불러오지 못했습니다. 연결을 확인하고 새로고침해 주세요.</p>
      </main>
    );
  }
  return (
    <NotesWorkspace key={data.active?.id ?? `new-${data.concept?.id ?? ""}`} {...data} />
  );
}
