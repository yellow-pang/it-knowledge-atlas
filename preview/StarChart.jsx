import React from 'react';

// Five positions follow the chapter's suggested order, not astronomical coordinates.
const stars = [
  [221, 167],
  [260, 100],
  [321, 164],
  [453, 193],
  [563, 139],
];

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

// Use a repeatable sky so the stars stay put when the reader selects another chapter step.
const sky = Array.from({ length: 235 }, (_, i) => (
  <circle
    key={i}
    cx={(i * 397.93) % 618}
    cy={(i * i * 7.13 + i * 0.57) % 242}
    r={i % 11 === 0 ? 1.12 : 0.62}
    opacity={0.23 + (i % 6) * 0.1}
  />
));

function Moon() {
  return (
    <g transform="translate(420 92) rotate(23)">
      <defs>
        <clipPath id="lunar-disc">
          <circle r="66" />
        </clipPath>
        <pattern
          id="engraving"
          width="2"
          height="2"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(12)"
        >
          <path d="M0 1H2" stroke="#20334c" strokeWidth=".63" />
        </pattern>
      </defs>
      <circle r="66" fill="#ecd6a6" />
      <g clipPath="url(#lunar-disc)">
        <g fill="#b3a485">
          <path d="M-67-15q12-11 18-6l5-10 10-3c11-27 20-6 28-9l-6 6 3 7-11 14-9-5-6 5 4 7-7 7-9-6-11 4ZM-45 11q5-7 8 1t12 4l7 15-3 9-11-3-6-9-14-6Z" />
          <path d="M2-18q4-9 16-8l5 7 6-2 3 14-9 8-7-1-7 16-9-6-1-9-8-6ZM-5-30l-4-12 8-6q16-2 8 12ZM36-29q3-12 12-4l-2 12-9 1ZM-11 20q4-5 8 0l5 13-6 8-10-1Z" />
        </g>
        {Array.from({ length: 140 }, (_, i) => (
          <circle
            key={i}
            cx={((i * 31.48) % 132) - 66}
            cy={((i * i * 0.91) % 132) - 66}
            r={i % 9 === 0 ? 3.4 : 0.45 + (i % 5) * 0.32}
            fill="#9d8e73"
            stroke="#fff1cb"
            strokeWidth=".6"
          />
        ))}
        <circle r="66" fill="url(#engraving)" opacity=".22" />
        <path d="M0-66A7 66 0 0 0 0 66A66 66 0 0 0 0-66" fill="url(#engraving)" />
        <path d="M0-66A14 66 0 0 1 0 66A66 66 0 0 0 0-66" fill="#132439" opacity=".92" />
        <path d="M0-66A28 66 0 0 1 0 66A66 66 0 0 0 0-66" fill="url(#engraving)" />
      </g>
      <circle r="66" fill="none" stroke="#edd7ae" strokeWidth=".75" />
    </g>
  );
}

export function StarChart({ position }) {
  return (
    <svg className="star-chart" aria-hidden="true" viewBox="0 0 620 242">
      <g fill="#e1e6ed">{sky}</g>
      <g fill="none" stroke="#91a6c0" strokeWidth=".6" opacity=".57">
        {[87, 108, 165, 230, 306].map((radius) => (
          <circle key={radius} cx="420" cy="92" r={radius} />
        ))}
        <circle cx="420" cy="92" r="103" strokeDasharray=".63 4" strokeWidth="5" />
        <path d="M40 242 620 13M196 0l401 242M391 0l75 242M185 0Q292 191 620 195" strokeDasharray="3 4" />
        <path d="M44 0Q183 250 620 238M104 232Q398 6 620 96" />
      </g>
      <Moon />
      <g fill="none" stroke="#e2c48d" strokeWidth="1.25">
        <polyline points={stars.map((point) => point.join(',')).join(' ')} />
        {stars.map(([x, y], i) => (
          <g key={i} transform={`translate(${x} ${y})`}>
            {position === i + 1 ? (
              <>
                <circle r="14" fill="#0b1726" strokeWidth=".9" />
                <path d="M-22 0-4-3 0-22 4-3 22 0 4 3 0 22-4 3Z" fill="#ffe7ac" stroke="none" />
              </>
            ) : (
              <circle r="4.4" fill="#e8d6b4" stroke="#132034" strokeWidth="1.7" />
            )}
            <text
              x={i === 1 ? -8 : 0}
              y={i === 1 ? -31 : position === i + 1 ? 34 : 24}
              textAnchor="middle"
              fill={position === i + 1 ? '#ffe0a0' : '#d2dae5'}
              fontSize="14"
              fontFamily="Georgia,serif"
              stroke="none"
            >
              {String(i + 1).padStart(2, '0')}
            </text>
          </g>
        ))}
      </g>
    </svg>
  );
}
