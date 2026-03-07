import { Mail } from "lucide-react";
import { AuthBrandPanel } from "@/components/auth/AuthBrandPanel";

export function ForgotBrandPanel() {
  return (
    <AuthBrandPanel>
      <div className="size-20 bg-white/10 border border-white/10 rounded-3xl flex items-center justify-center mx-auto mb-6">
        <Mail className="size-10 text-white" />
      </div>
      <h2 className="text-[32px] font-['Clash_Display',sans-serif] font-semibold text-white leading-[1.15] mb-4">
        Password recovery
      </h2>
      <p className="text-[15px] text-white/70 max-w-[280px] mx-auto leading-relaxed mb-8">
        Reset links expire in 1 hour. Check your spam folder if you don&apos;t
        see our email within a few minutes.
      </p>
      <div className="bg-white/10 border border-white/10 rounded-2xl px-5 py-4 text-left">
        <p className="text-[11px] text-white/50 font-semibold uppercase tracking-widest mb-2">
          Security tip
        </p>
        <p className="text-[13px] text-white/75 leading-relaxed">
          After resetting, use a strong unique password with at least 8
          characters — mix letters, numbers, and symbols.
        </p>
      </div>
    </AuthBrandPanel>
  );
}
