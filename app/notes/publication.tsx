import type { ReactNode } from "react";
import type { NotePreview, NoteSummary } from "@/lib/notes";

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
          <a className="notes-download" href={`/api/notes/${note.id}/approved`} download={note.approval.filename}>
            {note.approval.filename} 내려받기
          </a>
          <details>
            <summary>로컬 저장소에 반영하기</summary>
            <p>아래 경로를 내려받은 파일의 실제 위치로 바꾸세요. 미리보기에서 파일명과 경고를 검토한 뒤 등록하세요.</p>
            <pre>{`npm run content:import -- preview "$HOME/Downloads/${note.approval.filename}"\nnpm run content:import -- apply "$HOME/Downloads/${note.approval.filename}"`}</pre>
            <p>등록 후 Git 변경과 검사를 확인하고 배포할 버전을 선택하세요.</p>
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
