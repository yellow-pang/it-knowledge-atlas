// 천문도는 한 분야의 추천 순서를 나타낸다. 선행 관계는 별도로 표시한다.
export const stepLabel = (position: number) => String(position).padStart(2, "0");
export function Armillary() {
  return (
    <svg
      width="34"
      height="34"
      viewBox="0 0 36 36"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
      aria-hidden="true"
    >
      <g transform="rotate(-27 18 18)">
        <circle cx="18" cy="18" r="13.5" />
        <ellipse cx="18" cy="18" rx="6" ry="13.5" />
        <ellipse cx="18" cy="18" rx="17.5" ry="4.5" />
        <path d="M18 1v34" />
      </g>
    </svg>
  );
}

const coordinates = [[111, 162], [192, 84], [286, 147], [392, 194], [532, 142]];

export function Sky({ position, count }: { position: number; count: number }) {
  // 별 번호가 겹치지 않게 선택 단계를 포함하는 다섯 개씩 표시한다.
  const start = Math.floor((position - 1) / coordinates.length) * coordinates.length;
  const stars = coordinates.slice(0, count - start);
  return (
    <svg className="sky" aria-hidden="true" viewBox="0 0 620 242">
      <polyline points={stars.join(" ")} fill="none" stroke="#e6c791" strokeWidth="1.4" />
      {stars.map(([x, y], i) => {
        const step = start + i + 1;
        const active = position === step;
        return <g key={step} transform={`translate(${x} ${y})`} fill="#ffe0a2">
          {active ? <>
            <circle r="17" fill="#0c1828" stroke="#efcb89" />
            <path d="M-25 0-4-4 0-25 4-4 25 0 4 4 0 25-4 4Z" />
          </> : <circle r="5" stroke="#132034" strokeWidth="2" />}
          <text y={i === 1 ? -32 : active ? 39 : 28} fontSize="18" fontFamily="Georgia,serif" textAnchor="middle">
            {stepLabel(step)}
          </text>
        </g>;
      })}
    </svg>
  );
}
