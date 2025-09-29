import { useState, useRef } from "react";
import elementsData from "../../data/elementsData";

export default function useMemoryGame({ onGameComplete }) {
  const [maskedElements, setMaskedElements] = useState([]);
  const [flippedElements, setFlippedElements] = useState([]);
  const [emptyElements, setEmptyElements] = useState(0);
  const [isGameActive, setIsGameActive] = useState(false);
  const [isPromptVisible, setIsPromptVisible] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(null);

  // 🆕 Score and timer state
  const [score, setScore] = useState(0);
  const [elapsedTime, setElapsedTime] = useState(0);
  const timerRef = useRef(null);

  // Start the timer
  const startTimer = (startTimestamp) => {
    timerRef.current = setInterval(() => {
      setElapsedTime(Math.floor((Date.now() - startTimestamp) / 1000));
    }, 1000);
  };

  // Stop the timer
  const stopTimer = () => {
    clearInterval(timerRef.current);
    timerRef.current = null;
  };

  const incrementScore = () => {
    setScore((prev) => prev + 100);
  };

  // Flip element boxes to show blank names/symbols
  const flipCards = (elements) => {
    const numbers = elements.map((el) => el.number);
    setFlippedElements((prev) => [...prev, ...numbers]);
  };

  const startGame = () => {
    setIsPromptVisible(true);
    setIsGameActive(true);
    setScore(0);
    setElapsedTime(0);
  };

  const resetGame = () => {
    setMaskedElements([]);
    setFlippedElements([]);
    setEmptyElements(0);
    setIsGameActive(false);
    setIsPromptVisible(false);
    setSelectedCategory(null);
    setScore(0);

    setElapsedTime(0);
    clearInterval(timerRef.current);
    stopTimer();
  };

  const handleCategorySelection = (categoryKey) => {
    const filterBy = {
      "1 - 20": (el) => el.number >= 1 && el.number <= 20,
      "alkali-metals": (el) =>
        ["Li", "Na", "K", "Rb", "Cs", "Fr"].includes(el.symbol),
      "alkali-earth-metals": (el) =>
        ["Be", "Mg", "Ca", "Sr", "Ba", "Ra"].includes(el.symbol),
      "transition-metals": (el) =>
        [
          21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 39, 40, 41, 42, 43, 44, 45,
          46, 47, 48, 72, 73, 74, 75, 76, 77, 78, 79, 80, 104, 105, 106, 107,
          108, 109, 110, 111, 112, 121,
        ].includes(el.number),
      "post-transition-metals": (el) =>
        [13, 31, 49, 50, 81, 82, 83, 113, 114, 115, 116, 122].includes(
          el.number
        ),
      metalloids: (el) => [5, 14, 32, 33, 51, 52, 84, 123].includes(el.number),
      nonmetals: (el) => [1, 6, 7, 8, 15, 16, 34].includes(el.number),
      halogens: (el) => ["F", "Cl", "Br", "I", "At", "Ts"].includes(el.symbol),
      "noble-gases": (el) =>
        ["He", "Ne", "Ar", "Kr", "Xe", "Rn", "Og"].includes(el.symbol),
      lanthanides: (_, idx) => idx >= 56 && idx <= 71,
      actinides: (_, idx) => idx >= 88 && idx <= 103,
    };

    const selected =
      categoryKey in filterBy
        ? elementsData.filter((el, idx) => filterBy[categoryKey](el, idx))
        : [];

    if (selected.length === 0) return;

    const masked = selected.map((el) => el.number);
    setMaskedElements(masked);
    setEmptyElements(selected.length);
    setIsGameActive(true);
    setIsPromptVisible(false);
    flipCards(selected);
    const now = Date.now();
    startTimer(now);
  };

  const promptUser = (element) => {
    const answer = prompt(
      `Enter the symbol or name for element with atomic number ${element.number}:`
    );

    if (answer === element.symbol || answer === element.name) {
      setMaskedElements((prev) => prev.filter((n) => n !== element.number));
      setFlippedElements((prev) => prev.filter((n) => n !== element.number));
      setEmptyElements((prev) => {
        const newEmpty = prev - 1;
        if (newEmpty <= 0) {
          stopTimer();
          onGameComplete();
        }
        return newEmpty;
      });
      incrementScore();
    } else {
      alert("Incorrect. Try again.");
    }
  };

  return {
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
  };
}
