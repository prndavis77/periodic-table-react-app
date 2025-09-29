import React from "react";
import "../../styles/PeriodicTable.css"; // Or create a separate MemoryControls.css if needed

function MemoryControls({
  onStart,
  onReset,
  onCategoryChange,
  isPromptVisible,
  categoryOptions,
}) {
  return (
    <div className="buttons">
      {/* Start Button */}
      <button className="start" onClick={onStart}>
        Start Memory Game
      </button>

      {/* Reset Button */}
      <button className="reset" onClick={onReset}>
        Reset
      </button>

      {/* Category Dropdown */}
      {isPromptVisible && (
        <div className="memory-game-prompt">
          <label htmlFor="element-category">
            Please select a category to start the game
          </label>
          <select
            id="element-category"
            onChange={(e) => onCategoryChange(e.target.value)}
          >
            <option value="">Select a category</option>
            {Object.keys(categoryOptions).map((key) => (
              <option key={key} value={key}>
                {categoryOptions[key]}
              </option>
            ))}
          </select>
        </div>
      )}
    </div>
  );
}

export default MemoryControls;
