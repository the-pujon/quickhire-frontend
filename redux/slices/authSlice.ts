import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { authApi, AuthUser } from "../api/authApi";
import { resetRefreshState, tokenStorage } from "@/lib/axiosBaseQuery";

interface AuthState {
  user: AuthUser | null;
  accessToken: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
  pendingVerificationEmail: string | null;
}

const initialState: AuthState = {
  user: (() => {
    if (typeof window === "undefined") return null;
    try {
      const s = localStorage.getItem("authUser");
      return s ? (JSON.parse(s) as AuthUser) : null;
    } catch {
      return null;
    }
  })(),
  accessToken: tokenStorage.getAccess(),
  isAuthenticated: !!tokenStorage.getAccess(),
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
        user?: AuthUser;
        accessToken: string;
        refreshToken?: string;
      }>,
    ) => {
      const { user, accessToken, refreshToken } = action.payload;
      if (user) {
        state.user = user;
        try {
          localStorage.setItem("authUser", JSON.stringify(user));
        } catch {}
      }
      state.accessToken = accessToken;
      state.isAuthenticated = true;
      state.error = null;
      tokenStorage.setAccess(accessToken);
      if (refreshToken) tokenStorage.setRefresh(refreshToken);
    },

    setUser: (state, action: PayloadAction<AuthUser>) => {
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
      state.isAuthenticated = false;
      state.error = null;
      state.pendingVerificationEmail = null;
      tokenStorage.clear();
      try {
        localStorage.removeItem("authUser");
      } catch {}
    },

    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    // ── Login ──────────────────────────────────────────────────────────────
    builder.addMatcher(
      authApi.endpoints.login.matchFulfilled,
      (state, action) => {
        resetRefreshState();
        const payload = action.payload.data as {
          user: AuthUser;
          accessToken: string;
          refreshToken: string;
        };
        const { user, accessToken, refreshToken } = payload;
        if (user) {
          state.user = user;
          try {
            localStorage.setItem("authUser", JSON.stringify(user));
          } catch {}
        }
        if (accessToken) {
          state.accessToken = accessToken;
          tokenStorage.setAccess(accessToken);
        }
        if (refreshToken) tokenStorage.setRefresh(refreshToken);
        state.isAuthenticated = true;
        state.error = null;
        state.isLoading = false;
      },
    );
    builder.addMatcher(authApi.endpoints.login.matchPending, (state) => {
      state.isLoading = true;
      state.error = null;
    });
    builder.addMatcher(
      authApi.endpoints.login.matchRejected,
      (state, action) => {
        state.isLoading = false;
        state.error =
          (action.payload as { data?: { message?: string } })?.data?.message ||
          "Login failed";
      },
    );

    // ── Register ───────────────────────────────────────────────────────────
    builder.addMatcher(
      authApi.endpoints.register.matchFulfilled,
      (state, action) => {
        state.isLoading = false;
        const email = (action.meta.arg as { originalArgs: { email: string } })
          .originalArgs?.email;
        if (email) state.pendingVerificationEmail = email;
      },
    );
    builder.addMatcher(authApi.endpoints.register.matchPending, (state) => {
      state.isLoading = true;
      state.error = null;
    });
    builder.addMatcher(
      authApi.endpoints.register.matchRejected,
      (state, action) => {
        state.isLoading = false;
        state.error =
          (action.payload as { data?: { message?: string } })?.data?.message ||
          "Registration failed";
      },
    );

    // ── Verify Email ───────────────────────────────────────────────────────
    builder.addMatcher(
      authApi.endpoints.verifyEmail.matchFulfilled,
      (state, action) => {
        const { user } = action.payload.data;
        if (user) {
          state.user = user;
          try {
            localStorage.setItem("authUser", JSON.stringify(user));
          } catch {}
        }
        state.isAuthenticated = true;
        state.pendingVerificationEmail = null;
        state.error = null;
        state.isLoading = false;
      },
    );

    // ── Logout ─────────────────────────────────────────────────────────────
    builder.addMatcher(authApi.endpoints.logout.matchFulfilled, (state) => {
      state.user = null;
      state.accessToken = null;
      state.isAuthenticated = false;
      state.error = null;
      tokenStorage.clear();
      try {
        localStorage.removeItem("authUser");
      } catch {}
    });

    // ── Refresh Token ──────────────────────────────────────────────────────
    builder.addMatcher(
      authApi.endpoints.refreshToken.matchFulfilled,
      (state, action) => {
        const { accessToken, refreshToken } = action.payload.data;
        if (accessToken) {
          state.accessToken = accessToken;
          state.isAuthenticated = true;
          tokenStorage.setAccess(accessToken);
        }
        if (refreshToken) {
          tokenStorage.setRefresh(refreshToken);
        }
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

// ─── Selectors ────────────────────────────────────────────────────────────────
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
