import React from 'react';

function Swiss() {
  return (
    <svg viewBox="0 0 150 152" aria-hidden="true">
      {Array.from({ length: 8 }, (_, i) => (
        <g key={i} transform={`translate(${i * 7} ${i * 9})`}>
          <path d="M1 1h88v76H1Z" fill={i % 2 ? '#fff' : '#1642ed'} />
          <circle cx="45" cy="39" r="29" fill={i === 7 ? '#ff5322' : i % 2 ? '#1642ed' : 'white'} />
        </g>
      ))}
    </svg>
  );
}

function Orbit() {
  return (
    <svg viewBox="0 0 260 190" aria-hidden="true">
      <defs>
        <radialGradient id="at-light">
          <stop stopColor="#4565ec" stopOpacity=".66" />
          <stop offset="1" stopColor="#324ed4" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="at-moon" cx="80%" cy="12%" r="78%">
          <stop stopColor="#eefaff" />
          <stop offset=".28" stopColor="#93b7ff" />
          <stop offset=".68" stopColor="#375dd6" />
          <stop offset="1" stopColor="#121d45" />
        </radialGradient>
      </defs>
      <circle cx="150" cy="96" r="94" fill="url(#at-light)" />
      {Array.from({ length: 60 }, (_, i) => (
        <circle
          key={i}
          cx={(i * 81) % 253}
          cy={(i * i * 7) % 179}
          r={i % 6 === 1 ? 1 : 0.55}
          fill="#b6d5ff"
          opacity={0.3 + (i % 6) * 0.1}
        />
      ))}
      <g transform="translate(145 95) rotate(-27)">
        <g fill="none" stroke="#9bbbff" strokeWidth=".7">
          <ellipse rx="113" ry="29" />
          <ellipse rx="92" ry="22" />
          <ellipse rx="75" ry="17" />
        </g>
        <circle r="52" fill="url(#at-moon)" />
        <g stroke="#bdd5ff" fill="none" strokeWidth=".9">
          <path d="M-113 0a113 29 0 0 0 226 0M-92 0a92 22 0 0 0 184 0M-75 0a75 17 0 0 0 150 0" />
        </g>
        <circle cx="-77" cy="21" r="4.5" fill="#f7d088" />
        <circle cx="73" cy="-20" r="2" fill="white" />
      </g>
      <path d="M83 22v15m-7-8h14m104 102v9m-4-4h8" stroke="#d6efff" />
    </svg>
  );
}

function Highlands() {
  return (
    <svg viewBox="0 0 460 190" aria-hidden="true" preserveAspectRatio="none">
      <defs>
        <pattern
          id="at-shadow"
          width="3"
          height="3"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(30)"
        >
          <path d="M0 0V3" stroke="#fff" strokeOpacity=".4" strokeWidth=".8" />
        </pattern>
      </defs>
      <path fill="#486e97" d="M-520 190v-13l230-6 80-13 47 6 76 2 48-12 39-23v59Z" />
      <path fill="#294c78" d="M-520 190v-9l350-8 74-4 71-17 25-15v53Z" />
      <path fill="#162f52" d="M-520 190v-5l415-6 47-9 58-14v34Z" />
      <circle cx="341" cy="68" r="33" fill="#ea8254" />
      <path
        d="M260 30q6-2 11 4 2-6 9-7m-45 25q5-1 8 2 1-4 6-5"
        fill="none"
        stroke="#294877"
        strokeWidth="1.5"
      />
      <path
        fill="#c4d5e1"
        d="m0 148 44-10 32 7 29-13 28 1 24-20 42 13 53-40 12 3 34-28 11 8 17-18 33 35 16 3 54-32 31 14v119H0Z"
      />
      <path
        fill="#7899b9"
        d="m53 161 98-28 47-7 53-24 18-18 20 10 9-33 11 8 17-18 40 44 23 10 42-29 29 2v112H0Z"
      />
      <path fill="#f6f1df" d="m263 91 35-30 11 8 17-18-4 23-12 10 1-10-11 3-11 17 4-15Z" />
      <path fill="#486e97" d="m0 131 57 15 28-12 61 21 86-33 24-2 37-19 57 22 67-41 43-15v123H0Z" />
      <path fill="url(#at-shadow)" d="m0 131 57 15 28-12 61 21 86-33 24-2 37-19 57 22 67-41 43-15v123H0Z" />
      <path fill="#ecdfbb" d="M0 152h460v38H0Z" />
      <path fill="#294c78" d="m0 137 65 8 70 17 69 5-82 23H0ZM460 100l-68 28-41 16-73 8 38 9-82 29h226Z" />
      <path fill="#162f52" d="M0 156q54 8 104 34H0Zm460-18q-27-3-75 28l-98 24h173Z" />
      {[0, 20, 48, 81, 310, 335, 351, 372, 392, 408, 428, 446, 458].map((x, i) => (
        <path
          key={x}
          fill="#162f52"
          transform={`translate(${x} ${x < 100 ? 166 + x / 4 : 189 - (x - 300) / 4}) scale(${0.45 + (i % 5) * 0.18})`}
          d="M0-43 -8-22 -4-24 -11-9 -6-11 -15 6H15L6-11 11-9 4-24 8-22Z"
        />
      ))}
    </svg>
  );
}

function Coast() {
  return (
    <svg viewBox="0 0 170 78" shapeRendering="crispEdges" preserveAspectRatio="none" aria-hidden="true">
      <path fill="#fffce4" d="M81 29h4v-3h5v-3h8v2h4v4h6v2H81ZM137 16h8v-4h4V9h9v2h3v4h9v4h-33Z" />
      <path fill="#446eec" d="M0 54h170v24H0Z" />
      <path fill="#2b51cb" d="M0 64h170v14H0z" />
      {Array.from({ length: 38 }, (_, i) => (
        <rect
          key={i}
          x={(i * 27) % 163}
          y={55 + ((i * 13) % 22)}
          width={2 + (i % 8)}
          height="1"
          fill={i % 2 ? '#a8f1ff' : '#679dfa'}
        />
      ))}
      <path fill="#283e76" d="M79 78v-4h6v-6h12v-5h8v-8h5v-6h8v-3h23v-4h29v36Z" />
      <path
        fill="#5777ac"
        d="M104 69v-4h5v-7h4v-6h7v4h-3v4h-4v6h-4v3Zm22-16h4v6h-4v7h-4v-9h4zm17 4h8v6h-5v8h-7v-8h4Z"
      />
      <path
        fill="#288173"
        d="M92 65v-5h10v-7h7v-6h8v-4h23v-5h10v4h6v-7h14v17h-22v-2h-17v3h-13v-2h-6v7h-6v4h-9v3Z"
      />
      <path fill="#a2cb53" d="M92 61h10v-7h7v-6h8v-4h23v-5h12v4h12v-4h6v6h-25v3h-28v3h-6v5h-6v6H92Z" />
      <path
        fill="#192d67"
        d="M120 45V34h2V22h-2v-3h2v-6h-1v-2h2V9h2V7h2V4h2v3h2v2h2v2h2v2h-1v6h2v3h-2v12h2v11Z"
      />
      <path fill="#fff8de" d="M122 44v-9h2V22h8v13h2v9Z" />
      <path fill="#f56343" d="M123 11h2V9h6v2h2v1h-10zm1 16h8v6h-8Z" />
      <path fill="#ffcc42" d="M124 14h8v5h-8Z" />
      <path fill="#224487" d="M126 44v-6h4v6Zm0-21h2v3h-2Z" />
      <path fill="#183761" d="M151 42V32h-2v-5h3v-4h5v3h3v8h-5v8Zm14-3V29h-2v-7h4v-5h3v22Z" />
      <path stroke="#21427f" fill="none" d="M93 10h2v1h2V9h2m-14 7h2v1h1v-2h2" />
    </svg>
  );
}

function Layers() {
  return (
    <svg viewBox="0 0 185 156" aria-hidden="true">
      <defs>
        <linearGradient id="at-gel" x2=".9" y2=".55">
          <stop stopColor="#133ad8" />
          <stop offset=".32" stopColor="#81b5fc" />
          <stop offset=".56" stopColor="#2850e6" />
          <stop offset="1" stopColor="#1025a0" />
        </linearGradient>
        <linearGradient id="at-glass" x1=".12" y1="0" x2=".65" y2="1">
          <stop stopColor="#ecfbff" />
          <stop offset=".36" stopColor="#a3dfff" />
          <stop offset="1" stopColor="#4567ef" />
        </linearGradient>
      </defs>
      {[52, 26, 0].map((y) => (
        <g key={y} transform={`translate(10 ${y})`}>
          <path d="m14 38 63-29 73 27v10q0 5-7 9L92 80q-10 6-22 0L21 55q-7-3-7-8Z" fill="url(#at-gel)" />
          <path
            d="M21 30 72 6q9-5 20 0l51 24q14 7 0 14L92 70q-10 5-22 0L21 44q-14-7 0-14Z"
            fill="url(#at-glass)"
            stroke="#e0f2ff"
            strokeWidth="1.3"
          />
        </g>
      ))}
      <path fill="white" opacity=".92" d="m69 36 26-13 25 12-25 14z" />
    </svg>
  );
}

export const artwork = { swiss: Swiss, night: Orbit, mountain: Highlands, pixel: Coast, glass: Layers };
