"use client";

import { useState, useSyncExternalStore } from "react";
import "./motion.css";

const subscribe = () => () => {};
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

export function MotionToggle() {
  const ready = useSyncExternalStore(subscribe, getClientSnapshot, getServerSnapshot);
  const [paused, setPaused] = useState(false);

  return (
    <button
      type="button"
      className="motion-toggle"
      hidden={!ready}
      data-playing={ready && !paused}
      onClick={() => setPaused(value => !value)}
    >
      <svg viewBox="0 0 16 16" aria-hidden="true" focusable="false">
        <path d={paused ? "M5 3l8 5-8 5z" : "M5 3h2v10H5zm4 0h2v10H9z"} fill="currentColor" />
      </svg>
      {paused ? "Resume looping motion" : "Pause looping motion"}
    </button>
  );
}
