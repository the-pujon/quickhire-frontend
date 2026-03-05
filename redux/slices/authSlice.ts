import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import Cookies from "js-cookie";
import { authApi } from "../api/authApi";
import { userApi, User } from "../api/userApi";
import { resetRefreshState } from "@/lib/axiosBaseQuery";

interface AuthState {
  user: User | null;
  accessToken: string | null;
  refreshToken: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
  pendingVerificationEmail: string | null;
}

const initialState: AuthState = {
  user: null,
  accessToken:
    typeof window !== "undefined" ? Cookies.get("accessToken") || null : null,
  refreshToken:
    typeof window !== "undefined" ? Cookies.get("refreshToken") || null : null,
  isAuthenticated:
    typeof window !== "undefined" ? !!Cookies.get("accessToken") : false,
  isLoading: false,
  error: null,
  pendingVerificationEmail: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setCredentials: (
      state,
      action: PayloadAction<{
        user?: User;
        accessToken: string;
        refreshToken: string;
      }>,
    ) => {
      const { user, accessToken, refreshToken } = action.payload;
      if (user) {
        state.user = user;
      }
      state.accessToken = accessToken;
      state.refreshToken = refreshToken;
      state.isAuthenticated = true;
      state.error = null;

      // Store tokens in cookies
      Cookies.set("accessToken", accessToken, {
        expires: 1, // 1 day
        sameSite: "lax",
        secure: process.env.NODE_ENV === "production",
      });
      Cookies.set("refreshToken", refreshToken, {
        expires: 7, // 7 days
        sameSite: "lax",
        secure: process.env.NODE_ENV === "production",
      });
    },

    setUser: (state, action: PayloadAction<User>) => {
      state.user = action.payload;
    },

    setPendingVerificationEmail: (
      state,
      action: PayloadAction<string | null>,
    ) => {
      state.pendingVerificationEmail = action.payload;
    },

    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },

    logout: (state) => {
      state.user = null;
      state.accessToken = null;
      state.refreshToken = null;
      state.isAuthenticated = false;
      state.error = null;
      state.pendingVerificationEmail = null;

      // Remove cookies
      Cookies.remove("accessToken");
      Cookies.remove("refreshToken");
    },

    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    // Handle login success
    builder.addMatcher(
      authApi.endpoints.login.matchFulfilled,
      (state, action) => {
        // Reset refresh state on successful login
        resetRefreshState();

        // Handle both wrapped (TransformInterceptor) and direct response formats
        const payload = action.payload;
        const data = payload.data || payload;
        const { user, accessToken, refreshToken } = data;

        if (user) {
          state.user = user as unknown as User;
        }
        if (accessToken) {
          state.accessToken = accessToken;
        }
        if (refreshToken) {
          state.refreshToken = refreshToken;
        }
        state.isAuthenticated = true;
        state.error = null;
        state.isLoading = false;

        // Cookies are now set by the backend, but we can also set them here for redundancy
        if (accessToken) {
          Cookies.set("accessToken", accessToken, {
            expires: 1,
            sameSite: "lax",
            secure: process.env.NODE_ENV === "production",
          });
        }
        if (refreshToken) {
          Cookies.set("refreshToken", refreshToken, {
            expires: 7,
            sameSite: "lax",
            secure: process.env.NODE_ENV === "production",
          });
        }
      },
    );

    // Handle login pending
    builder.addMatcher(authApi.endpoints.login.matchPending, (state) => {
      state.isLoading = true;
      state.error = null;
    });

    // Handle login error
    builder.addMatcher(
      authApi.endpoints.login.matchRejected,
      (state, action) => {
        state.isLoading = false;
        state.error =
          (action.payload as { data?: { message?: string } })?.data?.message ||
          "Login failed";
      },
    );

    // Handle register success - set pending verification email
    builder.addMatcher(
      authApi.endpoints.register.matchFulfilled,
      (state, action) => {
        state.isLoading = false;
        // Email is in the original request
        const email = (action.meta.arg as { originalArgs: { email: string } })
          .originalArgs?.email;
        if (email) {
          state.pendingVerificationEmail = email;
        }
      },
    );

    // Handle register pending
    builder.addMatcher(authApi.endpoints.register.matchPending, (state) => {
      state.isLoading = true;
      state.error = null;
    });

    // Handle register error
    builder.addMatcher(
      authApi.endpoints.register.matchRejected,
      (state, action) => {
        state.isLoading = false;
        state.error =
          (action.payload as { data?: { message?: string } })?.data?.message ||
          "Registration failed";
      },
    );

    // Handle verify email success
    builder.addMatcher(
      authApi.endpoints.verifyEmail.matchFulfilled,
      (state, action) => {
        // Reset refresh state on successful verification/login
        resetRefreshState();

        // Handle both wrapped (TransformInterceptor) and direct response formats
        const payload = action.payload;
        const data = payload.data || payload;
        const { user, accessToken, refreshToken } = data;

        if (user) {
          state.user = user as unknown as User;
        }
        if (accessToken) {
          state.accessToken = accessToken;
        }
        if (refreshToken) {
          state.refreshToken = refreshToken;
        }
        state.isAuthenticated = true;
        state.pendingVerificationEmail = null;
        state.error = null;
        state.isLoading = false;

        // Cookies are set by the backend, but we can also set them here for redundancy
        if (accessToken) {
          Cookies.set("accessToken", accessToken, {
            expires: 1,
            sameSite: "lax",
            secure: process.env.NODE_ENV === "production",
          });
        }
        if (refreshToken) {
          Cookies.set("refreshToken", refreshToken, {
            expires: 7,
            sameSite: "lax",
            secure: process.env.NODE_ENV === "production",
          });
        }
      },
    );

    // Handle refresh token success
    builder.addMatcher(
      authApi.endpoints.refreshToken.matchFulfilled,
      (state, action) => {
        // Handle both wrapped (TransformInterceptor) and direct response formats
        const payload = action.payload;
        const data = (payload as any).data || payload;
        const { accessToken, refreshToken } = data;

        if (accessToken) {
          state.accessToken = accessToken;
        }
        if (refreshToken) {
          state.refreshToken = refreshToken;
        }

        // Update cookies
        if (accessToken) {
          Cookies.set("accessToken", accessToken, {
            expires: 1,
            sameSite: "lax",
            secure: process.env.NODE_ENV === "production",
          });
        }
        if (refreshToken) {
          Cookies.set("refreshToken", refreshToken, {
            expires: 7,
            sameSite: "lax",
            secure: process.env.NODE_ENV === "production",
          });
        }
      },
    );

    // Handle logout success
    builder.addMatcher(authApi.endpoints.logout.matchFulfilled, (state) => {
      state.user = null;
      state.accessToken = null;
      state.refreshToken = null;
      state.isAuthenticated = false;
      state.error = null;

      // Remove cookies
      Cookies.remove("accessToken");
      Cookies.remove("refreshToken");
    });

    // Handle getCurrentUser success
    builder.addMatcher(
      userApi.endpoints.getCurrentUser.matchFulfilled,
      (state, action) => {
        state.user = action.payload;
        state.isAuthenticated = true;
        state.isLoading = false;
      },
    );

    // Handle getCurrentUser pending
    builder.addMatcher(
      userApi.endpoints.getCurrentUser.matchPending,
      (state) => {
        state.isLoading = true;
      },
    );

    // Handle getCurrentUser error (token invalid)
    builder.addMatcher(
      userApi.endpoints.getCurrentUser.matchRejected,
      (state, action) => {
        state.isLoading = false;
        // If unauthorized, clear auth state
        if ((action.payload as { status?: number })?.status === 401) {
          state.user = null;
          state.accessToken = null;
          state.refreshToken = null;
          state.isAuthenticated = false;
          Cookies.remove("accessToken");
          Cookies.remove("refreshToken");
        }
      },
    );

    // Handle updateProfile success
    builder.addMatcher(
      userApi.endpoints.updateProfile.matchFulfilled,
      (state, action) => {
        if (state.user) {
          state.user.profile = action.payload;
        }
      },
    );

    // Handle updateUsername success
    builder.addMatcher(
      userApi.endpoints.updateUsername.matchFulfilled,
      (state, action) => {
        state.user = action.payload;
      },
    );
  },
});

export const {
  setCredentials,
  setUser,
  setPendingVerificationEmail,
  setError,
  logout,
  clearError,
} = authSlice.actions;

export default authSlice.reducer;

// Selectors
export const selectCurrentUser = (state: { auth: AuthState }) =>
  state.auth.user;
export const selectIsAuthenticated = (state: { auth: AuthState }) =>
  state.auth.isAuthenticated;
export const selectAccessToken = (state: { auth: AuthState }) =>
  state.auth.accessToken;
export const selectAuthError = (state: { auth: AuthState }) => state.auth.error;
export const selectAuthLoading = (state: { auth: AuthState }) =>
  state.auth.isLoading;
export const selectPendingVerificationEmail = (state: { auth: AuthState }) =>
  state.auth.pendingVerificationEmail;
