import { createHash } from "node:crypto";
import { authenticated } from "@/lib/auth";
import { getCatalog, readingOf } from "@/lib/catalog";

export async function GET(request: Request) {
  if (!await authenticated()) return new Response(null, { status: 401 });
  const params = new URL(request.url).searchParams;
  const id = params.get("id");
  const catalog = getCatalog();
  const concept = id && catalog.byId.get(id);
  if (!concept) return new Response(null, { status: 404 });
  if (params.get("view") === "graph") return Response.json(catalog.graph(concept));
  if (params.get("view") === "path") return Response.json(readingOf(concept));
  if (params.get("view") === "connections") {
    return Response.json({ ...readingOf(concept), links: catalog.links(concept) });
  }
  const { name, definition, summary, body, sources, verification, aiAssistance, comparisonTable } = concept;
  const reading = { id, name, definition, summary, body, sources, verification, aiAssistance, comparisonTable };
  const revision = createHash("sha256").update(JSON.stringify(reading)).digest("hex");
  return Response.json({ ...reading, revision }, { headers: { "Cache-Control": "private, no-store" } });
}
