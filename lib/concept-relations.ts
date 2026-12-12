import type { Concept, Relation } from "./concepts.ts";

type Node = Pick<Concept, "id" | "name" | "domains" | "relations">;
type Types = Set<Relation["type"]>;

const labels = {
  prerequisite: "선행",
  successor: "후속",
  "related-out": "관련 · 현재 글에서 참조",
  "related-in": "관련 · 현재 글을 참조",
  "related-both": "관련 · 서로 참조",
  "compare-out": "비교 · 현재 글에서 참조",
  "compare-in": "비교 · 현재 글을 참조",
  "compare-both": "비교 · 서로 참조",
};

export type GraphRelation = keyof typeof labels;

export function relationLabel(relation: GraphRelation) {
  return labels[relation];
}

function relationsFrom(outgoing: Types, incoming: Types) {
  const relations: GraphRelation[] = [];
  if (outgoing.has("prerequisite")) relations.push("prerequisite");
  if (incoming.has("prerequisite")) relations.push("successor");
  for (const type of ["related", "compare"] as const) {
    const fromHere = outgoing.has(type);
    const fromThere = incoming.has(type);
    if (!fromHere && !fromThere) continue;
    const direction = fromHere && fromThere ? "both" : fromHere ? "out" : "in";
    relations.push(`${type}-${direction}`);
  }
  return relations;
}

export function createRelationIndex(concepts: Node[], domainLabel: (id: string) => string) {
  const nodes = new Map(concepts.map(({ id, name, domains }) => [
    id, { id, name, domains: [...new Set(domains)].map(domainLabel) },
  ]));
  const neighbors = new Map(concepts.map(({ id }) => [id, new Map<string, Types>()]));
  function typesTo(from: string, to: string) {
    const targets = neighbors.get(from)!;
    if (!targets.has(to)) targets.set(to, new Set());
    return targets.get(to)!;
  }
  for (const concept of concepts) {
    for (const { id, type } of concept.relations) {
      typesTo(concept.id, id).add(type);
      // 한쪽에서만 참조해도 양쪽에서 이웃을 찾되 원본 방향은 유지한다.
      typesTo(id, concept.id);
    }
  }

  return new Map(concepts.map(({ id }) => {
    const targets = neighbors.get(id)!;
    const links = [...targets.keys()].sort().map(other => ({
      target: nodes.get(other)!,
      relations: relationsFrom(targets.get(other)!, neighbors.get(other)!.get(id)!),
    }));
    return [id, { ...nodes.get(id)!, links }];
  }));
}
