/*      Tag pill colours      */
const TAG_STYLES: Record<string, { bg: string; text: string }> = {
  Marketing: { bg: "rgba(235,133,51,0.1)", text: "#FFB836" },
  Design: { bg: "rgba(86,205,173,0.1)", text: "#56CDAD" },
  Business: { bg: "rgba(70,64,222,0.1)", text: "#4640DE" },
  Technology: { bg: "rgba(255,101,80,0.1)", text: "#FF6550" },
};

export function Tag({ label }: { label: string }) {
  const style = TAG_STYLES[label] ?? { bg: "#eee", text: "#333" };
  return (
    <div
      className="flex items-center justify-center px-4 py-1 rounded-[80px] shrink-0"
      style={{ background: style.bg }}
    >
      <p
        className="font-['Epilogue',sans-serif] font-semibold leading-[1.6] text-[14px] whitespace-nowrap"
        style={{ color: style.text }}
      >
        {label}
      </p>
    </div>
  );
}

export function FullTimeTag() {
  return (
    <div className="relative flex items-center justify-center px-3 py-1 shrink-0">
      <div className="absolute inset-0 border border-[#4640de] pointer-events-none" />
      <p className="font-['Epilogue',sans-serif] font-normal leading-[1.6] text-[#4640de] text-[16px] text-center whitespace-nowrap">
        Full Time
      </p>
    </div>
  );
}

export function Dot() {
  return (
    <div className="relative shrink-0 size-1">
      <svg className="absolute block size-full" fill="none" viewBox="0 0 4 4">
        <circle cx="2" cy="2" fill="#515B6F" opacity="0.3" r="2" />
      </svg>
    </div>
  );
}

/*      Job card      */
export interface JobCardProps {
  logo: React.ReactNode;
  title: string;
  company: string;
  location: string;
  description: string;
  tags: string[];
}

export function JobCard({
  logo,
  title,
  company,
  location,
  description,
  tags,
}: JobCardProps) {
  return (
    <div className="bg-white flex-1 min-w-0 relative cursor-pointer hover:shadow-md transition-shadow">
      <div className="absolute inset-0 border border-[#d6ddeb] pointer-events-none" />
      <div className="flex flex-col gap-4 items-start p-6 relative w-full">
        <div className="flex items-start justify-between relative shrink-0 w-full">
          {logo}
          <FullTimeTag />
        </div>
        <div className="flex flex-col gap-0.5 items-start relative shrink-0">
          <p className="font-['Epilogue',sans-serif] font-semibold leading-[1.6] text-[#25324b] text-[18px] whitespace-nowrap">
            {title}
          </p>
          <div className="flex gap-2 items-center">
            <p className="font-['Epilogue',sans-serif] font-normal leading-[1.6] text-[#515b6f] text-[16px] whitespace-nowrap">
              {company}
            </p>
            <Dot />
            <p className="font-['Epilogue',sans-serif] font-normal leading-[1.6] text-[#515b6f] text-[16px] whitespace-nowrap">
              {location}
            </p>
          </div>
        </div>
        <p className="font-['Inter',sans-serif] font-normal leading-[1.6] text-[#7c8493] text-[16px] w-56.5">
          {description}
        </p>
        <div className="flex gap-2 items-start relative shrink-0 flex-wrap">
          {tags.map((tag) => (
            <Tag key={tag} label={tag} />
          ))}
        </div>
      </div>
    </div>
  );
}
