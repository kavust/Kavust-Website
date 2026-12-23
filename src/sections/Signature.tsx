import type { RefObject } from 'react';

// Each stroke follows the selected mark in pen order. Times are in milliseconds.
const strokes = [
  { start: 0, duration: 255, width: 6, d: 'M235 613 C272 482 393 251 453 163' },
  { start: 248, duration: 225, width: 5, d: 'M453 163 C424 250 366 471 376 491 Q378 496 412 464' },
  { start: 468, duration: 115, width: 8, d: 'M412 464 Q411 486 398 525 Q438 430 463 389' },
  { start: 578, duration: 220, width: 5, d: 'M463 389 Q369 575 345 715 Q431 449 511 350' },
  { start: 793, duration: 200, width: 5, d: 'M511 350 C471 437 404 578 392 654 Q451 486 535 381' },
  { start: 988, duration: 145, width: 6, d: 'M535 381 Q479 493 461 556 Q522 407 553 378' },
  { start: 1128, duration: 105, width: 5, d: 'M553 378 Q543 444 523 509' },
  { start: 1228, duration: 80, width: 9, d: 'M523 509 L588 411' },
  { start: 1304, duration: 130, width: 5, d: 'M588 411 C673 344 751 273 816 238' },
  { start: 1490, duration: 175, width: 6, d: 'M217 679 C298 596 517 451 628 442' },
  { start: 1660, duration: 190, width: 8, d: 'M628 442 Q636 440 615 487 L693 417 Q671 472 676 471 Q721 424 720 435 C714 469 745 437 753 431 Q750 463 800 454' },
  { start: 1845, duration: 235, width: 6, d: 'M800 454 C966 421 1137 403 1266 382 S1576 343 1599 350' },
  { start: 2076, duration: 85, width: 4, d: 'M1599 350 Q1568 363 1518 376' },
];

export default function Signature({ signatureRef }: { signatureRef: RefObject<SVGSVGElement | null> }) {
  return (
    <svg ref={signatureRef} className="film-signature" viewBox="185 133 1445 615" aria-hidden="true">
      <defs>
        <linearGradient id="signature-gold" gradientUnits="userSpaceOnUse" x1="220" y1="600" x2="1599" y2="350">
          <stop stopColor="#dcaa50" />
          <stop offset=".26" stopColor="#ffdf91" />
          <stop offset=".54" stopColor="#ebbd65" />
          <stop offset="1" stopColor="#ffe2a0" />
        </linearGradient>
      </defs>
      <g fill="none" stroke="url(#signature-gold)" strokeLinecap="round" strokeLinejoin="round">
        {strokes.map(({ start, duration, width, d }) => (
          <path key={start} d={d} pathLength="1" strokeWidth={width}
            style={{ animationDelay: start + 'ms', animationDuration: duration + 'ms' }} />
        ))}
      </g>
    </svg>
  );
}
