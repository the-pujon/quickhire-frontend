"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "motion/react";
import {
  Eye,
  EyeOff,
  Mail,
  Lock,
  ArrowRight,
  Briefcase,
  Users,
  TrendingUp,
  AlertCircle,
  Zap,
} from "lucide-react";
import { toast } from "sonner";
import { useLoginMutation } from "@/redux/api/authApi";
import AuthLogo from "@/components/auth/AuthLogo";

const STATS = [
  { icon: Briefcase, label: "Active Jobs", value: "50K+" },
  { icon: Users, label: "Companies", value: "10K+" },
  { icon: TrendingUp, label: "Placements", value: "500K+" },
];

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

export default function SignInPage() {
  const router = useRouter();
  const [login, { isLoading }] = useLoginMutation();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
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
      const msg =
        (err as { data?: { message?: string } })?.data?.message ||
        "Could not sign in with demo account. Please try again.";
      toast.error(msg);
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
      const msg =
        (err as { data?: { message?: string } })?.data?.message ||
        "Invalid email or password";
      toast.error(msg);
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
              {/* Email */}
              <div>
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
                      setErrors((p) => ({ ...p, email: undefined }));
                    }}
                    placeholder="you@example.com"
                    aria-invalid={!!errors.email}
                    aria-describedby={errors.email ? "email-error" : undefined}
                    className={inputCls(!!errors.email, "pl-10 pr-4")}
                  />
                </div>
                <FieldError id="email-error" message={errors.email} />
              </div>

              {/* Password */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label
                    htmlFor="password"
                    className="text-[13px] font-medium text-[#25324B]"
                  >
                    Password
                  </label>
                  <Link
                    href="/forgot-password"
                    className="text-[12px] text-[#4640DE] hover:underline focus-visible:outline-none focus-visible:underline"
                  >
                    Forgot password?
                  </Link>
                </div>
                <div className="relative">
                  <Lock
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-[#A8ADB7] pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="current-password"
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      setErrors((p) => ({ ...p, password: undefined }));
                    }}
                    placeholder="••••••••"
                    aria-invalid={!!errors.password}
                    aria-describedby={
                      errors.password ? "password-error" : undefined
                    }
                    className={inputCls(!!errors.password, "pl-10 pr-12")}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                    aria-pressed={showPassword}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#A8ADB7] hover:text-[#515B6F] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4640DE] focus-visible:ring-offset-1 rounded"
                  >
                    {showPassword ? (
                      <EyeOff className="size-4" aria-hidden="true" />
                    ) : (
                      <Eye className="size-4" aria-hidden="true" />
                    )}
                  </button>
                </div>
                <FieldError id="password-error" message={errors.password} />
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
                  <span className="sr-only">Signing in…</span>
                  Signing in…
                </>
              ) : (
                <>
                  Sign In
                  <ArrowRight className="size-4" aria-hidden="true" />
                </>
              )}
            </motion.button>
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
        </motion.div>
      </main>

      {/* ── Right – Brand Panel ────────────────────────────────────────── */}
      <aside
        className="hidden lg:flex w-[45%] bg-[#4640DE] flex-col items-center justify-center relative overflow-hidden px-14"
        aria-hidden="true"
      >
        {/* Dot grid */}
        <div
          className="absolute inset-0 opacity-10 pointer-events-none"
          style={{
            backgroundImage:
              "radial-gradient(circle, white 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />
        {/* Glow blobs */}
        <div className="absolute -top-28 -right-28 size-80 rounded-full bg-white/10 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-20 -left-20 size-64 rounded-full bg-white/10 blur-3xl pointer-events-none" />

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.15, ease: "easeOut" }}
          className="relative z-10 text-center"
        >
          <h2 className="text-[38px] font-['Clash_Display',sans-serif] font-semibold text-white leading-[1.15] mb-4">
            Your dream job
            <br />
            is one click away
          </h2>
          <p className="text-[15px] text-white/70 mb-10 max-w-[300px] mx-auto leading-relaxed">
            Join thousands of professionals who found their perfect career match
            on QuickHire.
          </p>

          <div className="flex gap-3 justify-center">
            {STATS.map(({ icon: Icon, label, value }) => (
              <div
                key={label}
                className="bg-white/10 backdrop-blur-sm border border-white/10 rounded-2xl p-4 flex-1"
              >
                <Icon className="size-5 text-white/70 mx-auto mb-2.5" />
                <div className="text-[22px] font-bold text-white leading-none">
                  {value}
                </div>
                <div className="text-[11px] text-white/55 mt-1 font-medium">
                  {label}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 bg-white/10 border border-white/10 rounded-2xl px-5 py-4 text-left">
            <p className="text-[11px] text-white/50 font-semibold uppercase tracking-widest mb-2">
              Trusted by
            </p>
            <p className="text-[14px] text-white/80 leading-relaxed">
              Over{" "}
              <span className="text-white font-semibold">
                500,000 professionals
              </span>{" "}
              have launched their careers through QuickHire.
            </p>
          </div>
        </motion.div>
      </aside>
    </div>
  );
}
