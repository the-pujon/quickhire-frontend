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
} from "lucide-react";
import { toast } from "sonner";
import { useLoginMutation } from "@/redux/api/authApi";
import AuthLogo from "@/components/auth/AuthLogo";

// ── Right-panel stat cards ────────────────────────────────────────────────────
const STATS = [
  { icon: Briefcase, label: "Active Jobs", value: "50K+" },
  { icon: Users, label: "Companies", value: "10K+" },
  { icon: TrendingUp, label: "Placements", value: "500K+" },
];

// ── Input class builder ───────────────────────────────────────────────────────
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

// ─────────────────────────────────────────────────────────────────────────────

export default function SignInPage() {
  const router = useRouter();
  const [login, { isLoading }] = useLoginMutation();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<{ email?: string; password?: string }>(
    {},
  );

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

          {/* Heading */}
          <h1 className="text-[28px] font-semibold text-[#25324B] leading-tight mb-1">
            Welcome back
          </h1>
          <p className="text-[14px] text-[#515B6F] mb-8">
            Sign in to continue to your account
          </p>

          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            {/* Email */}
            <div>
              <label
                htmlFor="email"
                className="block text-[13px] font-medium text-[#25324B] mb-1.5"
              >
                Email address
              </label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-[#A8ADB7] pointer-events-none" />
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
                  className={inputCls(!!errors.email, "pl-10 pr-4")}
                />
              </div>
              {errors.email && (
                <p className="text-[12px] text-red-500 mt-1">{errors.email}</p>
              )}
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
                  className="text-[12px] text-[#4640DE] hover:underline"
                >
                  Forgot password?
                </Link>
              </div>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-[#A8ADB7] pointer-events-none" />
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
                  className={inputCls(!!errors.password, "pl-10 pr-12")}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  tabIndex={-1}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#A8ADB7] hover:text-[#515B6F] transition-colors"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? (
                    <EyeOff className="size-4" />
                  ) : (
                    <Eye className="size-4" />
                  )}
                </button>
              </div>
              {errors.password && (
                <p className="text-[12px] text-red-500 mt-1">
                  {errors.password}
                </p>
              )}
            </div>

            {/* Submit */}
            <motion.button
              type="submit"
              disabled={isLoading}
              whileTap={{ scale: 0.98 }}
              className="w-full h-12 bg-[#4640DE] hover:bg-[#3530C9] disabled:opacity-60 text-white text-[15px] font-semibold rounded flex items-center justify-center gap-2 transition-colors mt-1"
            >
              {isLoading ? (
                <span className="size-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  Sign In <ArrowRight className="size-4" />
                </>
              )}
            </motion.button>
          </form>

          {/* Sign up link */}
          <p className="text-center text-[14px] text-[#515B6F] mt-8">
            Don&apos;t have an account?{" "}
            <Link
              href="/signup"
              className="text-[#4640DE] font-semibold hover:underline"
            >
              Sign up free
            </Link>
          </p>
        </motion.div>
      </div>

      {/* ─- Right - Brand Panel*/}
      <div className="hidden lg:flex w-[45%] bg-[#4640DE] flex-col items-center justify-center relative overflow-hidden px-12">
        {/* Decorative circles */}
        <div className="absolute -top-32 -right-32 size-96 rounded-full bg-white/5 pointer-events-none" />
        <div className="absolute -bottom-20 -left-20 size-72 rounded-full bg-white/5 pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 size-150 rounded-full border border-white/5 pointer-events-none" />

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.55, delay: 0.15, ease: "easeOut" }}
          className="relative z-10 text-center"
        >
          <h2 className="text-[38px] font-['Clash_Display',sans-serif] font-semibold text-white leading-tight mb-4">
            Your dream job
            <br />
            is one click away
          </h2>
          <p className="text-[15px] text-white/75 mb-10 max-w-75 mx-auto leading-relaxed">
            Join thousands of professionals who found their perfect career match
            on QuickHire.
          </p>

          {/* Stats */}
          <div className="flex gap-4 justify-center">
            {STATS.map(({ icon: Icon, label, value }) => (
              <div
                key={label}
                className="bg-white/10 backdrop-blur-sm rounded-xl p-4 flex-1 min-w-22.5"
              >
                <Icon className="size-5 text-white/80 mx-auto mb-2" />
                <div className="text-[20px] font-bold text-white">{value}</div>
                <div className="text-[11px] text-white/60 mt-0.5">{label}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
