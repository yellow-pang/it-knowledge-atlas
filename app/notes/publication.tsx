import { useState, type ReactNode } from "react";
import type { NotePreview, NoteSummary } from "@/lib/notes";

function ApprovedFile({ id, revision, filename }: { id: string; revision: number; filename: string }) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function download() {
    setLoading(true);
    setError("");
    try {
      const response = await fetch(`/api/notes/${id}/approved?revision=${revision}`, { cache: "no-store" });
      if (!response.ok) {
        const result = await response.json();
        setError(result.error || "승인본을 확인할 수 없습니다.");
        return;
      }
      const link = document.createElement("a");
      link.href = URL.createObjectURL(await response.blob());
      link.download = filename;
      link.click();
      setTimeout(() => URL.revokeObjectURL(link.href), 1000);
    } catch {
      setError("승인본을 내려받지 못했습니다. 연결을 확인하고 다시 시도해 주세요.");
    } finally {
      setLoading(false);
    }
  }

  return <>
    <button className="notes-download" type="button" disabled={loading} onClick={download}>
      {loading ? "승인본 확인 중…" : `${filename} 내려받기`}
    </button>
    {error && <p className="notes-error" role="alert">{error}</p>}
  </>;
}

export function Publication({ note, preview, confirmed, disabled, onPreview, onConfirm, onApprove, feedback, retry }: {
  note: NoteSummary;
  preview: NotePreview | null;
  confirmed: boolean;
  disabled: boolean;
  onPreview: () => void;
  onConfirm: (confirmed: boolean) => void;
  onApprove: () => void;
  feedback?: ReactNode;
  retry?: ReactNode;
}) {
  return (
    <section className="notes-panel" aria-labelledby="publication-heading">
      <h2 id="publication-heading">게시 검토</h2>
      {feedback}
      {note.approval && !disabled ? (
        <>
          <p>승인한 파일을 내려받아 로컬 저장소에서 등록할 수 있습니다. 원본 확인 상태는 <code>needs_review</code>로 표시됩니다.</p>
          <ApprovedFile id={note.id} revision={note.revision} filename={note.approval.filename} />
          <details>
            <summary>로컬 저장소에 반영하기</summary>
            <p>승인한 노트 {note.revision}판입니다. 프로젝트 폴더에서 실행하세요. 아래 경로를 실제로 받은 파일에 맞추세요. 첫 명령으로 변경 내용을 살핀 뒤 등록하려면 두 번째 명령을 실행하세요.</p>
            {note.approval.sha256 ? (
              <>
                <p>파일이 승인본과 한 글자라도 다르면 등록을 중단합니다. 확인값은 파일의 내용만 대조합니다.</p>
                <pre tabIndex={0}>{`npm run content:import -- preview "$HOME/Downloads/${note.approval.filename}" --sha256 ${note.approval.sha256}`}</pre>
                <pre tabIndex={0}>{`npm run content:import -- apply "$HOME/Downloads/${note.approval.filename}" --sha256 ${note.approval.sha256}`}</pre>
                <p>등록한 파일을 별도로 커밋한 뒤 아래 명령으로 해당 버전에 승인본이 들어갔는지 확인하세요. 배포한 커밋을 대조할 때는 HEAD를 실제 배포 기록에 남긴 커밋의 전체 해시로 바꾸세요.</p>
                <pre tabIndex={0}>{`npm run content:import -- verify ${note.approval.filename.slice(0, -3)} ${note.approval.sha256} HEAD`}</pre>
              </>
            ) : <p>승인본의 확인값을 불러오려면 저장된 노트를 다시 열어 주세요.</p>}
          </details>
        </>
      ) : (
        <>
          <p>저장한 버전의 Markdown을 확인하고 내용, 출처, 권리를 검토해 승인하세요.</p>
          {!preview && <button type="button" className="notes-secondary" disabled={disabled} onClick={onPreview}>Markdown 미리보기</button>}
          {preview && (
            <>
              <p><strong>{preview.filename}</strong></p>
              {preview.warnings.length > 0 && <ul className="notes-warnings">{preview.warnings.map(warning => <li key={warning}>{warning}</li>)}</ul>}
              <pre tabIndex={0} aria-label="게시 검토용 Markdown">{preview.markdown}</pre>
              <label className="notes-checkbox">
                <input type="checkbox" checked={confirmed} disabled={disabled} onChange={event => onConfirm(event.target.checked)} />
                이 버전의 사실과 출처, 재사용 권한을 검토했고 민감정보를 제거했습니다.
              </label>
              <button type="button" className="notes-primary" disabled={disabled || !confirmed} onClick={onApprove}>이 버전 승인</button>
            </>
          )}
        </>
      )}
      {retry && <div className="notes-actions">{retry}</div>}
    </section>
  );
}
