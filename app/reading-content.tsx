import type { Reading } from "@/lib/catalog";
import { ConceptComparison } from "./concepts/[id]/concept-comparison";

export function ReadingContent({ reading }: { reading: Reading }) {
  return (
    <>
      <p className="definition">{reading.definition}</p>
      <h3>30초 요약</h3>
      <p>{reading.summary}</p>
      <h3>원리와 사례</h3>
      {reading.body.split(/\n\s*\n/).map((paragraph, index) => (
        <p key={index}>{paragraph}</p>
      ))}
      <ConceptComparison table={reading.comparisonTable} />
    </>
  );
}
