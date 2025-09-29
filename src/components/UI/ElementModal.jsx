import React from "react";
import "../../styles/ElementModal.css";

function ElementModal({ element, onClose }) {
  if (!element) return null;

  const isElement = element.number !== undefined;

  return (
    <>
      <div className="modal-backdrop" onClick={onClose} />
      <div className="modal">
        <button className="modal-close" onClick={onClose}>
          &times;
        </button>

        {isElement ? (
          <>
            <h2>
              {element.name} ({element.symbol})
            </h2>
            <p>
              <strong>Atomic Number:</strong> {element.number}
            </p>
            <p>
              <strong>Atomic Weight:</strong> {element.weight}
            </p>
            <p>
              <strong>Electron Configuration:</strong> {element.config}
            </p>
            <p>
              <strong>Atomic Radius:</strong> {element.atomicRadius} pm
            </p>
            <p>
              <strong>1st Ionization Energy:</strong> {element.ionizationEnergy}{" "}
              kJ/mol
            </p>
            <p>
              <strong>Electronegativity:</strong> {element.electronegativity}
            </p>
            <p>
              <strong>Melting Point:</strong> {element.meltingPoint} °C
            </p>
            <p>
              <strong>Boiling Point:</strong> {element.boilingPoint} °C
            </p>
          </>
        ) : (
          <p>This color represents all {element.name}</p>
        )}
      </div>
    </>
  );
}

export default ElementModal;
