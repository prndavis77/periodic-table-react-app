function ElementInfo({ element, refProp, visible }) {
  if (!element) return null;

  return (
    <div
      ref={refProp}
      className="element-info"
      style={{ display: visible ? "block" : "none" }}
    >
      {element.number ? (
        <>
          <h2>
            {element.name} ({element.symbol})
          </h2>
          <p>Atomic Number: {element.number}</p>
          <p>Atomic Weight: {element.weight}</p>
          <p>Electron Configuration: {element.config}</p>
          <p>Atomic Radius: {element.atomicRadius} pm</p>
          <p>1st Ionization Energy: {element.ionizationEnergy} kJ/mol</p>
          <p>Electronegativity: {element.electronegativity}</p>
          <p>Melting Point: {element.meltingPoint} °C</p>
          <p>Boiling Point: {element.boilingPoint} °C</p>
        </>
      ) : (
        <p>This colour represents all {element.name}</p>
      )}
    </div>
  );
}

export default ElementInfo;
