"use client";

import Link from "next/link";
import { useState } from "react";
import { searchConcepts, type SearchConcept } from "@/lib/concept-search";
import "./concept-search.css";

type ExamSource = { id: string; label: string; url: string; review?: string };
type SearchItem = SearchConcept & { examSources: ExamSource[] };
type SearchState = { query: string; open: boolean };

let snapshot: { entryId: string; search: SearchState } | undefined;

function restoreSearch(): SearchState {
  if (typeof window !== "undefined" && snapshot
    && snapshot.entryId === window.history.state?.atlasSearchEntry) return snapshot.search;
  return { query: "", open: false };
}

function rememberSearch(search: SearchState) {
  // 이력에는 복귀 위치를 식별하는 값만 넣고 검색어는 현재 탭의 메모리에 둔다.
  const entryId = window.history.state?.atlasSearchEntry ?? String(Math.random());
  window.history.replaceState({ ...window.history.state, atlasSearchEntry: entryId }, "");
  snapshot = { entryId, search };
}

const matchLabels = { exact: "전체 일치", partial: "부분 일치" };

export function ConceptSearch({ concepts }: { concepts: SearchItem[] }) {
  const [search, setSearch] = useState(restoreSearch);
  const results = searchConcepts(concepts, search.query);

  function updateSearch(next: SearchState) {
    if (snapshot && snapshot.entryId === window.history.state?.atlasSearchEntry) {
      snapshot.search = next;
    }
    setSearch(next);
  }

  return (
    <details className="concept-search" open={search.open} onToggle={event => {
      if (event.target !== event.currentTarget) return;
      const open = event.currentTarget.open;
      if (open !== search.open) updateSearch({ ...search, open });
    }}>
      <summary>개념 검색</summary>
      <label>
        제목·별칭·태그·본문에서 찾기
        <input type="search" value={search.query} onChange={event => {
          const query = event.target.value;
          updateSearch({ ...search, query });
        }} placeholder="예) 교착 상태, MVCC" autoComplete="off" />
      </label>
      <p role="status">{search.query.trim() && (results.length
        ? `검색 결과 ${results.length}개`
        : "일치하는 개념이 없습니다. 다른 단어로 찾아보세요.")}</p>
      {results.length > 0 && <ul className="search-results">
        {results.map(({ concept, titleMatch, aliasMatches, tagMatches, excerpt }) => (
          <li key={concept.id}>
            <Link className="search-result-concept"
              href={`/concepts/${concept.id}${excerpt ? "#principles" : ""}`}
              prefetch={false}
              onNavigate={() => rememberSearch(search)}>
              <strong>{concept.name}</strong>
              <span className="search-evidence">
                {[
                  titleMatch && `제목 ${matchLabels[titleMatch]}`,
                  ...aliasMatches.map(({ value, match }) => `별칭 ‘${value}’ ${matchLabels[match]}`),
                  ...tagMatches.map(({ value, match }) => `태그 ‘${value}’ ${matchLabels[match]}`),
                  excerpt && "본문 일치",
                ].filter(Boolean).join(" · ")}
              </span>
              {excerpt && <p>{excerpt} <span className="search-evidence">원리와 사례로 이동 →</span></p>}
            </Link>
            {concept.examSources.length ? (
              <details className="search-exam-status">
                <summary>시험 연결 확인 · 공식 자료 {concept.examSources.length}건</summary>
                <ul className="search-exam-sources">
                  {concept.examSources.map(({ id, label, url, review }) => (
                    <li key={id}>
                      <a href={url} target="_blank" rel="noopener noreferrer">{label} (새 탭) ↗</a>
                      {review && <span className="search-exam-review">{review}</span>}
                    </li>
                  ))}
                </ul>
              </details>
            ) : <p>시험 연결 미확인</p>}
          </li>
        ))}
      </ul>}
    </details>
  );
}
