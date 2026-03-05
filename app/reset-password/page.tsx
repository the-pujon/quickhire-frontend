"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { motion } from "motion/react";
import {
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import { toast } from "sonner";
import { useResetPasswordMutation } from "@/redux/api/authApi";
import AuthLogo from "@/components/auth/AuthLogo";

// Input class builder
function inputCls(hasError: boolean, extra = "") {
  return [
    "w-full h-12 rounded border text-[#25324B] text-[14px] bg-white",
    "placeholder:text-[#A8ADB7] focus:outline-none transition-colors",
    hasError
      ? "border-red-400 focus:border-red-400 focus:ring-1 focus:ring-red-400"
      : "border-[#D6DDEB] focus:border-[#4640DE] focus:ring-1 focus:ring-[#4640DE]",
    extra,
  ].join(" ");
}

function ResetPasswordForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const token = searchParams.get("token");

  const [resetPassword, { isLoading }] = useResetPasswordMutation();

  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [success, setSuccess] = useState(false);

  function validate() {
    const e: Record<string, string> = {};
    if (!password) e.password = "Password is required";
    else if (password.length < 6)
      e.password = "Password must be at least 6 characters";
    if (!confirm) e.confirm = "Please confirm your password";
    else if (confirm !== password) e.confirm = "Passwords do not match";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    if (!token) {
      toast.error("Invalid or missing reset token");
      return;
    }
    try {
      await resetPassword({ token, password }).unwrap();
      setSuccess(true);
      setTimeout(() => router.push("/signin"), 3000);
    } catch (err: unknown) {
      toast.error(
        (err as { data?: { message?: string } })?.data?.message ||
          "Failed to reset password. The link may have expired.",
      );
    }
  }

  /* Invalid / missing token */
  if (!token) {
    return (
      <div className="w-full text-center">
        <div className="size-14 bg-red-50 rounded-2xl flex items-center justify-center mx-auto mb-6">
          <AlertCircle className="size-7 text-red-500" />
        </div>
        <h1 className="text-[26px] font-semibold text-[#25324B] mb-3">
          Invalid link
        </h1>
        <p className="text-[14px] text-[#515B6F] mb-8 leading-relaxed">
          This password reset link is invalid or has expired. Please request a
          new one.
        </p>
        <Link
          href="/forgot-password"
          className="inline-flex items-center gap-2 h-12 px-6 bg-[#4640DE] hover:bg-[#3530C9] text-white text-[14px] font-semibold rounded transition-colors"
        >
          Request New Link <ArrowRight className="size-4" />
        </Link>
      </div>
    );
  }

  /* Success state */
  if (success) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.35 }}
        className="w-full text-center"
      >
        <div className="size-14 bg-green-50 rounded-2xl flex items-center justify-center mx-auto mb-6">
          <CheckCircle2 className="size-7 text-green-500" />
        </div>
        <h1 className="text-[26px] font-semibold text-[#25324B] mb-3">
          Password reset!
        </h1>
        <p className="text-[14px] text-[#515B6F] mb-8 leading-relaxed">
          Your password has been successfully updated. You&apos;ll be redirected
          to sign in shortly.
        </p>
        <Link
          href="/signin"
          className="inline-flex items-center gap-2 h-12 px-6 bg-[#4640DE] hover:bg-[#3530C9] text-white text-[14px] font-semibold rounded transition-colors"
        >
          Sign In Now <ArrowRight className="size-4" />
        </Link>
      </motion.div>
    );
  }

  /* Password form */
  return (
    <div className="w-full">
      <div className="size-14 bg-[#F0F0FF] rounded-2xl flex items-center justify-center mb-6">
        <Lock className="size-7 text-[#4640DE]" />
      </div>
      <h1 className="text-[28px] font-semibold text-[#25324B] leading-tight mb-2">
        Create new password
      </h1>
      <p className="text-[14px] text-[#515B6F] mb-8">
        Your new password must be different from your previous one.
      </p>

      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        {/* New password */}
        <div>
          <label className="block text-[13px] font-medium text-[#25324B] mb-1.5">
            New password
          </label>
          <div className="relative">
            <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-[#A8ADB7] pointer-events-none" />
            <input
              type={showPw ? "text" : "password"}
              autoComplete="new-password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setErrors((p) => ({ ...p, password: "" }));
              }}
              placeholder="Min. 6 characters"
              className={inputCls(!!errors.password, "pl-10 pr-12")}
            />
            <button
              type="button"
              onClick={() => setShowPw((v) => !v)}
              tabIndex={-1}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#A8ADB7] hover:text-[#515B6F] transition-colors"
              aria-label={showPw ? "Hide password" : "Show password"}
            >
              {showPw ? (
                <EyeOff className="size-4" />
              ) : (
                <Eye className="size-4" />
              )}
            </button>
          </div>
          {errors.password && (
            <p className="text-[12px] text-red-500 mt-1">{errors.password}</p>
          )}
        </div>

        {/* Confirm password */}
        <div>
          <label className="block text-[13px] font-medium text-[#25324B] mb-1.5">
            Confirm new password
          </label>
          <div className="relative">
            <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-[#A8ADB7] pointer-events-none" />
            <input
              type={showConfirm ? "text" : "password"}
              autoComplete="new-password"
              value={confirm}
              onChange={(e) => {
                setConfirm(e.target.value);
                setErrors((p) => ({ ...p, confirm: "" }));
              }}
              placeholder="Repeat new password"
              className={inputCls(!!errors.confirm, "pl-10 pr-12")}
            />
            <button
              type="button"
              onClick={() => setShowConfirm((v) => !v)}
              tabIndex={-1}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#A8ADB7] hover:text-[#515B6F] transition-colors"
              aria-label={showConfirm ? "Hide password" : "Show password"}
            >
              {showConfirm ? (
                <EyeOff className="size-4" />
              ) : (
                <Eye className="size-4" />
              )}
            </button>
          </div>
          {errors.confirm && (
            <p className="text-[12px] text-red-500 mt-1">{errors.confirm}</p>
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
              Reset Password <ArrowRight className="size-4" />
            </>
          )}
        </motion.button>
      </form>

      <div className="text-center mt-6">
        <Link
          href="/signin"
          className="text-[14px] text-[#515B6F] hover:text-[#25324B] transition-colors"
        >
          ← Back to Sign In
        </Link>
      </div>
    </div>
  );
}

export default function ResetPasswordPage() {
  return (
    <div className="min-h-screen flex font-['Epilogue',sans-serif] bg-white">
      {/* Left - Form Panel */}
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

          {/* useSearchParams needs Suspense boundary */}
          <Suspense
            fallback={
              <div className="space-y-4">
                <div className="h-8 w-48 bg-[#F0F0FF] rounded animate-pulse" />
                <div className="h-4 w-64 bg-[#F8F8FD] rounded animate-pulse" />
                <div className="h-12 bg-[#F8F8FD] rounded animate-pulse" />
                <div className="h-12 bg-[#F8F8FD] rounded animate-pulse" />
              </div>
            }
          >
            <ResetPasswordForm />
          </Suspense>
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
            <Lock className="size-10 text-white" />
          </div>
          <h2 className="text-[32px] font-['Clash_Display',sans-serif] font-semibold text-white leading-tight mb-4">
            Secure your account
          </h2>
          <p className="text-[15px] text-white/75 max-w-70 mx-auto leading-relaxed">
            Choose a strong, unique password to keep your account and job
            applications safe.
          </p>

          {/* Password tips */}
          <div className="mt-8 bg-white/10 rounded-xl p-4 text-left">
            <p className="text-[12px] text-white/60 font-medium uppercase tracking-wide mb-2">
              Strong password tips
            </p>
            <ul className="space-y-1.5">
              {[
                "Use at least 8 characters",
                "Mix uppercase & lowercase letters",
                "Add numbers and symbols (e.g. @, #, !)",
                "Avoid common words or sequences",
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
