import { requireAuth } from "@/lib/auth";
import { getConcepts } from "@/lib/concepts";
import { StudyScreen } from "../study-screen";
import { StudyPath, type StudyQuery } from "./study-path";

export const dynamic = "force-dynamic";
export const metadata = { title: "학습 경로 · IT Knowledge Atlas" };

export default async function PathPage({ searchParams }: { searchParams: Promise<StudyQuery> }) {
  await requireAuth();
  let concepts;
  try {
    concepts = getConcepts();
  } catch {
    return (
      <StudyScreen title="학습 경로">
        <p role="alert">개념과 선행 관계를 불러오지 못했습니다. 원본 파일과 선행 개념 ID를 확인해 주세요.</p>
      </StudyScreen>
    );
  }
  return <StudyPath concepts={concepts} query={await searchParams} />;
}
