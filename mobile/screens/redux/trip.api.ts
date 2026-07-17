
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react"
import { TRIP_REQUEST, TRIP_RESPONSE } from "../../types/Trip";
import { API_BASE_URL } from "./apiConfig";

export const tripApi = createApi({
  reducerPath: "tripApi",

  baseQuery: fetchBaseQuery({
    baseUrl: `${API_BASE_URL}/api/trip`,
    credentials: "include",
  }),

  tagTypes: ["trip"],

  endpoints: (builder) => ({

    // ✅ CREATE
    addTrip: builder.mutation< TRIP_RESPONSE, FormData | TRIP_REQUEST>({
      query: (body) => ({
        url: "/createTrip",
        method: "POST",
        body,
      }),
      invalidatesTags: ["trip"],
    }),

    // ✅ READ
    getTrips: builder.query<TRIP_RESPONSE, void>({
      query: () => ({
        url: "/readTrips",
        method: "GET",

      }),
      providesTags: ["trip"],
    }),

    // ✅ UPDATE
    updateTrip: builder.mutation< TRIP_RESPONSE, { _id: string; body: FormData | Partial<TRIP_REQUEST> }>({
      query: ({ _id, body }) => ({
        url: `/updateTrip/${_id}`,
        method: "POST",
        body,
      }),
      invalidatesTags: ["trip"],
    }),

    // ✅ DELETE
    deleteTrip: builder.mutation< TRIP_RESPONSE, { _id: string }>({
      query: ({ _id }) => ({
        url: `/deleteTrip/${_id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["trip"],
    }),
  }),
})

export const {
  useAddTripMutation,
  useGetTripsQuery,
  useUpdateTripMutation,
  useDeleteTripMutation,
} = tripApi