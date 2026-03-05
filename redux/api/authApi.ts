import { baseApi } from "./baseApi";

// Login request/response types
interface LoginRequest {
  email: string;
  password: string;
}

// Backend wraps response in { statusCode, message, data: {...} } via TransformInterceptor
interface LoginResponse {
  data?: {
    accessToken: string;
    refreshToken: string;
    user: {
      id: string;
      email: string;
      username: string;
      role: string;
      verified: boolean;
    };
  };
  // Direct response (fallback)
  accessToken?: string;
  refreshToken?: string;
  user?: {
    id: string;
    email: string;
    username: string;
    role: string;
    verified: boolean;
  };
}

// Register request/response types
interface RegisterRequest {
  email: string;
  password: string;
  username: string;
}

interface RegisterResponse {
  message: string;
}

// Verify email request/response types
interface VerifyEmailRequest {
  email: string;
  code: string;
}

// Backend wraps response via TransformInterceptor
interface VerifyEmailResponse {
  data?: {
    message: string;
    accessToken: string;
    refreshToken: string;
    user: {
      id: string;
      email: string;
      username: string;
      role: string;
      verified: boolean;
    };
  };
  // Direct response (fallback)
  message?: string;
  accessToken?: string;
  refreshToken?: string;
  user?: {
    id: string;
    email: string;
    username: string;
    role: string;
    verified: boolean;
  };
}

// Resend verification request/response types
interface ResendVerificationRequest {
  email: string;
}

interface ResendVerificationResponse {
  message: string;
}

// Forgot password request/response types
interface ForgotPasswordRequest {
  email: string;
}

interface ForgotPasswordResponse {
  message: string;
}

// Reset password request/response types
interface ResetPasswordRequest {
  token: string;
  password: string;
}

interface ResetPasswordResponse {
  message: string;
}

// Refresh token request/response types
interface RefreshTokenRequest {
  refreshToken: string;
}

interface RefreshTokenResponse {
  accessToken: string;
  refreshToken: string;
}

export const authApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    // Login
    login: builder.mutation<LoginResponse, LoginRequest>({
      query: (credentials) => ({
        url: "/auth/login",
        method: "POST",
        data: credentials,
      }),
      invalidatesTags: ["Auth"],
    }),

    // Register
    register: builder.mutation<RegisterResponse, RegisterRequest>({
      query: (data) => ({
        url: "/auth",
        method: "POST",
        data: data,
      }),
    }),

    // Verify Email
    verifyEmail: builder.mutation<VerifyEmailResponse, VerifyEmailRequest>({
      query: (data) => ({
        url: "/auth/verify-email",
        method: "POST",
        data: data,
      }),
      invalidatesTags: ["Auth"],
    }),

    // Resend Verification Email
    resendVerification: builder.mutation<
      ResendVerificationResponse,
      ResendVerificationRequest
    >({
      query: (data) => ({
        url: "/auth/resend-verification-email",
        method: "POST",
        data: data,
      }),
    }),

    // Forgot Password
    forgotPassword: builder.mutation<
      ForgotPasswordResponse,
      ForgotPasswordRequest
    >({
      query: (data) => ({
        url: "/auth/forgot-password",
        method: "POST",
        data: data,
      }),
    }),

    // Reset Password
    resetPassword: builder.mutation<
      ResetPasswordResponse,
      ResetPasswordRequest
    >({
      query: (data) => ({
        url: "/auth/reset-password",
        method: "POST",
        data: data,
      }),
    }),

    // Refresh Token
    refreshToken: builder.mutation<RefreshTokenResponse, RefreshTokenRequest>({
      query: (data) => ({
        url: "/auth/refresh-token",
        method: "POST",
        data: data,
      }),
    }),

    // Logout
    logout: builder.mutation<{ message: string }, void>({
      query: () => ({
        url: "/auth/logout",
        method: "POST",
      }),
      invalidatesTags: ["Auth"],
    }),

    // Google OAuth - Get URL
    getGoogleAuthUrl: builder.query<
      { data?: { url: string; state: string }; url?: string; authUrl?: string },
      string | void
    >({
      query: (redirectUrl) => ({
        url: "/auth/google",
        params: redirectUrl ? { redirectUrl } : undefined,
      }),
    }),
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
  useLazyGetGoogleAuthUrlQuery,
} = authApi;
