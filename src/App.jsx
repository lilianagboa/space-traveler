import { createBrowserRouter, Route, Routes, Link, NavLink, createRoutesFromElements, RouterProvider } from "react-router-dom";

//pages
import Home from "./pages/Home";
import Spacecrafts from "./layouts/Spacecrafts";
import Build from "./pages/spacecrafts/Build";
import Planets from "./pages/planets/Planets";

//layouts
import RootLayout from "./layouts/RootLayout";
import PlanetsLayout from "./layouts/PlanetsLayout";
import { planetsLoader } from "./pages/planets/Planets";

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<RootLayout />} >

      <Route index element={<Home />} /> 
      <Route path="spacecrafts" element={<Spacecrafts />} >
          <Route path="build-spacecraft" element={<Build />} /> 
      </Route> 

      <Route path="planets" element={<PlanetsLayout />} >
        <Route 
            index
            element={<Planets />} 
            loader={planetsLoader}
          /> 

      </Route>

    </Route> 
  )
)


function App ()
{
  return (
     <RouterProvider router={router} />
  );
}

export default App;
