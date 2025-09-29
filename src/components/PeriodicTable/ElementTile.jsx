import React from "react";
import "../../styles/PeriodicTable.css";

function ElementTile({
  element,
  flipped,
  masked,
  isMemoryGameActive,
  onClick,
}) {
  const isMasked = masked.includes(element.number);
  const isFlipped = flipped.includes(element.number);

  const handleClick = () => {
    if (isMemoryGameActive && isMasked) {
      onClick(element); // prompt
    } else {
      onClick(element); // show info
    }
  };

  return (
    <div
      className={`element ${element.group} ${isFlipped ? "flipped" : ""}`}
      data-position={element.position}
      onClick={handleClick}
    >
      {element.symbol && element.name ? (
        <>
          <div className="number">{isMasked ? "--" : element.number}</div>
          <div className="symbol">{isMasked ? "--" : element.symbol}</div>
          <div className="name">{isMasked ? "--" : element.name}</div>
          <div className="weight">{isMasked ? "--" : element.weight}</div>
        </>
      ) : (
        <div className="name">{element.name}</div>
      )}
    </div>
  );
}

export default ElementTile;
