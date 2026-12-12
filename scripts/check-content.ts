import { getExamData } from "../lib/exams.ts";
import { getConcepts } from "../lib/concepts.ts";
import { checkPrerequisites } from "../lib/study-path.ts";
import { checkTopicOrder, getTopics } from "../lib/study-topics.ts";

try {
  const concepts = getConcepts();
  checkPrerequisites(concepts);
  const groups = getTopics(concepts);
  checkTopicOrder(groups, concepts);
  const topics = [...groups.values()].flat();
  const exams = getExamData(concepts);
  console.log(`콘텐츠 검증 성공: ${concepts.length}개 개념, ${topics.length}개 질문 묶음, ${exams.syllabi.length}개 출제기준`);
} catch (error) {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
}
