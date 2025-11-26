import { NavLink, Outlet } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import { selectAllCrafts, removeCraft } from "../pages/spacecrafts/SpaceCraftsSlice";

const Spacecrafts = () => {
    const crafts = useSelector(selectAllCrafts); 
    const dispatch = useDispatch();

    const destroyCraft = async (id) => {
        await fetch(`http://localhost:4000/spacecraft/${id}`, {
            method: "DELETE",
        });

        dispatch(removeCraft(id));
    };

    const renderedCrafts = crafts.map(craft => (
        <article className="spacecraft-card">

            <img
                className="craft-picture" 
                src={craft.picture} 
            />

            <div className="craft-info" >
                <h3 className="craft-name" >{craft.name}</h3>
                <p className="craft-capacity" >Capacity: {craft.capacity}</p>
                <p className="craft-description"  >{craft.description}</p>
            </div>

            <button
                className="destroy-btn"
                onClick={() => destroyCraft(craft.id)}
            >
                DESTROY 💥
            </button>

        </article>
    ));

    return (
        <div className="spacecrafts-page">
            <h1>Explore Our Spacecrafts</h1>
            <p>Discover the cutting-edge spacecrafts that are revolutionizing interplanetary travel. </p>
            
            <section className="spacecrafts-list">
                {renderedCrafts}
            </section>
            <nav> 
                <NavLink to="build-spacecraft" className="build-craft-button"> Build a spacecraft! </NavLink>
            </nav>

            <Outlet />
        </div>
    );
} 

export default Spacecrafts;