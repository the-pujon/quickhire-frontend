import { baseApi } from "./baseApi";

export interface SubscriptionPlan {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  currency: string;
  interval: string;
  features: string[];
  maxJobs: number;
  maxAiUsage: number;
  paddlePriceId?: string;
  isActive: boolean;
}

export interface UserSubscription {
  plan: SubscriptionPlan | null;
  subscription: {
    id: string;
    status: string;
    currentPeriodStart: string;
    currentPeriodEnd: string;
    cancelAtPeriodEnd: boolean;
    canceledAt?: string;
    paddleSubscriptionId?: string;
  } | null;
  isActive: boolean;
  isFree: boolean;
}

export interface UserLimits {
  plan: string;
  planName: string;
  jobs: {
    used: number;
    limit: number;
    unlimited: boolean;
    remaining: number;
  };
  aiUsage: {
    used: number;
    limit: number;
    unlimited: boolean;
    remaining: number;
  };
}

export interface PaddleClientConfig {
  clientSideToken: string;
  priceId: string;
  environment: string;
}

export interface PaymentRecord {
  id: string;
  amount: number;
  currency: string;
  status: string;
  provider: string;
  createdAt: string;
  subscription?: {
    plan: SubscriptionPlan;
  };
}

export const subscriptionApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    // GET /subscription/plans
    getSubscriptionPlans: builder.query<SubscriptionPlan[], void>({
      query: () => ({ url: "/subscription/plans", method: "GET" }),
      transformResponse: (response: any) => response?.data || response,
      providesTags: ["Subscription"],
    }),

    // GET /subscription/client-config
    getPaddleClientConfig: builder.query<PaddleClientConfig, void>({
      query: () => ({ url: "/subscription/client-config", method: "GET" }),
      transformResponse: (response: any) => response?.data || response,
    }),

    // GET /subscription/current
    getCurrentSubscription: builder.query<UserSubscription, void>({
      query: () => ({ url: "/subscription/current", method: "GET" }),
      transformResponse: (response: any) => response?.data || response,
      providesTags: ["Subscription"],
    }),

    // GET /subscription/limits
    getUserLimits: builder.query<UserLimits, void>({
      query: () => ({ url: "/subscription/limits", method: "GET" }),
      transformResponse: (response: any) => response?.data || response,
      providesTags: ["Subscription"],
    }),

    // POST /subscription/cancel
    cancelSubscription: builder.mutation<any, { immediately?: boolean }>({
      query: (body) => ({
        url: "/subscription/cancel",
        method: "POST",
        data: body,
      }),
      transformResponse: (response: any) => response?.data || response,
      invalidatesTags: ["Subscription"],
    }),

    // POST /subscription/pause
    pauseSubscription: builder.mutation<any, void>({
      query: () => ({
        url: "/subscription/pause",
        method: "POST",
      }),
      transformResponse: (response: any) => response?.data || response,
      invalidatesTags: ["Subscription"],
    }),

    // POST /subscription/resume
    resumeSubscription: builder.mutation<any, void>({
      query: () => ({
        url: "/subscription/resume",
        method: "POST",
      }),
      transformResponse: (response: any) => response?.data || response,
      invalidatesTags: ["Subscription"],
    }),

    // GET /subscription/payments
    getPaymentHistory: builder.query<
      { data: PaymentRecord[]; meta: any },
      { page?: number; limit?: number }
    >({
      query: ({ page = 1, limit = 10 }) => ({
        url: "/subscription/payments",
        method: "GET",
        params: { page, limit },
      }),
      transformResponse: (response: any) => response?.data || response,
      providesTags: ["Subscription"],
    }),
  }),
});

export const {
  useGetSubscriptionPlansQuery,
  useGetPaddleClientConfigQuery,
  useGetCurrentSubscriptionQuery,
  useGetUserLimitsQuery,
  useCancelSubscriptionMutation,
  usePauseSubscriptionMutation,
  useResumeSubscriptionMutation,
  useGetPaymentHistoryQuery,
} = subscriptionApi;
