import { Check } from "lucide-react";
import { AuthBrandPanel } from "@/components/auth/AuthBrandPanel";

const BENEFITS = [
  "Access 50,000+ exclusive job listings",
  "Direct application & status tracking",
  "Personalised job alerts via email",
  "Career growth insights & reports",
];

export function SignUpBrandPanel() {
  return (
    <AuthBrandPanel innerClassName="">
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
            <span className="text-[14px] text-white/80 leading-snug">{b}</span>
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
    </AuthBrandPanel>
  );
}
