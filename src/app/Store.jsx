import { configureStore } from "@reduxjs/toolkit";

import spaceCraftsReducer from "../pages/spacecrafts/SpaceCraftsSlice";

export const store = configureStore({
    reducer: {
        spaceCrafts: spaceCraftsReducer
    }
});