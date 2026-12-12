import { authenticated } from "@/lib/auth";
import { getCatalog } from "@/lib/catalog";
import { withProgress } from "@/lib/chapters";
import { getReviewDates } from "@/lib/progress";

export async function GET(request: Request) {
  if (!await authenticated()) return new Response(null, { status: 401 });
  const domain = new URL(request.url).searchParams.get("domain");
  const chapter = domain && getCatalog().byDomain.get(domain);
  if (!chapter) return new Response(null, { status: 404 });
  const rows = await getReviewDates(chapter.stateIds).catch(() => undefined);
  return Response.json(withProgress(chapter, rows));
}
