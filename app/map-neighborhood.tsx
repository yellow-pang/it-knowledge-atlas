import { memo, useMemo, useRef, useState } from "react";
import type { Graph } from "@/lib/catalog";
import { relationKind, relationLabel } from "@/lib/concept-relations";
import { ConceptNetwork } from "./concept-network";

type Neighbor = Graph["links"][number];

const filters = { all: "전체", prerequisite: "선행", successor: "후속", compare: "비교", related: "관련" };
type Filter = keyof typeof filters;
const pageSize = 8;

function branches(links: Neighbor[]) {
  const groups: Record<Filter, Neighbor[]> = { all: [], prerequisite: [], successor: [], compare: [], related: [] };
  const order = ["prerequisite", "compare", "successor", "related"] as const;
  for (const link of links) {
    for (const relation of link.relations) groups[relationKind(relation)].push(link);
  }
  // 한 글이 선행이자 비교 대상이어도 전체 지도에서는 한 자리에 두고 두 필터에서 모두 찾는다.
  groups.all = [...new Set(order.flatMap(key => groups[key]))];
  return groups;
}

function Branch({ kind }: { kind: Filter }) {
  return (
    <svg className="map-branch" width="26" height="20" viewBox="0 0 26 20" aria-hidden="true">
      <path d={kind === "compare" ? "M0 7H25M0 13H25" : "M0 10H25"} strokeDasharray={kind === "related" ? "3 3" : undefined} />
      {kind === "prerequisite" && <path d="M12 5L6 10L12 15" />}
      {kind === "successor" && <path d="M13 5L19 10L13 15" />}
      <circle cx="0" cy="10" r="3" fill="var(--surface)" />
    </svg>
  );
}

export type MapActions = {
  read: (node: Neighbor["target"], button: HTMLButtonElement) => void;
  explore: (node: Neighbor["target"]) => void;
  returnId?: string;
};

type View = "graph" | "list";

export const Neighborhood = memo(function Neighborhood({ graph, view, setView, read, explore, returnId }: MapActions & {
  graph: Graph;
  view: View;
  setView: (view: View) => void;
}) {
  const [filter, setFilter] = useState<Filter>("all");
  const groups = useMemo(() => branches(graph.links), [graph.links]);
  const links = groups[filter];
  const actions = { read, explore, returnId };

  if (!links.length) return <p>아직 연결된 개념이 없습니다.</p>;
  return (
    <>
      <div className="map-views" role="group" aria-label="개념 지도 보기 방식">
        <button aria-pressed={view === "graph"} onClick={() => setView("graph")}>그래프</button>
        <button aria-pressed={view === "list"} onClick={() => setView("list")}>목록</button>
      </div>
      {view === "list" && <p className="map-hint">제목을 눌러 읽거나 ‘연결’로 중심을 옮기세요.</p>}
      {(view === "graph" || graph.links.length > pageSize || filter !== "all") && (
        <div className="map-filters" role="group" aria-label="관계 필터">
          {Object.entries(filters).map(([key, label]) => {
            const kind = key as Filter;
            const count = groups[kind].length;
            return count > 0 && (
              <button key={key} data-kind={key} aria-pressed={filter === kind} onClick={() => {
                setFilter(kind);
              }}>{label} {count}</button>
            );
          })}
        </div>
      )}
      {view === "graph" ? (
        <ConceptNetwork key={filter} graph={graph} links={links} filter={filter} {...actions} />
      ) : (
        <RelationList key={filter} graph={graph} links={links} filter={filter} {...actions} />
      )}
    </>
  );
});

export type MapViewProps = MapActions & { graph: Graph; links: Graph["links"]; filter: Filter };

function RelationList({ graph, links, filter, read, explore, returnId }: MapViewProps) {
  const [limit, setLimit] = useState(pageSize);
  const list = useRef<HTMLUListElement>(null);
  return (
    <>
      <div className="map-root">
        <svg width="26" height="26" viewBox="0 0 26 26" aria-hidden="true">
          <circle cx="13" cy="13" r="12" fill="none" stroke="currentColor" />
          <path d="M13 3L15 11L23 13L15 15L13 23L11 15L3 13L11 11Z" fill="currentColor" />
        </svg>
        <span>직접 연결 · {links.length}개</span>
      </div>
      <ul ref={list} className="map-nodes" aria-label={graph.name + "에 직접 연결된 개념"}>
        {links.slice(0, limit).map(({ target, relations }) => (
          <li key={target.id}>
            <Branch kind={filter === "all" ? relationKind(relations[0]) : filter} />
            <button className="map-read" onClick={event => read(target, event.currentTarget)}>
              <span className="map-reasons">{relations.map(relationLabel).join(" / ")}</span>
              <strong>{target.name}</strong>
              <span className="map-domains">{target.domains.join(" · ")}</span>
              {target.id === returnId ? <span className="map-reasons">학습 복귀 ↩</span> : <span className="sr-only">읽기</span>}
            </button>
            <button className="map-center" aria-label={target.name + " 중심으로 연결 보기"}
              onClick={() => explore(target)}>연결</button>
          </li>
        ))}
      </ul>
      {limit < links.length && (
        <button className="map-more" onClick={() => {
          setLimit(limit + pageSize);
          requestAnimationFrame(() => list.current?.children[limit]?.querySelector("button")?.focus());
        }}>
          {filters[filter]} 더 보기 · {links.length - limit}개 남음
        </button>
      )}
    </>
  );
}
