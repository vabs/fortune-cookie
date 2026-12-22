import React from 'react';

// The break runs from the top of the shell down to the pinch.
const BREAK = '204 -20 212 28 190 52 214 82 188 108 210 134 200 180';
// The left face runs a hair under the right one so no seam shows at rest.
const BREAK_LEFT =
  '-40 -20 206 -20 214 28 192 52 216 82 190 108 212 134 202 180 202 300 -40 300';
const BREAK_RIGHT = `440 -20 ${BREAK} 200 300 440 300`;

const SHELL =
  'M18 212C8 106 90 12 206 12s190 94 176 200c-5 32-38 38-56 12-26-36-68-60-116-64q-10-1-20 0c-48 4-92 28-118 64-18 26-49 20-54-12z';
const FRONT =
  'M18 212C12 118 82 38 178 36c96-2 176 66 204 176 -5 32-38 38-56 12-26-36-68-60-116-64q-10-1-20 0c-48 4-92 28-118 64-18 26-49 20-54-12z';
const POCKET = 'M150 34C236 4 344 62 378 186 336 88 250 34 150 34z';

const Face = () => (
  <>
    <path className="ink-over" d={SHELL} />
    <path className="ink-key" d={POCKET} />
    <path className="tab ink-paper" d="M280 74C290 50 304 28 322 6l38 27c-17 18-31 40-42 66z" />
    <path className="ink-shell" d={FRONT} />
    <g className="plate plate-over">
      <path className="ink-over" d="M200 160c-4-26 2-48 18-66 0 26 8 48 26 71q-22-5-44-5z" />
      <path
        className="ink-over"
        d="M210 160c48 4 90 28 116 64 18 26 51 20 56-12C366 226 350 222 334 202 304 166 262 148 210 160z"
      />
    </g>
    <path
      className="ink-paper plate plate-paper"
      d="M52 176c6-52 38-90 84-106-32 26-52 60-60 102-3 16-26 20-24 4z"
    />
  </>
);

// Four stacked groups: the broken edges sit under both faces, so an intact
// cookie shows no trace of the break.
const Cookie = ({ id }) => (
  <svg className="cookie" viewBox="0 0 400 250" aria-hidden="true" focusable="false">
    <defs>
      <clipPath id={`${id}-l`}>
        <polygon points={BREAK_LEFT} />
      </clipPath>
      <clipPath id={`${id}-r`}>
        <polygon points={BREAK_RIGHT} />
      </clipPath>
      <clipPath id={`${id}-shell`}>
        <path d={SHELL} />
      </clipPath>
    </defs>
    {['l', 'r'].map((side) => (
      <g key={`edge-${side}`} className={`half half-${side}`}>
        <g clipPath={`url(#${id}-shell)`}>
          <polygon
            className="ink-over"
            points={side === 'l' ? BREAK_LEFT : BREAK_RIGHT}
            transform={`translate(${side === 'l' ? 9 : -9} 0)`}
          />
        </g>
      </g>
    ))}
    {['l', 'r'].map((side) => (
      <g key={side} className={`half half-${side}`}>
        <g clipPath={`url(#${id}-${side})`}>
          <Face />
        </g>
      </g>
    ))}
    {/* Stays put while the halves strain under the pointer, so hover never flickers. */}
    <path className="hit" d={SHELL} />
  </svg>
);

export default Cookie;
