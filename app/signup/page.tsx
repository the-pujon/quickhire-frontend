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
  User,
  Phone,
  ArrowRight,
  Check,
  AlertCircle,
} from "lucide-react";
import { toast } from "sonner";
import { useRegisterMutation } from "@/redux/api/authApi";
import AuthLogo from "@/components/auth/AuthLogo";
import { getStrength } from "@/lib/utils";

const BENEFITS = [
  "Access 50,000+ exclusive job listings",
  "Direct application & status tracking",
  "Personalised job alerts via email",
  "Career growth insights & reports",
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

export default function SignUpPage() {
  const router = useRouter();
  const [register, { isLoading }] = useRegisterMutation();

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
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
    if (!name.trim()) e.name = "Full name is required";
    else if (!/^[a-zA-Z\s]+$/.test(name.trim()))
      e.name = "Name must only contain letters and spaces";
    if (!phone.trim()) e.phone = "Phone number is required";
    else if (!/^\d{11}$/.test(phone.trim()))
      e.phone = "Phone must be exactly 11 digits";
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
      await register({ name, phone, email, password }).unwrap();
      toast.success("Account created! Please verify your email.");
      router.push("/verify-email");
    } catch (err: unknown) {
      const msg =
        (err as { data?: { message?: string } })?.data?.message ||
        "Registration failed. Please try again.";
      toast.error(msg);
    }
  }

  const strengthBarColors = [
    "bg-red-400",
    "bg-orange-400",
    "bg-yellow-400",
    "bg-green-500",
  ];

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
          className="w-full max-w-[440px]"
        >
          <div className="mb-9">
            <AuthLogo variant="dark" />
          </div>

          <div className="mb-7">
            <h1 className="text-[26px] font-semibold text-[#25324B] leading-tight mb-1.5">
              Create an account
            </h1>
            <p className="text-[14px] text-[#515B6F]">
              Start your journey — it&apos;s free forever
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            noValidate
            aria-label="Create account form"
          >
            <div className="space-y-4">
              {/* Full Name */}
              <div>
                <label
                  htmlFor="name"
                  className="block text-[13px] font-medium text-[#25324B] mb-1.5"
                >
                  Full name
                </label>
                <div className="relative">
                  <User
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-[#A8ADB7] pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    id="name"
                    type="text"
                    autoComplete="name"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      clearError("name");
                    }}
                    placeholder="John Doe"
                    aria-invalid={!!errors.name}
                    aria-describedby={errors.name ? "name-error" : undefined}
                    className={inputCls(!!errors.name, "pl-10 pr-4")}
                  />
                </div>
                <FieldError id="name-error" message={errors.name} />
              </div>

              {/* Phone */}
              <div>
                <label
                  htmlFor="phone"
                  className="block text-[13px] font-medium text-[#25324B] mb-1.5"
                >
                  Phone number
                </label>
                <div className="relative">
                  <Phone
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-[#A8ADB7] pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    id="phone"
                    type="tel"
                    autoComplete="tel"
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value.replace(/\D/g, "").slice(0, 11));
                      clearError("phone");
                    }}
                    placeholder="01xxxxxxxxx"
                    aria-invalid={!!errors.phone}
                    aria-describedby={
                      errors.phone ? "phone-error" : "phone-hint"
                    }
                    className={inputCls(!!errors.phone, "pl-10 pr-4")}
                  />
                </div>
                {!errors.phone && (
                  <p
                    id="phone-hint"
                    className="text-[11px] text-[#8C96AC] mt-1"
                  >
                    11-digit number
                  </p>
                )}
                <FieldError id="phone-error" message={errors.phone} />
              </div>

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
                      clearError("email");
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
                <label
                  htmlFor="password"
                  className="block text-[13px] font-medium text-[#25324B] mb-1.5"
                >
                  Password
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
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      clearError("password");
                    }}
                    placeholder="Min. 6 characters"
                    aria-invalid={!!errors.password}
                    aria-describedby={
                      errors.password
                        ? "password-error"
                        : password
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
                {password && (
                  <div
                    className="mt-2"
                    id="password-strength"
                    aria-live="polite"
                  >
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
                  Confirm password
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
                      clearError("confirm");
                    }}
                    placeholder="Repeat your password"
                    aria-invalid={!!errors.confirm}
                    aria-describedby={
                      errors.confirm ? "confirm-error" : undefined
                    }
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
                  <span className="sr-only">Creating account…</span>
                  Creating account…
                </>
              ) : (
                <>
                  Create Account
                  <ArrowRight className="size-4" aria-hidden="true" />
                </>
              )}
            </motion.button>
          </form>

          <p className="text-center text-[14px] text-[#515B6F] mt-6">
            Already have an account?{" "}
            <Link
              href="/signin"
              className="text-[#4640DE] font-semibold hover:underline focus-visible:outline-none focus-visible:underline"
            >
              Sign in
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
        <div className="absolute -top-28 -right-28 size-80 rounded-full bg-white/10 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-20 -left-20 size-64 rounded-full bg-white/10 blur-3xl pointer-events-none" />

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.15, ease: "easeOut" }}
          className="relative z-10"
        >
          <h2 className="text-[36px] font-['Clash_Display',sans-serif] font-semibold text-white leading-[1.15] mb-4 text-center">
            Join 500K+
            <br />
            professionals
          </h2>
          <p className="text-[15px] text-white/70 mb-9 text-center max-w-[280px] mx-auto leading-relaxed">
            Get access to exclusive job listings and powerful career tools —
            completely free.
          </p>

          <div className="space-y-3">
            {BENEFITS.map((b) => (
              <div key={b} className="flex items-center gap-3">
                <span className="size-6 rounded-full bg-white/20 flex items-center justify-center shrink-0">
                  <Check className="size-3.5 text-white" />
                </span>
                <span className="text-[14px] text-white/80 leading-snug">
                  {b}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-8 bg-white/10 border border-white/10 rounded-2xl px-5 py-4">
            <p className="text-[11px] text-white/50 font-semibold uppercase tracking-widest mb-1.5">
              Free forever
            </p>
            <p className="text-[14px] text-white/80 leading-relaxed">
              No credit card required. Start exploring opportunities right away.
            </p>
          </div>
        </motion.div>
      </aside>
    </div>
  );
}

