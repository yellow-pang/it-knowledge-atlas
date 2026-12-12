import React from 'react';

// A small drafting-plate illustration. The planes share the same isometric projection.
function Sheet({ x, y, ink, children }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M-71 0 0 35 71 0V7L0 42-71 7Z" fill={ink ? '#183997' : '#bdd1ff'} />
      <path d="M0 35 71 0V7L0 42Z" fill={ink ? '#0e276e' : '#7a9ff4'} />
      <path d="M-71 0 0-35 71 0 0 35Z" fill={ink ? '#325de3' : '#f8fbff'} />
      {children}
    </g>
  );
}

export function AtlasPlate() {
  return (
    <svg
      className="atlas-plate"
      viewBox="0 0 450 206"
      fill="none"
      aria-hidden="true"
      stroke="#234fbd"
      strokeWidth="1"
      strokeLinejoin="round"
    >
      <defs>
        <pattern id="draft" width="48" height="24" patternUnits="userSpaceOnUse">
          <path d="M0 0 48 24M0 24 48 0" strokeWidth=".6" stroke="#c5d3ef" />
        </pattern>
        <pattern id="hatch" width="3" height="8" patternUnits="userSpaceOnUse">
          <path d="M1 0V8" stroke="#5178d8" strokeWidth=".85" />
        </pattern>
        <radialGradient id="vignette">
          <stop offset=".43" stopColor="white" />
          <stop offset="1" stopColor="white" stopOpacity="0" />
        </radialGradient>
        <mask id="fade">
          <rect width="450" height="206" fill="url(#vignette)" stroke="none" />
        </mask>
      </defs>
      <rect width="450" height="206" fill="url(#draft)" mask="url(#fade)" stroke="none" />
      <g stroke="#7796d9" strokeDasharray="3 4">
        <path d="m39 116 206-103 150 75M84 170 351 36M107 52l277 139M173 188l238-119M177 31v99m142-99v100M248 4v193" />
      </g>
      <path d="m113 88 87 43-81 40" strokeWidth="1.6" />
      <path d="m83 76 109 54M311 96l40-20 41 20-74 37 46 23" strokeWidth="1.5" />
      <path d="m166 150 78-39 96 48-78 39Z" fill="#dae4fc" stroke="none" />
      <Sheet x={248} y={134} ink>
        <path d="m-50 0 50-25L50 0 0 25Z" stroke="#abc6fd" strokeDasharray="2 3" />
      </Sheet>
      <Sheet x={248} y={105}>
        <path d="m-54 0 54-27 54 27L0 27Z" fill="url(#draft)" />
      </Sheet>
      <Sheet x={248} y={77} ink>
        <path d="M-58 0 0-29 58 0 0 29Z" stroke="#aecbff" />
      </Sheet>
      {[50, 36, 22].map((y) => (
        <g key={y} transform={`translate(248 ${y})`}>
          <path d="M-39 0a39 15 0 0 0 78 0v14a39 15 0 0 1-78 0Z" fill="#f7faff" />
          <path d="M0 15Q27 15 39 0V14Q39 29 0 29Z" fill="url(#hatch)" stroke="none" />
          <ellipse rx="39" ry="15" fill="#f9fbff" />
          <circle cx="-24" cy="18" r="1.5" fill="#1d50dd" stroke="none" />
        </g>
      ))}
      <ellipse cx="248" cy="22" rx="29" ry="10" stroke="#89a7ec" />
      <g transform="translate(101 71) scale(.5)">
        <Sheet x={0} y={10} />
        <Sheet x={0} y={0} ink />
        <path d="m-31-1 15 8 35-18m-20 26 32-16" stroke="white" strokeWidth="3" />
      </g>
      <g transform="translate(374 140) scale(.5)">
        <Sheet x={0} y={12} />
        <Sheet x={0} y={0} />
        <path d="m-33-2 36 18 30-15" strokeWidth="3" />
      </g>
      {[
        [160, 111],
        [328, 128],
        [355, 78],
      ].map(([x, y]) => (
        <g key={x} transform={`translate(${x} ${y})`} stroke="#99401a">
          <path d="M-7 0 0 3.5 7 0V7L0 10.5-7 7Z" fill="#e47735" />
          <path d="M-7 0 0-3.5 7 0 0 3.5Z" fill="#ffc07a" />
        </g>
      ))}
      {[
        [119, 171],
        [392, 96],
        [84, 76],
      ].map(([x, y]) => (
        <ellipse key={x} cx={x} cy={y} rx="5" ry="2.6" fill="#fff" />
      ))}
      <path d="M61 130h10m-5-5v10m317-91h10m-5-5v10m-277 6h9m-4.5-4.5v9m202 126h9m-4.5-4.5v9" />
    </svg>
  );
}

export function AtlasMark() {
  return (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="#214dd1" aria-hidden="true">
      <path d="M1 28 13 4h5L6 28ZM10 28 20 8l11 20h-6l-5-10-5 10Z" />
    </svg>
  );
}
