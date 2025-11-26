import { useLoaderData, Link } from "react-router-dom";

export default function Planets() {
    const planets = useLoaderData(); 

    return (
        <div className="planets-page"> 
             {planets.map(planet => (
                <Link to="/" key={planet.id} className="planet-card" > 
                    <p className="planet-name" >{planet.name}</p>
                    <p className="planet-pop" >Population: {planet.currentPopulation}</p>
                    <img 
                        className="planet-picture" 
                        src={planet.pictureUrl} 
                        alt={planet.name} 
                    />

                </Link>
             ))}
        </div>
    )
} 

//loader function
export const planetsLoader = async () => {
    const response = await fetch('http://localhost:4000/planets')

    return response.json()
 }
