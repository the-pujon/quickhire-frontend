"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { Mail, ArrowLeft, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";
import { useForgotPasswordMutation } from "@/redux/api/authApi";
import { AuthLayout } from "@/components/auth/AuthLayout";
import { AuthInput } from "@/components/auth/AuthInput";
import { AuthSubmitButton } from "@/components/auth/AuthSubmitButton";
import { ForgotBrandPanel } from "@/components/auth/brandPanels/ForgotBrandPanel";

/*Page */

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
    <AuthLayout brandPanel={<ForgotBrandPanel />} maxWidth={420}>
      <AnimatePresence mode="wait">
        {sent ? (
          /*Success state*/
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
          /*Email form*/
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
                <AuthInput
                  id="email"
                  label="Email address"
                  icon={<Mail />}
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setEmailError("");
                  }}
                  placeholder="you@example.com"
                  error={emailError}
                  errorId="email-error"
                />
              </div>

              <AuthSubmitButton isLoading={isLoading} loadingText="Sending…">
                Send Reset Link
              </AuthSubmitButton>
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
    </AuthLayout>
  );
}
