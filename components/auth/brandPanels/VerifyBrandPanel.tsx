import { ShieldCheck } from "lucide-react";
import { AuthBrandPanel } from "@/components/auth/AuthBrandPanel";

const TIPS = [
  "Check your spam / junk folder",
  "Make sure you used the correct email",
  "Wait a moment — it can take 1–2 min",
  "Use the resend button after 60 seconds",
];

export function VerifyBrandPanel() {
  return (
    <AuthBrandPanel asideClassName="shrink-0">
      <div className="size-20 bg-white/10 border border-white/10 rounded-3xl flex items-center justify-center mx-auto mb-6">
        <ShieldCheck className="size-10 text-white" />
      </div>
      <h2 className="text-[32px] font-['Clash_Display',sans-serif] font-semibold text-white leading-[1.15] mb-4">
        Almost there!
      </h2>
      <p className="text-[15px] text-white/70 max-w-[280px] mx-auto leading-relaxed mb-8">
        Email verification keeps your account secure and ensures you receive
        important job alerts.
      </p>
      <div className="bg-white/10 border border-white/10 rounded-2xl px-5 py-4 text-left">
        <p className="text-[11px] text-white/50 font-semibold uppercase tracking-widest mb-3">
          Didn&apos;t receive it?
        </p>
        <ul className="space-y-2">
          {TIPS.map((tip) => (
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
