"use client";

import { motion } from "motion/react";

interface AuthBrandPanelProps {
  children: React.ReactNode;
  /** Tailwind classes for the inner motion div. Defaults to "text-center" */
  innerClassName?: string;
  /** Extra class on the <aside> for edge cases like shrink-0 */
  asideClassName?: string;
}

/**
 * Right-side brand panel shared across all auth pages.
 * Renders the purple background, dot-grid pattern, glow blobs,
 * and animated content wrapper. Pass page-specific content as children.
 */
export function AuthBrandPanel({
  children,
  innerClassName = "text-center",
  asideClassName = "",
}: AuthBrandPanelProps) {
  return (
    <aside
      className={`hidden lg:flex w-[45%] bg-[#4640DE] flex-col items-center justify-center relative overflow-hidden px-14 ${asideClassName}`}
      aria-hidden="true"
    >
      {/* Dot grid */}
      <div
        className="absolute inset-0 opacity-10 pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(circle, white 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />
      {/* Glow blobs */}
      <div className="absolute -top-28 -right-28 size-80 rounded-full bg-white/10 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-20 -left-20 size-64 rounded-full bg-white/10 blur-3xl pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, x: 30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5, delay: 0.15, ease: "easeOut" }}
        className={`relative z-10 ${innerClassName}`}
      >
        {children}
      </motion.div>
    </aside>
  );
}
