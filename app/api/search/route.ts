import { authenticated } from "@/lib/auth";
import { getCatalog } from "@/lib/catalog";
import { getVerifiedExamConnections } from "@/lib/exams";
import { pageSize } from "@/lib/pagination";

function searchPage(query: string, offset: number) {
  const { exams, search } = getCatalog();
  const matches = search(query);
  const items = matches.slice(offset, offset + pageSize).map(({ concept: { id, name }, titleMatch, aliasMatches, tagMatches, excerpt }) => {
    const { areas, questions } = getVerifiedExamConnections(exams, id);
    const examSources = [
      ...areas.map(({ area, relation }) => ({
        id: `area:${area.id}`,
        label: `${area.source.title} · ${area.name}`,
        url: area.source.url,
        review: relation.review,
      })),
      ...questions.map(({ paper, relation }) => ({
        id: `paper:${paper.id}`,
        label: [
          exams.tracks.find((track) => track.id === paper.trackId)!.name,
          `제${paper.session}회`,
          paper.period && `${paper.period}교시`,
          paper.question && `${paper.question}번`,
          "공식 문제지",
        ]
          .filter(Boolean)
          .join(" "),
        url: paper.source.url,
        review: relation.review,
      })),
    ];
    return { concept: { id, name, examSources }, titleMatch, aliasMatches, tagMatches, excerpt };
  });
  return { items, total: matches.length };
}

export type SearchPage = ReturnType<typeof searchPage>;

export async function POST(request: Request) {
  if (!await authenticated()) return new Response(null, { status: 401 });
  const data = await request.json().catch(() => null);
  if (typeof data?.query !== "string" || !data.query.trim() || data.query.length > 256 ||
    !Number.isSafeInteger(data.offset) || data.offset < 0) return new Response(null, { status: 400 });
  return Response.json(searchPage(data.query, data.offset));
}
