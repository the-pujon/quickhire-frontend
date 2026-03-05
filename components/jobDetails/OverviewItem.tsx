"use client";

import { memo } from "react";

export interface OverviewItemProps {
  icon: React.ElementType;
  label: string;
  value: string;
}

const OverviewItem = memo(function OverviewItem({
  icon: Icon,
  label,
  value,
}: OverviewItemProps) {
  return (
    <div className="flex items-start gap-3 py-3.5 first:pt-0 last:pb-0">
      <div
        aria-hidden="true"
        className="w-9 h-9 rounded-xl bg-[#F0F0FF] flex items-center justify-center shrink-0 mt-0.5"
      >
        <Icon className="w-3.75 h-3.75 text-[#4640DE]" />
      </div>
      <div className="min-w-0">
        <p className="text-[11px] font-medium text-[#8C96AC] font-['Epilogue',sans-serif] uppercase tracking-[0.07em]">
          {label}
        </p>
        <p className="text-[13.5px] font-semibold text-[#25324B] font-['Epilogue',sans-serif] mt-0.5 truncate">
          {value}
        </p>
      </div>
    </div>
  );
});

export default OverviewItem;
