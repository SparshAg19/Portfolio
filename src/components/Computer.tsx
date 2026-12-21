export default function Computer() {
  return (
    <svg viewBox="0 0 570 506" aria-hidden="true">
      <defs>
        <pattern id="dots" width="4" height="4" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="1" r=".86" fill="#1a382d" />
        </pattern>
        <pattern id="lines" width="3" height="5" patternUnits="userSpaceOnUse">
          <path d="M0 0H3" stroke="#d9ff9d" opacity=".22" />
        </pattern>
        <path id="shine" d="M0 -42Q4 -4 32 0Q4 4 0 42Q-4 4 -32 0Q-4 -4 0 -42Z" />
      </defs>
      <ellipse cx="286" cy="391" rx="230" ry="41" fill="url(#dots)" />
      <circle cx="284" cy="219" r="201" fill="var(--accent)" />
      <circle cx="284" cy="219" r="201" fill="url(#dots)" opacity=".23" />
      <g stroke="var(--fg)" strokeWidth="2.4" fill="var(--bg)">
        <g transform="translate(85 89) rotate(-12)">
          <use href="#shine" className="spark" />
        </g>
        <g transform="translate(49 140) scale(.46)">
          <use href="#shine" />
        </g>
        <g transform="translate(486 255) rotate(9) scale(.78)">
          <use href="#shine" className="spark" />
        </g>
      </g>
      <g stroke="#152e26" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M368 321C558 343 552 405 481 395S433 350 470 353Q500 358 451 413" fill="none" stroke="var(--fg)" />
        <path d="M197 320C47 315 37 385 99 403" fill="none" stroke="var(--fg)" />
        <g transform="rotate(-6 280 226)">
          <path d="M161 327L370 326L425 309V353L356 382H161Z" fill="#938e75" />
          <path d="M132 84L210 58Q217 56 230 58L434 78Q447 79 447 94L441 331Q440 343 428 347L357 369L130 358Z" fill="#f8efd3" />
          <path d="M358 96L440 83Q448 83 447 101L441 331Q440 343 428 347L350 369Z" fill="#a69f87" />
          <path d="M358 96L440 83L438 342L350 369Z" fill="url(#dots)" stroke="none" opacity=".55" />
          <path d="M136 84L349 94Q367 95 367 113L361 351Q361 371 345 370L133 359Q118 358 118 342L119 101Q119 84 136 84Z" fill="#eee5c9" />
          <path d="M125 339L126 105Q126 92 140 92L346 102" fill="none" stroke="#fffbea" strokeWidth="6" />
          <path d="M145 128Q146 112 166 112L324 120Q343 121 342 142L339 245Q339 268 318 268L159 260Q141 259 142 239Z" fill="#a7a38c" strokeWidth="3" />
          <path d="M151 145Q152 124 171 124L318 130Q334 132 333 148L330 240Q329 258 310 257L170 250Q149 249 149 228Z" fill="#122d26" strokeWidth="3" />
          <path d="M151 145Q152 124 171 124L318 130Q334 132 333 148L330 240Q329 258 310 257L170 250Q149 249 149 228Z" fill="url(#lines)" stroke="none" />
          <path d="M160 174L161 147Q162 135 177 135L208 136" stroke="#476356" fill="none" strokeWidth="4" />
          <g transform="translate(239 191) rotate(3)" fill="#c3fe79" stroke="none">
            <g className="eye">
              <rect x="-33" y="-28" width="12" height="24" />
              <rect x="21" y="-28" width="12" height="24" />
            </g>
            <path d="M-42 4H-30V15H-18V22H18V15H30V4H42V18H32V27H20V33H-20V27H-32V18H-42Z" />
          </g>
          <path d="M243 301L333 305" strokeWidth="9" />
          <path d="M241 310L332 314" stroke="#fff9df" strokeWidth="3" />
          <circle cx="325" cy="328" r="4" fill="#f85c2d" strokeWidth="2" />
          <rect x="145" y="296" width="34" height="35" rx="4" fill="#fff7da" strokeWidth="2" />
          <path d="M151 322L161 301L173 323Z" fill="#fb5e30" strokeWidth="2" />
          <path d="M377 126l-1 34M374 301l-1 31" strokeWidth="2.8" />
          <path d="M382.5 124.8l-1 34M379.5 299.6l-1 31" strokeWidth="2.8" />
          <path d="M388 123.6l-1 34M385 298.2l-1 31" strokeWidth="2.8" />
          <path d="M393.5 122.4l-1 34M390.5 296.8l-1 31" strokeWidth="2.8" />
          <path d="M399 121.2l-1 34M396 295.4l-1 31" strokeWidth="2.8" />
          <path d="M404.5 120l-1 34M401.5 294l-1 31" strokeWidth="2.8" />
          <path d="M410 118.8l-1 34M407 292.6l-1 31" strokeWidth="2.8" />
          <path d="M415.5 117.6l-1 34M412.5 291.2l-1 31" strokeWidth="2.8" />
          <path d="M421 116.4l-1 34M418 289.8l-1 31" strokeWidth="2.8" />
          <path d="M426.5 115.2l-1 34M423.5 288.4l-1 31" strokeWidth="2.8" />
          <path d="M432 114l-1 34M429 287l-1 31" strokeWidth="2.8" />
        </g>
        <g transform="translate(111 377) matrix(1.18 .07 -.82 1 0 0)">
          <path d="M-11 0L233 0L233 69L-10 69L-17 59Z" fill="#99987f" strokeWidth="3" />
          <rect x="-14" y="-9" width="248" height="72" rx="6" fill="#eee4c9" strokeWidth="3" />
          {Array.from({ length: 56 }, (_, key) => {
            const col = key % 14, row = Math.floor(key / 14);
            if (row === 3 && col > 2 && col < 10) return null;
            return <rect key={key} x={col * 16} y={row * 14} width={row === 3 && col === 2 ? 126 : 14}
              height="11" rx="2" fill={key === 41 ? "#ec552a" : "#f7eed4"} stroke="#152d24" strokeWidth="1.5" />;
          })}
        </g>
        <path d="M423 393Q445 379 465 390Q477 398 466 420L444 448Q434 457 409 446Q384 435 400 419Z" fill="#ece4ca" strokeWidth="4" />
        <path d="M405 414L454 427M447 386L430 420" strokeWidth="3" />
      </g>
      <g transform="translate(451 64) rotate(13)" fill="var(--fg)" stroke="var(--bg)" strokeWidth="2">
        <path d="M0 -41L8 -17L29 -29L17 -8L41 0L17 8L29 29L8 17L0 41L-8 17L-29 29L-17 8L-41 0L-17 -8L-29 -29L-8 -17Z" />
      </g>
    </svg>
  );
}
