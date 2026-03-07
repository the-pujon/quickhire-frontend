"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Mail, Phone, User } from "lucide-react";
import { toast } from "sonner";
import { useRegisterMutation } from "@/redux/api/authApi";
import { getStrength } from "@/lib/utils";
import { AuthLayout } from "@/components/auth/AuthLayout";
import { AuthInput } from "@/components/auth/AuthInput";
import { PasswordInput } from "@/components/auth/PasswordInput";
import { PasswordStrengthBar } from "@/components/auth/PasswordStrengthBar";
import { AuthSubmitButton } from "@/components/auth/AuthSubmitButton";
import { SignUpBrandPanel } from "@/components/auth/brandPanels/SignUpBrandPanel";

/*      Page   */

export default function SignUpPage() {
  const router = useRouter();
  const [register, { isLoading }] = useRegisterMutation();

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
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
      toast.error(
        (err as { data?: { message?: string } })?.data?.message ||
          "Registration failed. Please try again.",
      );
    }
  }

  return (
    <AuthLayout brandPanel={<SignUpBrandPanel />} maxWidth={440}>
      <div className="mb-7">
        <h1 className="text-[26px] font-semibold text-[#25324B] leading-tight mb-1.5">
          Create an account
        </h1>
        <p className="text-[14px] text-[#515B6F]">
          Start your journey — it&apos;s free forever
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate aria-label="Create account form">
        <div className="space-y-4">
          <AuthInput
            id="name"
            label="Full name"
            icon={<User />}
            type="text"
            autoComplete="name"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              clearError("name");
            }}
            placeholder="John Doe"
            error={errors.name}
            errorId="name-error"
          />
          <AuthInput
            id="phone"
            label="Phone number"
            icon={<Phone />}
            type="tel"
            autoComplete="tel"
            value={phone}
            onChange={(e) => {
              setPhone(e.target.value.replace(/\D/g, "").slice(0, 11));
              clearError("phone");
            }}
            placeholder="01xxxxxxxxx"
            error={errors.phone}
            errorId="phone-error"
            hint="11-digit number"
            hintId="phone-hint"
          />
          <AuthInput
            id="email"
            label="Email address"
            icon={<Mail />}
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              clearError("email");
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
              clearError("password");
            }}
            error={errors.password}
            errorId="password-error"
            autoComplete="new-password"
            placeholder="Min. 6 characters"
            describedBy={password ? "password-strength" : undefined}
            strengthBar={
              password ? (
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
            label="Confirm password"
            value={confirm}
            onChange={(v) => {
              setConfirm(v);
              clearError("confirm");
            }}
            error={errors.confirm}
            errorId="confirm-error"
            autoComplete="new-password"
            placeholder="Repeat your password"
          />
        </div>

        <AuthSubmitButton isLoading={isLoading} loadingText="Creating account…">
          Create Account
        </AuthSubmitButton>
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
    </AuthLayout>
  );
}
