// srts 

import { configureStore } from "@reduxjs/toolkit";
import { placeApi } from "./place.api";
import { tripApi } from "./trip.api";
import { profileApi } from "./profile.api";
import { authApi } from "./auth.api";
import { itineraryApi } from "./itinerary.api";
import { contactApi } from "./contact.api";
import authReducer from "./authSlice";

const reduxStore = configureStore({
    reducer: {
        auth: authReducer,
        [placeApi.reducerPath]: placeApi.reducer,
        [tripApi.reducerPath]: tripApi.reducer,
        [profileApi.reducerPath]: profileApi.reducer,
        [authApi.reducerPath]: authApi.reducer,
        [itineraryApi.reducerPath]: itineraryApi.reducer,
        [contactApi.reducerPath]: contactApi.reducer,
    },
    middleware: def => def().concat(
      placeApi.middleware,
      tripApi.middleware,
      profileApi.middleware,
      authApi.middleware,
      itineraryApi.middleware,
      contactApi.middleware
    )
})

export default reduxStore;