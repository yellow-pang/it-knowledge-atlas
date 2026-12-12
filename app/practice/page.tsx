import { PracticePicker } from "../domain-choices";
import { requireAuth } from "@/lib/auth";
import { getCatalog } from "@/lib/catalog";
import { StudyPath, type StudyQuery } from "../path/study-path";
import { StudyLink } from "../study-navigation";
import "./practice.css";

export const dynamic = "force-dynamic";

export default async function PracticePage({ searchParams }: { searchParams: Promise<StudyQuery> }) {
  await requireAuth();
  const query = await searchParams;
  const catalog = getCatalog();
  if (typeof query.concept === "string" && catalog.byId.has(query.concept)) {
    return <StudyPath catalog={catalog} query={query} practice />;
  }
  return (
    <main className="shell practice-shell">
      <div className="practice-title">
        <h1>기술사 답안 연습</h1>
        <StudyLink href="/history#difficult">어려운 개념 다시 학습하기</StudyLink>
      </div>
      <PracticePicker domains={catalog.domains} />
      {query.concept !== undefined && <p role="status">해당 개념을 찾을 수 없습니다. 목록에서 선택해 주세요.</p>}
    </main>
  );
}
