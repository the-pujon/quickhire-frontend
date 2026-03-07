import { Briefcase, Users, TrendingUp } from "lucide-react";
import { AuthBrandPanel } from "@/components/auth/AuthBrandPanel";

const STATS = [
  { icon: Briefcase, label: "Active Jobs", value: "50K+" },
  { icon: Users, label: "Companies", value: "10K+" },
  { icon: TrendingUp, label: "Placements", value: "500K+" },
];

export function SignInBrandPanel() {
  return (
    <AuthBrandPanel>
      <h2 className="text-[38px] font-['Clash_Display',sans-serif] font-semibold text-white leading-[1.15] mb-4">
        Your dream job
        <br />
        is one click away
      </h2>
      <p className="text-[15px] text-white/70 mb-10 max-w-[300px] mx-auto leading-relaxed">
        Join thousands of professionals who found their perfect career match on
        QuickHire.
      </p>
      <div className="flex gap-3 justify-center">
        {STATS.map(({ icon: Icon, label, value }) => (
          <div
            key={label}
            className="bg-white/10 backdrop-blur-sm border border-white/10 rounded-2xl p-4 flex-1"
          >
            <Icon className="size-5 text-white/70 mx-auto mb-2.5" />
            <div className="text-[22px] font-bold text-white leading-none">
              {value}
            </div>
            <div className="text-[11px] text-white/55 mt-1 font-medium">
              {label}
            </div>
          </div>
        ))}
      </div>
      <div className="mt-8 bg-white/10 border border-white/10 rounded-2xl px-5 py-4 text-left">
        <p className="text-[11px] text-white/50 font-semibold uppercase tracking-widest mb-2">
          Trusted by
        </p>
        <p className="text-[14px] text-white/80 leading-relaxed">
          Over{" "}
          <span className="text-white font-semibold">
            500,000 professionals
          </span>{" "}
          have launched their careers through QuickHire.
        </p>
      </div>
    </AuthBrandPanel>
  );
}
