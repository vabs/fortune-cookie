import React, { useLayoutEffect, useRef, useState } from 'react';
import Cookie from './Cookie';
import fortunes from './fortunes';
import './App.css';

// x and y are how far each crumb is thrown, as a share of the cookie's width.
const CRUMBS = [
  [-30, -16, 1.3], [-21, -25, 0.8], [-13, -15, 1], [-7, -29, 0.7],
  [3, -21, 1.2], [9, -31, 0.8], [16, -17, 1], [24, -24, 0.7],
  [31, -13, 1.2], [-17, -6, 0.7], [13, -7, 0.8], [-3, -11, 0.9],
];

// How long until the new slip is fully open. Presses before then are ignored, so
// a double-click never throws away a fortune nobody saw. Each matches the end of
// the slip's animation in App.css: --snap + 140ms + 520ms, or 240ms when reduced.
const FIRST_BREAK_MS = 770;
const NEXT_BREAK_MS = 1100;
const REDUCED_MOTION_MS = 240;

const breakDuration = (isFirst) => {
  const reduced =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced) return REDUCED_MOTION_MS;
  return isFirst ? FIRST_BREAK_MS : NEXT_BREAK_MS;
};

const pickFortune = (previous) => {
  const others = fortunes.filter((fortune) => fortune !== previous);
  return others[Math.floor(Math.random() * others.length)];
};

const Slip = ({ children }) => (
  <span className="slip">
    <span className="slip-text">{children}</span>
  </span>
);

const App = () => {
  const [{ round, fortune, previous }, setState] = useState({
    round: 0,
    fortune: null,
    previous: null,
  });

  const readableAt = useRef(0);

  const stageRef = useRef(null);
  const leavingRef = useRef(null);
  const fortuneRef = useRef(null);
  const pressedAt = useRef(0);
  useLayoutEffect(() => {
    // On screens too small to show everything, bring the new fortune into view.
    // One taller than the screen is read from its first line.
    const slip = fortuneRef.current;
    if (round && slip.scrollIntoView) {
      const block = slip.offsetHeight > window.innerHeight ? 'start' : 'nearest';
      slip.scrollIntoView({ block });
    }

    // The new fortune can move or scroll the page. Hold the outgoing cookie where
    // it was on screen when pressed, so it falls from there instead of jumping.
    if (leavingRef.current) {
      const stage = stageRef.current;
      const { top, height } = stage.getBoundingClientRect();
      leavingRef.current.style.top = `${pressedAt.current - top}px`;
      // The next cookie drops from just above the screen, wherever it will land.
      stage.style.setProperty('--drop', `${-Math.max(0, top + height * 1.1)}px`);
    }
  }, [round]);

  const breakCookie = () => {
    const now = Date.now();
    if (now < readableAt.current) return;
    readableAt.current = now + breakDuration(round === 0);
    pressedAt.current = stageRef.current.getBoundingClientRect().top;

    setState((state) => ({
      round: state.round + 1,
      fortune: pickFortune(state.fortune),
      previous: state.fortune,
    }));
  };

  // Holding Enter repeats clicks, which would swap fortunes before they are read.
  const ignoreHeldEnter = (event) => {
    if (event.key === 'Enter' && event.repeat) event.preventDefault();
  };

  return (
    <main className={`label ${round > 1 ? 'is-again' : ''}`}>
      <div className="top">
        <h1 className="title">Fortune Cookie Generator</h1>
        <p className="fortune" role="status" ref={fortuneRef}>
          {fortune && <Slip key={round}>{fortune}</Slip>}
        </p>
      </div>

      <div className="stage" ref={stageRef}>
        {previous && (
          <div className="leaving" key={`leaving-${round}`} ref={leavingRef} aria-hidden="true">
            <Cookie id="old" />
            <Slip>{previous}</Slip>
          </div>
        )}

        {/* The button below is the accessible control; this is a larger target for pointers.
            The first break keeps the resting cookie's element, so it starts from its hover pose. */}
        <div
          className={round ? 'broken' : 'whole'}
          key={`cookie-${Math.max(round, 1)}`}
          onClick={breakCookie}
        >
          <Cookie id="new" />
          {round > 0 && (
            <div className="crumbs" aria-hidden="true">
              {CRUMBS.map(([x, y, size], i) => (
                <i key={i} style={{ '--x': x, '--y': y, '--s': size }}>
                  <b />
                </i>
              ))}
            </div>
          )}
        </div>
      </div>

      <button
        className="break"
        type="button"
        onClick={breakCookie}
        onKeyDown={ignoreHeldEnter}
      >
        {round ? 'Break another' : 'Break a cookie'}
      </button>
    </main>
  );
};

export default App;
