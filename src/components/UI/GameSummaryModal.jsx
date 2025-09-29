import React, { useState } from "react";
import "../../styles/GameSummaryModal.css";

function GameSummaryModal({ score, time, onSubmit, onClose }) {
  const [playerName, setPlayerName] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (playerName.trim()) {
      onSubmit(playerName.trim());
      onClose();
    }
  };

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60)
      .toString()
      .padStart(2, "0");
    const s = (seconds % 60).toString().padStart(2, "0");
    return `${m}:${s}`;
  };

  return (
    <div className="summary-modal-backdrop">
      <div className="summary-modal">
        <h2>🎉 Game Complete!</h2>
        <p>
          Your Score: <strong>{score}</strong>
        </p>
        <p>
          Time Elapsed: <strong>{formatTime(time)}</strong>
        </p>

        <form onSubmit={handleSubmit}>
          <label htmlFor="player-name">Enter Your Name:</label>
          <input
            id="player-name"
            type="text"
            value={playerName}
            onChange={(e) => setPlayerName(e.target.value)}
            placeholder="Your name"
            required
          />
          <button type="submit">Submit to Leaderboard</button>
        </form>

        <button className="close-btn" onClick={onClose}>
          Cancel
        </button>
      </div>
    </div>
  );
}

export default GameSummaryModal;
