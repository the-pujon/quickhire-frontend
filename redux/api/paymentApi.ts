import { baseApi } from "./baseApi";

export const paymentApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getUserPayments: builder.query<any, { page?: number; limit?: number }>({
      query: ({ page = 1, limit = 10 }) => ({
        url: `/subscription/payments?page=${page}&limit=${limit}`,
        method: "GET",
      }),
      providesTags: ["Payments"],
    }),
    getAllPayments: builder.query<
      any,
      { page?: number; limit?: number; status?: string }
    >({
      query: ({ page = 1, limit = 20, status }) => {
        let url = `/subscription/admin/payments?page=${page}&limit=${limit}`;
        if (status && status !== "all") {
          url += `&status=${status}`;
        }
        return { url, method: "GET" };
      },
      providesTags: ["Payments"],
    }),
    getAllSubscriptions: builder.query<
      any,
      { page?: number; limit?: number; status?: string }
    >({
      query: ({ page = 1, limit = 20, status }) => {
        let url = `/subscription/admin/subscriptions?page=${page}&limit=${limit}`;
        if (status && status !== "all") {
          url += `&status=${status}`;
        }
        return { url, method: "GET" };
      },
      providesTags: ["Subscription"],
    }),
    getSubscriptionStats: builder.query<any, void>({
      query: () => ({
        url: `/subscription/admin/stats`,
        method: "GET",
      }),
      providesTags: ["Subscription"],
    }),
  }),
});

export const {
  useGetUserPaymentsQuery,
  useGetAllPaymentsQuery,
  useGetAllSubscriptionsQuery,
  useGetSubscriptionStatsQuery,
} = paymentApi;
