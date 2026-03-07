import { ShieldCheck } from "lucide-react";
import { AuthBrandPanel } from "@/components/auth/AuthBrandPanel";

const PASSWORD_TIPS = [
  "Use at least 8 characters",
  "Mix uppercase & lowercase letters",
  "Add numbers and symbols (e.g. @, #, !)",
  "Avoid common words or sequences",
];

export function ResetBrandPanel() {
  return (
    <AuthBrandPanel>
      <div className="size-20 bg-white/10 border border-white/10 rounded-3xl flex items-center justify-center mx-auto mb-6">
        <ShieldCheck className="size-10 text-white" />
      </div>
      <h2 className="text-[32px] font-['Clash_Display',sans-serif] font-semibold text-white leading-[1.15] mb-4">
        Secure your account
      </h2>
      <p className="text-[15px] text-white/70 max-w-[280px] mx-auto leading-relaxed mb-8">
        Choose a strong, unique password to keep your account and job
        applications safe.
      </p>
      <div className="bg-white/10 border border-white/10 rounded-2xl px-5 py-4 text-left">
        <p className="text-[11px] text-white/50 font-semibold uppercase tracking-widest mb-3">
          Strong password tips
        </p>
        <ul className="space-y-2">
          {PASSWORD_TIPS.map((tip) => (
            <li key={tip} className="text-[13px] text-white/70 flex gap-2.5">
              <span className="text-white/30 mt-px">•</span>
              {tip}
            </li>
          ))}
        </ul>
      </div>
    </AuthBrandPanel>
  );
}
