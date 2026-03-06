"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { motion } from "motion/react";
import {
  Lock,
  Mail,
  Eye,
  EyeOff,
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  ShieldCheck,
} from "lucide-react";
import { toast } from "sonner";
import { useResetPasswordMutation } from "@/redux/api/authApi";
import AuthLogo from "@/components/auth/AuthLogo";
import { getStrength } from "@/lib/utils";

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p
      id={id}
      role="alert"
      className="flex items-center gap-1.5 text-[12px] text-red-500 mt-1.5"
    >
      <AlertCircle className="size-3.5 shrink-0" aria-hidden="true" />
      {message}
    </p>
  );
}

function inputCls(hasError: boolean, extra = "") {
  return [
    "w-full h-[52px] rounded-xl border bg-white text-[#25324B] text-[14px]",
    "placeholder:text-[#A8ADB7] transition-all duration-150 outline-none",
    "focus-visible:ring-2 focus-visible:ring-offset-0",
    hasError
      ? "border-red-400 focus-visible:ring-red-300"
      : "border-[#D6DDEB] hover:border-[#B0B8CC] focus-visible:ring-[#4640DE]/30 focus-visible:border-[#4640DE]",
    extra,
  ].join(" ");
}

const PASSWORD_TIPS = [
  "Use at least 8 characters",
  "Mix uppercase & lowercase letters",
  "Add numbers and symbols (e.g. @, #, !)",
  "Avoid common words or sequences",
];

const strengthBarColors = [
  "bg-red-400",
  "bg-orange-400",
  "bg-yellow-400",
  "bg-green-500",
];

function ResetPasswordForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const token = searchParams.get("token");

  const [resetPassword, { isLoading }] = useResetPasswordMutation();

  const [email, setEmail] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [success, setSuccess] = useState(false);

  const strength = getStrength(newPassword);

  function validate() {
    const e: Record<string, string> = {};
    if (!email.trim()) e.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      e.email = "Enter a valid email address";
    if (!newPassword) e.password = "Password is required";
    else if (newPassword.length < 6)
      e.password = "Password must be at least 6 characters";
    if (!confirm) e.confirm = "Please confirm your password";
    else if (confirm !== newPassword) e.confirm = "Passwords do not match";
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
      await resetPassword({ token, email, newPassword }).unwrap();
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
      <div className="w-full text-center" role="alert">
        <div
          className="size-14 bg-red-50 border border-red-100 rounded-2xl flex items-center justify-center mx-auto mb-6"
          aria-hidden="true"
        >
          <AlertCircle className="size-7 text-red-500" />
        </div>
        <h1 className="text-[24px] font-semibold text-[#25324B] mb-3">
          Invalid link
        </h1>
        <p className="text-[14px] text-[#515B6F] mb-8 leading-relaxed">
          This password reset link is invalid or has expired. Please request a
          new one.
        </p>
        <Link
          href="/forgot-password"
          className="inline-flex items-center gap-2 h-[52px] px-6 bg-[#4640DE] hover:bg-[#3530C9] text-white text-[14px] font-semibold rounded-xl transition-colors shadow-md shadow-[#4640DE]/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4640DE] focus-visible:ring-offset-2"
        >
          Request New Link
          <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      </div>
    );
  }

  /* Success state */
  if (success) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3 }}
        className="w-full text-center"
        role="status"
        aria-live="polite"
      >
        <div
          className="size-14 bg-green-50 border border-green-100 rounded-2xl flex items-center justify-center mx-auto mb-6"
          aria-hidden="true"
        >
          <CheckCircle2 className="size-7 text-green-500" />
        </div>
        <h1 className="text-[24px] font-semibold text-[#25324B] mb-3">
          Password reset!
        </h1>
        <p className="text-[14px] text-[#515B6F] mb-8 leading-relaxed">
          Your password has been updated. You&apos;ll be redirected to sign in
          shortly.
        </p>
        <Link
          href="/signin"
          className="inline-flex items-center gap-2 h-[52px] px-6 bg-[#4640DE] hover:bg-[#3530C9] text-white text-[14px] font-semibold rounded-xl transition-colors shadow-md shadow-[#4640DE]/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4640DE] focus-visible:ring-offset-2"
        >
          Sign In Now
          <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      </motion.div>
    );
  }

  /* Password form */
  return (
    <div className="w-full">
      <div
        className="size-14 bg-[#F0F0FF] rounded-2xl flex items-center justify-center mb-6"
        aria-hidden="true"
      >
        <Lock className="size-7 text-[#4640DE]" />
      </div>
      <div className="mb-7">
        <h1 className="text-[26px] font-semibold text-[#25324B] leading-tight mb-1.5">
          Create new password
        </h1>
        <p className="text-[14px] text-[#515B6F]">
          Your new password must be different from your previous one.
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate aria-label="Reset password form">
        <div className="space-y-4">
          {/* Email */}
          <div>
            <label
              htmlFor="reset-email"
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
                id="reset-email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setErrors((p) => ({ ...p, email: "" }));
                }}
                placeholder="you@example.com"
                aria-invalid={!!errors.email}
                aria-describedby={errors.email ? "email-error" : undefined}
                className={inputCls(!!errors.email, "pl-10 pr-4")}
              />
            </div>
            <FieldError id="email-error" message={errors.email} />
          </div>

          {/* New password */}
          <div>
            <label
              htmlFor="password"
              className="block text-[13px] font-medium text-[#25324B] mb-1.5"
            >
              New password
            </label>
            <div className="relative">
              <Lock
                className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-[#A8ADB7] pointer-events-none"
                aria-hidden="true"
              />
              <input
                id="password"
                type={showPw ? "text" : "password"}
                autoComplete="new-password"
                value={newPassword}
                onChange={(e) => {
                  setNewPassword(e.target.value);
                  setErrors((p) => ({ ...p, password: "" }));
                }}
                placeholder="Min. 6 characters"
                aria-invalid={!!errors.password}
                aria-describedby={
                  errors.password
                    ? "password-error"
                    : newPassword
                      ? "password-strength"
                      : undefined
                }
                className={inputCls(!!errors.password, "pl-10 pr-12")}
              />
              <button
                type="button"
                onClick={() => setShowPw((v) => !v)}
                aria-label={showPw ? "Hide password" : "Show password"}
                aria-pressed={showPw}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#A8ADB7] hover:text-[#515B6F] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4640DE] focus-visible:ring-offset-1 rounded"
              >
                {showPw ? (
                  <EyeOff className="size-4" aria-hidden="true" />
                ) : (
                  <Eye className="size-4" aria-hidden="true" />
                )}
              </button>
            </div>
            {/* Strength bar */}
            {newPassword && (
              <div className="mt-2" id="password-strength" aria-live="polite">
                <div className="flex gap-1 mb-1" aria-hidden="true">
                  {[1, 2, 3, 4].map((i) => (
                    <div
                      key={i}
                      className={`h-1 flex-1 rounded-full transition-all duration-300 ${
                        i <= strength.score
                          ? strengthBarColors[strength.score - 1]
                          : "bg-[#E9EBEF]"
                      }`}
                    />
                  ))}
                </div>
                {strength.label && (
                  <p className="text-[11px] text-[#515B6F]">
                    <span className="sr-only">Password strength: </span>
                    {strength.label} password
                  </p>
                )}
              </div>
            )}
            <FieldError id="password-error" message={errors.password} />
          </div>

          {/* Confirm password */}
          <div>
            <label
              htmlFor="confirm"
              className="block text-[13px] font-medium text-[#25324B] mb-1.5"
            >
              Confirm new password
            </label>
            <div className="relative">
              <Lock
                className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-[#A8ADB7] pointer-events-none"
                aria-hidden="true"
              />
              <input
                id="confirm"
                type={showConfirm ? "text" : "password"}
                autoComplete="new-password"
                value={confirm}
                onChange={(e) => {
                  setConfirm(e.target.value);
                  setErrors((p) => ({ ...p, confirm: "" }));
                }}
                placeholder="Repeat new password"
                aria-invalid={!!errors.confirm}
                aria-describedby={errors.confirm ? "confirm-error" : undefined}
                className={inputCls(!!errors.confirm, "pl-10 pr-12")}
              />
              <button
                type="button"
                onClick={() => setShowConfirm((v) => !v)}
                aria-label={showConfirm ? "Hide password" : "Show password"}
                aria-pressed={showConfirm}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#A8ADB7] hover:text-[#515B6F] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4640DE] focus-visible:ring-offset-1 rounded"
              >
                {showConfirm ? (
                  <EyeOff className="size-4" aria-hidden="true" />
                ) : (
                  <Eye className="size-4" aria-hidden="true" />
                )}
              </button>
            </div>
            <FieldError id="confirm-error" message={errors.confirm} />
          </div>
        </div>

        <motion.button
          type="submit"
          disabled={isLoading}
          whileTap={{ scale: 0.98 }}
          className="w-full h-[52px] mt-6 bg-[#4640DE] hover:bg-[#3530C9] disabled:opacity-60 disabled:cursor-not-allowed text-white text-[15px] font-semibold rounded-xl flex items-center justify-center gap-2 transition-colors shadow-md shadow-[#4640DE]/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4640DE] focus-visible:ring-offset-2"
        >
          {isLoading ? (
            <>
              <span
                className="size-5 border-2 border-white/30 border-t-white rounded-full animate-spin"
                aria-hidden="true"
              />
              <span className="sr-only">Resetting password…</span>
              Resetting…
            </>
          ) : (
            <>
              Reset Password
              <ArrowRight className="size-4" aria-hidden="true" />
            </>
          )}
        </motion.button>
      </form>

      <div className="text-center mt-6">
        <Link
          href="/signin"
          className="text-[14px] text-[#515B6F] hover:text-[#25324B] transition-colors focus-visible:outline-none focus-visible:underline"
        >
          ← Back to Sign In
        </Link>
      </div>
    </div>
  );
}

export default function ResetPasswordPage() {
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

          <Suspense
            fallback={
              <div className="space-y-4" aria-label="Loading…">
                <div className="h-8 w-48 bg-[#F0F0FF] rounded-xl animate-pulse" />
                <div className="h-4 w-64 bg-[#F0F0FF] rounded-xl animate-pulse" />
                <div className="h-[52px] bg-[#F0F0FF] rounded-xl animate-pulse" />
                <div className="h-[52px] bg-[#F0F0FF] rounded-xl animate-pulse" />
              </div>
            }
          >
            <ResetPasswordForm />
          </Suspense>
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
            <ShieldCheck className="size-10 text-white" />
          </div>
          <h2 className="text-[32px] font-['Clash_Display',sans-serif] font-semibold text-white leading-[1.15] mb-4">
            Secure your account
          </h2>
          <p className="text-[15px] text-white/70 max-w-[280px] mx-auto leading-relaxed mb-8">
            Choose a strong, unique password to keep your account and job
            applications safe.
          </p>

          <div className="bg-white/10 border border-white/10 rounded-2xl px-5 py-4 text-left">
            <p className="text-[11px] text-white/50 font-semibold uppercase tracking-widest mb-3">
              Strong password tips
            </p>
            <ul className="space-y-2">
              {PASSWORD_TIPS.map((tip) => (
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
