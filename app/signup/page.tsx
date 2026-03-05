"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "motion/react";
import { Eye, EyeOff, Mail, Lock, User, ArrowRight, Check } from "lucide-react";
import { toast } from "sonner";
import { useRegisterMutation } from "@/redux/api/authApi";
import AuthLogo from "@/components/auth/AuthLogo";
import { getStrength } from "@/lib/utils";

const BENEFITS = [
  "Access 50,000+ exclusive job listings",
  "Direct application & status tracking",
  "Personalized job alerts via email",
  "Career growth insights & reports",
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

export default function SignUpPage() {
  const router = useRouter();
  const [register, { isLoading }] = useRegisterMutation();

  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const strength = getStrength(password);

  function clearError(field: string) {
    setErrors((p) => ({ ...p, [field]: "" }));
  }

  function validate() {
    const e: Record<string, string> = {};
    if (!username.trim()) e.username = "Username is required";
    else if (username.trim().length < 3)
      e.username = "Username must be at least 3 characters";
    if (!email.trim()) e.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      e.email = "Enter a valid email address";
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
    try {
      await register({ email, password, username }).unwrap();
      toast.success("Account created! Please verify your email.");
      router.push("/verify-email");
    } catch (err: unknown) {
      const msg =
        (err as { data?: { message?: string } })?.data?.message ||
        "Registration failed. Please try again.";
      toast.error(msg);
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

          <h1 className="text-[28px] font-semibold text-[#25324B] leading-tight mb-1">
            Create an account
          </h1>
          <p className="text-[14px] text-[#515B6F] mb-8">
            Start your journey — it&apos;s free forever
          </p>

          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            {/* Username */}
            <div>
              <label className="block text-[13px] font-medium text-[#25324B] mb-1.5">
                Username
              </label>
              <div className="relative">
                <User className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-[#A8ADB7] pointer-events-none" />
                <input
                  type="text"
                  autoComplete="username"
                  value={username}
                  onChange={(e) => {
                    setUsername(e.target.value);
                    clearError("username");
                  }}
                  placeholder="johndoe"
                  className={inputCls(!!errors.username, "pl-10 pr-4")}
                />
              </div>
              {errors.username && (
                <p className="text-[12px] text-red-500 mt-1">
                  {errors.username}
                </p>
              )}
            </div>

            {/* Email */}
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
                    clearError("email");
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
              <label className="block text-[13px] font-medium text-[#25324B] mb-1.5">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-[#A8ADB7] pointer-events-none" />
                <input
                  type={showPw ? "text" : "password"}
                  autoComplete="new-password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    clearError("password");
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
              {/* Strength bar */}
              {password && (
                <div className="mt-2">
                  <div className="flex gap-1">
                    {[1, 2, 3, 4].map((i) => (
                      <div
                        key={i}
                        className={`h-1 flex-1 rounded-full transition-colors duration-300 ${
                          i <= strength.score ? strength.color : "bg-[#E9EBEF]"
                        }`}
                      />
                    ))}
                  </div>
                  {strength.label && (
                    <p className="text-[11px] text-[#515B6F] mt-1">
                      {strength.label} password
                    </p>
                  )}
                </div>
              )}
              {errors.password && (
                <p className="text-[12px] text-red-500 mt-1">
                  {errors.password}
                </p>
              )}
            </div>

            {/* Confirm password */}
            <div>
              <label className="block text-[13px] font-medium text-[#25324B] mb-1.5">
                Confirm password
              </label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-[#A8ADB7] pointer-events-none" />
                <input
                  type={showConfirm ? "text" : "password"}
                  autoComplete="new-password"
                  value={confirm}
                  onChange={(e) => {
                    setConfirm(e.target.value);
                    clearError("confirm");
                  }}
                  placeholder="Repeat your password"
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
                <p className="text-[12px] text-red-500 mt-1">
                  {errors.confirm}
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
                  Create Account <ArrowRight className="size-4" />
                </>
              )}
            </motion.button>
          </form>

          <p className="text-center text-[14px] text-[#515B6F] mt-6">
            Already have an account?{" "}
            <Link
              href="/signin"
              className="text-[#4640DE] font-semibold hover:underline"
            >
              Sign in
            </Link>
          </p>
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
          className="relative z-10"
        >
          <h2 className="text-[36px] font-['Clash_Display',sans-serif] font-semibold text-white leading-tight mb-4 text-center">
            Join 500K+
            <br />
            professionals
          </h2>
          <p className="text-[15px] text-white/75 mb-8 text-center max-w-70 mx-auto leading-relaxed">
            Get access to exclusive job listings and powerful career tools —
            completely free.
          </p>

          {/* Benefits list */}
          <div className="space-y-3">
            {BENEFITS.map((b) => (
              <div key={b} className="flex items-center gap-3">
                <div className="size-5 rounded-full bg-white/20 flex items-center justify-center shrink-0">
                  <Check className="size-3 text-white" />
                </div>
                <span className="text-[14px] text-white/80">{b}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
