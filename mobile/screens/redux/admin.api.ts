

// import { CREATE_CONTACT_REQUEST } from "@/types/Contact"

import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react"
import { COMMON_RESPONSE, READ_PROFILE_RESPONSE } from "../../types/Profile"

export const adminApi = createApi({
    reducerPath: "adminApi",
    baseQuery: fetchBaseQuery({
        // baseUrl: `${APP_URL}/api/admin`,
        baseUrl: "/api/admin",
        credentials: "include",
    }),
    tagTypes: ["profile"],
    endpoints: (builder) => {
        return {

            // 🔍 GET Profile API
            getProfile: builder.query<READ_PROFILE_RESPONSE , void>({
                query: () => {
                    return {
                        url: "/readProfile",
                        method: "GET",
                    }
                },
                providesTags: ["profile"],
            }),

            // ➕ CREATE Profile API
            addProfile: builder.mutation<COMMON_RESPONSE, FormData>({
                query: (profileData) => {
                    return {
                        url: "/createProfile",
                        method: "POST",
                        body: profileData,
                    }
                },
                invalidatesTags: ["profile"],
            }),

            // 🔄 UPDATE Profile API
            updateProfile: builder.mutation<COMMON_RESPONSE, FormData>({
                query: (profileData) => {
                    return {
                        url: "/updateProfile",
                        method: "PUT",
                        body: profileData,
                    }
                },
                invalidatesTags: ["profile"],
            }),

            // ✏️ DELETE Profile API
            // deleteProfile: builder.mutation<COMMON_RESPONSE, DELETE_PROFLE_REQUEST>({
            //     query: ({_id}) => {
            //         return {
            //             url: "/deleteProfile"+ _id,
            //             method: "PUT",

            //         }
            //     },
            //     invalidatesTags: ["profile"],
            // }),





        }
    },
})

export const {
    useGetProfileQuery,
    useAddProfileMutation,
    useUpdateProfileMutation,

    // useAddContactMutation

} = adminApi
