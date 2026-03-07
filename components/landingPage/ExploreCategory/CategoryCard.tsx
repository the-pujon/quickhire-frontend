import svgPaths from "../../../imports/svg-mwr8aa0ddi";

export function ArrowIcon({ color = "#25324B" }: { color?: string }) {
  return (
    <div className="relative shrink-0 size-[24px]">
      <div className="absolute flex inset-[23.76%_17.71%_26.04%_19.79%] items-center justify-center">
        <div className="-rotate-90 flex-none h-[15px] w-[12.049px]">
          <div className="relative size-full">
            <div className="absolute inset-[-6.67%_-8.3%]">
              <svg
                className="block size-full"
                fill="none"
                preserveAspectRatio="none"
                viewBox="0 0 14.049 17.0002"
              >
                <path
                  d="M7.0246 16V1"
                  stroke={color}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                />
                <path
                  d={svgPaths.pcca5f60}
                  stroke={color}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export interface CategoryCardProps {
  name: string;
  jobs: number;
  icon: React.ReactNode;
  highlighted?: boolean;
}

export function CategoryCard({
  name,
  jobs,
  icon,
  highlighted = false,
}: CategoryCardProps) {
  const bgClass = highlighted ? "bg-[#4640de]" : "bg-white";
  const textColor = highlighted ? "text-white" : "text-[#25324b]";
  const jobsColor = highlighted ? "text-white" : "text-[#7c8493]";
  const arrowColor = highlighted ? "white" : "#25324B";

  return (
    <div
      className={`${bgClass} content-stretch flex flex-col gap-[32px] items-start p-[32px] relative shrink-0 flex-1 min-w-0 cursor-pointer hover:shadow-lg transition-shadow`}
    >
      {!highlighted && (
        <div
          aria-hidden="true"
          className="absolute border border-[#d6ddeb] border-solid inset-0 pointer-events-none"
        />
      )}
      {icon}
      <div className="content-stretch flex flex-col gap-[12px] items-start justify-center relative shrink-0">
        <p
          className={`font-['Clash_Display',sans-serif] font-semibold leading-[1.2] relative shrink-0 ${textColor} text-[24px] w-[210px]`}
          style={{ fontFeatureSettings: "'cv11'" }}
        >
          {name}
        </p>
        <div className="content-stretch flex gap-[16px] items-center relative shrink-0">
          <p
            className={`font-['Epilogue',sans-serif] font-normal leading-[1.6] relative shrink-0 ${jobsColor} text-[18px] whitespace-nowrap`}
          >
            {jobs} jobs available
          </p>
          <ArrowIcon color={arrowColor} />
        </div>
      </div>
    </div>
  );
}
