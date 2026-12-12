import type { Concept } from "./concepts.ts";

export type SearchConcept = Pick<Concept, "id" | "name" | "body" | "aliases" | "tags">;

function compact(text: string) {
  return text.normalize("NFC").trim().replace(/\s+/g, " ");
}

function matchText(value: string, term: string): "exact" | "partial" | undefined {
  const text = compact(value).toLowerCase();
  if (text === term) return "exact";
  if (text.includes(term)) return "partial";
}

function matchTerms(values: string[], term: string) {
  return [...new Set(values)].flatMap(value => {
    const match = matchText(value, term);
    return match ? [{ value, match }] : [];
  });
}

export function searchConcepts<T extends SearchConcept>(concepts: T[], query: string) {
  const term = compact(query).toLowerCase();
  if (!term) return [];

  const results = concepts.flatMap(concept => {
    const titleMatch = matchText(concept.name, term);
    const aliasMatches = matchTerms(concept.aliases ?? [], term);
    const tagMatches = matchTerms(concept.tags ?? [], term);
    const metadataMatches = [...aliasMatches, ...tagMatches];
    const text = compact(concept.body);
    const index = text.toLowerCase().indexOf(term);
    if (!titleMatch && !metadataMatches.length && index < 0) return [];

    const start = Math.max(0, index - 24);
    const end = index + term.length + 36;
    const excerpt = index < 0 ? "" :
      (start ? "…" : "") + text.slice(start, end) + (end < text.length ? "…" : "");

    const rank = [
      titleMatch === "exact",
      titleMatch === "partial",
      metadataMatches.some(({ match }) => match === "exact"),
      metadataMatches.length > 0,
      true,
    ].indexOf(true);
    return [{ concept, titleMatch, aliasMatches, tagMatches, excerpt, rank }];
  });

  return results.sort((a, b) => a.rank - b.rank || a.concept.id.localeCompare(b.concept.id, "en"));
}
