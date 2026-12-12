"use client";

import { useCallback, useRef, useState } from "react";
import type { Graph, Reading } from "@/lib/catalog";
import { Neighborhood } from "./map-neighborhood";
import { ReadingContent } from "./reading-content";
import { useResource } from "./use-resource";
import "./concept-map.css";

type Target = Pick<Graph, "id" | "name"> & { domains?: string[] };

function focusTitle(title: HTMLHeadingElement | null) {
  title?.focus({ preventScroll: true });
}

function Article({ reading }: { reading: Reading }) {
  return (
    <article className="map-article">
      <ReadingContent reading={reading} />
      <a href={`/concepts/${reading.id}`} target="_blank" rel="noopener">출처와 전체 학습 열기 (새 탭) ↗</a>
    </article>
  );
}

type MapProps = { origin: Target; initial?: Graph; originVisible?: boolean; onOpen?: () => void };

export function ConceptMap({ origin, initial, originVisible, onOpen }: MapProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const readButton = useRef<HTMLButtonElement>(null);
  const [trail, setTrail] = useState<Target[]>([]);
  const [article, setArticle] = useState<Target>();
  const [view, setView] = useState<"graph" | "list">("graph");
  const center = trail.at(-1);
  const seeded = center?.id === origin.id ? initial : undefined;
  const graph = useResource<Graph>(center && !seeded ? `/api/reading?view=graph&id=${center.id}` : null, undefined, 12);
  const reading = useResource<Reading>(article ? `/api/reading?view=path&id=${article.id}` : null, undefined, 6);
  const neighborhood = seeded ?? graph.data;
  const read = useCallback((target: Target, button: HTMLButtonElement) => {
    if (originVisible && target.id === origin.id) return dialog.current?.close();
    readButton.current = button;
    setArticle(target);
  }, [origin.id, originVisible]);

  function back() {
    if (!article) return setTrail(trail.slice(0, -1));
    setArticle(undefined);
    requestAnimationFrame(() => readButton.current?.focus());
  }

  const explore = useCallback((target: Target) => {
    setArticle(undefined);
    readButton.current = null;
    setTrail(path => {
      const visited = path.findIndex(node => node.id === target.id);
      return visited < 0 ? [...path, target] : path.slice(0, visited + 1);
    });
  }, []);

  return (
    <>
      <button type="button" className="map-trigger" aria-haspopup="dialog" ref={trigger} onClick={() => {
        onOpen?.();
        setTrail([origin]);
        dialog.current?.showModal();
      }}>
        <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
          <path d="M5 7L12 14L19 5M12 14L18 20" fill="none" stroke="currentColor" strokeWidth="1.5" />
          <g fill="currentColor"><circle cx="5" cy="7" r="2.5" /><circle cx="12" cy="14" r="3" />
            <circle cx="19" cy="5" r="2.5" /><circle cx="18" cy="20" r="2" /></g>
        </svg>
        개념 지도
      </button>
      <dialog ref={dialog} className="concept-map" aria-label="개념 지도" onClose={() => {
        readButton.current = null;
        setTrail([]);
        setArticle(undefined);
        trigger.current?.focus({ preventScroll: true });
      }}>
        {center && (
          <>
            <div className="map-toolbar">
              {article || trail.length > 1 ? (
                <button onClick={back}>
                  ← {article ? "지도" : "이전"}
                </button>
              ) : <strong>개념 지도</strong>}
              <button className="map-close" onClick={() => dialog.current?.close()}>
                학습 복귀 <span aria-hidden="true">×</span>
              </button>
            </div>
            <div className="map-content" key={center.id} hidden={!!article}>
              {trail.length > 1 && <p className="map-origin">출발 · {origin.name}</p>}
              <p className="map-origin">{(center.domains ?? neighborhood?.domains)?.join(" · ")}</p>
              <h2 tabIndex={-1} ref={focusTitle}>{center.name}</h2>
              {trail.length > 1 && (
                <button className="map-explore" onClick={event => read(center, event.currentTarget)}>이 글 읽기</button>
              )}
              {neighborhood
                ? <Neighborhood graph={neighborhood} view={view} setView={setView}
                    read={read} explore={explore} returnId={originVisible ? origin.id : undefined} />
                : <LoadStatus {...graph} />}
            </div>
            {article && (
              <div className="map-content">
                <p className="map-origin">출발 · {origin.name}</p>
                <h2 tabIndex={-1} ref={focusTitle}>{article.name}</h2>
                {article.id !== center.id && (
                  <button className="map-explore" onClick={() => explore(article)}>이 개념 중심으로 연결 보기 →</button>
                )}
                {reading.data ? <Article reading={reading.data} /> : <LoadStatus {...reading} />}
              </div>
            )}
          </>
        )}
      </dialog>
    </>
  );
}

function LoadStatus({ error, retry }: { error?: string; retry: () => void }) {
  return (
    <p role="status">{error
      ? <>{error} <button onClick={retry}>다시 시도</button></>
      : "불러오는 중입니다."}</p>
  );
}
