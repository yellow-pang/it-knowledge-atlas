import "server-only";
import { watch } from "node:fs";
import { join } from "node:path";
import { chaptersFor } from "./chapters";
import { connections } from "./concept-relations";
import { createSearchIndex } from "./concept-search";
import { getConcepts, type Concept } from "./concepts";
import { getExamData } from "./exams";
import { normalizedTitle } from "./notes";
import { getExamScope } from "./study-exam";
import { createStudyPlan } from "./study-path";

function buildCatalog() {
  const concepts = getConcepts();
  const byTitle = new Map<string, Concept[]>();
  for (const concept of concepts) {
    for (const title of new Set([concept.name, ...(concept.aliases ?? [])].map(normalizedTitle))) {
      const matches = byTitle.get(title) ?? [];
      matches.push(concept);
      byTitle.set(title, matches);
    }
  }
  concepts.sort((a, b) => a.id.localeCompare(b.id, "en"));
  const { order, byId, suggest } = createStudyPlan(concepts);
  const exams = getExamData(concepts);
  const scopes = new Map(exams.syllabi.map(({ id }) => [id, getExamScope(exams, concepts, id)]));
  const chapters = chaptersFor(concepts, order, exams);
  const byDomain = new Map(chapters.map(group => [group.domain, group]));
  const domains = chapters.map(({ domain, title, steps }) => ({ domain, title, count: steps.length }));
  const neighbors = new Map(concepts.map(c => [c.id, new Set<string>()]));
  for (const concept of concepts) {
    for (const { id } of concept.relations) {
      neighbors.get(concept.id)!.add(id);
      neighbors.get(id)!.add(concept.id);
    }
  }
  function links(concept: Concept) {
    const targets = [...neighbors.get(concept.id)!].sort().map(id => byId.get(id)!);
    return connections(concept, targets).map(({ target: { id, name }, reasons }) => ({ target: { id, name }, reasons }));
  }

  return { concepts, ids: [...byId.keys()], byId, byTitle, suggest, exams, scopes, chapters, byDomain, domains, links, search: createSearchIndex(concepts) };
}

export type Catalog = ReturnType<typeof buildCatalog>;

// 운영 콘텐츠는 배포 이미지에 고정된다. 날짜, 세션과 개인 기록은 여기에 넣지 않는다.
const server = globalThis as typeof globalThis & { atlasCatalog?: Catalog };

export function getCatalog() {
  if (!server.atlasCatalog) {
    server.atlasCatalog = buildCatalog();
    if (process.env.NODE_ENV === "development") {
      const watcher = watch(join(process.cwd(), "content"), { recursive: true, persistent: false });
      const invalidate = () => {
        server.atlasCatalog = undefined;
        watcher.close();
      };
      watcher.once("change", invalidate);
      watcher.once("error", invalidate);
    }
  }
  return server.atlasCatalog;
}

export function readingOf({ id, name, definition, summary, body, comparisonTable }: Concept) {
  return { id, name, definition, summary, body, comparisonTable };
}

export type Reading = ReturnType<typeof readingOf>;
export type ConnectedReading = Reading & { links: ReturnType<Catalog["links"]> };
