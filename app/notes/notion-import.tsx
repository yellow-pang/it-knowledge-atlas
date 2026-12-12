"use client";

import { useState } from "react";
import { inspectNotionMarkdown } from "@/lib/notes-notion";
import { normalizedTitle, noteBodyLimit, noteTitleLimit, originalMaxBytes, type NoteConcept, type NoteDraft, type NoteOriginal } from "@/lib/notes";

type ImportFile = { name: string; text: string; inspection: ReturnType<typeof inspectNotionMarkdown> };
type ImportProps = {
  concepts: NoteConcept[];
  blocked: boolean;
  onChoose: (draft: Pick<NoteDraft, "title" | "body">, original: NoteOriginal) => void;
};

export function NotionImport({ concepts, blocked, onChoose }: ImportProps) {
  const [file, setFile] = useState<ImportFile | null>(null);
  const [selected, setSelected] = useState(0);
  const [reading, setReading] = useState(false);
  const [error, setError] = useState("");

  async function readFile(input?: File) {
    if (!input || reading) return;
    setReading(true);
    setError("");
    try {
      if (!/\.md$/i.test(input.name) || input.size > originalMaxBytes) {
        setError("384KB 이내의 Notion Markdown(.md) 파일을 선택해 주세요.");
        return;
      }
      const text = new TextDecoder("utf-8", { fatal: true, ignoreBOM: true }).decode(await input.arrayBuffer());
      if (!text.trim() || text.includes("\0")) {
        setError("비어 있거나 텍스트가 손상된 파일입니다.");
        return;
      }
      setFile({ name: input.name, text, inspection: inspectNotionMarkdown(input.name, text) });
      setSelected(0);
    } catch {
      setError("파일을 읽지 못했습니다. UTF-8 Markdown 파일인지 확인해 주세요.");
    } finally {
      setReading(false);
    }
  }

  const candidate = file?.inspection.sections[selected];
  const title = normalizedTitle(candidate?.title ?? "");
  const duplicates = title ? concepts.filter(concept => [concept.name, ...(concept.aliases ?? [])].some(value => {
    const name = normalizedTitle(value);
    return name === title || (Math.min(name.length, title.length) >= 3 && (name.includes(title) || title.includes(name)));
  })) : [];
  const fitsDraft = (candidate?.body.length ?? 0) <= noteBodyLimit;

  return (
    <details className="notes-panel">
      <summary>Notion Markdown 가져오기</summary>
      <p>선택한 파일을 이 화면에서 미리 봅니다. 후보를 초안으로 저장하면 선택한 부분과 원본 파일을 함께 보관합니다.</p>
      <label className="notes-field">
        Notion에서 내보낸 Markdown 파일
        <input type="file" accept=".md,text/markdown" disabled={reading} onChange={event => {
          const input = event.currentTarget.files?.[0];
          event.currentTarget.value = "";
          void readFile(input);
        }} />
      </label>
      {error && <p role="alert" className="notes-error">{error}</p>}
      {file && candidate && (
        <>
          <dl className="notes-metadata">
            <dt>파일</dt><dd>{file.name}</dd>
            <dt>출처 URL</dt><dd>{file.inspection.metadata.source ?? "원본에서 확인하지 못했습니다."}</dd>
            <dt>작성 시점</dt><dd>{file.inspection.metadata.created ?? "원본에서 확인하지 못했습니다."}</dd>
            <dt>수정 시점</dt><dd>{file.inspection.metadata.updated ?? "원본에서 확인하지 못했습니다."}</dd>
          </dl>
          <details>
            <summary>표·그림·링크 확인 ({file.inspection.materials.length}건)</summary>
            <p>감지한 줄을 원문과 대조하세요. 그림·CSV 첨부를 보려면 내보낸 원본 폴더에서 해당 파일을 열고, Notion 내부 링크는 접근 권한을 확인하세요.</p>
            {file.inspection.materials.length > 0 ? (
              <ul className="notes-materials">
                {file.inspection.materials.map((material, index) => (
                  <li key={index}><strong>{material.kind} · {material.line}줄</strong> {material.text}</li>
                ))}
              </ul>
            ) : <p>인식한 표·그림·링크가 없습니다.</p>}
          </details>
          <details>
            <summary>Markdown 원문 보기</summary>
            <pre tabIndex={0} aria-label="Notion Markdown 원문">{file.text}</pre>
          </details>
          <label className="notes-field">
            초안으로 옮길 범위
            <select value={selected} onChange={event => setSelected(Number(event.target.value))}>
              {file.inspection.sections.map((section, index) => (
                <option key={index} value={index}>
                  {index === 0 ? "문서 전체" : `${section.title} · ${section.line}줄`}
                </option>
              ))}
            </select>
          </label>
          <pre tabIndex={0} aria-label="선택한 부분">{candidate.body}</pre>
          {duplicates.length > 0 && (
            <div>
              <p>제목 또는 별칭이 비슷한 기존 개념</p>
              <ul>
                {duplicates.map(concept => (
                  <li key={concept.id}><a href={`/concepts/${concept.id}`} target="_blank" rel="noreferrer">{concept.name} ↗</a></li>
                ))}
              </ul>
            </div>
          )}
          {!fitsDraft && <p className="notes-error">선택한 본문이 너무 큽니다. 더 작은 범위를 선택하거나 파일을 나눠 주세요.</p>}
          {blocked && <p>현재 입력을 저장하거나 새 초안을 열면 이 후보를 옮길 수 있습니다.</p>}
          <button type="button" className="notes-secondary" disabled={blocked || reading || !fitsDraft} onClick={() => {
            onChoose({ title: candidate.title.slice(0, noteTitleLimit), body: candidate.body }, {
              name: file.name, text: file.text, section: candidate.title.slice(0, 500),
            });
          }}>선택한 범위를 초안에 옮기기</button>
        </>
      )}
    </details>
  );
}
