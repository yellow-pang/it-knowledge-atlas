import React from 'react';

export function Terrain() {
  return (
    <svg viewBox="0 0 360 110" preserveAspectRatio="none" aria-hidden="true" className="terrain">
      <circle cx="277" cy="48" r="31" fill="#ffb76e" />
      <path
        fill="#49766b"
        d="M0 92 46 76 72 78 132 55 174 69 211 44 225 45 254 29 284 53 304 50 331 67 360 54V110H0Z"
      />
      <path
        fill="#8cb09b"
        d="M0 75 28 62 63 79 109 68 137 78 181 62 212 71 229 66 252 79 300 48 339 72 360 68V110H0Z"
      />
      <path fill="#bcd3ae" d="M0 66Q32 66 90 92Q129 66 174 81T264 82L360 54V110H0Z" />
      <path fill="#224e42" d="M0 65Q66 95 136 90T239 100Q305 65 360 68V110H0Z" />
      <path fill="#133d34" d="M0 80Q38 71 108 96T234 105L360 79V110H0Z" />
      <path fill="#f3da9a" d="M230 78q-53 6-20 12t-14 20h-43q75-10 46-17t31-15" />
      <path
        stroke="#fcf0c9"
        fill="none"
        strokeWidth="1.2"
        d="M213 19q5-1 8 3 2-5 8-6m-36 16q4-1 6 2 1-3 5-4"
      />
    </svg>
  );
}

export function Books() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 114 95"
      className="books"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinejoin="round"
    >
      <path d="m9 62 59-16 38 16-58 20Z" fill="#c1ccfe" />
      <path d="M9 62v10l39 17v-7Z" fill="#8098f7" />
      <path d="M48 82v7l58-18v-9Z" fill="#fff" />
      <path d="m16 45 54-16 31 14-55 19Z" fill="#4365d4" />
      <path d="M16 45v11l30 14v-8Z" fill="#3150b4" />
      <path d="M46 62v8l55-18v-9Z" fill="white" />
      <path d="M9 26 62 9l36 15-53 18Z" fill="#f6cc61" />
      <path d="M9 26v12l36 15V42Z" fill="#e6a844" />
      <path d="M45 42v11l53-18V24Z" fill="white" />
      <path d="m28 29 14 6 35-12-14-6Z" fill="#fff" />
      <path d="m61 41 9-3v17l-5-2-4 6Z" fill="#ec765b" />
    </svg>
  );
}
