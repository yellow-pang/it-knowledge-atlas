import type { Concept } from "./concepts.ts";

export type SearchConcept = Pick<Concept, "id" | "name" | "body">;

function compact(text: string) {
  return text.normalize("NFC").trim().replace(/\s+/g, " ");
}

export function searchConcepts(concepts: SearchConcept[], query: string) {
  const term = compact(query).toLowerCase();
  if (!term) return [];

  return concepts.flatMap(({ id, name, body }) => {
    const title = compact(name).toLowerCase();
    const text = compact(body);
    const index = text.toLowerCase().indexOf(term);
    const titleMatch = title.includes(term);
    if (!titleMatch && index < 0) return [];

    const start = Math.max(0, index - 24);
    const end = index + term.length + 36;
    const excerpt = index < 0 ? "" :
      (start ? "…" : "") + text.slice(start, end) + (end < text.length ? "…" : "");

    return [{ id, name, titleMatch, excerpt, rank: title === term ? 0 : titleMatch ? 1 : 2 }];
  }).sort((a, b) => a.rank - b.rank || a.id.localeCompare(b.id, "en"));
}
