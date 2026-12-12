import { authenticated, sameOrigin } from "@/lib/auth";
import { listNotes, mutateNote, previewNote } from "@/lib/notes-store";
import { NoteProblem, readNoteRequest } from "@/lib/notes-request";

const headers = { "Cache-Control": "private, no-store" };

export async function GET(request: Request) {
  if (!await authenticated()) return new Response(null, { status: 401, headers });
  const offset = Number(new URL(request.url).searchParams.get("offset"));
  if (!Number.isSafeInteger(offset) || offset < 0) return new Response(null, { status: 400, headers });
  return Response.json(await listNotes(offset), { headers });
}

export async function POST(request: Request) {
  if (!sameOrigin(request)) return Response.json({ error: "요청 출처를 확인해 주세요." }, { status: 403, headers });
  if (!await authenticated()) return Response.json({ error: "로그인이 필요합니다." }, { status: 401, headers });
  try {
    const input = await readNoteRequest(request);
    if (input.action === "preview") {
      const preview = await previewNote(input.id, input.revision);
      return Response.json({ preview }, { headers });
    }
    return Response.json({ note: await mutateNote(input) }, { headers });
  } catch (error) {
    if (error instanceof NoteProblem) {
      return Response.json({ error: error.message, currentRevision: error.currentRevision }, { status: error.status, headers });
    }
    return Response.json({ error: "요청 결과를 확인하지 못했습니다. 연결을 확인하고 다시 시도해 주세요." }, { status: 503, headers });
  }
}
