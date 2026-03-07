"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Mail, Zap } from "lucide-react";
import { toast } from "sonner";
import { useLoginMutation } from "@/redux/api/authApi";
import { AuthLayout } from "@/components/auth/AuthLayout";
import { AuthInput } from "@/components/auth/AuthInput";
import { PasswordInput } from "@/components/auth/PasswordInput";
import { AuthSubmitButton } from "@/components/auth/AuthSubmitButton";
import { SignInBrandPanel } from "@/components/auth/brandPanels/SignInBrandPanel";

/*      Page      */

export default function SignInPage() {
  const router = useRouter();
  const [login, { isLoading }] = useLoginMutation();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<{ email?: string; password?: string }>(
    {},
  );

  async function handleDemoLogin() {
    const demoEmail = "pujondas1234@gmail.com";
    const demoPassword = "QN7$ED#buYEVmpr";
    setEmail(demoEmail);
    setPassword(demoPassword);
    setErrors({});
    try {
      await login({ email: demoEmail, password: demoPassword }).unwrap();
      toast.success("Welcome! You are now signed in with the demo account.");
      router.push("/");
    } catch (err: unknown) {
      toast.error(
        (err as { data?: { message?: string } })?.data?.message ||
          "Could not sign in with demo account. Please try again.",
      );
    }
  }

  function validate() {
    const e: typeof errors = {};
    if (!email.trim()) e.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      e.email = "Enter a valid email address";
    if (!password) e.password = "Password is required";
    else if (password.length < 6)
      e.password = "Password must be at least 6 characters";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    try {
      await login({ email, password }).unwrap();
      toast.success("Welcome back!");
      router.push("/");
    } catch (err: unknown) {
      toast.error(
        (err as { data?: { message?: string } })?.data?.message ||
          "Invalid email or password",
      );
    }
  }

  return (
    <AuthLayout brandPanel={<SignInBrandPanel />}>
      <div className="mb-7">
        <h1 className="text-[26px] font-semibold text-[#25324B] leading-tight mb-1.5">
          Welcome back 👋
        </h1>
        <p className="text-[14px] text-[#515B6F]">
          Sign in to continue to your account
        </p>
      </div>

      {/* Demo banner */}
      <div className="mb-6 rounded-xl border border-[#4640DE]/20 bg-white p-3.5 flex items-center justify-between gap-3 shadow-sm">
        <div className="flex items-center gap-2.5">
          <span
            className="size-8 rounded-lg bg-[#F0F0FF] flex items-center justify-center shrink-0"
            aria-hidden="true"
          >
            <Zap className="size-4 text-[#4640DE]" />
          </span>
          <div>
            <p className="text-[12px] font-semibold text-[#25324B] leading-none mb-0.5">
              Just want to explore? 👇
            </p>
            <p className="text-[11px] text-[#8C96AC]">
              Click the button — no sign up needed!
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={handleDemoLogin}
          disabled={isLoading}
          className="shrink-0 px-3 py-1.5 bg-[#4640DE] hover:bg-[#3530C9] disabled:opacity-60 disabled:cursor-not-allowed text-white text-[12px] font-semibold rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4640DE] focus-visible:ring-offset-2"
        >
          {isLoading ? "Signing in…" : "🚀 Demo Login"}
        </button>
      </div>

      <form onSubmit={handleSubmit} noValidate aria-label="Sign in form">
        <div className="space-y-4">
          <AuthInput
            id="email"
            label="Email address"
            icon={<Mail />}
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setErrors((p) => ({ ...p, email: undefined }));
            }}
            placeholder="you@example.com"
            error={errors.email}
            errorId="email-error"
          />
          <PasswordInput
            id="password"
            label="Password"
            value={password}
            onChange={(v) => {
              setPassword(v);
              setErrors((p) => ({ ...p, password: undefined }));
            }}
            error={errors.password}
            errorId="password-error"
            rightLabel={
              <Link
                href="/forgot-password"
                className="text-[12px] text-[#4640DE] hover:underline focus-visible:outline-none focus-visible:underline"
              >
                Forgot password?
              </Link>
            }
          />
        </div>
        <AuthSubmitButton isLoading={isLoading} loadingText="Signing in…">
          Sign In
        </AuthSubmitButton>
      </form>

      <p className="text-center text-[14px] text-[#515B6F] mt-7">
        Don&apos;t have an account?{" "}
        <Link
          href="/signup"
          className="text-[#4640DE] font-semibold hover:underline focus-visible:outline-none focus-visible:underline"
        >
          Sign up free
        </Link>
      </p>
    </AuthLayout>
  );
}
