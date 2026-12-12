"use client";

import Link from "next/link";
import { useState } from "react";
import { searchConcepts, type SearchConcept } from "@/lib/concept-search";
import "./concept-search.css";

export function ConceptSearch({ concepts }: { concepts: SearchConcept[] }) {
  const [query, setQuery] = useState("");
  const results = searchConcepts(concepts, query);

  return (
    <details className="concept-search">
      <summary>개념 검색</summary>
      <label>
        제목과 본문에서 찾기
        <input type="search" value={query} onChange={event => setQuery(event.target.value)}
          placeholder="예) 교착 상태, MVCC" />
      </label>
      <p role="status">{query.trim() && (results.length
        ? `제목·본문 검색 결과 ${results.length}개`
        : "제목과 본문에 일치하는 개념이 없습니다. 다른 단어로 찾아보세요.")}</p>
      {results.map(({ id, name, titleMatch, excerpt }) => (
        <Link key={id} href={`/concepts/${id}${excerpt ? "#principles" : ""}`}>
          <strong>{name}</strong>
          <span>{[titleMatch && "제목", excerpt && "본문"].filter(Boolean).join(" · ")} 일치</span>
          {excerpt && <p>{excerpt}</p>}
        </Link>
      ))}
    </details>
  );
}
