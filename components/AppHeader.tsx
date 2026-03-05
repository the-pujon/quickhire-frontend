"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "motion/react";
import { X, Menu, Briefcase, Building2, ChevronRight } from "lucide-react";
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

  // Hide header on auth pages (they have their own full-page layouts)
  if (isAuthPage) return null;
  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-white/95 backdrop-blur-md  shadow-[0_1px_20px_rgba(0,0,0,0.06)]"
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
                    {/* Animated underline for active */}
                    <motion.span
                      className="absolute bottom-0 left-4 right-4 h-[2px] rounded-full bg-[#4640DE]"
                      initial={false}
                      animate={{
                        scaleX: isActive ? 1 : 0,
                        opacity: isActive ? 1 : 0,
                      }}
                      transition={{
                        type: "spring",
                        bounce: 0.2,
                        duration: 0.35,
                      }}
                      style={{ transformOrigin: "left" }}
                    />
                    {/* Hover bg fill */}
                    {!isActive && (
                      <span className="absolute inset-0 rounded-lg bg-gray-50 opacity-0 hover:opacity-100 transition-opacity duration-200 -z-10" />
                    )}
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* Desktop Auth */}
          <div className="hidden lg:flex items-center gap-4 h-full">
            <Link
              href="/signin"
              className="px-6 py-3 font-['Epilogue',sans-serif] font-bold text-[#4640DE] text-[16px] hover:bg-[#F0F0FF] rounded transition-colors duration-200"
              aria-label="Log in to your account"
            >
              Login
            </Link>
            <div aria-hidden="true" className="w-px h-12 bg-[#D6DDEB]" />
            <Link
              href="/signup"
              className="px-6 py-3 bg-[#4640DE] font-['Epilogue',sans-serif] font-bold text-white text-[16px] hover:bg-[#3530C9] transition-all duration-200 hover:shadow-[0_4px_14px_rgba(70,64,222,0.35)] active:scale-[0.97]"
              aria-label="Create a new account"
            >
              Sign Up
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            className="lg:hidden p-2 bg-white border border-[#D6DDEB] rounded-full hover:bg-gray-50 transition-colors duration-200 flex-shrink-0"
            onClick={() => setMobileOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
          >
            <Menu className="w-5 h-5 text-[#25324B]" aria-hidden="true" />
          </button>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 bg-black/40 backdrop-blur-[2px] z-[60] lg:hidden"
              onClick={() => setMobileOpen(false)}
              aria-hidden="true"
            />

            {/* Drawer */}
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
              {/* Drawer Header */}
              <div className="flex items-center justify-between px-5 h-[78px] border-b border-[#D6DDEB] flex-shrink-0">
                <Logo variant="dark" />
                <button
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close navigation menu"
                  className="p-2 rounded-full border border-[#D6DDEB] text-[#515B6F] hover:bg-gray-100 hover:text-[#25324B] transition-colors duration-200"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>

              {/* Drawer Nav */}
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
                              aria-hidden="true"
                            />
                          </div>
                          <span>{label}</span>
                        </div>
                        <ChevronRight
                          className={`w-4 h-4 flex-shrink-0 transition-all duration-200 ${
                            isActive
                              ? "text-[#4640DE]"
                              : "text-gray-300 group-hover:text-gray-400 group-hover:translate-x-0.5"
                          }`}
                          aria-hidden="true"
                        />
                      </Link>
                    </motion.div>
                  );
                })}
              </nav>

              {/* Drawer Footer */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.3 }}
                className="p-5 border-t border-[#D6DDEB] flex-shrink-0 space-y-3"
              >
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
                  className="block w-full py-3 bg-[#4640DE] font-['Epilogue',sans-serif] font-bold text-white text-[16px] hover:bg-[#3530C9] transition-all duration-200 hover:shadow-[0_4px_14px_rgba(70,64,222,0.35)] text-center"
                >
                  Sign Up
                </Link>
              </motion.div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
