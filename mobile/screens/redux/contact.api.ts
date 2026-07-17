import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react"
import { API_BASE_URL } from "./apiConfig";

export interface ContactRequest {
  name: string;
  email: string;
  mobile?: string;
  subject: string;
  message: string;
}

export interface Contact {
  _id: string;
  name: string;
  email: string;
  mobile?: string;
  subject: string;
  message: string;
  createdAt: string;
}

export interface ContactsResponse {
  message: string;
  result: Contact[];
  total: number;
  totalPages: number;
  currentPage: number;
}

export interface SingleContactResponse {
  message: string;
  result: Contact;
}

export const contactApi = createApi({
  reducerPath: "contactApi",

  baseQuery: fetchBaseQuery({
    baseUrl: `${API_BASE_URL}/api/contact`,
    credentials: "include",
  }),

  tagTypes: ["Contact"],

  endpoints: (builder) => ({
    // 💬 CREATE CONTACT
    createContact: builder.mutation<{ message: string }, ContactRequest>({
      query: (body) => ({
        url: "/createContact",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Contact"],
    }),

    // 💬 GET ALL CONTACTS
    getContacts: builder.query<ContactsResponse, { page?: number; limit?: number; search?: string }>({
      query: ({ page = 1, limit = 10, search = '' }) => ({
        url: `/readContacts?page=${page}&limit=${limit}&search=${search}`,
        method: "GET",
      }),
      providesTags: ["Contact"],
    }),

    // 💬 GET SINGLE CONTACT
    getContact: builder.query<SingleContactResponse, string>({
      query: (id) => ({
        url: `/readContact/${id}`,
        method: "GET",
      }),
      providesTags: ["Contact"],
    }),

    // 💬 DELETE CONTACT
    deleteContact: builder.mutation<{ message: string }, string>({
      query: (id) => ({
        url: `/deleteContact/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Contact"],
    }),
  }),
});

export const {
  useCreateContactMutation,
  useGetContactsQuery,
  useGetContactQuery,
  useDeleteContactMutation,
} = contactApi;
