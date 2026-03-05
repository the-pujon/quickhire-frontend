"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion } from "motion/react";
import { MailCheck, ArrowRight, RefreshCw } from "lucide-react";
import { toast } from "sonner";
import {
  useVerifyEmailMutation,
  useResendVerificationMutation,
} from "@/redux/api/authApi";
import { useSelector } from "react-redux";
import { selectPendingVerificationEmail } from "@/redux/slices/authSlice";
import AuthLogo from "@/components/auth/AuthLogo";

const CODE_LENGTH = 6;
const RESEND_COOLDOWN = 60;

export default function VerifyEmailPage() {
  const router = useRouter();
  const email = useSelector(selectPendingVerificationEmail);

  const [verify, { isLoading }] = useVerifyEmailMutation();
  const [resend, { isLoading: isResending }] = useResendVerificationMutation();

  const [digits, setDigits] = useState<string[]>(Array(CODE_LENGTH).fill(""));
  const [countdown, setCountdown] = useState(RESEND_COOLDOWN);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  // Countdown timer for resend button
  useEffect(() => {
    if (countdown <= 0) return;
    const t = setTimeout(() => setCountdown((c) => c - 1), 1000);
    return () => clearTimeout(t);
  }, [countdown]);

  // Focus first input on mount
  useEffect(() => {
    inputRefs.current[0]?.focus();
  }, []);

  const handleDigitChange = useCallback(
    (idx: number, val: string) => {
      const char = val.replace(/\D/g, "").slice(-1);
      const next = [...digits];
      next[idx] = char;
      setDigits(next);
      if (char && idx < CODE_LENGTH - 1) {
        inputRefs.current[idx + 1]?.focus();
      }
    },
    [digits],
  );

  function handleKeyDown(
    idx: number,
    e: React.KeyboardEvent<HTMLInputElement>,
  ) {
    if (e.key === "Backspace" && !digits[idx] && idx > 0) {
      inputRefs.current[idx - 1]?.focus();
    }
  }

  function handlePaste(e: React.ClipboardEvent) {
    e.preventDefault();
    const pasted = e.clipboardData
      .getData("text")
      .replace(/\D/g, "")
      .slice(0, CODE_LENGTH);
    const next = [...digits];
    pasted.split("").forEach((c, i) => {
      next[i] = c;
    });
    setDigits(next);
    const focusIdx = Math.min(pasted.length, CODE_LENGTH - 1);
    inputRefs.current[focusIdx]?.focus();
  }

  const code = digits.join("");

  async function handleVerify() {
    if (code.length < CODE_LENGTH) {
      toast.error("Please enter the full 6-digit code");
      return;
    }
    if (!email) {
      toast.error("Session expired. Please register again.");
      router.push("/signup");
      return;
    }
    try {
      await verify({ email, code }).unwrap();
      toast.success("Email verified! Welcome to QuickHire 🎉");
      router.push("/");
    } catch (err: unknown) {
      const msg =
        (err as { data?: { message?: string } })?.data?.message ||
        "Invalid or expired code. Please try again.";
      toast.error(msg);
      setDigits(Array(CODE_LENGTH).fill(""));
      inputRefs.current[0]?.focus();
    }
  }

  async function handleResend() {
    if (!email) return;
    try {
      await resend({ email }).unwrap();
      toast.success("New verification code sent!");
      setCountdown(RESEND_COOLDOWN);
    } catch {
      toast.error("Failed to resend. Please try again.");
    }
  }

  return (
    <div className="min-h-screen flex font-['Epilogue',sans-serif] bg-white">
      {/* Left - Form Panel*/}
      <div className="flex-1 flex items-center justify-center px-6 py-10 overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="w-full max-w-105"
        >
          {/* Logo */}
          <div className="mb-10">
            <AuthLogo variant="dark" />
          </div>

          {/* Icon badge */}
          <div className="size-14 bg-[#F0F0FF] rounded-2xl flex items-center justify-center mb-6">
            <MailCheck className="size-7 text-[#4640DE]" />
          </div>

          <h1 className="text-[28px] font-semibold text-[#25324B] leading-tight mb-2">
            Verify your email
          </h1>
          <p className="text-[14px] text-[#515B6F] mb-8 leading-relaxed">
            We sent a 6-digit code to{" "}
            <span className="font-medium text-[#25324B]">
              {email || "your email"}
            </span>
            . Enter it below to activate your account.
          </p>

          {/* OTP Inputs */}
          <div className="flex gap-2.5 mb-8">
            {digits.map((d, i) => (
              <input
                key={i}
                ref={(el) => {
                  inputRefs.current[i] = el;
                }}
                type="text"
                inputMode="numeric"
                maxLength={1}
                value={d}
                onChange={(e) => handleDigitChange(i, e.target.value)}
                onKeyDown={(e) => handleKeyDown(i, e)}
                onPaste={handlePaste}
                aria-label={`Digit ${i + 1}`}
                className={[
                  "flex-1 h-14 text-center text-[20px] font-semibold text-[#25324B] rounded border transition-colors bg-white focus:outline-none",
                  d ? "border-[#4640DE] bg-[#F0F0FF]" : "border-[#D6DDEB]",
                  "focus:border-[#4640DE] focus:ring-1 focus:ring-[#4640DE]",
                ].join(" ")}
              />
            ))}
          </div>

          {/* Verify button */}
          <motion.button
            onClick={handleVerify}
            disabled={isLoading || code.length < CODE_LENGTH}
            whileTap={{ scale: 0.98 }}
            className="w-full h-12 bg-[#4640DE] hover:bg-[#3530C9] disabled:opacity-60 text-white text-[15px] font-semibold rounded flex items-center justify-center gap-2 transition-colors"
          >
            {isLoading ? (
              <span className="size-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <>
                Verify Email <ArrowRight className="size-4" />
              </>
            )}
          </motion.button>

          {/* Resend */}
          <div className="text-center mt-6">
            {countdown > 0 ? (
              <p className="text-[14px] text-[#515B6F]">
                Resend code in{" "}
                <span className="font-semibold text-[#25324B]">
                  {countdown}s
                </span>
              </p>
            ) : (
              <button
                onClick={handleResend}
                disabled={isResending}
                className="inline-flex items-center gap-1.5 text-[14px] text-[#4640DE] font-medium hover:underline disabled:opacity-60"
              >
                <RefreshCw
                  className={`size-3.5 ${isResending ? "animate-spin" : ""}`}
                />
                Resend verification code
              </button>
            )}
          </div>

          <p className="text-center text-[14px] text-[#515B6F] mt-5">
            Wrong email?{" "}
            <Link
              href="/signup"
              className="text-[#4640DE] font-semibold hover:underline"
            >
              Go back
            </Link>
          </p>
        </motion.div>
      </div>

      {/* Right - Brand Panel */}
      <div className="hidden lg:flex w-[45%] bg-[#4640DE] flex-col items-center justify-center relative overflow-hidden px-12">
        <div className="absolute -top-32 -right-32 size-96 rounded-full bg-white/5 pointer-events-none" />
        <div className="absolute -bottom-20 -left-20 size-72 rounded-full bg-white/5 pointer-events-none" />

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.55, delay: 0.15, ease: "easeOut" }}
          className="relative z-10 text-center"
        >
          <div className="size-20 bg-white/10 rounded-3xl flex items-center justify-center mx-auto mb-6">
            <MailCheck className="size-10 text-white" />
          </div>
          <h2 className="text-[32px] font-['Clash_Display',sans-serif] font-semibold text-white leading-tight mb-4">
            Almost there!
          </h2>
          <p className="text-[15px] text-white/75 max-w-70 mx-auto leading-relaxed">
            Email verification keeps your account secure and ensures you receive
            important job alerts directly in your inbox.
          </p>

          {/* Tips */}
          <div className="mt-8 bg-white/10 rounded-xl p-4 text-left">
            <p className="text-[12px] text-white/60 font-medium uppercase tracking-wide mb-2">
              Didn&apos;t receive it?
            </p>
            <ul className="space-y-1.5">
              {[
                "Check your spam / junk folder",
                "Make sure you used the correct email",
                "Wait a moment — it can take 1–2 min",
              ].map((tip) => (
                <li key={tip} className="text-[13px] text-white/70 flex gap-2">
                  <span className="text-white/40">•</span>
                  {tip}
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
