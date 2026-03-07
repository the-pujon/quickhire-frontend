"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { motion } from "motion/react";
import {
  Lock,
  Mail,
  ArrowRight,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import { toast } from "sonner";
import { useResetPasswordMutation } from "@/redux/api/authApi";
import { getStrength } from "@/lib/utils";
import { AuthLayout } from "@/components/auth/AuthLayout";
import { AuthInput } from "@/components/auth/AuthInput";
import { PasswordInput } from "@/components/auth/PasswordInput";
import { PasswordStrengthBar } from "@/components/auth/PasswordStrengthBar";
import { AuthSubmitButton } from "@/components/auth/AuthSubmitButton";
import { ResetBrandPanel } from "@/components/auth/brandPanels/ResetBrandPanel";

/*      Inner form (needs Suspense for useSearchParams)                   ─ */

function ResetPasswordForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const token = searchParams.get("token");

  const [resetPassword, { isLoading }] = useResetPasswordMutation();

  const [email, setEmail] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirm, setConfirm] = useState("");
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
          <AuthInput
            id="reset-email"
            label="Email address"
            icon={<Mail />}
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setErrors((p) => ({ ...p, email: "" }));
            }}
            placeholder="you@example.com"
            error={errors.email}
            errorId="email-error"
          />
          <PasswordInput
            id="password"
            label="New password"
            value={newPassword}
            onChange={(v) => {
              setNewPassword(v);
              setErrors((p) => ({ ...p, password: "" }));
            }}
            error={errors.password}
            errorId="password-error"
            autoComplete="new-password"
            placeholder="Min. 6 characters"
            describedBy={newPassword ? "password-strength" : undefined}
            strengthBar={
              newPassword ? (
                <PasswordStrengthBar
                  score={strength.score}
                  label={strength.label}
                  id="password-strength"
                />
              ) : null
            }
          />
          <PasswordInput
            id="confirm"
            label="Confirm new password"
            value={confirm}
            onChange={(v) => {
              setConfirm(v);
              setErrors((p) => ({ ...p, confirm: "" }));
            }}
            error={errors.confirm}
            errorId="confirm-error"
            autoComplete="new-password"
            placeholder="Repeat new password"
          />
        </div>

        <AuthSubmitButton isLoading={isLoading} loadingText="Resetting…">
          Reset Password
        </AuthSubmitButton>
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

/*      Page   */

export default function ResetPasswordPage() {
  return (
    <AuthLayout brandPanel={<ResetBrandPanel />} maxWidth={420}>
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
    </AuthLayout>
  );
}
