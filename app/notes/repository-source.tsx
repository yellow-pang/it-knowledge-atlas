import { useState } from "react";
import { emptySource, noteBodyLimit, type NoteDraft } from "@/lib/notes";

function repositoryName(input: string) {
  const match = /^https:\/\/github\.com\/([a-z\d-]+\/[a-z\d_.-]+)\/?$/i.exec(input.trim());
  if (!match || /\/(\.|\.\.)$/.test(match[1])) return null;
  return match[1];
}

export function RepositorySource({ draft, onChange }: {
  draft: NoteDraft;
  onChange: (draft: NoteDraft) => void;
}) {
  const [url, setUrl] = useState("");
  const [reason, setReason] = useState("");
  const [message, setMessage] = useState("");

  function append() {
    const name = repositoryName(url);
    if (!name || !reason.trim()) {
      setMessage("공개 저장소 주소와 알아보고 싶은 질문을 적어 주세요.");
      return;
    }
    const source = "https://github.com/" + name;
    if (draft.sources.some(item => item.url.toLowerCase() === source.toLowerCase())) {
      setMessage("이미 출처에 추가된 저장소입니다.");
      return;
    }
    const body = [draft.body, `학습 후보 · ${name}\n${reason.trim()}\n\n직접 살펴본 근거와 적용할 점\n`].filter(Boolean).join("\n\n");
    if (draft.sources.length >= 20 || body.length > noteBodyLimit) {
      setMessage("본문이나 출처가 가득 찼습니다. 별도 노트에 추가하세요.");
      return;
    }
    onChange({ ...draft, title: draft.title || name.slice(0, 160), body, sources: [...draft.sources, { ...emptySource, title: name, url: source }] });
    setUrl("");
    setReason("");
    setMessage("편집 중인 노트에 넣었습니다. 분야와 관련 개념을 골라 직접 저장하세요.");
  }

  return <details>
    <summary>GitHub Star에서 고른 학습 후보</summary>
    <p>저장소 목록이나 코드를 가져오지 않습니다. 공개 링크만 적고, 이용 조건과 사실을 확인한 뒤 내 말로 정리하세요.</p>
    <label className="notes-field">공개 저장소 주소
      <input inputMode="url" value={url} maxLength={160} placeholder="https://github.com/owner/project" onChange={event => setUrl(event.target.value)} />
    </label>
    <label className="notes-field">어떤 개념을 왜 더 알아보고 싶나요?
      <textarea rows={3} maxLength={500} value={reason} onChange={event => setReason(event.target.value)} />
    </label>
    <button type="button" className="notes-secondary" onClick={append}>학습 질문과 출처 넣기</button>
    <p role="status">{message}</p>
  </details>;
}
