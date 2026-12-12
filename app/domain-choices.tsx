"use client";

import { useState, type ReactNode } from "react";
import type { Domain } from "@/lib/chapters";
import { useResource } from "./use-resource";

type Option = { id: string; name: string };

export function DomainChoices({ domains, children }: {
  domains: Domain[];
  children: (options: Option[]) => ReactNode;
}) {
  const [domain, setDomain] = useState("");
  const { data, error, retry } = useResource<Option[]>(domain ? `/api/catalog?domain=${encodeURIComponent(domain)}` : null);
  return (
    <>
      <label className="notes-field">개념 분야
        <select name="domain" value={domain} onChange={event => setDomain(event.target.value)}>
          <option value="">분야를 선택하세요</option>
          {domains.map(({ domain, title, count }) => (
            <option key={domain} value={domain}>{title} · {count}개</option>
          ))}
        </select>
      </label>
      {domain && !data && <p role="status">{error
        ? <>{error} <button type="button" onClick={retry}>다시 시도</button></>
        : "목록을 불러오는 중입니다."}</p>}
      {data && children(data)}
    </>
  );
}

export function PracticePicker({ domains }: { domains: Domain[] }) {
  return (
    <form action="/practice" className="practice-concept-picker">
      <DomainChoices domains={domains}>{options => (
        <>
          <label htmlFor="practice-concept">연습할 개념</label>
          <select id="practice-concept" name="concept" defaultValue="" required>
            <option value="" disabled>개념을 선택하세요</option>
            {options.map(({ id, name }) => <option key={id} value={id}>{name}</option>)}
          </select>
          <button className="practice-button" type="submit">열기</button>
        </>
      )}</DomainChoices>
    </form>
  );
}
