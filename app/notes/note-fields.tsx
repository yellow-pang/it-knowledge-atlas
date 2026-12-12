import { useState } from "react";
import { DomainChoices } from "../domain-choices";
import type { Domain } from "@/lib/chapters";
import { RepositorySource } from "./repository-source";
import {
  developmentTemplate, emptySource, noteBodyLimit, noteTitleLimit,
  type NoteConcept, type NoteDraft, type NoteSource,
} from "@/lib/notes";

type FieldsProps = {
  draft: NoteDraft;
  concepts: NoteConcept[];
  domains: Domain[];
  disabled: boolean;
  onChange: (draft: NoteDraft) => void;
};

const publicationFields = [
  { key: "conceptId", label: "개념 ID", placeholder: "my-index-note", max: 100 },
  { key: "definition", label: "정의" },
  { key: "summary", label: "30초 요약" },
  { key: "recallQuestion", label: "회상 질문" },
  { key: "recallAnswer", label: "떠올릴 핵심 내용" },
  { key: "aiAssistance", label: "AI 사용 여부와 사용 범위", placeholder: "사용하지 않음" },
] as const;
const sourceFields: { key: keyof NoteSource; label: string; max: number; placeholder?: string }[] = [
  { key: "title", label: "출처 이름", max: 500 },
  { key: "url", label: "출처 URL", max: 2000, placeholder: "https://" },
  { key: "checked", label: "확인일", max: 30, placeholder: "YYYY-MM-DD" },
  { key: "scope", label: "확인한 내용", max: 2000 },
];

export function NoteFields({ draft, concepts, domains, disabled, onChange }: FieldsProps) {
  const [names, setNames] = useState(() => new Map(concepts.map(item => [item.id, item.name])));

  function putTemplate() {
    if (draft.body && !window.confirm("현재 본문 끝에 개발 경험 양식을 추가할까요?")) return;
    onChange({ ...draft, body: draft.body ? `${draft.body}\n\n${developmentTemplate}` : developmentTemplate });
  }

  return (
    <fieldset className="notes-fields" disabled={disabled}>
      <label className="notes-field">제목
        <input value={draft.title} maxLength={noteTitleLimit} onChange={event => onChange({ ...draft, title: event.target.value })} />
      </label>
      <label className="notes-field">본문
        <textarea rows={9} maxLength={noteBodyLimit} value={draft.body} onChange={event => onChange({ ...draft, body: event.target.value })} />
      </label>
      <RepositorySource draft={draft} onChange={onChange} />
      <details>
        <summary>개발 경험 양식</summary>
        <p>직접 선택한 PR이나 실습에서 기술, 설계 이유, 문제와 해결 과정, 확인한 결과를 정리하세요. 토큰, 운영 주소, 내부 코드와 개인 정보는 입력에서 제거하고, 확인한 출처와 기존 개념을 연결하세요.</p>
        <button type="button" className="notes-secondary" onClick={putTemplate}
          disabled={draft.body.length + developmentTemplate.length + 2 > noteBodyLimit || draft.body.includes(developmentTemplate)}>
          본문에 양식 넣기
        </button>
      </details>
      <label className="notes-field">분야
        <input value={draft.domains} maxLength={500} onChange={event => onChange({ ...draft, domains: event.target.value })}
          placeholder="database, network" aria-describedby="notes-domains" />
      </label>
      <p id="notes-domains" className="notes-help">분야 ID를 쉼표로 나눠 입력하세요. {domains.map(domain => `${domain.title}(${domain.domain})`).join(" · ")}</p>

      <details open={draft.sources.length > 0 || undefined}>
        <summary>출처 ({draft.sources.length})</summary>
        {draft.sources.map((source, index) => (
          <fieldset className="notes-source" key={index}>
            <legend>출처 {index + 1}</legend>
            {sourceFields.map(({ key, label, max, placeholder }) => (
              <label className="notes-field" key={key}>{label}
                <input value={source[key]} maxLength={max} placeholder={placeholder}
                  onChange={event => onChange({
                    ...draft,
                    sources: draft.sources.map((entry, current) => current === index ? { ...entry, [key]: event.target.value } : entry),
                  })} />
              </label>
            ))}
            <button type="button" className="notes-secondary" onClick={() => onChange({
              ...draft, sources: draft.sources.filter((_, current) => index !== current),
            })}>이 출처 지우기</button>
          </fieldset>
        ))}
        <button type="button" className="notes-secondary" disabled={draft.sources.length >= 20}
          onClick={() => onChange({ ...draft, sources: [...draft.sources, { ...emptySource }] })}>출처 추가</button>
      </details>

      <details open={draft.conceptIds.length > 0 || undefined}>
        <summary>관련 개념 ({draft.conceptIds.length})</summary>
        <ul className="notes-options">
          {draft.conceptIds.map(id => (
            <li key={id}>
              <label>
                <input type="checkbox" checked onChange={() =>
                  onChange({ ...draft, conceptIds: draft.conceptIds.filter(item => item !== id) })} />
                {names.get(id) ?? id}
              </label>
            </li>
          ))}
        </ul>
        <DomainChoices domains={domains}>{options => (
          <ul className="notes-options">
            {options.filter(item => !draft.conceptIds.includes(item.id)).map(({ id, name }) => (
              <li key={id}>
                <label>
                  <input type="checkbox" checked={false} disabled={draft.conceptIds.length >= 100}
                    onChange={() => {
                      setNames(new Map(names).set(id, name));
                      onChange({ ...draft, conceptIds: [...draft.conceptIds, id] });
                    }} />
                  {name}
                </label>
              </li>
            ))}
          </ul>
        )}</DomainChoices>
      </details>

      <details>
        <summary>게시 검토용 개념 정보</summary>
        <p>초안만 저장할 때는 건너뛸 수 있습니다. Markdown을 승인하려면 각 항목과 확인한 HTTPS 출처를 채우세요.</p>
        {publicationFields.map(field => (
          <label className="notes-field" key={field.key}>{field.label}
            {"max" in field
              ? <input value={draft[field.key]} maxLength={field.max} placeholder={field.placeholder}
                onChange={event => onChange({ ...draft, [field.key]: event.target.value })} />
              : <textarea rows={2} value={draft[field.key]} maxLength={4000} placeholder={"placeholder" in field ? field.placeholder : undefined}
                onChange={event => onChange({ ...draft, [field.key]: event.target.value })} />}
          </label>
        ))}
      </details>
    </fieldset>
  );
}
