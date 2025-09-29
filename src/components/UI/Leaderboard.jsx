import categoryMapping from "../../data/categoryMapping";
import "../../styles/Leaderboard.css";

function Leaderboard({ entries = [], onClear, category }) {
  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60)
      .toString()
      .padStart(2, "0");
    const s = (seconds % 60).toString().padStart(2, "0");
    return `${m}:${s}`;
  };

  return (
    <div className="leaderboard">
      <h3>
        🏆 Leaderboard
        {category && ` - ${categoryMapping[category] || category}`}
      </h3>
      {entries.length === 0 ? (
        <p>No scores yet</p>
      ) : (
        <>
          <ol>
            {entries.map((entry, index) => (
              <li key={index}>
                <strong>{entry.name}</strong> — Score: {entry.score}, Time:{" "}
                {formatTime(entry.time)}
              </li>
            ))}
          </ol>

          <button
            className="clear-btn"
            onClick={() => {
              if (
                window.confirm(
                  "are you sure you want to clear the leaderboard?"
                )
              ) {
                onClear();
              }
            }}
          >
            Clear Leaderboard
          </button>
        </>
      )}
    </div>
  );
}

export default Leaderboard;
