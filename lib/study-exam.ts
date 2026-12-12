import type { Concept } from "./concepts.ts";
import { getVerifiedExamConnections, type ExamData } from "./exams.ts";

export type AreaConnection = ReturnType<typeof getVerifiedExamConnections>["areas"][number] & { concept: Concept };

export function getExamScope(exams: ExamData, concepts: Concept[], syllabusId: string) {
  const linksByArea = new Map<string, AreaConnection[]>();
  const linkedConceptIds = new Set<string>();
  for (const concept of concepts) {
    for (const connection of getVerifiedExamConnections(exams, concept.id).areas) {
      if (connection.syllabus.id !== syllabusId) continue;
      const links = linksByArea.get(connection.area.id) ?? [];
      links.push({ ...connection, concept });
      linksByArea.set(connection.area.id, links);
      linkedConceptIds.add(concept.id);
    }
  }
  return { linksByArea, linkedConceptIds };
}
