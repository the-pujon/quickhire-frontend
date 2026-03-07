import { type InputHTMLAttributes, type ReactNode } from "react";
import { FieldError } from "./FieldError";
import { inputCls } from "./authUtils";

interface AuthInputProps extends InputHTMLAttributes<HTMLInputElement> {
  id: string;
  label: ReactNode;
  /** Pass an unstyled Lucide icon, e.g. <Mail /> */
  icon: ReactNode;
  error?: string;
  errorId: string;
  hint?: string;
  hintId?: string;
  /** Optional node rendered to the right of the label, e.g. a "Forgot password?" link */
  rightLabel?: ReactNode;
}

export function AuthInput({
  id,
  label,
  icon,
  error,
  errorId,
  hint,
  hintId,
  rightLabel,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  className: _,
  ...rest
}: AuthInputProps) {
  const hasHint = !error && !!hint;
  return (
    <div>
      <div
        className={`flex items-center mb-1.5 ${rightLabel ? "justify-between" : ""}`}
      >
        <label
          htmlFor={id}
          className="block text-[13px] font-medium text-[#25324B]"
        >
          {label}
        </label>
        {rightLabel}
      </div>
      <div className="relative">
        {/* Icon wrapper — forces icon to 16×16 without adding extra classes to caller */}
        <span
          className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-[#A8ADB7] pointer-events-none [&>svg]:size-full"
          aria-hidden="true"
        >
          {icon}
        </span>
        <input
          id={id}
          aria-invalid={!!error}
          aria-describedby={error ? errorId : hintId}
          className={inputCls(!!error, "pl-10 pr-4")}
          {...rest}
        />
      </div>
      {hasHint && (
        <p id={hintId} className="text-[11px] text-[#8C96AC] mt-1">
          {hint}
        </p>
      )}
      <FieldError id={errorId} message={error} />
    </div>
  );
}
