"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import type { ConnectedReading } from "@/lib/catalog";
import { relationLabel } from "@/lib/concept-relations";
import { useResource } from "@/app/use-resource";
import { ConceptComparison } from "./concept-comparison";
import "./connections.css";

type Target = { id: string; name: string };
type Links = ConnectedReading["links"];

function Links({ links, explore }: { links: Links; explore: (target: Target) => void }) {
  if (!links.length) return <p>아직 연결된 개념이 없습니다.</p>;
  return links.map(({ target, relations }) => (
    <Link prefetch={false} key={target.id} href={`/concepts/${target.id}`} onNavigate={event => {
      event.preventDefault();
      explore(target);
    }}>
      <strong>{target.name}</strong>
      <span>{relations.map(relationLabel).join(" / ")}</span>
    </Link>
  ));
}

export function Connections({ origin, links }: { origin: Target; links: Links }) {
  const [target, setTarget] = useState<Target | null>(null);
  const { data: selected, error, retry } = useResource<ConnectedReading>(
    target ? `/api/reading?view=connections&id=${target.id}` : null,
  );
  const dialog = useRef<HTMLDialogElement>(null);

  function explore(target: Target) {
    if (target.id === origin.id) {
      dialog.current?.close();
      return;
    }
    setTarget(target);
    if (!dialog.current?.open) dialog.current?.showModal();
    dialog.current?.scrollTo(0, 0);
  }

  return (
    <aside className="connections" id="connections">
      <h2>연결된 개념</h2>
      <p>선행은 먼저 알아둘 개념, 후속은 지금 개념을 바탕으로 배우는 내용입니다.</p>
      <Links links={links} explore={explore} />
      <a className="resume" href="#recall">회상·평가로 돌아가기</a>
      <dialog ref={dialog} onClose={() => setTarget(null)} aria-labelledby="reading-title">
        <button type="button" onClick={() => dialog.current?.close()}>← {origin.name} 학습으로 돌아가기</button>
        {target && !selected && <p role="status">{error
          ? <>{error} <button onClick={retry}>다시 시도</button></>
          : "연결된 글을 불러오는 중입니다."}</p>}
        {selected && (
          <div key={selected.id}>
            <h2 id="reading-title" tabIndex={-1} ref={title => title?.focus({ preventScroll: true })}>{selected.name}</h2>
            <p>{selected.definition}</p>
            <div className="connected-body">{selected.body}</div>
            <ConceptComparison table={selected.comparisonTable} />
            <Link prefetch={false} className="full-concept" href={`/concepts/${selected.id}`} target="_blank" rel="noopener">
              출처와 전체 학습 열기 (새 탭) ↗
            </Link>
            <h3>연결된 개념</h3>
            <Links links={selected.links} explore={explore} />
          </div>
        )}
      </dialog>
    </aside>
  );
}
