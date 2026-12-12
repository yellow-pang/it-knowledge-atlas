import "server-only";
import { watch } from "node:fs";
import { join } from "node:path";
import { chaptersFor } from "./chapters";
import { createRelationIndex, graphFor } from "./concept-relations";
import { createSearchIndex } from "./concept-search";
import { domainLabel, getConcepts, type Concept } from "./concepts";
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
  const relations = createRelationIndex(concepts, domainLabel);
  const graph = (concept: Concept) => graphFor(relations, concept.id);
  const links = (concept: Concept) => relations.get(concept.id)!.links;

  return { concepts, ids: [...byId.keys()], byId, byTitle, suggest, exams, scopes, chapters, byDomain, domains, graph, links, search: createSearchIndex(concepts) };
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
export type Graph = ReturnType<Catalog["graph"]>;
export type ConnectedReading = Reading & { links: Graph["links"] };
