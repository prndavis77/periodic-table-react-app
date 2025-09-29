import React, { useState, useEffect } from "react";
import ElementTile from "./ElementTile";
import ElementModal from "../UI/ElementModal";
import useMemoryGame from "../MemoryGame/useMemoryGame";
import MemoryControls from "../MemoryGame/MemoryControls";
import ScoreTracker from "../MemoryGame/ScoreTracker";
import GameSummaryModal from "../UI/GameSummaryModal";
import Leaderboard from "../UI/Leaderboard";
import elementsData from "../../data/elementsData";
import elementGroups from "../../data/elementGroups";
import categoryMapping from "../../data/categoryMapping";
import "../../styles/PeriodicTable.css"; // Import the CSS file

// Function to assign group to each element
const assignGroups = (elements) => {
  return elements.map((element) => {
    // Loop through each group in elementGroups
    for (const group in elementGroups) {
      // Check if the element's atomic number is in this group's array
      if (elementGroups[group].includes(element.position)) {
        // If a match is found, return a new object that includes the group
        return {
          ...element, // Spread the original element's properties
          group: group, // Assign the group name as the "group" property
        };
      }
    }
    // Default if no group is found
    return {
      ...element,
      group: "Other Elements",
    };
  });
};

function PeriodicTable() {
  const [elements, setElements] = useState([]); // State for elements
  const [searchTerm, setSearchTerm] = useState(""); // For search functionality
  const [selectedElement, setSelectedElement] = useState(null); // To show element info
  const [gameCompleted, setGameCompleted] = useState(false); // Track if game is completed
  const [showSummary, setShowSummary] = useState(false);
  const [leaderboardEntries, setLeaderboardEntries] = useState([]);

  const clearLeaderboard = () => {
    localStorage.removeItem("leaderboard");
    setLeaderboardEntries([]);
  };

  const {
    maskedElements,
    flippedElements,
    emptyElements,
    isGameActive,
    isPromptVisible,
    startGame,
    resetGame,
    promptUser,
    handleCategorySelection,
    score,
    elapsedTime,
    selectedCategory,
  } = useMemoryGame({
    onGameComplete: () => {
      setGameCompleted(true);
      setShowSummary(true);
    },
  });

  // On component mount, assign groups and set elements
  useEffect(() => {
    const groupedElements = assignGroups(elementsData);
    setElements(groupedElements);
  }, []);

  useEffect(() => {
    const saved = localStorage.getItem(`leaderboard-${selectedCategory}`);
    setLeaderboardEntries(saved ? JSON.parse(saved) : []);
  }, [selectedCategory]);

  // Handle search input
  const handleSearch = (e) => {
    setSearchTerm(e.target.value.toLowerCase());
  };

  // Show element info on click
  const showElementInfo = (element) => {
    if (selectedElement && selectedElement.position === element.position) {
      hideElementInfo(element);
    } else {
      setSelectedElement(element);
    }
  };

  // Hide element info on click
  const hideElementInfo = (element) => {
    setSelectedElement(null);
  };

  // Filter elements based on search term
  const filteredElements = elements.filter((element) =>
    element.name.toLowerCase().includes(searchTerm)
  );

  return (
    <div className="App">
      {/* Search input */}
      <div className="container">
        {/* Search input */}
        <input
          type="text"
          id="search"
          className="search"
          placeholder="Search for an element..."
          onChange={handleSearch}
        />

        <MemoryControls
          onStart={startGame}
          onReset={resetGame}
          onCategoryChange={handleCategorySelection}
          isPromptVisible={isPromptVisible}
          categoryOptions={categoryMapping}
        />

        <ScoreTracker
          score={score}
          time={elapsedTime}
          isVisible={isGameActive}
        />

        {/* Display message if memory game is ongoing */}
        {isGameActive && emptyElements > 0 && (
          <p className="message">
            {emptyElements} elements remaining. Click the boxes to fill in their
            name or symbol.
          </p>
        )}

        {/* Display congratulations message if game is completed */}
        {gameCompleted && (
          <p className="endgame-message">
            🎉 Congratulations! You've completed the game! 🎉
          </p>
        )}

        {/* Periodic table */}
        <div className="periodic-table">
          {filteredElements.map((element) => (
            <ElementTile
              key={element.number}
              element={element}
              flipped={flippedElements}
              masked={maskedElements}
              isMemoryGameActive={isGameActive}
              onClick={
                isGameActive && maskedElements.includes(element.number)
                  ? () => promptUser(element)
                  : () => showElementInfo(element)
              }
            />
          ))}
        </div>

        <Leaderboard
          entries={leaderboardEntries}
          onClear={clearLeaderboard}
          category={selectedCategory}
        />

        <ElementModal
          element={selectedElement}
          onClose={() => {
            setSelectedElement(null);
          }}
        />
      </div>

      {showSummary && (
        <GameSummaryModal
          score={score}
          time={elapsedTime}
          onClose={() => setShowSummary(false)}
          onSubmit={(name) => {
            const newEntry = {
              name,
              score,
              time: elapsedTime,
              date: new Date().toISOString(),
            };

            const updated = [...leaderboardEntries, newEntry]
              .sort((a, b) =>
                b.score !== a.score ? b.score - a.score : a.time - b.time
              )
              .slice(0, 10);

            localStorage.setItem(
              `leaderboard-${selectedCategory}`,
              JSON.stringify(updated)
            );
            setLeaderboardEntries(updated);
            setShowSummary(false);
          }}
        />
      )}
    </div>
  );
}

export default PeriodicTable;
