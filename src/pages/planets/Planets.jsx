import { useLoaderData } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { useState } from "react";
import PropTypes from "prop-types";
import { selectCraftsByPlanet, dispatchCraft } from "../spacecrafts/SpaceCraftsSlice";

const DispatchModal = ({ craft, planets, onDispatch, onClose }) => {
  const [destinationId, setDestinationId] = useState("");
  const availablePlanets = planets.filter((p) => p.id !== craft.currentPlanetId);

  const handleDispatch = () => {
    if (!destinationId) return;
    onDispatch(craft.id, destinationId);
    onClose();
  };

  return (
    <div className="modal-overlay">
      <div className="modal">
        <h3>Dispatch {craft.name}</h3>
        <p>Select destination planet:</p>
        <select value={destinationId} onChange={(e) => setDestinationId(e.target.value)}>
          <option value="">-- Select planet --</option>
          {availablePlanets.map((p) => (
            <option key={p.id} value={p.id}>{p.name}</option>
          ))}
        </select>
        <div className="modal-actions">
          <button onClick={handleDispatch} disabled={!destinationId}>Dispatch</button>
          <button onClick={onClose}>Cancel</button>
        </div>
      </div>
    </div>
  );
};

DispatchModal.propTypes = {
  craft: PropTypes.shape({
    id: PropTypes.string,
    name: PropTypes.string,
    currentPlanetId: PropTypes.string,
  }).isRequired,
  planets: PropTypes.array.isRequired,
  onDispatch: PropTypes.func.isRequired,
  onClose: PropTypes.func.isRequired,
};

const PlanetCard = ({ planet, planets }) => {
  const dispatch = useDispatch();
  const crafts = useSelector((state) => selectCraftsByPlanet(state, planet.id));
  const [activeCraft, setActiveCraft] = useState(null);

  const handleDispatch = (craftId, destinationPlanetId) => {
    dispatch(dispatchCraft({ craftId, destinationPlanetId }));
  };

  return (
    <div className="planet-card">
      <img className="planet-picture" src={planet.pictureUrl} alt={planet.name} />
      <p className="planet-name">{planet.name}</p>
      <p className="planet-pop">Population: {planet.currentPopulation}</p>

      <div className="stationed-crafts">
        <h4>Stationed Spacecraft ({crafts.length})</h4>
        {crafts.length === 0 ? (
          <p className="no-crafts">No spacecraft stationed here.</p>
        ) : (
          crafts.map((craft) => (
            <div key={craft.id} className="stationed-craft">
              <span>{craft.name}</span>
              <button className="dispatch-btn" onClick={() => setActiveCraft(craft)}>
                Dispatch 🚀
              </button>
            </div>
          ))
        )}
      </div>

      {activeCraft && (
        <DispatchModal
          craft={activeCraft}
          planets={planets}
          onDispatch={handleDispatch}
          onClose={() => setActiveCraft(null)}
        />
      )}
    </div>
  );
};

PlanetCard.propTypes = {
  planet: PropTypes.shape({
    id: PropTypes.string.isRequired,
    name: PropTypes.string.isRequired,
    currentPopulation: PropTypes.number,
    pictureUrl: PropTypes.string,
  }).isRequired,
  planets: PropTypes.array.isRequired,
};

export default function Planets() {
  const planets = useLoaderData();

  return (
    <div className="planets-page">
      {planets.map((planet) => (
        <PlanetCard key={planet.id} planet={planet} planets={planets} />
      ))}
    </div>
  );
}

export const planetsLoader = async () => {
  const response = await fetch("http://localhost:4000/planets");
  if (!response.ok) throw new Error("Failed to load planets");
  return response.json();
};