import { execFileSync } from "node:child_process";
import { join } from "node:path";
import { applyImport, checkApprovedFile, planImport, prepareDraft } from "../lib/content-import.ts";

const args = process.argv.slice(2);
const [mode, source, option, value] = args;
const usage = "사용법: npm run content:import -- preview|apply <경로> [--sha256 <확인값>] | draft <원본> <초안> | verify <개념 ID> <확인값> <HEAD 또는 커밋 전체 해시>";
try {
  if (mode === "verify" && args.length === 4) {
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(source) || !/^(?:HEAD|[a-f0-9]{40})$/.test(value)) throw new Error(usage);
    const commit = execFileSync("git", ["rev-parse", "--verify", value + "^{commit}"], { encoding: "utf8" }).trim();
    const path = `content/concepts/${source}.md`;
    const contents = execFileSync("git", ["cat-file", "blob", commit + ":" + path]);
    checkApprovedFile(contents, option);
    console.log(`승인본과 일치: ${path} · 커밋 ${commit}`);
  } else if (mode === "draft" && source && option && args.length === 3) {
    const destination = option;
    prepareDraft(source, destination);
    console.log(`검토용 초안 생성: ${destination}\n빈 항목을 채우고 원본 메타데이터와 본문을 검토하세요. 초안은 아직 등록되지 않았습니다.`);
  } else if ((mode === "preview" || mode === "apply") && source &&
             (args.length === 2 || (args.length === 4 && option === "--sha256"))) {
    const dir = join(process.cwd(), "content", "concepts");
    const plan = mode === "apply" ? applyImport(source, dir, value) : planImport(source, dir, value);
    plan.added.forEach((c, i) => console.log(`${mode === "apply" ? "등록" : "등록 예정"}: ${c.id} (${c.name}) ← ${plan.candidates[i].name} → ${plan.destinations[i]}`));
    plan.skipped.forEach(name => console.log(`동일 파일 건너뜀: ${name}`));
    plan.warnings.forEach(warning => console.warn(`경고: ${warning}`));
    console.log(`${mode === "apply" ? "등록 완료" : "미리보기 완료"}: ${plan.added.length}개, 동일 파일 ${plan.skipped.length}개`);
  } else throw new Error(usage);
} catch (error) { console.error(error instanceof Error ? error.message : error); process.exitCode = 1; }
