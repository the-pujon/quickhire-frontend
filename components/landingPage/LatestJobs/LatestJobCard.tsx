import React from "react";

const TAG_CONFIG: Record<
  string,
  { text: string; border?: string; bg?: string }
> = {
  "Full-Time": { text: "#56CDAD", bg: "rgba(86,205,173,0.1)" },
  Marketing: { text: "#FFB836", border: "#FFB836" },
  Design: { text: "#4640DE", border: "#4640DE" },
  Developer: { text: "#56CDAD", border: "#56CDAD" },
  Management: { text: "#4640DE", border: "#4640DE" },
};

export function Tag({ label }: { label: string }) {
  const s = TAG_CONFIG[label] ?? { text: "#515B6F", border: "#515B6F" };
  return (
    <div
      className="flex items-center justify-center px-3 py-1.5 rounded-[80px] shrink-0"
      style={{
        background: s.bg ?? "transparent",
        border: s.border ? `1.5px solid ${s.border}` : undefined,
      }}
    >
      <span
        className="font-['Epilogue',sans-serif] font-semibold leading-[1.6] text-[13px] sm:text-[14px] whitespace-nowrap"
        style={{ color: s.text }}
      >
        {label}
      </span>
    </div>
  );
}

export function Dot() {
  return (
    <svg
      className="shrink-0"
      width="4"
      height="4"
      viewBox="0 0 4 4"
      fill="none"
    >
      <circle cx="2" cy="2" r="2" fill="#515B6F" />
    </svg>
  );
}

export interface JobCardProps {
  logo: React.ReactNode;
  title: string;
  company: string;
  location: string;
  tags: string[];
}

export function JobCard({
  logo,
  title,
  company,
  location,
  tags,
}: JobCardProps) {
  return (
    <div className="bg-white w-full">
      <div className="flex gap-4 sm:gap-5 items-start px-4 sm:px-5 py-4 sm:py-5 w-full">
        {logo}
        <div className="flex flex-col gap-2 items-start min-w-0">
          <p className="font-['Epilogue',sans-serif] font-semibold leading-[1.2] text-[#25324b] text-[17px] sm:text-[20px]">
            {title}
          </p>
          <div className="flex gap-2 items-center flex-wrap">
            <span className="font-['Epilogue',sans-serif] font-normal leading-[1.6] text-[#515b6f] text-[14px] sm:text-[16px] whitespace-nowrap">
              {company}
            </span>
            <Dot />
            <span className="font-['Epilogue',sans-serif] font-normal leading-[1.6] text-[#515b6f] text-[14px] sm:text-[16px] whitespace-nowrap">
              {location}
            </span>
          </div>
          <div className="flex gap-2 items-center flex-wrap">
            {tags.map((tag) => (
              <Tag key={tag} label={tag} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
