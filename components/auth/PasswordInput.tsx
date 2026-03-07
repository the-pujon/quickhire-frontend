"use client";

import { useState, type ReactNode } from "react";
import { Eye, EyeOff, Lock } from "lucide-react";
import { FieldError } from "./FieldError";
import { inputCls } from "./authUtils";

interface PasswordInputProps {
  id: string;
  label: ReactNode;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  errorId: string;
  autoComplete?: string;
  placeholder?: string;
  /** Node rendered to the right of the label, e.g. a "Forgot password?" link */
  rightLabel?: ReactNode;
  /** Optional node rendered between the input and error, e.g. <PasswordStrengthBar /> */
  strengthBar?: ReactNode;
  /** aria-describedby value when there is no error (e.g. strength bar id) */
  describedBy?: string;
}

export function PasswordInput({
  id,
  label,
  value,
  onChange,
  error,
  errorId,
  autoComplete = "current-password",
  placeholder = "••••••••",
  rightLabel,
  strengthBar,
  describedBy,
}: PasswordInputProps) {
  const [show, setShow] = useState(false);

  return (
    <div>
      <div
        className={`flex items-center mb-1.5 ${rightLabel ? "justify-between" : ""}`}
      >
        <label htmlFor={id} className="text-[13px] font-medium text-[#25324B]">
          {label}
        </label>
        {rightLabel}
      </div>

      <div className="relative">
        <span
          className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-[#A8ADB7] pointer-events-none [&>svg]:size-full"
          aria-hidden="true"
        >
          <Lock />
        </span>
        <input
          id={id}
          type={show ? "text" : "password"}
          autoComplete={autoComplete}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          aria-invalid={!!error}
          aria-describedby={error ? errorId : describedBy}
          className={inputCls(!!error, "pl-10 pr-12")}
        />
        <button
          type="button"
          onClick={() => setShow((v) => !v)}
          aria-label={show ? "Hide password" : "Show password"}
          aria-pressed={show}
          className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#A8ADB7] hover:text-[#515B6F] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4640DE] focus-visible:ring-offset-1 rounded"
        >
          {show ? (
            <EyeOff className="size-4" aria-hidden="true" />
          ) : (
            <Eye className="size-4" aria-hidden="true" />
          )}
        </button>
      </div>

      {strengthBar}
      <FieldError id={errorId} message={error} />
    </div>
  );
}
