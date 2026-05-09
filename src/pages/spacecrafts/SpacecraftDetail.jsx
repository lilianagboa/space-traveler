// src/pages/spacecrafts/SpacecraftDetail.jsx
import { useParams, Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { selectCraftById } from "./SpaceCraftsSlice";

export default function SpacecraftDetail() {
  const { id } = useParams();
  const craft = useSelector((state) => selectCraftById(state, id));

  if (!craft) {
    return (
      <div className="not-found">
        <h2>Spacecraft not found.</h2>
        <Link to="/spacecrafts">← Back to all spacecrafts</Link>
      </div>
    );
  }

  return (
    <section className="spacecraft-detail">
      <Link to="/spacecrafts" className="back-link">← All Spacecrafts</Link>
      <h2>{craft.name}</h2>
      <img src={craft.picture} alt={craft.name} className="detail-image" />
      <p><strong>Capacity:</strong> {craft.capacity}</p>
      <p>{craft.description}</p>
    </section>
  );
}