import { StudyLink } from "../study-navigation";
import { requireAuth } from "@/lib/auth";
import { getConcepts } from "@/lib/concepts";
import { getExamData } from "@/lib/exams";
import { listPracticeAttempts } from "@/lib/practice-storage";
import { getPracticeTasks } from "@/lib/practice-tasks";
import { PracticeWorkspace } from "./practice-workspace";
import "./practice.css";

export const dynamic = "force-dynamic";

export default async function PracticePage({ searchParams }: { searchParams: Promise<{ concept?: string | string[]; task?: string | string[] }> }) {
  await requireAuth();
  const { concept: conceptId, task } = await searchParams;
  const requestedTaskId = typeof task === "string" ? task : undefined;
  const concepts = getConcepts();
  const concept = concepts.find(({ id }) => id === conceptId);
  const attempts = concept ? await listPracticeAttempts(concept.id).catch(() => null) : null;

  return (
    <main className="shell practice-shell">
      <header className="site-header">
        <StudyLink className="brand" href="/">IT KNOWLEDGE ATLAS</StudyLink>
        <StudyLink className="back" href="/">← 오늘의 학습</StudyLink>
      </header>
      <div className="practice-title">
        <h1>기술사 답안 연습</h1>
        <StudyLink href="/history#difficult">어려운 개념 다시 학습하기</StudyLink>
      </div>
      <form action="/practice" className="practice-concept-picker">
        <label htmlFor="practice-concept">연습할 개념</label>
        <select id="practice-concept" name="concept" defaultValue={concept?.id ?? ""} required>
          <option value="" disabled>개념을 선택하세요</option>
          {concepts.map(({ id, name }) => <option key={id} value={id}>{name}</option>)}
        </select>
        <button className="practice-button" type="submit">열기</button>
      </form>
      {conceptId !== undefined && !concept && <p role="status">해당 개념을 찾을 수 없습니다. 목록에서 선택해 주세요.</p>}
      {concept && (
        <PracticeWorkspace
          key={`${concept.id}:${requestedTaskId ?? ""}`}
          conceptId={concept.id}
          conceptName={concept.name}
          tasks={getPracticeTasks(concept, getExamData(concepts))}
          initialAttempts={attempts}
          requestedTaskId={requestedTaskId}
          reference={{
            answer: concept.recall.answer,
            verification: concept.verification,
            aiAssistance: concept.aiAssistance,
            sources: concept.sources,
          }}
        />
      )}
    </main>
  );
}
