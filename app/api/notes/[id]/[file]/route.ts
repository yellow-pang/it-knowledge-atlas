import { authenticated, sameOrigin } from "@/lib/auth";
import { uuidPattern } from "@/lib/notes";
import { NoteProblem } from "@/lib/notes-request";
import { downloadApprovedNote, downloadNoteOriginal } from "@/lib/notes-store";

const headers = { "Cache-Control": "private, no-store", "X-Content-Type-Options": "nosniff" };

export async function GET(request: Request, { params }: { params: Promise<{ id: string; file: string }> }) {
  const from = request.headers.get("sec-fetch-site");
  if (from === "cross-site" || from === "same-site" || (request.headers.has("origin") && !sameOrigin(request))) {
    return Response.json({ error: "요청 출처를 확인해 주세요." }, { status: 403, headers });
  }
  if (!await authenticated()) return Response.json({ error: "로그인이 필요합니다." }, { status: 401, headers });
  const { id, file } = await params;
  if (!uuidPattern.test(id) || (file !== "approved" && file !== "original")) {
    return Response.json({ error: "파일을 찾을 수 없습니다." }, { status: 404, headers });
  }
  const revisions = new URL(request.url).searchParams.getAll("revision");
  const revision = Number(revisions[0]);
  if (file === "approved" && (revisions.length !== 1 || !/^[1-9]\d*$/.test(revisions[0]) || revision > 2147483647)) {
    return Response.json({ error: "내려받을 승인본의 노트 버전을 확인해 주세요." }, { status: 400, headers });
  }
  try {
    const result = file === "original" ? await downloadNoteOriginal(id) : await downloadApprovedNote(id, revision);
    if (!result) return Response.json({ error: "내려받을 파일이 없습니다." }, { status: 404, headers });
    const filename = encodeURIComponent(result.filename).replace(/['()*]/g, char => `%${char.charCodeAt(0).toString(16)}`);
    return new Response(result.markdown, { headers: {
      ...headers,
      "Content-Type": "text/markdown; charset=utf-8",
      "Content-Disposition": `attachment; filename="atlas-note.md"; filename*=UTF-8''${filename}`,
    } });
  } catch (error) {
    if (error instanceof NoteProblem) {
      return Response.json({ error: error.message, currentRevision: error.currentRevision }, { status: error.status, headers });
    }
    return Response.json({ error: "파일을 열지 못했습니다. 연결을 확인하고 다시 시도해 주세요." }, { status: 503, headers });
  }
}
