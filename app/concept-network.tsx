import { useCallback, useLayoutEffect, useMemo, useRef, useState } from "react";
import { relationKind, relationLabel, type GraphRelation } from "@/lib/concept-relations";
import { layoutGraph } from "@/lib/graph-layout";
import type { MapViewProps } from "./map-neighborhood";
import { useGraphView } from "./use-graph-view";
import "./concept-network.css";

type Point = { x: number; y: number };
type Edge = MapViewProps["graph"]["edges"][number];
const maxNeighbors = 28;

function observeSize(element: HTMLDivElement, resize: (size: { width: number; height: number }) => void) {
  const observer = new ResizeObserver(([entry]) => {
    const { width, height } = entry.contentRect;
    if (width && height) resize({ width, height });
  });
  observer.observe(element);
  return () => observer.disconnect();
}

// 한 쌍에 여러 관계가 있어도 이름과 선은 한 번만 놓고, 선택하면 모든 관계를 설명한다.
function network({ id, edges }: MapViewProps["graph"], links: MapViewProps["links"], filter: MapViewProps["filter"]) {
  const visible = links.slice(0, maxNeighbors);
  const ids = visible.map(link => link.target.id);
  const among = edges.filter(edge => ids.includes(edge.from) && ids.includes(edge.to));
  const spokes = visible.map(({ target, relations }) => ({
    from: id, to: target.id,
    relations: filter === "all" ? relations : relations.filter(r => relationKind(r) === filter),
  }));
  return { visible, ids, among, lines: [...among, ...spokes] };
}

function Connection({ a, b, relations, cross, active }: {
  a: Point; b: Point; relations: GraphRelation[]; cross: boolean; active: boolean;
}) {
  const length = Math.hypot(b.x - a.x, b.y - a.y);
  const angle = Math.atan2(b.y - a.y, b.x - a.x) * 180 / Math.PI;
  const kind = relationKind(relations[0]);
  return (
    <g transform={`translate(${a.x} ${a.y}) rotate(${angle})`} data-kind={kind}
      className={cross ? "net-cross" : "net-spoke"} opacity={active ? 1 : .16}>
      <path d={kind === "compare" ? `M0 -2H${length}M0 2H${length}` : `M0 0H${length}`}
        strokeDasharray={kind === "related" ? "4 5" : undefined} />
      {relations.includes("prerequisite") && <path transform={`translate(${length * .42})`} d="M5 -4L0 0L5 4" />}
      {relations.includes("successor") && <path transform={`translate(${length * .58})`} d="M-5 -4L0 0L-5 4" />}
    </g>
  );
}

// 원과 제목의 화면 좌표를 따로 계산해 확대해도 글자와 터치 영역 크기를 유지한다.
function placeLabels(points: Map<string, Point>, names: Map<string, string>, width: number, height: number, selected: string) {
  const reserved = [...points.values()].map(({ x, y }) => ({ x, y, w: 11, h: 11 }));
  const labels = new Map<string, Point & { width: number }>();
  for (const id of new Set([selected, ...points.keys()])) {
    const p = points.get(id)!;
    if (p.x < 0 || p.x > width || p.y < 0 || p.y > height) continue;
    const length = names.get(id)!.length;
    const w = Math.min(51, length * 7 + 4);
    const h = length <= 6 ? 10 : 18;
    const middle = Math.max(w, Math.min(width - w, p.x));
    const candidates = [
      [middle, p.y + h + 17], [middle, p.y - h - 17],
      [p.x + w + 17, p.y], [p.x - w - 17, p.y],
    ];
    for (const [x, y] of candidates) {
      if (x < w || x > width - w || y < h || y > height - h) continue;
      if (reserved.some(r => Math.abs(r.x - x) < r.w + w && Math.abs(r.y - y) < r.h + h)) continue;
      reserved.push({ x, y, w, h });
      labels.set(id, { x: x - p.x, y: y - p.y, width: w * 2 });
      break;
    }
  }
  return labels;
}

function describeEdge(edge: Edge, names: Map<string, string>) {
  const a = names.get(edge.from);
  const b = names.get(edge.to);
  return edge.relations.map(relation => {
    if (relation === "prerequisite") return `${b} → ${a} · 선행`;
    if (relation === "successor") return `${a} → ${b} · 선행`;
    const label = relationKind(relation) === "compare" ? "비교" : "관련";
    if (relation.endsWith("-both")) return `${a} ↔ ${b} · ${label} 상호 참조`;
    const [source, target] = relation.endsWith("-out") ? [a, b] : [b, a];
    return `${source}에서 ${target} 참조 · ${label}`;
  }).join(" / ");
}

export function ConceptNetwork({ graph, links, filter, read, explore, returnId }: MapViewProps) {
  const [{ width, height }, resize] = useState({ width: 0, height: 0 });
  const measure = useCallback((el: HTMLDivElement | null) => el ? observeSize(el, resize) : undefined, []);
  const actions = useRef<HTMLDivElement>(null);
  const view = useGraphView(width, height);
  const { ids, visible, lines, among } = useMemo(() => network(graph, links, filter), [graph, links, filter]);
  const original = useMemo(() => layoutGraph(graph.id, ids, lines, width, height), [graph.id, ids, lines, width, height]);
  const [selection, select] = useState({ id: graph.id, keyboard: false });
  const selected = selection.id;
  const [hovered, hover] = useState<string>();
  const active = hovered ?? selected;
  const current = visible.find(link => link.target.id === selected);
  const nodes = [{ target: graph, relations: [] }, ...visible];
  const names = new Map(nodes.map(({ target }) => [target.id, target.name]));
  const points = new Map([...original].map(([id, p]) => [id, {
    x: p.x * view.zoom + view.x, y: p.y * view.zoom + view.y,
  }]));
  const labels = placeLabels(points, names, width, height, selected);
  const touches = (edge: Edge, id: string) => edge.from === id || edge.to === id;
  const neighbors = new Set(lines.filter(e => touches(e, active)).flatMap(e => [e.from, e.to]));
  const connections = among.filter(e => touches(e, selected));

  useLayoutEffect(() => {
    if (selection.keyboard) actions.current?.querySelector("button")?.focus({ preventScroll: true });
    actions.current?.scrollIntoView({ block: "nearest" });
  }, [selection]);

  function choose(id: string, keyboard: boolean) {
    hover(undefined);
    select({ id, keyboard });
  }

  return (
    <div className="network">
      <div className="net-frame" ref={measure}>
        <div {...view.handlers} className="net-canvas" role="group" tabIndex={0}
          aria-label="개념 연결 그래프. 방향키로 이동, 더하기와 빼기로 확대 축소, 숫자 0으로 초기화">
          <svg width="100%" height="100%" aria-hidden="true">
            {lines.map(edge => (
              <Connection key={edge.from + ":" + edge.to} a={points.get(edge.from)!} b={points.get(edge.to)!}
                relations={edge.relations} cross={edge.from !== graph.id} active={active === graph.id || touches(edge, active)} />
            ))}
          </svg>
          {width > 0 && nodes.map(({ target, relations }) => {
            const { id, name } = target;
            const { x, y } = points.get(id)!;
            const position = original.get(id)!;
            const label = labels.get(id);
            const center = id === graph.id;
            const kind = center ? "center" : filter === "all" ? relationKind(relations[0]) : filter;
            return (
              <button key={id} className="net-node" style={{ left: x, top: y }} data-kind={kind}
                data-dim={!neighbors.has(id)} aria-pressed={selected === id}
                aria-label={name + " · " + (center ? "중심" : relations.map(relationLabel).join(" / "))}
                onPointerEnter={event => { if (event.pointerType === "mouse" && !event.buttons) hover(id); }}
                onPointerLeave={() => hover(undefined)}
                onFocus={event => {
                  if (event.currentTarget.matches(":focus-visible")) {
                    hover(id);
                    view.reveal(position.x, position.y);
                  }
                }}
                onBlur={() => hover(undefined)}
                onClick={event => choose(id, event.detail === 0)}>
                <span className="net-dot" />
                {label && <span className="net-label" style={{ left: 22 + label.x, top: 22 + label.y, width: label.width }}>{name}</span>}
              </button>
            );
          })}
        </div>
      </div>
      <div className="net-tools">
        <span>{labels.has(active) ? `${ids.length + 1}개 개념 · 연결 ${lines.length}개` : names.get(active)}</span>
        <button aria-label="축소" onClick={() => view.changeZoom(.8)}>−</button>
        <button aria-label="그래프 위치와 배율 초기화" onClick={view.reset}>{Math.round(view.zoom * 100)}%</button>
        <button aria-label="확대" onClick={() => view.changeZoom(1.25)}>+</button>
      </div>
      {links.length > maxNeighbors && <p>이웃 {maxNeighbors}개만 표시합니다. 목록에서 모두 볼 수 있습니다.</p>}
      {current ? (
        <section className="net-detail" aria-label="선택한 개념">
          <div aria-live="polite">
            <h3>{current.target.name}</h3>
            <p>{current.target.domains.join(" · ")}</p>
            <p>{graph.name} 기준 · {current.relations.map(relationLabel).join(" / ")}</p>
          </div>
          <div className="net-actions" ref={actions}>
            <button onClick={event => read(current.target, event.currentTarget)}>
              {current.target.id === returnId ? "학습 복귀" : "글 읽기"}
            </button>
            <button onClick={() => explore(current.target)}>중심 이동 →</button>
          </div>
          {connections.length > 0 && <div className="net-also">
            <h4>이웃과의 연결</h4>
            {connections.map(edge => (
              <button key={edge.from + ":" + edge.to} onClick={event => {
                const id = edge.from === selected ? edge.to : edge.from;
                const p = original.get(id)!;
                view.reveal(p.x, p.y);
                choose(id, event.detail === 0);
              }}>{describeEdge(edge, names)}</button>
            ))}
          </div>}
        </section>
      ) : (
        <p className="net-help">점을 눌러 연결을 확인하세요. 화살표는 학습 순서, 점선은 관련, 겹선은 비교입니다.</p>
      )}
    </div>
  );
}
