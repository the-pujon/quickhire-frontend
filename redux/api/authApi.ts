import { baseApi } from "./baseApi";

// ─── Types matching the backend exactly ──────────────────────────────────────

export interface AuthUser {
  name: string;
  email: string;
  role: string;
  isVerified: boolean;
}

export interface AdminUser {
  _id: string;
  name: string;
  email: string;
  phone?: string;
  role: string;
  isVerified: boolean;
  createdAt?: string;
}

interface LoginRequest {
  email: string;
  password: string;
}

interface LoginResponse {
  statusCode: number;
  success: boolean;
  message: string;
  data: {
    user: AuthUser;
    accessToken: string;
    refreshToken: string;
  };
}

// Backend requires: name, email, phone, password
interface RegisterRequest {
  name: string;
  email: string;
  phone: string;
  password: string;
}

interface RegisterResponse {
  statusCode: number;
  success: boolean;
  message: string;
  data: {
    user: AuthUser;
  };
}

interface VerifyEmailRequest {
  email: string;
  code: string;
}

interface VerifyEmailResponse {
  statusCode: number;
  success: boolean;
  message: string;
  data: {
    user: AuthUser;
  };
}

interface ResendVerificationRequest {
  email: string;
}

interface ForgotPasswordRequest {
  email: string;
}

interface ResetPasswordRequest {
  email: string;
  token: string;
  newPassword: string;
}

interface RefreshTokenResponse {
  statusCode: number;
  success: boolean;
  message: string;
  data: {
    accessToken: string;
    refreshToken: string;
  };
}

interface GetUsersResponse {
  statusCode: number;
  success: boolean;
  message: string;
  data: {
    meta: {
      total: number;
      page: number;
      limit: number;
      totalPages: number;
      hasNextPage: boolean;
      hasPrevPage: boolean;
    };
    data: AdminUser[];
  };
}

// ─── API endpoints matching backend routes ────────────────────────────────────

export const authApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    // POST /auth/login
    login: builder.mutation<LoginResponse, LoginRequest>({
      query: (credentials) => ({
        url: "/auth/login",
        method: "POST",
        data: credentials,
      }),
      invalidatesTags: ["Auth"],
    }),

    // POST /auth/signup  (backend uses /signup not /)
    register: builder.mutation<RegisterResponse, RegisterRequest>({
      query: (data) => ({
        url: "/auth/signup",
        method: "POST",
        data,
      }),
    }),

    // POST /auth/verify-email
    verifyEmail: builder.mutation<VerifyEmailResponse, VerifyEmailRequest>({
      query: (data) => ({
        url: "/auth/verify-email",
        method: "POST",
        data,
      }),
      invalidatesTags: ["Auth"],
    }),

    // POST /auth/resend-Verify-Email-Code
    resendVerification: builder.mutation<
      { success: boolean; message: string },
      ResendVerificationRequest
    >({
      query: (data) => ({
        url: "/auth/resend-Verify-Email-Code",
        method: "POST",
        data,
      }),
    }),

    // POST /auth/forgot-password
    forgotPassword: builder.mutation<
      { success: boolean; message: string },
      ForgotPasswordRequest
    >({
      query: (data) => ({
        url: "/auth/forgot-password",
        method: "POST",
        data,
      }),
    }),

    // POST /auth/reset-password/:token  (token in URL + body)
    resetPassword: builder.mutation<
      { success: boolean; message: string },
      ResetPasswordRequest
    >({
      query: ({ token, email, newPassword }) => ({
        url: `/auth/reset-password/${token}`,
        method: "POST",
        data: { email, token, newPassword },
      }),
    }),

    // POST /auth/refresh-token
    refreshToken: builder.mutation<RefreshTokenResponse, void>({
      query: () => ({
        url: "/auth/refresh-token",
        method: "POST",
        data: (() => {
          try {
            const rt =
              typeof window !== "undefined"
                ? localStorage.getItem("refreshToken")
                : null;
            return rt ? { refreshToken: rt } : {};
          } catch {
            return {};
          }
        })(),
      }),
    }),

    // POST /auth/logout
    logout: builder.mutation<{ success: boolean; message: string }, void>({
      query: () => ({
        url: "/auth/logout",
        method: "POST",
      }),
      invalidatesTags: ["Auth"],
    }),

    // GET /auth/users  (admin / superAdmin only)
    getUsers: builder.query<
      GetUsersResponse,
      { page?: number; limit?: number; searchTerm?: string }
    >({
      query: (params) => ({
        url: "/auth/users",
        method: "GET",
        params,
      }),
      providesTags: ["User"],
    }),

    // PATCH /auth/change-role  (admin / superAdmin)
    changeRole: builder.mutation<
      { success: boolean; message: string },
      { email: string; newRole: string }
    >({
      query: (data) => ({
        url: "/auth/change-role",
        method: "PATCH",
        data,
      }),
      invalidatesTags: ["User"],
    }),

    // DELETE /auth/delete-user/:id  (superAdmin)
    deleteUser: builder.mutation<{ success: boolean; message: string }, string>(
      {
        query: (id) => ({
          url: `/auth/delete-user/${id}`,
          method: "DELETE",
        }),
        invalidatesTags: ["User"],
      },
    ),
  }),
});

export const {
  useLoginMutation,
  useRegisterMutation,
  useVerifyEmailMutation,
  useResendVerificationMutation,
  useForgotPasswordMutation,
  useResetPasswordMutation,
  useRefreshTokenMutation,
  useLogoutMutation,
  useGetUsersQuery,
  useChangeRoleMutation,
  useDeleteUserMutation,
} = authApi;
