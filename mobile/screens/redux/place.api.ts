


import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react"
import { PLACE_REQUEST, PLACE_RESPONSE, PLACES_OF_PLACE_REQUEST, PLACES_OF_PLACE_RESPONSE } from "../../types/Place";
import { API_BASE_URL } from "./apiConfig";


export const placeApi = createApi({
  reducerPath: "placeApi",

  baseQuery: fetchBaseQuery({
    baseUrl: `${API_BASE_URL}/api/place`,
    credentials: "include",
  }),

  tagTypes: ["Place", "PlacesofPlace"],

  endpoints: (builder) => ({

    // 🌸 CREATE PLACE
    addPlace: builder.mutation< PLACE_RESPONSE, FormData | PLACE_REQUEST>({
      query: (body) => ({
        url: "/createPlaces",
        method: "POST",
        body,
      }),

      invalidatesTags: ["Place"],
    }),


    // 🌸 GET ALL PLACES
    getPlaces: builder.query< PLACE_RESPONSE, void>({
      query: () => ({
        url: "/readPlaces",
        method: "GET",
      }),

      providesTags: ["Place"],
    }),


    // 🌸 GET SINGLE PLACE
    getSinglePlace: builder.query< PLACE_RESPONSE, string >({
      query: (_id) => ({
        url: `/readSinglePlaces/${_id}`,
        method: "GET",
      }),

      providesTags: ["Place"],
    }),


    // 🌸 UPDATE PLACE
    updatePlace: builder.mutation< PLACE_RESPONSE, { _id: string , body: FormData | Partial<PLACE_REQUEST> }>({
      query: ({ _id, body }) => ({
        url: `/updatePlaces/${_id}`,
        method: "POST",
        body,
      }),

      invalidatesTags: ["Place"],
    }),


    // 🌸 DELETE PLACE
    deletePlace: builder.mutation< PLACE_RESPONSE, { _id: string }>({
      query: ({_id}) => ({
        url: `/deletePlaces/${_id}`,
        method: "DELETE",
      }),

      invalidatesTags: ["Place"],
    }),


    //-------------------------- PLACES OF PLAECE --------------------------

    // ✅ CREATE
    addPlacesOfPlace: builder.mutation< PLACES_OF_PLACE_RESPONSE, FormData | PLACES_OF_PLACE_REQUEST>({
      query: (body) => ({
        url: "/create-placesOf-place",
        method: "POST",
        body,
      }),
      invalidatesTags: ["PlacesofPlace"],
    }),

    // ✅ READ
    getPlacesOfPlace: builder.query<PLACES_OF_PLACE_RESPONSE, void>({
      query: () => ({
        url: "/read-placesOf-place",
        method: "GET",

      }),
      providesTags: ["PlacesofPlace"],
    }),

    // ✅ UPDATE
    updatePlacesOfPlace: builder.mutation< PLACES_OF_PLACE_RESPONSE, { _id: string; body: FormData | Partial<PLACES_OF_PLACE_REQUEST> }>({
      query: ({ _id, body }) => ({
        url: `/update-placesOf-place/${_id}`,
        method: "POST",
        body,
      }),
      invalidatesTags: ["PlacesofPlace"],
    }),

    // ✅ DELETE
    deletePlacesOfPlace: builder.mutation< PLACES_OF_PLACE_RESPONSE, { _id: string }>({
      query: ({ _id }) => ({
        url: `/delete-placesOf-place/${_id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["PlacesofPlace"],
    }),


  }),
})


export const {
  useAddPlaceMutation,
  useGetPlacesQuery,
  useGetSinglePlaceQuery,
  useUpdatePlaceMutation,
  useDeletePlaceMutation,

  // place of place 
  useGetPlacesOfPlaceQuery,
  useAddPlacesOfPlaceMutation,
  useUpdatePlacesOfPlaceMutation,
  useDeletePlacesOfPlaceMutation
  
} = placeApi