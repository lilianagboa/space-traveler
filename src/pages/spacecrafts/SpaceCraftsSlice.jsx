import { createSlice } from "@reduxjs/toolkit"; 

const initialState = [
    
{
    id: 1,
    name: 'Quantum Drift', 
    capacity: 5, 
    description: 'A sleek interstellar ship that travels by slipping through quantum folds in time. Powered by the Entanglement Spindle reactor and guided by it AI Eidolon, Quantum Drift is built for fast exploration and deep space discovery.' , 
    picture: 'https://media.istockphoto.com/id/899173488/vector/space-rocket-launch.jpg?s=612x612&w=0&k=20&c=2NM8CVsDQTl9Z8eouKMBYamUaWTMguCZiY8vjbxT0NU='
}
]

const spaceCraftsSlice = createSlice({
    name: 'spaceCrafts',
    initialState,
    reducers: {
        craftAdded(state, action) {
            state.push(action.payload);
        }, 
        removeCraft(state, action) {
            const id = action.payload;
            return state.filter(craft => craft.id !== id);
        }
    }
}); 

export const { craftAdded, removeCraft } = spaceCraftsSlice.actions;

export const selectAllCrafts = (state) => state.spaceCrafts; 

export default spaceCraftsSlice.reducer;