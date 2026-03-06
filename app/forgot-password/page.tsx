"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import {
  Mail,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import { toast } from "sonner";
import { useForgotPasswordMutation } from "@/redux/api/authApi";
import AuthLogo from "@/components/auth/AuthLogo";

export default function ForgotPasswordPage() {
  const [forgotPassword, { isLoading }] = useForgotPasswordMutation();

  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState("");
  const [sent, setSent] = useState(false);

  function validate() {
    if (!email.trim()) {
      setEmailError("Email is required");
      return false;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setEmailError("Enter a valid email address");
      return false;
    }
    return true;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    try {
      await forgotPassword({ email }).unwrap();
      setSent(true);
    } catch (err: unknown) {
      toast.error(
        (err as { data?: { message?: string } })?.data?.message ||
          "Failed to send reset email. Please try again.",
      );
    }
  }

  return (
    <div className="min-h-screen flex font-['Epilogue',sans-serif]">
      {/* ── Left – Form Panel ──────────────────────────────────────────── */}
      <main
        className="flex-1 flex items-center justify-center px-6 py-12 overflow-y-auto bg-[#F8F9FF]"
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

          <AnimatePresence mode="wait">
            {sent ? (
              /* ── Success state ────────────────────────────────────────── */
              <motion.div
                key="sent"
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.3 }}
                className="text-center"
                role="status"
                aria-live="polite"
              >
                <div className="size-16 bg-green-50 border border-green-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <CheckCircle2
                    className="size-8 text-green-500"
                    aria-hidden="true"
                  />
                </div>
                <h1 className="text-[24px] font-semibold text-[#25324B] mb-3">
                  Check your inbox
                </h1>
                <p className="text-[14px] text-[#515B6F] leading-relaxed mb-8">
                  We&apos;ve sent a reset link to{" "}
                  <span className="font-semibold text-[#25324B]">{email}</span>.
                  Follow the link in the email to reset your password.
                </p>
                <p className="text-[13px] text-[#8C96AC] mb-8">
                  Didn&apos;t receive it? Check your spam folder or{" "}
                  <button
                    onClick={() => setSent(false)}
                    className="text-[#4640DE] font-medium hover:underline focus-visible:outline-none focus-visible:underline"
                  >
                    try again
                  </button>
                  .
                </p>
                <Link
                  href="/signin"
                  className="inline-flex items-center gap-2 text-[14px] text-[#4640DE] font-medium hover:underline focus-visible:outline-none focus-visible:underline"
                >
                  <ArrowLeft className="size-4" aria-hidden="true" />
                  Back to Sign In
                </Link>
              </motion.div>
            ) : (
              /* ── Email form ───────────────────────────────────────────── */
              <motion.div
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
              >
                <div
                  className="size-14 bg-[#F0F0FF] rounded-2xl flex items-center justify-center mb-6"
                  aria-hidden="true"
                >
                  <Mail className="size-7 text-[#4640DE]" />
                </div>

                <div className="mb-7">
                  <h1 className="text-[26px] font-semibold text-[#25324B] leading-tight mb-1.5">
                    Forgot password?
                  </h1>
                  <p className="text-[14px] text-[#515B6F]">
                    No worries — we&apos;ll send a reset link to your email.
                  </p>
                </div>

                <form
                  onSubmit={handleSubmit}
                  noValidate
                  aria-label="Forgot password form"
                >
                  <div className="mb-5">
                    <label
                      htmlFor="email"
                      className="block text-[13px] font-medium text-[#25324B] mb-1.5"
                    >
                      Email address
                    </label>
                    <div className="relative">
                      <Mail
                        className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-[#A8ADB7] pointer-events-none"
                        aria-hidden="true"
                      />
                      <input
                        id="email"
                        type="email"
                        autoComplete="email"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          setEmailError("");
                        }}
                        placeholder="you@example.com"
                        aria-invalid={!!emailError}
                        aria-describedby={
                          emailError ? "email-error" : undefined
                        }
                        className={[
                          "w-full h-[52px] pl-10 pr-4 rounded-xl border bg-white text-[#25324B] text-[14px]",
                          "placeholder:text-[#A8ADB7] transition-all duration-150 outline-none",
                          "focus-visible:ring-2 focus-visible:ring-offset-0",
                          emailError
                            ? "border-red-400 focus-visible:ring-red-300"
                            : "border-[#D6DDEB] hover:border-[#B0B8CC] focus-visible:ring-[#4640DE]/30 focus-visible:border-[#4640DE]",
                        ].join(" ")}
                      />
                    </div>
                    {emailError && (
                      <p
                        id="email-error"
                        role="alert"
                        className="flex items-center gap-1.5 text-[12px] text-red-500 mt-1.5"
                      >
                        <AlertCircle
                          className="size-3.5 shrink-0"
                          aria-hidden="true"
                        />
                        {emailError}
                      </p>
                    )}
                  </div>

                  <motion.button
                    type="submit"
                    disabled={isLoading}
                    whileTap={{ scale: 0.98 }}
                    className="w-full h-[52px] bg-[#4640DE] hover:bg-[#3530C9] disabled:opacity-60 disabled:cursor-not-allowed text-white text-[15px] font-semibold rounded-xl flex items-center justify-center gap-2 transition-colors shadow-md shadow-[#4640DE]/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4640DE] focus-visible:ring-offset-2"
                  >
                    {isLoading ? (
                      <>
                        <span
                          className="size-5 border-2 border-white/30 border-t-white rounded-full animate-spin"
                          aria-hidden="true"
                        />
                        <span className="sr-only">Sending reset link…</span>
                        Sending…
                      </>
                    ) : (
                      <>
                        Send Reset Link
                        <ArrowRight className="size-4" aria-hidden="true" />
                      </>
                    )}
                  </motion.button>
                </form>

                <div className="text-center mt-7">
                  <Link
                    href="/signin"
                    className="inline-flex items-center gap-2 text-[14px] text-[#515B6F] hover:text-[#25324B] transition-colors focus-visible:outline-none focus-visible:underline"
                  >
                    <ArrowLeft className="size-4" aria-hidden="true" />
                    Back to Sign In
                  </Link>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </main>

      {/* ── Right – Brand Panel ────────────────────────────────────────── */}
      <aside
        className="hidden lg:flex w-[45%] bg-[#4640DE] flex-col items-center justify-center relative overflow-hidden px-14"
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
            <Mail className="size-10 text-white" />
          </div>
          <h2 className="text-[32px] font-['Clash_Display',sans-serif] font-semibold text-white leading-[1.15] mb-4">
            Password recovery
          </h2>
          <p className="text-[15px] text-white/70 max-w-[280px] mx-auto leading-relaxed mb-8">
            Reset links expire in 1 hour. Check your spam folder if you
            don&apos;t see our email within a few minutes.
          </p>

          <div className="bg-white/10 border border-white/10 rounded-2xl px-5 py-4 text-left">
            <p className="text-[11px] text-white/50 font-semibold uppercase tracking-widest mb-2">
              Security tip
            </p>
            <p className="text-[13px] text-white/75 leading-relaxed">
              After resetting, use a strong unique password with at least 8
              characters — mix letters, numbers, and symbols.
            </p>
          </div>
        </motion.div>
      </aside>
    </div>
  );
}

