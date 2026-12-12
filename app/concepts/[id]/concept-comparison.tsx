import type { ComparisonTable } from "@/lib/concepts";
import "./concept-comparison.css";

export function ConceptComparison({ table }: { table?: ComparisonTable }) {
  if (!table) return null;

  return (
    <div className="concept-comparison" role="region" aria-label="비교표" tabIndex={0}>
      <table style={{ minWidth: `${table.columns.length * 5}rem` }}>
        <caption>
          <span>{table.caption}<small>가려진 열은 좌우로 스크롤하세요.</small></span>
        </caption>
        <thead>
          <tr>
            {table.columns.map((column, index) => <th key={index} scope="col">{column}</th>)}
          </tr>
        </thead>
        <tbody>
          {table.rows.map(([label, ...cells], index) => (
            <tr key={index}>
              <th scope="row">{label}</th>
              {cells.map((cell, cellIndex) => <td key={cellIndex}>{cell}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
