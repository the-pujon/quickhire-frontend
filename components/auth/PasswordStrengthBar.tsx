const STRENGTH_COLORS = [
  "bg-red-400",
  "bg-orange-400",
  "bg-yellow-400",
  "bg-green-500",
];

interface PasswordStrengthBarProps {
  /** 0 = not shown, 1-4 = weak → strong */
  score: number;
  label: string;
  id?: string;
}

export function PasswordStrengthBar({
  score,
  label,
  id = "password-strength",
}: PasswordStrengthBarProps) {
  if (!score) return null;
  return (
    <div className="mt-2" id={id} aria-live="polite">
      <div className="flex gap-1 mb-1" aria-hidden="true">
        {[1, 2, 3, 4].map((i) => (
          <div
            key={i}
            className={`h-1 flex-1 rounded-full transition-all duration-300 ${
              i <= score ? STRENGTH_COLORS[score - 1] : "bg-[#E9EBEF]"
            }`}
          />
        ))}
      </div>
      {label && (
        <p className="text-[11px] text-[#515B6F]">
          <span className="sr-only">Password strength: </span>
          {label} password
        </p>
      )}
    </div>
  );
}
