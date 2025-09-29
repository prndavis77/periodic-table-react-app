export const playSound = (type, isMuted) => {
  const sounds = {
    correct: new Audio("/sounds/correct.mp3"),
    wrong: new Audio("/sounds/incorrect.mp3"),
    win: new Audio("/sounds/win.mp3"),
  };
  if (!isMuted && sounds[type]) sounds[type].play();
};
