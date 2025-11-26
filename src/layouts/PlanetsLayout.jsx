import { Outlet } from 'react-router-dom';

export default function PlanetsLayout() {
    return (
        <div className="planets-layout"> 
            <h1 className="planet-title" >All Planets</h1>
            <Outlet />
        </div>
    )
} 