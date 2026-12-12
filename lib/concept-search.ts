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

// 한 글자와 연속 두 글자를 색인한다. 긴 부분 문자열은 가장 드문 조각의 후보에서만 대조한다.
export function createSearchIndex<T extends SearchConcept>(concepts: T[]) {
  const documents = concepts.map(concept => {
    const text = compact(concept.body);
    return { concept, text, lower: text.toLowerCase() };
  });
  const postings = new Map<string, number[]>();
  documents.forEach(({ concept, lower }, index) => {
    const labels = [concept.name, ...(concept.aliases ?? []), ...(concept.tags ?? [])];
    for (const value of [lower, ...labels.map(label => compact(label).toLowerCase())]) {
      for (let i = 0; i < value.length; i++) {
        for (const key of [value[i], value.slice(i, i + 2)]) {
          const ids = postings.get(key);
          if (!ids) postings.set(key, [index]);
          else if (ids.at(-1) !== index) ids.push(index);
        }
      }
    }
  });

  function candidates(term: string) {
    let shortest = postings.get(term.slice(0, 2)) ?? [];
    for (let i = 1; shortest.length && i + 1 < term.length; i++) {
      const ids = postings.get(term.slice(i, i + 2)) ?? [];
      if (ids.length < shortest.length) shortest = ids;
    }
    return shortest;
  }

  return (query: string) => {
    const term = compact(query).toLowerCase();
    const results = candidates(term).flatMap(id => matchDocument(documents[id], term));
    return results.sort((a, b) => a.rank - b.rank || a.concept.id.localeCompare(b.concept.id, "en"));
  };
}

function matchDocument<T extends SearchConcept>(
  { concept, text, lower }: { concept: T; text: string; lower: string },
  term: string,
) {
  const titleMatch = matchText(concept.name, term);
  const aliasMatches = matchTerms(concept.aliases ?? [], term);
  const tagMatches = matchTerms(concept.tags ?? [], term);
  const metadataMatches = [...aliasMatches, ...tagMatches];
  const index = lower.indexOf(term);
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
}
