import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { API_BASE_URL } from "./apiConfig";

export type PROFILE = {
  _id: string;
  name: string;
  title: string;
  caption: string;
  dob: string;
  mobile: string;
  profileImage: string;
  githubURL: string;
  instaURL: string;
  createdAt?: string;
  updatedAt?: string;
};

export type PROFILE_RESPONSE = {
  message: string;
  result: PROFILE[];
};

export const profileApi = createApi({
  reducerPath: "profileApi",

  baseQuery: fetchBaseQuery({
    baseUrl: `${API_BASE_URL}/api/admin`,
    credentials: "include",
  }),

  tagTypes: ["Profile"],

  endpoints: (builder) => ({
    getProfile: builder.query<PROFILE_RESPONSE, void>({
      query: () => ({
        url: "/readProfile",
        method: "GET",
      }),
      providesTags: ["Profile"],
    }),
    addProfile: builder.mutation<PROFILE_RESPONSE, FormData | Partial<PROFILE>>({
      query: (body) => ({
        url: "/createProfile",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Profile"],
    }),
    updateProfile: builder.mutation<PROFILE_RESPONSE, FormData | Partial<PROFILE>>({
      query: (body) => ({
        url: "/updateProfile",
        method: "PUT",
        body,
      }),
      invalidatesTags: ["Profile"],
    }),
  }),
});

export const { useGetProfileQuery, useAddProfileMutation, useUpdateProfileMutation } = profileApi;
