"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "motion/react";
import {
  X,
  Menu,
  Briefcase,
  Building2,
  ChevronRight,
  User,
  LogOut,
  ChevronDown,
} from "lucide-react";
import { toast } from "sonner";
import { useAppSelector, useAppDispatch } from "@/redux/hooks";
import {
  selectCurrentUser,
  selectIsAuthenticated,
  logout as logoutAction,
} from "@/redux/slices/authSlice";
import { useLogoutMutation } from "@/redux/api/authApi";
import svgPaths from "../imports/svg-rxuz1d5mj8";

const NAV_LINKS = [
  { href: "/jobs", label: "Find Jobs", icon: Briefcase },
  { href: "/companies", label: "Browse Companies", icon: Building2 },
];

// ─── Logo ──────────────────────────────────────────────────────────────────────

function Logo({ variant = "dark" }: { variant?: "dark" | "light" }) {
  const textColor = variant === "dark" ? "text-[#25324B]" : "text-white";
  return (
    <Link
      href="/"
      className="flex items-center gap-2.5 flex-shrink-0 group"
      aria-label="QuickHire — Home"
    >
      <div className="relative size-[32px] flex-shrink-0">
        <svg
          className="absolute block size-full"
          fill="none"
          preserveAspectRatio="none"
          viewBox="0 0 32 32"
        >
          <circle cx="16" cy="16" fill="#4640DE" r="16" />
        </svg>
        <div className="absolute inset-[68.75%_21.87%_12.5%_21.88%]">
          <div className="absolute inset-[23.47%_9.95%_0_9.95%]">
            <svg
              className="block size-full"
              fill="none"
              preserveAspectRatio="none"
              viewBox="0 0 14.4176 4.59186"
            >
              <g>
                <mask fill="white" id="path-app-header-1">
                  <path d={svgPaths.p3af5b400} />
                </mask>
                <path
                  d={svgPaths.p1f0f8d80}
                  fill="white"
                  mask="url(#path-app-header-1)"
                />
              </g>
            </svg>
          </div>
        </div>
        <div className="absolute bottom-1/4 flex items-center justify-center left-[18.75%] right-[18.75%] top-[12.5%]">
          <div className="-rotate-90 flex-none size-[20px]">
            <div className="relative size-full">
              <div className="absolute inset-[11.58%_10.24%_8.33%_11.58%]">
                <div className="absolute inset-[-6.24%_-6.39%_-6.24%_-6.4%]">
                  <svg
                    className="block size-full"
                    fill="none"
                    preserveAspectRatio="none"
                    viewBox="0 0 17.6369 18.0183"
                  >
                    <g>
                      <circle
                        cx="8.49047"
                        cy="8.49047"
                        r="7.49047"
                        stroke="white"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                      />
                      <path
                        d={svgPaths.p2101af80}
                        stroke="white"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                      />
                    </g>
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <span
        className={`font-['Red_Hat_Display',sans-serif] font-bold text-[24px] tracking-[-0.24px] ${textColor} group-hover:opacity-90 transition-opacity duration-200`}
      >
        QuickHire
      </span>
    </Link>
  );
}

// ─── User Avatar + Dropdown ────────────────────────────────────────────────────

function UserMenu() {
  const user = useAppSelector(selectCurrentUser);
  const dispatch = useAppDispatch();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const [logoutMutation] = useLogoutMutation();

  // Close on outside click
  useEffect(() => {
    function handler(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  async function handleLogout() {
    setOpen(false);
    try {
      await logoutMutation().unwrap();
    } catch {
      // ignore server error; still clear local state
    }
    dispatch(logoutAction());
    toast.success("Logged out successfully");
    router.push("/");
  }

  if (!user) return null;

  const initials = user.name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen((v) => !v)}
        className="flex items-center gap-2.5 px-3 py-2 rounded-lg hover:bg-gray-50 transition-colors duration-200 border border-transparent hover:border-[#D6DDEB]"
        aria-label="User menu"
        aria-expanded={open}
      >
        {/* Avatar */}
        <div className="size-8 rounded-full bg-[#4640DE] flex items-center justify-center text-white text-[12px] font-bold shrink-0">
          {initials}
        </div>
        <span className="hidden sm:block text-[14px] font-semibold text-[#25324B] max-w-[120px] truncate">
          {user.name}
        </span>
        <ChevronDown
          className={`size-3.5 text-[#515B6F] transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 6, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.97 }}
            transition={{ duration: 0.15 }}
            className="absolute right-0 top-full mt-1.5 w-52 bg-white rounded-xl shadow-[0_8px_24px_rgba(0,0,0,0.12)] border border-[#F0F0F0] overflow-hidden z-50"
          >
            {/* User info */}
            <div className="px-4 py-3 border-b border-[#F0F0F0]">
              <p className="text-[13px] font-semibold text-[#25324B] truncate">
                {user.name}
              </p>
              <p className="text-[11px] text-[#7C8493] truncate">{user.email}</p>
              <span className="inline-block mt-1 text-[10px] font-semibold uppercase tracking-wider bg-[#F0F0FF] text-[#4640DE] px-2 py-0.5 rounded-full">
                {user.role}
              </span>
            </div>

            {/* Profile link */}
            <Link
              href="/profile"
              onClick={() => setOpen(false)}
              className="flex items-center gap-2.5 px-4 py-2.5 text-[13px] text-[#515B6F] hover:bg-[#F8F8FF] hover:text-[#25324B] transition-colors"
            >
              <User className="size-3.5 text-[#A8ADB7]" />
              My Profile
            </Link>

            {/* Logout */}
            <button
              onClick={handleLogout}
              className="w-full flex items-center gap-2.5 px-4 py-2.5 text-[13px] text-red-500 hover:bg-red-50 transition-colors border-t border-[#F0F0F0]"
            >
              <LogOut className="size-3.5" />
              Logout
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ─── AppHeader ─────────────────────────────────────────────────────────────────

const AUTH_ROUTES = [
  "/signin",
  "/signup",
  "/verify-email",
  "/forgot-password",
  "/reset-password",
];

export function AppHeader() {
  const pathname = usePathname();
  const isAuthenticated = useAppSelector(selectIsAuthenticated);
  const [scrolled, setScrolled] = useState(() =>
    typeof window !== "undefined" ? window.scrollY > 8 : false,
  );
  const [mobileOpen, setMobileOpen] = useState(false);

  const isAuthPage =
    AUTH_ROUTES.some((r) => pathname === r) ||
    pathname.startsWith("/reset-password/");

  const handleScroll = useCallback(() => {
    setScrolled(window.scrollY > 8);
  }, []);

  useEffect(() => {
    if (isAuthPage) return;
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll, isAuthPage]);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  if (isAuthPage) return null;

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-white/95 backdrop-blur-md shadow-[0_1px_20px_rgba(0,0,0,0.06)]"
            : "bg-white"
        }`}
        role="banner"
      >
        <div className="mx-auto px-4 lg:px-[60px] xl:px-[124px] h-[78px] flex items-center justify-between max-w-[1440px]">
          {/* Logo + Desktop Nav */}
          <div className="flex items-center gap-10">
            <Logo variant="dark" />

            <nav
              className="hidden lg:flex items-center gap-1"
              aria-label="Main navigation"
            >
              {NAV_LINKS.map(({ href, label }) => {
                const isActive =
                  pathname === href || pathname.startsWith(href + "/");
                return (
                  <Link
                    key={href}
                    href={href}
                    className={`relative px-4 py-2.5 text-[16px] font-medium font-['Epilogue',sans-serif] transition-all duration-200 ${
                      isActive
                        ? "text-[#4640DE]"
                        : "text-[#515B6F] hover:text-[#25324B]"
                    }`}
                    aria-current={isActive ? "page" : undefined}
                  >
                    {label}
                    <motion.span
                      className="absolute bottom-0 left-4 right-4 h-[2px] rounded-full bg-[#4640DE]"
                      initial={false}
                      animate={{
                        scaleX: isActive ? 1 : 0,
                        opacity: isActive ? 1 : 0,
                      }}
                      transition={{ type: "spring", bounce: 0.2, duration: 0.35 }}
                      style={{ transformOrigin: "left" }}
                    />
                    {!isActive && (
                      <span className="absolute inset-0 rounded-lg bg-gray-50 opacity-0 hover:opacity-100 transition-opacity duration-200 -z-10" />
                    )}
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* Desktop Auth / User */}
          <div className="hidden lg:flex items-center gap-4 h-full">
            {isAuthenticated ? (
              <UserMenu />
            ) : (
              <>
                <Link
                  href="/signin"
                  className="px-6 py-3 font-['Epilogue',sans-serif] font-bold text-[#4640DE] text-[16px] hover:bg-[#F0F0FF] rounded transition-colors duration-200"
                >
                  Login
                </Link>
                <div aria-hidden="true" className="w-px h-12 bg-[#D6DDEB]" />
                <Link
                  href="/signup"
                  className="px-6 py-3 bg-[#4640DE] font-['Epilogue',sans-serif] font-bold text-white text-[16px] hover:bg-[#3530C9] transition-all duration-200 hover:shadow-[0_4px_14px_rgba(70,64,222,0.35)] active:scale-[0.97]"
                >
                  Sign Up
                </Link>
              </>
            )}
          </div>

          {/* Mobile menu button */}
          <button
            className="lg:hidden p-2 bg-white border border-[#D6DDEB] rounded-full hover:bg-gray-50 transition-colors duration-200 flex-shrink-0"
            onClick={() => setMobileOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={mobileOpen}
          >
            <Menu className="w-5 h-5 text-[#25324B]" />
          </button>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 bg-black/40 backdrop-blur-[2px] z-[60] lg:hidden"
              onClick={() => setMobileOpen(false)}
            />

            <motion.div
              key="drawer"
              id="mobile-nav"
              role="dialog"
              aria-modal="true"
              aria-label="Navigation menu"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
              className="fixed right-0 top-0 bottom-0 w-[300px] bg-white z-[70] shadow-2xl flex flex-col lg:hidden"
            >
              <div className="flex items-center justify-between px-5 h-[78px] border-b border-[#D6DDEB] flex-shrink-0">
                <Logo variant="dark" />
                <button
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close navigation menu"
                  className="p-2 rounded-full border border-[#D6DDEB] text-[#515B6F] hover:bg-gray-100 transition-colors duration-200"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <nav
                className="flex-1 overflow-y-auto px-4 py-5 space-y-1"
                aria-label="Mobile navigation"
              >
                {NAV_LINKS.map(({ href, label, icon: Icon }, idx) => {
                  const isActive =
                    pathname === href || pathname.startsWith(href + "/");
                  return (
                    <motion.div
                      key={href}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.05 + 0.1, duration: 0.25 }}
                    >
                      <Link
                        href={href}
                        onClick={() => setMobileOpen(false)}
                        className={`flex items-center justify-between px-4 py-3.5 rounded-xl text-[16px] font-medium font-['Epilogue',sans-serif] transition-all duration-200 group ${
                          isActive
                            ? "bg-[#F0F0FF] text-[#4640DE]"
                            : "text-[#515B6F] hover:bg-gray-50 hover:text-[#25324B]"
                        }`}
                        aria-current={isActive ? "page" : undefined}
                      >
                        <div className="flex items-center gap-3">
                          <div
                            className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 transition-colors duration-200 ${
                              isActive
                                ? "bg-[#4640DE]/10"
                                : "bg-gray-100 group-hover:bg-gray-200"
                            }`}
                          >
                            <Icon
                              className={`w-4 h-4 ${isActive ? "text-[#4640DE]" : "text-[#515B6F] group-hover:text-[#25324B]"}`}
                            />
                          </div>
                          <span>{label}</span>
                        </div>
                        <ChevronRight
                          className={`w-4 h-4 flex-shrink-0 transition-all duration-200 ${
                            isActive
                              ? "text-[#4640DE]"
                              : "text-gray-300 group-hover:text-gray-400"
                          }`}
                        />
                      </Link>
                    </motion.div>
                  );
                })}
              </nav>

              {/* Mobile footer: auth or user info */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.3 }}
                className="p-5 border-t border-[#D6DDEB] flex-shrink-0 space-y-3"
              >
                {isAuthenticated ? (
                  <MobileUserSection onClose={() => setMobileOpen(false)} />
                ) : (
                  <>
                    <Link
                      href="/signin"
                      onClick={() => setMobileOpen(false)}
                      className="block w-full py-3 font-['Epilogue',sans-serif] font-bold text-[#4640DE] text-[16px] border border-[#4640DE]/30 rounded hover:bg-[#F0F0FF] transition-all duration-200 text-center"
                    >
                      Login
                    </Link>
                    <Link
                      href="/signup"
                      onClick={() => setMobileOpen(false)}
                      className="block w-full py-3 bg-[#4640DE] font-['Epilogue',sans-serif] font-bold text-white text-[16px] hover:bg-[#3530C9] transition-all duration-200 text-center"
                    >
                      Sign Up
                    </Link>
                  </>
                )}
              </motion.div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

// ─── Mobile User Section ───────────────────────────────────────────────────────

function MobileUserSection({ onClose }: { onClose: () => void }) {
  const user = useAppSelector(selectCurrentUser);
  const dispatch = useAppDispatch();
  const router = useRouter();
  const [logoutMutation] = useLogoutMutation();

  async function handleLogout() {
    onClose();
    try {
      await logoutMutation().unwrap();
    } catch {
      // ignore
    }
    dispatch(logoutAction());
    toast.success("Logged out successfully");
    router.push("/");
  }

  if (!user) return null;

  const initials = user.name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  return (
    <div className="space-y-2">
      {/* User info card */}
      <div className="flex items-center gap-3 px-3 py-2.5 bg-[#F8F8FF] rounded-xl">
        <div className="size-9 rounded-full bg-[#4640DE] flex items-center justify-center text-white text-[12px] font-bold shrink-0">
          {initials}
        </div>
        <div className="min-w-0">
          <p className="text-[13px] font-semibold text-[#25324B] truncate">
            {user.name}
          </p>
          <p className="text-[11px] text-[#7C8493] truncate">{user.email}</p>
        </div>
      </div>
      <button
        onClick={handleLogout}
        className="w-full flex items-center justify-center gap-2 py-2.5 text-[14px] font-semibold text-red-500 border border-red-200 rounded-lg hover:bg-red-50 transition-colors"
      >
        <LogOut className="size-4" />
        Logout
      </button>
    </div>
  );
}
