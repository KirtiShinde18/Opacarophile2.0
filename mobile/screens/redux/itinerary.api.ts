import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { API_BASE_URL } from "./apiConfig";
import { 
  ItineraryDayResponse, 
  SingleItineraryDayResponse, 
  ItineraryLocationResponse, 
  SingleItineraryLocationResponse,
  ItineraryDay,
  ItineraryLocation,
  ReorderLocationsRequest,
  FullItineraryResponse
} from "../../types/Itinerary";

export const itineraryApi = createApi({
  reducerPath: "itineraryApi",

  baseQuery: fetchBaseQuery({
    baseUrl: `${API_BASE_URL}/api/itinerary`,
    credentials: "include",
  }),

  tagTypes: ["ItineraryDay", "ItineraryLocation"],

  endpoints: (builder) => ({

    // --- DAYS ---
    getDaysByTrip: builder.query<ItineraryDayResponse, string>({
      query: (tripId) => ({
        url: `/days/${tripId}`,
        method: "GET",
      }),
      providesTags: ["ItineraryDay"],
    }),

    getFullItineraryByTrip: builder.query<FullItineraryResponse, string>({
      query: (tripId) => ({
        url: `/full/${tripId}`,
        method: "GET",
      }),
      providesTags: ["ItineraryDay", "ItineraryLocation"],
    }),

    createDay: builder.mutation<SingleItineraryDayResponse, Partial<ItineraryDay>>({
      query: (body) => ({
        url: "/days",
        method: "POST",
        body,
      }),
      invalidatesTags: ["ItineraryDay"],
    }),

    updateDay: builder.mutation<SingleItineraryDayResponse, { id: string; body: Partial<ItineraryDay> }>({
      query: ({ id, body }) => ({
        url: `/days/${id}`,
        method: "PUT",
        body,
      }),
      invalidatesTags: ["ItineraryDay"],
    }),

    deleteDay: builder.mutation<{ success: boolean; message: string }, string>({
      query: (id) => ({
        url: `/days/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["ItineraryDay", "ItineraryLocation"],
    }),

    // --- LOCATIONS ---
    getLocationsByDay: builder.query<ItineraryLocationResponse, string>({
      query: (dayId) => ({
        url: `/locations/${dayId}`,
        method: "GET",
      }),
      providesTags: (result, error, arg) => [{ type: "ItineraryLocation", id: arg }],
    }),

    addLocation: builder.mutation<SingleItineraryLocationResponse, Partial<ItineraryLocation> | FormData>({
      query: (body) => ({
        url: "/locations",
        method: "POST",
        body,
      }),
      invalidatesTags: (result, error, arg) => {
        let id = "LIST";
        if (!(arg instanceof FormData) && arg.itineraryDayId) {
          id = arg.itineraryDayId;
        } else if (result && result.data && result.data.itineraryDayId) {
          id = result.data.itineraryDayId;
        }
        return [{ type: "ItineraryLocation", id: id as string }];
      },
    }),

    updateLocation: builder.mutation<SingleItineraryLocationResponse, { id: string; dayId: string; body: Partial<ItineraryLocation> | FormData }>({
      query: ({ id, body }) => ({
        url: `/locations/${id}`,
        method: "PUT",
        body,
      }),
      invalidatesTags: (result, error, arg) => [{ type: "ItineraryLocation", id: arg.dayId }],
    }),

    deleteLocation: builder.mutation<{ success: boolean; message: string }, { id: string; dayId: string }>({
      query: ({ id }) => ({
        url: `/locations/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: (result, error, arg) => [{ type: "ItineraryLocation", id: arg.dayId }],
    }),

    reorderLocations: builder.mutation<{ success: boolean; message: string }, { dayId: string; body: ReorderLocationsRequest }>({
      query: ({ body }) => ({
        url: "/locations/reorder",
        method: "PUT",
        body,
      }),
      invalidatesTags: (result, error, arg) => [{ type: "ItineraryLocation", id: arg.dayId }],
    }),

  }),
});

export const {
  useGetDaysByTripQuery,
  useCreateDayMutation,
  useUpdateDayMutation,
  useDeleteDayMutation,
  useGetLocationsByDayQuery,
  useAddLocationMutation,
  useUpdateLocationMutation,
  useDeleteLocationMutation,
  useReorderLocationsMutation,
  useGetFullItineraryByTripQuery,
} = itineraryApi;
