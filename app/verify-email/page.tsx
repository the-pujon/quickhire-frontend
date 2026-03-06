"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion } from "motion/react";
import { MailCheck, ArrowRight, RefreshCw, ShieldCheck } from "lucide-react";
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

  const [chars, setChars] = useState<string[]>(Array(CODE_LENGTH).fill(""));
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

  // Accept A-Z and 0-9, auto-uppercase (e.g. C01FBE format)
  const handleCharChange = useCallback(
    (idx: number, val: string) => {
      const char = val
        .replace(/[^A-Za-z0-9]/g, "")
        .toUpperCase()
        .slice(-1);
      const next = [...chars];
      next[idx] = char;
      setChars(next);
      if (char && idx < CODE_LENGTH - 1) {
        inputRefs.current[idx + 1]?.focus();
      }
    },
    [chars],
  );

  function handleKeyDown(
    idx: number,
    e: React.KeyboardEvent<HTMLInputElement>,
  ) {
    if (e.key === "Backspace" && !chars[idx] && idx > 0) {
      inputRefs.current[idx - 1]?.focus();
    }
    // Arrow navigation
    if (e.key === "ArrowLeft" && idx > 0) {
      e.preventDefault();
      inputRefs.current[idx - 1]?.focus();
    }
    if (e.key === "ArrowRight" && idx < CODE_LENGTH - 1) {
      e.preventDefault();
      inputRefs.current[idx + 1]?.focus();
    }
  }

  function handlePaste(e: React.ClipboardEvent) {
    e.preventDefault();
    const pasted = e.clipboardData
      .getData("text")
      .replace(/[^A-Za-z0-9]/g, "")
      .toUpperCase()
      .slice(0, CODE_LENGTH);
    const next = [...chars];
    pasted.split("").forEach((c, i) => {
      next[i] = c;
    });
    setChars(next);
    const focusIdx = Math.min(pasted.length, CODE_LENGTH - 1);
    inputRefs.current[focusIdx]?.focus();
  }

  const code = chars.join("");
  const isComplete = code.length === CODE_LENGTH;

  async function handleVerify() {
    if (!isComplete) {
      toast.error("Please enter the full 6-character code");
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
      setChars(Array(CODE_LENGTH).fill(""));
      inputRefs.current[0]?.focus();
    }
  }

  async function handleResend() {
    if (!email) return;
    try {
      await resend({ email }).unwrap();
      toast.success("New verification code sent!");
      setCountdown(RESEND_COOLDOWN);
      setChars(Array(CODE_LENGTH).fill(""));
      inputRefs.current[0]?.focus();
    } catch {
      toast.error("Failed to resend. Please try again.");
    }
  }

  return (
    <div className="min-h-screen flex overflow-hidden font-['Epilogue',sans-serif]">
      {/* ── Left – Form Panel ──────────────────────────────────────────── */}
      <main
        className="flex-1 min-w-0 flex items-center justify-center px-6 py-12 overflow-y-auto bg-[#F8F9FF]"
        id="main-content"
      >
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="w-full max-w-[420px]"
        >
          <div className="mb-9">
            <AuthLogo variant="dark" />
          </div>

          <div
            className="size-14 bg-[#F0F0FF] rounded-2xl flex items-center justify-center mb-6"
            aria-hidden="true"
          >
            <MailCheck className="size-7 text-[#4640DE]" />
          </div>

          <div className="mb-7">
            <h1 className="text-[26px] font-semibold text-[#25324B] leading-tight mb-1.5">
              Verify your email
            </h1>
            <p className="text-[14px] text-[#515B6F] leading-relaxed">
              We sent a 6-character code to{" "}
              <span className="font-semibold text-[#25324B]">
                {email || "your email"}
              </span>
              . Enter it below to activate your account.
            </p>
          </div>

          {/* Code format hint */}
          <div className="mb-4 flex items-center gap-2">
            <span className="text-[12px] text-[#8C96AC]">Format:</span>
            <span className="font-mono text-[13px] font-semibold tracking-[0.2em] text-[#4640DE] bg-[#F0F0FF] px-2 py-0.5 rounded-md">
              C 0 1 F B E
            </span>
            <span className="text-[12px] text-[#8C96AC]">
              letters &amp; numbers
            </span>
          </div>

          {/* OTP Inputs */}
          <div
            className="flex gap-3 mb-6 justify-center"
            role="group"
            aria-label="Verification code, 6 characters"
          >
            {chars.map((c, i) => (
              <input
                key={i}
                ref={(el) => {
                  inputRefs.current[i] = el;
                }}
                type="text"
                inputMode="text"
                maxLength={2}
                value={c}
                onChange={(e) => handleCharChange(i, e.target.value)}
                onKeyDown={(e) => handleKeyDown(i, e)}
                onPaste={handlePaste}
                onFocus={(e) => e.target.select()}
                aria-label={`Character ${i + 1} of ${CODE_LENGTH}`}
                autoCapitalize="characters"
                autoCorrect="off"
                spellCheck={false}
                className={[
                  "w-[52px] h-[60px] text-center font-mono text-[22px] font-bold tracking-wide",
                  "rounded-xl border transition-all duration-150 outline-none bg-white",
                  "focus-visible:ring-2 focus-visible:ring-offset-0 uppercase",
                  c
                    ? "border-[#4640DE] text-[#4640DE] bg-[#F0F0FF] focus-visible:ring-[#4640DE]/30"
                    : "border-[#D6DDEB] text-[#25324B] hover:border-[#B0B8CC] focus-visible:ring-[#4640DE]/30 focus-visible:border-[#4640DE]",
                ].join(" ")}
              />
            ))}
          </div>

          {/* Progress dots */}
          <div className="flex gap-1.5 justify-center mb-7" aria-hidden="true">
            {chars.map((c, i) => (
              <div
                key={i}
                className={`h-1.5 rounded-full transition-all duration-200 ${
                  c ? "w-5 bg-[#4640DE]" : "w-1.5 bg-[#D6DDEB]"
                }`}
              />
            ))}
          </div>

          {/* Verify button */}
          <motion.button
            onClick={handleVerify}
            disabled={isLoading || !isComplete}
            whileTap={{ scale: 0.98 }}
            className="w-full h-[52px] bg-[#4640DE] hover:bg-[#3530C9] disabled:opacity-50 disabled:cursor-not-allowed text-white text-[15px] font-semibold rounded-xl flex items-center justify-center gap-2 transition-colors shadow-md shadow-[#4640DE]/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4640DE] focus-visible:ring-offset-2"
          >
            {isLoading ? (
              <>
                <span
                  className="size-5 border-2 border-white/30 border-t-white rounded-full animate-spin"
                  aria-hidden="true"
                />
                <span className="sr-only">Verifying…</span>
                Verifying…
              </>
            ) : (
              <>
                Verify Email
                <ArrowRight className="size-4" aria-hidden="true" />
              </>
            )}
          </motion.button>

          {/* Resend */}
          <div className="text-center mt-6" aria-live="polite">
            {countdown > 0 ? (
              <p className="text-[14px] text-[#515B6F]">
                Resend code in{" "}
                <span className="font-semibold text-[#25324B] tabular-nums">
                  {countdown}s
                </span>
              </p>
            ) : (
              <button
                onClick={handleResend}
                disabled={isResending}
                className="inline-flex items-center gap-1.5 text-[14px] text-[#4640DE] font-medium hover:underline disabled:opacity-60 focus-visible:outline-none focus-visible:underline"
              >
                <RefreshCw
                  className={`size-3.5 ${isResending ? "animate-spin" : ""}`}
                  aria-hidden="true"
                />
                {isResending ? "Sending…" : "Resend verification code"}
              </button>
            )}
          </div>

          <p className="text-center text-[14px] text-[#515B6F] mt-5">
            Wrong email?{" "}
            <Link
              href="/signup"
              className="text-[#4640DE] font-semibold hover:underline focus-visible:outline-none focus-visible:underline"
            >
              Go back
            </Link>
          </p>
        </motion.div>
      </main>

      {/* ── Right – Brand Panel ────────────────────────────────────────── */}
      <aside
        className="hidden lg:flex shrink-0 w-[45%] bg-[#4640DE] flex-col items-center justify-center relative overflow-hidden px-14"
        aria-hidden="true"
      >
        <div
          className="absolute inset-0 opacity-10 pointer-events-none"
          style={{
            backgroundImage:
              "radial-gradient(circle, white 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />
        <div className="absolute -top-28 -right-28 size-80 rounded-full bg-white/10 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-20 -left-20 size-64 rounded-full bg-white/10 blur-3xl pointer-events-none" />

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.15, ease: "easeOut" }}
          className="relative z-10 text-center"
        >
          <div className="size-20 bg-white/10 border border-white/10 rounded-3xl flex items-center justify-center mx-auto mb-6">
            <ShieldCheck className="size-10 text-white" />
          </div>
          <h2 className="text-[32px] font-['Clash_Display',sans-serif] font-semibold text-white leading-[1.15] mb-4">
            Almost there!
          </h2>
          <p className="text-[15px] text-white/70 max-w-[280px] mx-auto leading-relaxed mb-8">
            Email verification keeps your account secure and ensures you receive
            important job alerts.
          </p>

          {/* Tips card */}
          <div className="bg-white/10 border border-white/10 rounded-2xl px-5 py-4 text-left">
            <p className="text-[11px] text-white/50 font-semibold uppercase tracking-widest mb-3">
              Didn&apos;t receive it?
            </p>
            <ul className="space-y-2">
              {[
                "Check your spam / junk folder",
                "Make sure you used the correct email",
                "Wait a moment — it can take 1–2 min",
                "Use the resend button after 60 seconds",
              ].map((tip) => (
                <li
                  key={tip}
                  className="text-[13px] text-white/70 flex gap-2.5"
                >
                  <span className="text-white/30 mt-px">•</span>
                  {tip}
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      </aside>
    </div>
  );
}
