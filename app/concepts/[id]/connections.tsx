"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import type { Concept } from "@/lib/concepts";
import { connections } from "@/lib/concept-relations";
import { ConceptComparison } from "./concept-comparison";
import "./connections.css";

type Reading = Pick<Concept, "id" | "name" | "definition" | "body" | "relations" | "comparisonTable">;

function Links({ current, concepts, explore }: {
  current: Reading;
  concepts: Reading[];
  explore: (target: Reading) => void;
}) {
  const links = connections(current, concepts);
  if (!links.length) return <p>아직 연결된 개념이 없습니다.</p>;
  return links.map(({ target, reasons }) => (
    <Link prefetch={false} key={target.id} href={`/concepts/${target.id}`} onNavigate={event => {
      event.preventDefault();
      explore(target);
    }}>
      <strong>{target.name}</strong>
      <span>{reasons.join(" / ")}</span>
    </Link>
  ));
}

export function Connections({ originId, concepts }: { originId: string; concepts: Reading[] }) {
  const origin = concepts.find(item => item.id === originId)!;
  const [selected, setSelected] = useState<Reading | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);

  function explore(target: Reading) {
    if (target.id === origin.id) {
      dialog.current?.close();
      return;
    }
    setSelected(target);
    if (!dialog.current?.open) dialog.current?.showModal();
    dialog.current?.scrollTo(0, 0);
  }

  return (
    <aside className="connections" id="connections">
      <h2>연결된 개념</h2>
      <p>선행은 먼저 알아둘 개념, 후속은 지금 개념을 바탕으로 배우는 내용입니다.</p>
      <Links current={origin} concepts={concepts} explore={explore} />
      <a className="resume" href="#recall">회상·평가로 돌아가기</a>
      <dialog ref={dialog} onClose={() => setSelected(null)} aria-labelledby="reading-title">
        <button type="button" onClick={() => dialog.current?.close()}>← {origin.name} 학습으로 돌아가기</button>
        {selected && (
          <div key={selected.id}>
            <h2 id="reading-title" tabIndex={-1} ref={title => title?.focus({ preventScroll: true })}>{selected.name}</h2>
            <p>{selected.definition}</p>
            <div className="connected-body">{selected.body}</div>
            <ConceptComparison table={selected.comparisonTable} />
            <Link className="full-concept" href={`/concepts/${selected.id}`} target="_blank" rel="noopener">
              출처와 전체 학습 열기 (새 탭) ↗
            </Link>
            <h3>연결된 개념</h3>
            <Links current={selected} concepts={concepts} explore={explore} />
          </div>
        )}
      </dialog>
    </aside>
  );
}
