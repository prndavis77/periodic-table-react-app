import React from "react";
import "../../styles/ScoreTracker.css";

function ScoreTracker({ score, time, isVisible }) {
  // Format time as MM:SS
  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60)
      .toString()
      .padStart(2, "0");
    const s = (seconds % 60).toString().padStart(2, "0");
    return `${m}:${s}`;
  };

  return (
    <div
      className="score-tracker"
      style={{
        visibility: isVisible ? "visible" : "hidden",
        opacity: isVisible ? 1 : 0,
      }}
    >
      <div className="score-box">
        <span className="label">Score:</span>
        <span className="value">{score}</span>
      </div>
      <div className="time-box">
        <span className="label">Time:</span>
        <span className="value">{formatTime(time)}</span>
      </div>
    </div>
  );
}

export default ScoreTracker;
