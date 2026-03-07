"use client";

import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";

interface AuthSubmitButtonProps {
  isLoading: boolean;
  loadingText: string;
  children: React.ReactNode;
  /** Extra Tailwind classes added to the button (e.g. margin-top) */
  className?: string;
  /** Defaults to "submit" */
  type?: "submit" | "button";
  onClick?: () => void;
  disabled?: boolean;
}

export function AuthSubmitButton({
  isLoading,
  loadingText,
  children,
  className = "mt-6",
  type = "submit",
  onClick,
  disabled,
}: AuthSubmitButtonProps) {
  return (
    <motion.button
      type={type}
      disabled={disabled ?? isLoading}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className={`w-full h-[52px] bg-[#4640DE] hover:bg-[#3530C9] disabled:opacity-60 disabled:cursor-not-allowed text-white text-[15px] font-semibold rounded-xl flex items-center justify-center gap-2 transition-colors shadow-md shadow-[#4640DE]/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4640DE] focus-visible:ring-offset-2 ${className}`}
    >
      {isLoading ? (
        <>
          <span
            className="size-5 border-2 border-white/30 border-t-white rounded-full animate-spin"
            aria-hidden="true"
          />
          <span className="sr-only">{loadingText}</span>
          {loadingText}
        </>
      ) : (
        <>
          {children}
          <ArrowRight className="size-4" aria-hidden="true" />
        </>
      )}
    </motion.button>
  );
}
