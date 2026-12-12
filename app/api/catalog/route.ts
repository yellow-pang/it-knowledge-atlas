import { authenticated } from "@/lib/auth";
import { getCatalog } from "@/lib/catalog";
import { getDuePage, getProgressSummary } from "@/lib/progress";
import { seoulDate } from "@/lib/review";
import { pageSize } from "@/lib/pagination";
import { listItem, todayPlan } from "@/lib/today";

export async function GET(request: Request) {
  if (!await authenticated()) return new Response(null, { status: 401 });
  const params = new URL(request.url).searchParams;
  const catalog = getCatalog();
  const domain = params.get("domain");
  if (domain) {
    const group = catalog.byDomain.get(domain);
    if (!group) return new Response(null, { status: 404 });
    return Response.json(group.steps.map(({ id, name }) => ({ id, name })));
  }
  const list = params.get("list");
  const offset = Number(params.get("offset"));
  if (!Number.isSafeInteger(offset) || offset < 0) return new Response(null, { status: 400 });
  if (list === "aliases") {
    return Response.json(catalog.concepts.map(({ id, name, aliases }) => ({ id, name, aliases })));
  }
  if (list === "all") {
    const items = catalog.concepts.slice(offset, offset + pageSize).map(c => listItem(c));
    return Response.json({ items, total: catalog.concepts.length });
  }
  if (list !== "fresh" && list !== "due") return new Response(null, { status: 400 });
  const today = seoulDate(new Date());
  if (list === "due") {
    const rows = await getDuePage(catalog.ids, today, offset);
    const items = rows.map(row => listItem(catalog.byId.get(row.concept_id)!, row.next_review_date));
    return Response.json({ items });
  }
  const plan = todayPlan(catalog, await getProgressSummary(catalog.ids, today), today);
  return Response.json(plan.freshPage(offset));
}
