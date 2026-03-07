"use client";

import { motion } from "motion/react";
import AuthLogo from "./AuthLogo";

interface AuthLayoutProps {
  children: React.ReactNode;
  brandPanel: React.ReactNode;
  /** Max-width of the form card in px. Defaults to 420 */
  maxWidth?: number;
  /** Extra classes on the outer wrapper div */
  outerClassName?: string;
  /** Extra classes on the <main> element */
  mainClassName?: string;
}

/**
 * Two-column auth layout: animated form panel on the left,
 * brand panel (passed as prop) on the right.
 * Renders AuthLogo and the page-enter animation automatically.
 */
export function AuthLayout({
  children,
  brandPanel,
  maxWidth = 420,
  outerClassName = "",
  mainClassName = "",
}: AuthLayoutProps) {
  return (
    <div
      className={`min-h-screen flex font-['Epilogue',sans-serif] ${outerClassName}`}
    >
      <main
        className={`flex-1 flex items-center justify-center px-6 py-12 overflow-y-auto bg-[#F8F9FF] ${mainClassName}`}
        id="main-content"
      >
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="w-full"
          style={{ maxWidth }}
        >
          <div className="mb-9">
            <AuthLogo variant="dark" />
          </div>
          {children}
        </motion.div>
      </main>

      {brandPanel}
    </div>
  );
}
