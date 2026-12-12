"use client";

import { useResource } from "../use-resource";
import { useRef, useState } from "react";
import { inspectNotionMarkdown } from "@/lib/notes-notion";
import { normalizedTitle, noteBodyLimit, noteTitleLimit, originalMaxBytes, type NoteConcept, type NoteDraft, type NoteOriginal } from "@/lib/notes";

type ImportFile = { name: string; text: string; inspection: ReturnType<typeof inspectNotionMarkdown> };
type ImportProps = {
  blocked: boolean;
  onChoose: (draft: Pick<NoteDraft, "title" | "body">, original: NoteOriginal) => void;
};

export function NotionImport({ blocked, onChoose }: ImportProps) {
  const [file, setFile] = useState<ImportFile | null>(null);
  const [selected, setSelected] = useState(0);
  const [reading, setReading] = useState(false);
  const [error, setError] = useState("");
  const latestRead = useRef(0);

  async function readFile(input: File) {
    const read = ++latestRead.current;
    setFile(null);
    setSelected(0);
    setError("");
    if (!/\.md$/i.test(input.name) || input.size > originalMaxBytes) {
      setError("384KB 이내의 Notion Markdown(.md) 파일을 선택해 주세요.");
      setReading(false);
      return;
    }
    setReading(true);
    try {
      const bytes = await input.arrayBuffer();
      if (read !== latestRead.current) return;
      const text = new TextDecoder("utf-8", { fatal: true, ignoreBOM: true }).decode(bytes);
      if (!text.trim() || text.includes("\0")) {
        setError("비어 있거나 텍스트가 손상된 파일입니다.");
        return;
      }
      setFile({ name: input.name, text, inspection: inspectNotionMarkdown(input.name, text) });
    } catch {
      if (read === latestRead.current) setError("파일을 읽지 못했습니다. UTF-8 Markdown 파일인지 확인해 주세요.");
    } finally {
      if (read === latestRead.current) setReading(false);
    }
  }

  const candidate = file?.inspection.sections[selected];
  const title = normalizedTitle(candidate?.title ?? "");
  // 원문과 제목은 브라우저에서만 비교한다.
  const names = useResource<NoteConcept[]>(title ? "/api/catalog?list=aliases" : null);
  const duplicates = title && names.data ? names.data.filter(concept => [concept.name, ...(concept.aliases ?? [])].some(value => {
    const name = normalizedTitle(value);
    return name === title || (Math.min(name.length, title.length) >= 3 && (name.includes(title) || title.includes(name)));
  })) : [];
  const fitsDraft = (candidate?.body.length ?? 0) <= noteBodyLimit;
  const materials = file && candidate ? file.inspection.materials.map(material => ({
    ...material,
    included: material.line >= candidate.firstBodyLine && material.line <= candidate.lastBodyLine,
  })) : [];
  const includedCount = materials.filter(material => material.included).length;
  const range = candidate && (candidate.firstBodyLine === candidate.lastBodyLine
    ? `${candidate.firstBodyLine}행` : `${candidate.firstBodyLine}–${candidate.lastBodyLine}행`);

  return (
    <details className="notes-panel">
      <summary>Notion Markdown 가져오기</summary>
      <p>선택한 파일을 이 화면에서 미리 봅니다. 초안에 옮긴 뒤 저장하면 선택한 본문과 Markdown 원본 전체를 함께 보관합니다.</p>
      <label className="notes-field">
        Notion에서 내보낸 Markdown 파일
        <input type="file" accept=".md,text/markdown" onChange={event => {
          const input = event.currentTarget.files?.[0];
          event.currentTarget.value = "";
          if (input) void readFile(input);
        }} />
      </label>
      {reading && <p role="status">Markdown 파일을 읽고 있습니다.</p>}
      {error && <p role="alert" className="notes-error">{error}</p>}
      {file && candidate && (
        <>
          <dl className="notes-metadata">
            <dt>파일</dt><dd>{file.name}</dd>
            <dt>출처 URL</dt><dd>{file.inspection.metadata.source ?? "원본에서 확인하지 못했습니다."}</dd>
            <dt>작성 시점</dt><dd>{file.inspection.metadata.created ?? "원본에서 확인하지 못했습니다."}</dd>
            <dt>수정 시점</dt><dd>{file.inspection.metadata.updated ?? "원본에서 확인하지 못했습니다."}</dd>
          </dl>
          <label className="notes-field">
            초안으로 옮길 범위
            <select value={selected} onChange={event => setSelected(Number(event.target.value))}>
              {file.inspection.sections.map((section, index) => (
                <option key={index} value={index}>
                  {index === 0 ? "문서 전체" : `${section.title} · ${section.line}행`}
                </option>
              ))}
            </select>
          </label>
          <p role="status">{`본문에 옮기는 원본 범위는 ${range}입니다.`} {selected > 0 && "구간의 제목은 초안 제목에 들어갑니다."}</p>
          <details>
            <summary>표·그림·링크 확인 · 포함 {includedCount}건, 제외 {materials.length - includedCount}건</summary>
            <p>포함된 표와 링크는 Markdown 문법 그대로 옮깁니다. 첨부는 파일 경로만 옮기므로 원래 내보낸 폴더에서 열어 보세요. Notion 링크는 접근 권한을 확인하세요.</p>
            {materials.length > 0 ? (
              <ul className="notes-materials">
                {materials.map((material, index) => (
                  <li key={index}>
                    <strong>{material.included ? "포함" : "제외"} · {material.kind} · 원본 {material.line}행</strong>
                    <span>{material.text}</span>
                  </li>
                ))}
              </ul>
            ) : <p>인식한 표·그림·링크가 없습니다. 원문에서 빠진 항목이 있는지 확인하세요.</p>}
          </details>
          <details>
            <summary>Markdown 원문 보기</summary>
            <pre tabIndex={0} aria-label="Notion Markdown 원문">{file.text}</pre>
          </details>
          <pre tabIndex={0} aria-label="선택한 부분">{candidate.body}</pre>
          {title && !names.data && <p role="status">{names.error
            ? <>중복 후보를 확인하지 못했습니다. <button onClick={names.retry}>다시 시도</button></>
            : "중복 후보를 확인하고 있습니다."}</p>}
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
              name: file.name, text: file.text, section: `${candidate.title.slice(0, 460)} · 원본 ${range}`,
            });
          }}>선택한 범위를 초안에 옮기기</button>
        </>
      )}
    </details>
  );
}
