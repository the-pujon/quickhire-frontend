"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { MailCheck, RefreshCw } from "lucide-react";
import { toast } from "sonner";
import {
  useVerifyEmailMutation,
  useResendVerificationMutation,
} from "@/redux/api/authApi";
import { useSelector } from "react-redux";
import { selectPendingVerificationEmail } from "@/redux/slices/authSlice";
import { AuthLayout } from "@/components/auth/AuthLayout";
import { AuthSubmitButton } from "@/components/auth/AuthSubmitButton";
import { VerifyBrandPanel } from "@/components/auth/brandPanels/VerifyBrandPanel";

const CODE_LENGTH = 6;
const RESEND_COOLDOWN = 60;

/*      Page   */

export default function VerifyEmailPage() {
  const router = useRouter();
  const email = useSelector(selectPendingVerificationEmail);

  const [verify, { isLoading }] = useVerifyEmailMutation();
  const [resend, { isLoading: isResending }] = useResendVerificationMutation();

  const [chars, setChars] = useState<string[]>(Array(CODE_LENGTH).fill(""));
  const [countdown, setCountdown] = useState(RESEND_COOLDOWN);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    if (countdown <= 0) return;
    const t = setTimeout(() => setCountdown((c) => c - 1), 1000);
    return () => clearTimeout(t);
  }, [countdown]);

  useEffect(() => {
    inputRefs.current[0]?.focus();
  }, []);

  const handleCharChange = useCallback(
    (idx: number, val: string) => {
      const char = val
        .replace(/[^A-Za-z0-9]/g, "")
        .toUpperCase()
        .slice(-1);
      const next = [...chars];
      next[idx] = char;
      setChars(next);
      if (char && idx < CODE_LENGTH - 1) {
        inputRefs.current[idx + 1]?.focus();
      }
    },
    [chars],
  );

  function handleKeyDown(
    idx: number,
    e: React.KeyboardEvent<HTMLInputElement>,
  ) {
    if (e.key === "Backspace" && !chars[idx] && idx > 0) {
      inputRefs.current[idx - 1]?.focus();
    }
    if (e.key === "ArrowLeft" && idx > 0) {
      e.preventDefault();
      inputRefs.current[idx - 1]?.focus();
    }
    if (e.key === "ArrowRight" && idx < CODE_LENGTH - 1) {
      e.preventDefault();
      inputRefs.current[idx + 1]?.focus();
    }
  }

  function handlePaste(e: React.ClipboardEvent) {
    e.preventDefault();
    const pasted = e.clipboardData
      .getData("text")
      .replace(/[^A-Za-z0-9]/g, "")
      .toUpperCase()
      .slice(0, CODE_LENGTH);
    const next = [...chars];
    pasted.split("").forEach((c, i) => {
      next[i] = c;
    });
    setChars(next);
    const focusIdx = Math.min(pasted.length, CODE_LENGTH - 1);
    inputRefs.current[focusIdx]?.focus();
  }

  const code = chars.join("");
  const isComplete = code.length === CODE_LENGTH;

  async function handleVerify() {
    if (!isComplete) {
      toast.error("Please enter the full 6-character code");
      return;
    }
    if (!email) {
      toast.error("Session expired. Please register again.");
      router.push("/signup");
      return;
    }
    try {
      await verify({ email, code }).unwrap();
      toast.success("Email verified! Welcome to QuickHire 🎉");
      router.push("/");
    } catch (err: unknown) {
      toast.error(
        (err as { data?: { message?: string } })?.data?.message ||
          "Invalid or expired code. Please try again.",
      );
      setChars(Array(CODE_LENGTH).fill(""));
      inputRefs.current[0]?.focus();
    }
  }

  async function handleResend() {
    if (!email) return;
    try {
      await resend({ email }).unwrap();
      toast.success("New verification code sent!");
      setCountdown(RESEND_COOLDOWN);
      setChars(Array(CODE_LENGTH).fill(""));
      inputRefs.current[0]?.focus();
    } catch {
      toast.error("Failed to resend. Please try again.");
    }
  }

  return (
    <AuthLayout
      brandPanel={<VerifyBrandPanel />}
      maxWidth={420}
      outerClassName="overflow-hidden"
      mainClassName="min-w-0"
    >
      <div
        className="size-14 bg-[#F0F0FF] rounded-2xl flex items-center justify-center mb-6"
        aria-hidden="true"
      >
        <MailCheck className="size-7 text-[#4640DE]" />
      </div>

      <div className="mb-7">
        <h1 className="text-[26px] font-semibold text-[#25324B] leading-tight mb-1.5">
          Verify your email
        </h1>
        <p className="text-[14px] text-[#515B6F] leading-relaxed">
          We sent a 6-character code to{" "}
          <span className="font-semibold text-[#25324B]">
            {email || "your email"}
          </span>
          . Enter it below to activate your account.
        </p>
      </div>

      {/* Code format hint */}
      <div className="mb-4 flex items-center gap-2">
        <span className="text-[12px] text-[#8C96AC]">Format:</span>
        <span className="font-mono text-[13px] font-semibold tracking-[0.2em] text-[#4640DE] bg-[#F0F0FF] px-2 py-0.5 rounded-md">
          C 0 1 F B E
        </span>
        <span className="text-[12px] text-[#8C96AC]">
          letters &amp; numbers
        </span>
      </div>

      {/* OTP Inputs */}
      <div
        className="flex gap-3 mb-6 justify-center"
        role="group"
        aria-label="Verification code, 6 characters"
      >
        {chars.map((c, i) => (
          <input
            key={i}
            ref={(el) => {
              inputRefs.current[i] = el;
            }}
            type="text"
            inputMode="text"
            maxLength={2}
            value={c}
            onChange={(e) => handleCharChange(i, e.target.value)}
            onKeyDown={(e) => handleKeyDown(i, e)}
            onPaste={handlePaste}
            onFocus={(e) => e.target.select()}
            aria-label={`Character ${i + 1} of ${CODE_LENGTH}`}
            autoCapitalize="characters"
            autoCorrect="off"
            spellCheck={false}
            className={[
              "w-[52px] h-[60px] text-center font-mono text-[22px] font-bold tracking-wide",
              "rounded-xl border transition-all duration-150 outline-none bg-white",
              "focus-visible:ring-2 focus-visible:ring-offset-0 uppercase",
              c
                ? "border-[#4640DE] text-[#4640DE] bg-[#F0F0FF] focus-visible:ring-[#4640DE]/30"
                : "border-[#D6DDEB] text-[#25324B] hover:border-[#B0B8CC] focus-visible:ring-[#4640DE]/30 focus-visible:border-[#4640DE]",
            ].join(" ")}
          />
        ))}
      </div>

      {/* Progress dots */}
      <div className="flex gap-1.5 justify-center mb-7" aria-hidden="true">
        {chars.map((c, i) => (
          <div
            key={i}
            className={`h-1.5 rounded-full transition-all duration-200 ${
              c ? "w-5 bg-[#4640DE]" : "w-1.5 bg-[#D6DDEB]"
            }`}
          />
        ))}
      </div>

      <AuthSubmitButton
        type="button"
        onClick={handleVerify}
        isLoading={isLoading}
        loadingText="Verifying…"
        disabled={!isComplete}
      >
        Verify Email
      </AuthSubmitButton>

      {/* Resend */}
      <div className="text-center mt-6" aria-live="polite">
        {countdown > 0 ? (
          <p className="text-[14px] text-[#515B6F]">
            Resend code in{" "}
            <span className="font-semibold text-[#25324B] tabular-nums">
              {countdown}s
            </span>
          </p>
        ) : (
          <button
            onClick={handleResend}
            disabled={isResending}
            className="inline-flex items-center gap-1.5 text-[14px] text-[#4640DE] font-medium hover:underline disabled:opacity-60 focus-visible:outline-none focus-visible:underline"
          >
            <RefreshCw
              className={`size-3.5 ${isResending ? "animate-spin" : ""}`}
              aria-hidden="true"
            />
            {isResending ? "Sending…" : "Resend verification code"}
          </button>
        )}
      </div>

      <p className="text-center text-[14px] text-[#515B6F] mt-5">
        Wrong email?{" "}
        <Link
          href="/signup"
          className="text-[#4640DE] font-semibold hover:underline focus-visible:outline-none focus-visible:underline"
        >
          Go back
        </Link>
      </p>
    </AuthLayout>
  );
}
