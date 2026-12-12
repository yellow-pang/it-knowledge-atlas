import "server-only";
import { createHash } from "node:crypto";
import type { PoolClient } from "pg";
import { getDb } from "@/lib/db";
import { pageSize } from "@/lib/pagination";
import type { NotePage, NoteApproval, NoteDraft, NoteMutation, NoteOriginal, NoteSave, NoteSummary, StudyNote } from "@/lib/notes";
import { reviewMarkdown } from "@/lib/notes-publication";
import { NoteProblem } from "@/lib/notes-request";

type Approval = NoteApproval & { markdown: string };
type NoteRow = {
  id: string;
  title: string;
  revision: number;
  updated_at: Date;
  approval: Approval | null;
  draft: NoteDraft;
  original_name: string | null;
  original_section: string | null;
};
type SummaryRow = Pick<NoteRow, "id" | "title" | "revision" | "updated_at"> & { approval: NoteApproval | null };

const summaryColumns = "id, draft->>'title' AS title, revision, updated_at, approval - 'markdown' AS approval";

function summary(row: SummaryRow): NoteSummary {
  return {
    id: row.id, title: row.title, revision: row.revision,
    updatedAt: row.updated_at.toISOString(), approval: row.approval,
  };
}

export async function listNotes(offset = 0): Promise<NotePage> {
  const { rows } = await getDb().query<{ id: string; title: string; updated_at: Date; approved: boolean }>(`
    SELECT id, draft->>'title' AS title, updated_at, approval IS NOT NULL AS approved
    FROM study_note ORDER BY updated_at DESC, id LIMIT $1 OFFSET $2`, [pageSize + 1, offset]);
  return {
    items: rows.slice(0, pageSize).map(({ id, title, updated_at, approved }) => ({
      id, title, updatedAt: updated_at.toISOString(), approved,
    })),
    more: rows.length > pageSize,
  };
}

export async function getNote(id: string): Promise<StudyNote | null> {
  const { rows: [row] } = await getDb().query<NoteRow>(`SELECT
    n.id, n.draft->>'title' AS title, n.revision, n.updated_at, n.approval - 'markdown' || jsonb_build_object(
      'sha256', coalesce(n.approval->>'sha256', encode(sha256(convert_to(n.approval->>'markdown', 'UTF8')), 'hex'))
    ) AS approval,
    n.draft, o.filename AS original_name, n.original_section
    FROM study_note n LEFT JOIN study_note_original o ON o.id = n.original_id WHERE n.id = $1`, [id]);
  if (!row) return null;
  return { ...summary(row), draft: row.draft, original: row.original_name && row.original_section
    ? { name: row.original_name, section: row.original_section } : null };
}

function revisionError(row?: { revision: number }) {
  return row ? new NoteProblem(409, "다른 화면에서 노트가 수정됐습니다.", row.revision)
    : new NoteProblem(404, "저장된 노트를 찾을 수 없습니다.");
}

async function draftAtRevision(id: string, revision: number, client?: PoolClient) {
  const connection = client ?? getDb();
  const { rows: [row] } = await connection.query<Pick<NoteRow, "draft" | "revision"> & { approved: boolean }>(`
    SELECT draft, revision, approval IS NOT NULL AS approved FROM study_note WHERE id = $1${client ? " FOR UPDATE" : ""}`, [id]);
  if (row?.revision !== revision) throw revisionError(row);
  return row;
}

export async function previewNote(id: string, revision: number) {
  return reviewMarkdown((await draftAtRevision(id, revision)).draft);
}

async function keepOriginal(client: PoolClient, original: NoteOriginal) {
  const id = createHash("sha256").update(JSON.stringify([original.name, original.text])).digest("hex");
  await client.query(`INSERT INTO study_note_original (id, filename, markdown)
    VALUES ($1, $2, $3) ON CONFLICT (id) DO NOTHING`, [id, original.name, original.text]);
  return id;
}

async function saveNote(client: PoolClient, { id, draft, revision, original }: NoteSave) {
  const serialized = JSON.stringify(draft);
  if (revision === 0) {
    const originalId = original ? await keepOriginal(client, original) : null;
    const { rows: [row] } = await client.query<SummaryRow>(`INSERT INTO study_note (id, draft, original_id, original_section)
      VALUES ($1, $2, $3, $4) ON CONFLICT (id) DO NOTHING RETURNING ${summaryColumns}`,
    [id, serialized, originalId, original?.section ?? null]);
    if (!row) throw new NoteProblem(409, "같은 식별자의 노트가 이미 있습니다.");
    return summary(row);
  }
  const { rows: [row] } = await client.query<SummaryRow>(`UPDATE study_note SET
    draft = $2, revision = revision + 1, updated_at = now(), approval = NULL
    WHERE id = $1 AND revision = $3 RETURNING ${summaryColumns}`, [id, serialized, revision]);
  if (!row) {
    const current = await client.query<{ revision: number }>("SELECT revision FROM study_note WHERE id = $1", [id]);
    throw revisionError(current.rows[0]);
  }
  return summary(row);
}

async function approveNote(client: PoolClient, id: string, revision: number, digest: string) {
  const { draft, approved: alreadyApproved } = await draftAtRevision(id, revision, client);
  const preview = reviewMarkdown(draft);
  if (preview.digest !== digest) throw new NoteProblem(409, "미리보기의 내용이나 경고가 달라졌습니다. 다시 미리보기를 확인해 주세요.");
  if (alreadyApproved) {
    const { rows: [row] } = await client.query<SummaryRow>(`SELECT ${summaryColumns} FROM study_note WHERE id = $1`, [id]);
    return summary(row);
  }
  const approved = {
    filename: preview.filename, markdown: preview.markdown, approvedAt: new Date().toISOString(),
    sha256: createHash("sha256").update(preview.markdown).digest("hex"),
  };
  const { rows: [row] } = await client.query<SummaryRow>(`UPDATE study_note SET
    approval = $2, updated_at = now() WHERE id = $1 RETURNING ${summaryColumns}`, [id, JSON.stringify(approved)]);
  return summary(row);
}

export async function mutateNote(request: NoteMutation): Promise<NoteSummary> {
  const fingerprint = createHash("sha256").update(JSON.stringify(request)).digest("hex");
  const client = await getDb().connect();
  try {
    await client.query("BEGIN");
    // The unique request key serializes concurrent retries until the initial transaction commits.
    const reservation = await client.query(`INSERT INTO study_note_operation (id, fingerprint)
      VALUES ($1, $2) ON CONFLICT (id) DO NOTHING`, [request.requestId, fingerprint]);
    if (!reservation.rowCount) {
      const { rows: [previous] } = await client.query<{ fingerprint: string; result: NoteSummary }>(
        "SELECT fingerprint, result FROM study_note_operation WHERE id = $1", [request.requestId],
      );
      if (previous.fingerprint !== fingerprint) throw new NoteProblem(409, "이미 다른 내용에 사용한 요청입니다.");
      await client.query("COMMIT");
      return previous.result;
    }
    const result = request.action === "save"
      ? await saveNote(client, request)
      : await approveNote(client, request.id, request.revision, request.digest);
    await client.query("UPDATE study_note_operation SET result = $2 WHERE id = $1", [request.requestId, JSON.stringify(result)]);
    await client.query("COMMIT");
    return result;
  } catch (error) {
    await client.query("ROLLBACK").catch(() => {});
    throw error;
  } finally {
    client.release();
  }
}

export async function downloadNoteOriginal(id: string) {
  const { rows: [row] } = await getDb().query<{ filename: string; markdown: string }>(`SELECT o.filename, o.markdown
    FROM study_note n JOIN study_note_original o ON o.id = n.original_id WHERE n.id = $1`, [id]);
  return row;
}

export async function downloadApprovedNote(id: string, revision: number) {
  const { rows: [row] } = await getDb().query<Pick<NoteRow, "revision" | "approval">>(
    "SELECT revision, CASE WHEN revision = $2 THEN approval END AS approval FROM study_note WHERE id = $1",
    [id, revision],
  );
  if (row && row.revision !== revision) {
    throw new NoteProblem(409, "노트 버전이 바뀌었습니다. 최신 노트를 열고 승인본을 확인해 주세요.", row.revision);
  }
  return row?.approval;
}
