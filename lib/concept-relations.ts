import type { Concept, Relation } from "./concepts.ts";

type Node = Pick<Concept, "id" | "name" | "relations">;

const labels = { related: "관련", compare: "비교" };

export function connections<T extends Node>(current: T, concepts: T[]) {
  return concepts.flatMap(target => {
    if (target.id === current.id) return [];
    const outgoing = typesTo(current, target.id);
    const incoming = typesTo(target, current.id);
    const reasons: string[] = [];
    if (outgoing.has("prerequisite")) reasons.push("선행");
    if (incoming.has("prerequisite")) reasons.push("후속");
    for (const type of ["related", "compare"] as const) {
      const fromHere = outgoing.has(type);
      const fromThere = incoming.has(type);
      if (!fromHere && !fromThere) continue;
      const direction = fromHere && fromThere ? "서로 참조" : fromHere ? "현재 글에서 참조" : "현재 글을 참조";
      reasons.push(`${labels[type]} · ${direction}`);
    }
    return reasons.length ? [{ target, reasons }] : [];
  });
}

function typesTo(source: Node, targetId: string) {
  return new Set<Relation["type"]>(source.relations.filter(r => r.id === targetId).map(r => r.type));
}
