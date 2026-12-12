import { requireAuth } from "@/lib/auth";
import { getConcepts } from "@/lib/concepts";
import { StudyPath, type StudyQuery } from "../path/study-path";
import { StudyLink } from "../study-navigation";
import "./practice.css";

export const dynamic = "force-dynamic";

export default async function PracticePage({ searchParams }: { searchParams: Promise<StudyQuery> }) {
  await requireAuth();
  const query = await searchParams;
  const concepts = getConcepts();
  if (concepts.some((item) => item.id === query.concept)) {
    return <StudyPath concepts={concepts} query={query} practice />;
  }
  return (
    <main className="shell practice-shell">
      <div className="practice-title">
        <h1>기술사 답안 연습</h1>
        <StudyLink href="/history#difficult">어려운 개념 다시 학습하기</StudyLink>
      </div>
      <form action="/practice" className="practice-concept-picker">
        <label htmlFor="practice-concept">연습할 개념</label>
        <select id="practice-concept" name="concept" defaultValue="" required>
          <option value="" disabled>
            개념을 선택하세요
          </option>
          {concepts.map(({ id, name }) => (
            <option key={id} value={id}>
              {name}
            </option>
          ))}
        </select>
        <button className="practice-button" type="submit">
          열기
        </button>
      </form>
      {query.concept !== undefined && <p role="status">해당 개념을 찾을 수 없습니다. 목록에서 선택해 주세요.</p>}
    </main>
  );
}
