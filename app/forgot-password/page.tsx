"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import { Mail, ArrowRight, ArrowLeft, CheckCircle2 } from "lucide-react";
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
    <div className="min-h-screen flex font-['Epilogue',sans-serif] bg-white">
      {/* ── Left – Form Panel ──────────────────────────────────────────────── */}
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

          <AnimatePresence mode="wait">
            {sent ? (
              /* ── Success state ──────────────────────────────────────────── */
              <motion.div
                key="sent"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.35 }}
                className="text-center"
              >
                <div className="size-16 bg-green-50 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <CheckCircle2 className="size-8 text-green-500" />
                </div>
                <h1 className="text-[26px] font-semibold text-[#25324B] mb-3">
                  Check your inbox
                </h1>
                <p className="text-[14px] text-[#515B6F] leading-relaxed mb-8">
                  We&apos;ve sent a password reset link to{" "}
                  <span className="font-medium text-[#25324B]">{email}</span>.
                  Follow the link in the email to reset your password.
                </p>
                <p className="text-[13px] text-[#8C96AC] mb-8">
                  Didn&apos;t receive it? Check your spam folder or{" "}
                  <button
                    onClick={() => setSent(false)}
                    className="text-[#4640DE] font-medium hover:underline"
                  >
                    try again
                  </button>
                  .
                </p>
                <Link
                  href="/signin"
                  className="inline-flex items-center gap-2 text-[14px] text-[#4640DE] font-medium hover:underline"
                >
                  <ArrowLeft className="size-4" /> Back to Sign In
                </Link>
              </motion.div>
            ) : (
              /* ── Email form ─────────────────────────────────────────────── */
              <motion.div
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <div className="size-14 bg-[#F0F0FF] rounded-2xl flex items-center justify-center mb-6">
                  <Mail className="size-7 text-[#4640DE]" />
                </div>

                <h1 className="text-[28px] font-semibold text-[#25324B] leading-tight mb-2">
                  Forgot password?
                </h1>
                <p className="text-[14px] text-[#515B6F] mb-8">
                  No worries — we&apos;ll send you a reset link to your email.
                </p>

                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div>
                    <label className="block text-[13px] font-medium text-[#25324B] mb-1.5">
                      Email address
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-[#A8ADB7] pointer-events-none" />
                      <input
                        type="email"
                        autoComplete="email"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          setEmailError("");
                        }}
                        placeholder="you@example.com"
                        className={[
                          "w-full h-12 pl-10 pr-4 rounded border text-[#25324B] text-[14px] bg-white",
                          "placeholder:text-[#A8ADB7] focus:outline-none transition-colors",
                          emailError
                            ? "border-red-400 focus:border-red-400 focus:ring-1 focus:ring-red-400"
                            : "border-[#D6DDEB] focus:border-[#4640DE] focus:ring-1 focus:ring-[#4640DE]",
                        ].join(" ")}
                      />
                    </div>
                    {emailError && (
                      <p className="text-[12px] text-red-500 mt-1">
                        {emailError}
                      </p>
                    )}
                  </div>

                  <motion.button
                    type="submit"
                    disabled={isLoading}
                    whileTap={{ scale: 0.98 }}
                    className="w-full h-12 bg-[#4640DE] hover:bg-[#3530C9] disabled:opacity-60 text-white text-[15px] font-semibold rounded flex items-center justify-center gap-2 transition-colors"
                  >
                    {isLoading ? (
                      <span className="size-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    ) : (
                      <>
                        Send Reset Link <ArrowRight className="size-4" />
                      </>
                    )}
                  </motion.button>
                </form>

                <div className="text-center mt-6">
                  <Link
                    href="/signin"
                    className="inline-flex items-center gap-2 text-[14px] text-[#515B6F] hover:text-[#25324B] transition-colors"
                  >
                    <ArrowLeft className="size-4" /> Back to Sign In
                  </Link>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* ── Right – Brand Panel ────────────────────────────────────────────── */}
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
            <Mail className="size-10 text-white" />
          </div>
          <h2 className="text-[32px] font-['Clash_Display',sans-serif] font-semibold text-white leading-tight mb-4">
            Password recovery
          </h2>
          <p className="text-[15px] text-white/75 max-w-70 mx-auto leading-relaxed">
            Reset links expire in 1 hour. Check your spam folder if you
            don&apos;t see our email within a few minutes.
          </p>

          {/* Info card */}
          <div className="mt-8 bg-white/10 rounded-xl p-4 text-left">
            <p className="text-[12px] text-white/60 font-medium uppercase tracking-wide mb-2">
              Security tip
            </p>
            <p className="text-[13px] text-white/70 leading-relaxed">
              After resetting, use a strong unique password with at least 8
              characters, mixing letters, numbers, and symbols.
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
