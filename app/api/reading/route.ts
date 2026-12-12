import { createHash } from "node:crypto";
import { authenticated } from "@/lib/auth";
import { getConcepts } from "@/lib/concepts";

export async function GET(request: Request) {
  if (!await authenticated()) return new Response(null, { status: 401 });
  const id = new URL(request.url).searchParams.get("id");
  const concept = getConcepts().find(item => item.id === id);
  if (!concept) return new Response(null, { status: 404 });
  const { name, definition, summary, body, sources, verification, aiAssistance, comparisonTable } = concept;
  const reading = { id, name, definition, summary, body, sources, verification, aiAssistance, comparisonTable };
  const revision = createHash("sha256").update(JSON.stringify(reading)).digest("hex");
  return Response.json({ ...reading, revision }, { headers: { "Cache-Control": "private, no-store" } });
}
