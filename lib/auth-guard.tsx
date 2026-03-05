"use client";

import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import { useAppSelector, useAppDispatch } from "@/redux/hooks";
import {
  selectIsAuthenticated,
  selectAccessToken,
} from "@/redux/slices/authSlice";
import { useLazyGetCurrentUserQuery } from "@/redux/api/userApi";

// Public routes that don't require authentication
const PUBLIC_ROUTES = [
  "/signin",
  "/signup",
  "/verify-email",
  "/forgot-password",
  "/reset-password",
  "/",
];

export function useAuthGuard() {
  const router = useRouter();
  const pathname = usePathname();
  const dispatch = useAppDispatch();
  const isAuthenticated = useAppSelector(selectIsAuthenticated);
  const accessToken = useAppSelector(selectAccessToken);
  const [isLoading, setIsLoading] = useState(true);
  const [getCurrentUser] = useLazyGetCurrentUserQuery();

  useEffect(() => {
    const checkAuth = async () => {
      const isPublicRoute = PUBLIC_ROUTES.some(
        (route) =>
          pathname === route || pathname.startsWith("/reset-password/"),
      );

      if (accessToken && !isAuthenticated) {
        // Token exists but user not loaded, try to fetch user
        try {
          await getCurrentUser().unwrap();
        } catch (error) {
          // Token invalid, redirect to signin
          if (!isPublicRoute) {
            router.push("/signin");
          }
        }
      } else if (!isAuthenticated && !isPublicRoute) {
        // Not authenticated and trying to access protected route
        router.push("/signin");
      } else if (isAuthenticated && isPublicRoute && pathname !== "/") {
        // Authenticated but on auth page (except landing), redirect to dashboard
        router.push("/dashboard");
      }

      setIsLoading(false);
    };

    checkAuth();
  }, [isAuthenticated, accessToken, pathname, router, getCurrentUser]);

  return { isLoading, isAuthenticated };
}

interface AuthGuardProps {
  children: React.ReactNode;
  fallback?: React.ReactNode;
}

export function AuthGuard({ children, fallback = null }: AuthGuardProps) {
  const { isLoading, isAuthenticated } = useAuthGuard();

  if (isLoading) {
    return fallback;
  }

  if (!isAuthenticated) {
    return null;
  }

  return <>{children}</>;
}

export function PublicOnlyGuard({ children, fallback = null }: AuthGuardProps) {
  const { isLoading, isAuthenticated } = useAuthGuard();

  if (isLoading) {
    return fallback;
  }

  if (isAuthenticated) {
    return null;
  }

  return <>{children}</>;
}
