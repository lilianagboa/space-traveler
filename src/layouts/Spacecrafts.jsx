import { NavLink, Link, Outlet } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { useState } from "react";
import PropTypes from "prop-types";
import { selectAllCrafts, removeCraft } from "../pages/spacecrafts/SpaceCraftsSlice";
import Loading from "../components/Loading";

const SpacecraftCard = ({ craft, onDestroy }) => (
  <article className="spacecraft-card">
    <img className="craft-picture" src={craft.picture} alt={craft.name} />
    <div className="craft-info">
      <h3 className="craft-name">{craft.name}</h3>
      <p className="craft-capacity">Capacity: {craft.capacity}</p>
      <p className="craft-description">{craft.description}</p>
    </div>
    <div className="craft-actions">
      <Link to={`/spacecrafts/${craft.id}`} className="view-btn">View Details</Link>
      <button className="destroy-btn" onClick={() => onDestroy(craft.id)}>
        DESTROY 💥
      </button>
    </div>
  </article>
);

SpacecraftCard.propTypes = {
  craft: PropTypes.shape({
    id: PropTypes.string.isRequired,
    name: PropTypes.string.isRequired,
    capacity: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
    description: PropTypes.string.isRequired,
    picture: PropTypes.string.isRequired,
  }).isRequired,
  onDestroy: PropTypes.func.isRequired,
};

const Spacecrafts = () => {
  const crafts = useSelector(selectAllCrafts);
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const destroyCraft = async (id) => {
    setLoading(true);
    setError(null);
    try {
      // await fetch(`http://localhost:4000/spacecraft/${id}`, { method: "DELETE" });
      dispatch(removeCraft(id));
    } catch (err) {
      setError("Failed to decommission spacecraft. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="spacecrafts-page">
      <h1>Explore Our Spacecrafts</h1>
      <p>Discover the cutting-edge spacecrafts revolutionizing interplanetary travel.</p>

      {loading && <Loading />}
      {error && <p className="error-msg">{error}</p>}

      <section className="spacecrafts-list">
        {crafts.map((craft) => (
          <SpacecraftCard key={craft.id} craft={craft} onDestroy={destroyCraft} />
        ))}
      </section>

      <nav>
        <NavLink to="build-spacecraft" className="build-craft-button">
          Build a Spacecraft!
        </NavLink>
      </nav>

      <Outlet />
    </div>
  );
};

export default Spacecrafts;