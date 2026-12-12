"use client";

import Link from "next/link";
import type { Domain } from "@/lib/chapters";
import { useEffect, useRef, useState } from "react";
import {
  emptyDraft, type NoteConcept, type NoteDraft, type NoteMutation, type NoteOriginal,
  type NotePage, type NotePreview, type NoteRequest, type NoteSummary, type StudyNote,
} from "@/lib/notes";
import { signInAgain } from "../use-resource";
import { NoteFields } from "./note-fields";
import { NotionImport } from "./notion-import";
import { Publication } from "./publication";

type NotesProps = {
  notes: NotePage;
  active: StudyNote | null;
  concepts: NoteConcept[];
  domains: Domain[];
  concept?: NoteConcept;
  missing: boolean;
};

type Feedback = { text: string; error?: boolean; signIn?: boolean; publication?: boolean };

type NoteResponse = {
  note?: NoteSummary;
  preview?: NotePreview;
  error?: string;
  currentRevision?: number;
};

const dateLabel = new Intl.DateTimeFormat("ko-KR", { dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Seoul" });

async function requestNote(input: NoteRequest) {
  const response = await fetch("/api/notes", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input),
  });
  return { status: response.status, result: await response.json() as NoteResponse };
}

function Notice({ message }: { message: Feedback }) {
  return (
    <p role={message.error ? "alert" : "status"} className={message.error ? "notes-error" : "notes-status"}>
      {message.text}
      {message.signIn && <> <Link href="/login" target="_blank" rel="noreferrer">새 탭에서 로그인</Link>한 뒤 다시 시도하세요.</>}
    </p>
  );
}

export function NotesWorkspace({ notes, active, concepts, domains, concept, missing }: NotesProps) {
  const [list, setList] = useState(notes.items);
  const [hasMore, setHasMore] = useState(notes.more);
  const [loadingList, setLoadingList] = useState(false);
  const [listError, setListError] = useState("");
  const [note, setNote] = useState<NoteSummary | null>(active);
  const [draft, setDraft] = useState(() => active?.draft ?? emptyDraft(concept?.id));
  const [storedDraft, setStoredDraft] = useState<NoteDraft | null>(draft);
  const [original, setOriginal] = useState<StudyNote["original"]>(active?.original ?? null);
  const [incoming, setIncoming] = useState<NoteOriginal | null>(null);
  const [preview, setPreview] = useState<NotePreview | null>(null);
  const [confirmed, setConfirmed] = useState(false);
  const [pending, setPending] = useState<NoteMutation | null>(null);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<Feedback | null>(
    missing ? { text: "이 주소에 저장된 노트가 없습니다. 새 노트를 작성할 수 있습니다.", error: true } : null,
  );
  const [conflict, setConflict] = useState<number | null>(null);
  const editor = useRef<HTMLHeadingElement>(null);

  const dirty = JSON.stringify(draft) !== JSON.stringify(storedDraft) || incoming !== null;
  const hasWork = dirty || pending !== null || busy;

  useEffect(() => {
    if (!hasWork) return;
    function warn(event: BeforeUnloadEvent) {
      event.preventDefault();
      event.returnValue = "";
    }
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [hasWork]);

  async function loadMore() {
    setLoadingList(true);
    setListError("");
    try {
      const response = await fetch(`/api/notes?offset=${list.length}`, { cache: "no-store" });
      if (response.status === 401) return setListError(signInAgain);
      if (!response.ok) throw new Error();
      const page: NotePage = await response.json();
      setList(current => [...current, ...page.items.filter(item => !current.some(row => row.id === item.id))]);
      setHasMore(page.more);
    } catch {
      setListError("노트 목록을 불러오지 못했습니다. 다시 시도해 주세요.");
    } finally {
      setLoadingList(false);
    }
  }

  function allowLeaving() {
    return !hasWork || window.confirm("이 화면에 아직 저장을 확인하지 못한 입력이 있습니다. 화면을 이동할까요?");
  }

  function updateDraft(next: NoteDraft) {
    setDraft(next);
    setPreview(null);
    setConfirmed(false);
    if (!pending && !conflict) setMessage(null);
  }

  function startNew(next = emptyDraft(concept?.id), source: NoteOriginal | null = null) {
    setNote(null);
    setDraft(next);
    setStoredDraft(source ? null : next);
    setOriginal(null);
    setIncoming(source);
    setPreview(null);
    setConfirmed(false);
    setPending(null);
    setConflict(null);
    setMessage(null);
    window.history.replaceState(null, "", concept ? `/notes?concept=${concept.id}` : "/notes");
    editor.current?.focus();
  }

  function showProblem(status: number, result: NoteResponse, publication: boolean) {
    if (result.currentRevision !== undefined) setConflict(result.currentRevision);
    setMessage({
      text: result.error ?? "요청을 완료하지 못했습니다.", error: true, signIn: status === 401,
      publication: publication && result.currentRevision === undefined,
    });
    if (result.currentRevision !== undefined) editor.current?.focus();
    if (status === 409) {
      setPreview(null);
      setConfirmed(false);
    }
  }

  async function changeStoredNote(input: NoteMutation) {
    if (busy) return;
    setBusy(true);
    setMessage(null);
    try {
      const { status, result } = await requestNote(input);
      if (status === 401 || status >= 500) {
        setPending(input);
        showProblem(status, result, input.action === "approve");
        return;
      }
      setPending(null);
      if (!result.note || status !== 200) {
        showProblem(status, result, input.action === "approve");
        return;
      }
      const saved = result.note;
      setNote(saved);
      setList(current => [{ ...saved, approved: Boolean(saved.approval) }, ...current.filter(item => item.id !== saved.id)]
        .sort((first, second) => second.updatedAt.localeCompare(first.updatedAt)));
      setConflict(null);
      setPreview(null);
      setConfirmed(false);
      if (input.action === "save") {
        setStoredDraft(input.draft);
        if (input.original) setOriginal({ name: input.original.name, section: input.original.section });
        setIncoming(null);
        const url = new URL(window.location.href);
        url.searchParams.set("note", saved.id);
        window.history.replaceState(null, "", url);
      }
      setMessage({
        text: input.action === "save" ? "비공개 초안을 저장했습니다." : "이 버전의 Markdown을 승인했습니다.",
        publication: input.action === "approve",
      });
    } catch {
      setPending(input);
      setMessage({
        text: "요청 결과를 확인하지 못했습니다. 연결을 확인하고 같은 요청을 다시 보내세요.",
        error: true, publication: input.action === "approve",
      });
    } finally {
      setBusy(false);
    }
  }

  function save() {
    if (pending || conflict || (!draft.title.trim() && !draft.body.trim())) return;
    void changeStoredNote({
      action: "save", requestId: crypto.randomUUID(), id: note?.id ?? crypto.randomUUID(),
      revision: note?.revision ?? 0, draft, ...(incoming ? { original: incoming } : {}),
    });
  }

  async function openPreview() {
    if (!note || busy || dirty || pending || conflict) return;
    setBusy(true);
    setPreview(null);
    setConfirmed(false);
    setMessage(null);
    try {
      const { status, result } = await requestNote({ action: "preview", id: note.id, revision: note.revision });
      if (status === 200 && result.preview) setPreview(result.preview);
      else showProblem(status, result, true);
    } catch {
      setMessage({
        text: "미리보기를 불러오지 못했습니다. 연결을 확인한 뒤 다시 시도하세요.", error: true, publication: true,
      });
    } finally {
      setBusy(false);
    }
  }

  function approve() {
    if (!note || !preview || !confirmed || dirty || pending || conflict) return;
    void changeStoredNote({
      action: "approve", requestId: crypto.randomUUID(), id: note.id, revision: note.revision,
      digest: preview.digest, confirmed: true,
    });
  }

  return (
    <main className="shell notes-shell">
      <div className="notes-title">
        <h1>학습 노트</h1>
        <a className="back" href="#saved-notes">저장된 노트 ↓</a>
        <button type="button" className="notes-secondary" disabled={busy} onClick={() => {
          if (allowLeaving()) startNew();
        }}>새 초안</button>
      </div>
      <div className="notes-layout">
        <div className="notes-main">
          <section className="notes-panel" aria-labelledby="draft-heading">
            <h2 id="draft-heading" ref={editor} tabIndex={-1}>{note ? "노트 편집" : "새 비공개 초안"}</h2>
            {!note && concept && <p>관련 개념으로 {concept.name}을 선택했습니다.</p>}
            {note && <p>저장 버전 {note.revision} · {dirty ? "저장하지 않은 변경 있음" : "저장됨"}</p>}
            {incoming && <p>가져올 원본 {incoming.name} · {incoming.section}</p>}
            {note && original && (
              <p>가져온 범위 {original.section} · <a href={`/api/notes/${note.id}/original`} download={original.name}>원본 내려받기</a></p>
            )}
            <form onSubmit={event => { event.preventDefault(); save(); }}>
              <NoteFields draft={draft} concepts={concepts} domains={domains} disabled={busy} onChange={updateDraft} />
              <div className="notes-actions">
                <button type="submit" className="notes-primary"
                  disabled={busy || !!pending || !!conflict || (!dirty && !!note) || (!draft.title.trim() && !draft.body.trim())}>
                  비공개 초안 저장
                </button>
                {pending?.action === "save" && (
                  <button type="button" className="notes-secondary" disabled={busy} onClick={() => void changeStoredNote(pending)}>
                    같은 저장 요청 다시 보내기
                  </button>
                )}
              </div>
            </form>
            {pending?.action === "save" && JSON.stringify(pending.draft) !== JSON.stringify(draft) &&
              <p>재시도는 처음 보낸 내용으로 진행됩니다. 이후 편집한 내용은 이어서 저장할 수 있습니다.</p>}
            {busy && <p role="status">요청을 처리하고 있습니다.</p>}
            {message && !message.publication && <Notice message={message} />}
            {conflict !== null && note && (
              <div className="notes-conflict">
                <p>이 화면의 입력은 남아 있습니다. 최신 버전 {conflict}을 확인한 후 어떤 내용을 남길지 결정하세요.</p>
                <div className="notes-actions">
                  <Link href={`/notes?note=${note.id}`} target="_blank" rel="noreferrer" prefetch={false}>새 탭에서 최신 노트 보기</Link>
                  <button type="button" className="notes-secondary" onClick={() => {
                    setNote({ ...note, revision: conflict, approval: null });
                    setStoredDraft(null);
                    setConflict(null);
                    setMessage({ text: "다음 저장에는 이 화면의 입력을 사용합니다." });
                  }}>현재 입력으로 이어 쓰기</button>
                </div>
              </div>
            )}
          </section>
          {note && (
            <Publication
              note={note} preview={preview} confirmed={confirmed}
              disabled={busy || dirty || !!pending || !!conflict}
              onPreview={() => void openPreview()} onConfirm={setConfirmed} onApprove={approve}
              feedback={message?.publication && <Notice message={message} />}
              retry={pending?.action === "approve" && (
                <button type="button" className="notes-secondary" disabled={busy} onClick={() => void changeStoredNote(pending)}>
                  같은 승인 요청 다시 보내기
                </button>
              )}
            />
          )}
          <NotionImport blocked={hasWork} onChoose={(selection, source) =>
            startNew({ ...emptyDraft(concept?.id), ...selection }, source)} />
        </div>

        <aside id="saved-notes" className="notes-panel notes-saved" aria-labelledby="notes-list-title">
          <h2 id="notes-list-title">저장된 노트</h2>
          {list.length === 0 ? <p>저장한 노트가 없습니다.</p> : (
            <ul>
              {list.map(entry => (
                <li key={entry.id}>
                  <Link href={`/notes?note=${entry.id}`} prefetch={false} aria-current={note?.id === entry.id ? "page" : undefined}
                    onNavigate={event => { if (!allowLeaving()) event.preventDefault(); }}>
                    <strong>{entry.title.trim() || "제목 없는 노트"}</strong>
                    <span>{entry.approved ? "Markdown 승인" : "초안"} · <time dateTime={entry.updatedAt}>{dateLabel.format(new Date(entry.updatedAt))}</time></span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
          {listError && <p role="alert">{listError}</p>}
          {hasMore && (
            <button type="button" className="notes-secondary" disabled={loadingList || busy} onClick={loadMore}>
              {loadingList ? "목록을 불러오는 중…" : "이전 노트 더 보기"}
            </button>
          )}
        </aside>
      </div>
    </main>
  );
}
