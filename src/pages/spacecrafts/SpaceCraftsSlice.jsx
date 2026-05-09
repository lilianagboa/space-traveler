import { createSlice, nanoid } from "@reduxjs/toolkit";

const initialState = [
  {
    id: "1",
    name: "Quantum Drift",
    capacity: 5,
    currentPlanetId: "1",
    description: "A sleek interstellar ship that travels by slipping through quantum folds in time. Powered by the Entanglement Spindle reactor and guided by its AI Eidolon, Quantum Drift is built for fast exploration and deep space discovery.",
    picture: "https://media.istockphoto.com/id/899173488/vector/space-rocket-launch.jpg?s=612x612&w=0&k=20&c=2NM8CVsDQTl9Z8eouKMBYamUaWTMguCZiY8vjbxT0NU=",
  },
];

const spaceCraftsSlice = createSlice({
  name: "spaceCrafts",
  initialState,
  reducers: {

    craftAdded: {
      reducer(state, action) {
        state.push(action.payload);
      },
      prepare({ name, capacity, description, picture }) {
        return {
          payload: {
            id: nanoid(),
            name,
            capacity,
            description,
            picture,
            currentPlanetId: null,
          },
        };
      },
    }, 
    removeCraft(state, action) {
      return state.filter((craft) => craft.id !== action.payload);
    }, 

    dispatchCraft(state, action) {
      const { craftId, destinationPlanetId } = action.payload;
      const craft = state.find((c) => c.id === craftId);
      if (craft) craft.currentPlanetId = destinationPlanetId;
    }, 

  },
}); 

export const { craftAdded, removeCraft, dispatchCraft } = spaceCraftsSlice.actions;

export const selectAllCrafts = (state) => state.spaceCrafts;

export const selectCraftById = (state, id) =>
  state.spaceCrafts.find((c) => c.id === id);

export const selectCraftsByPlanet = (state, planetId) =>
  state.spaceCrafts.filter((c) => c.currentPlanetId === planetId);

export default spaceCraftsSlice.reducer;