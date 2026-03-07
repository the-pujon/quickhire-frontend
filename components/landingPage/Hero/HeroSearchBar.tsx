import svgPaths from "../../../imports/svg-b86bz7vb55";

interface HeroSearchBarProps {
  searchTerm: string;
  onSearchTermChange: (value: string) => void;
  onKeyDown: (e: React.KeyboardEvent<HTMLInputElement>) => void;
  onSearch: () => void;
}

export function HeroSearchBar({
  searchTerm,
  onSearchTermChange,
  onKeyDown,
  onSearch,
}: HeroSearchBarProps) {
  return (
    <div className="w-full lg:w-[852px]">
      {/* Desktop Search */}
      <div className="hidden lg:flex bg-white shadow-[0px_79px_128px_0px_rgba(192,192,192,0.09),0px_28.836px_46.722px_0px_rgba(192,192,192,0.06),0px_13.999px_22.683px_0px_rgba(192,192,192,0.05),0px_6.863px_11.119px_0px_rgba(192,192,192,0.04),0px_2.714px_4.397px_0px_rgba(192,192,192,0.03)] h-[89px] items-center p-[16px] mb-4">
        {/* Job title field */}
        <div className="flex-1 flex items-center self-stretch">
          <div className="flex items-center gap-4 px-4 size-full">
            <svg
              className="shrink-0"
              width="24"
              height="24"
              fill="none"
              viewBox="0 0 20.76 21.22"
            >
              <circle
                cx="9.99"
                cy="9.99"
                r="8.99"
                stroke="#25324B"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d={svgPaths.p17cbb800}
                stroke="#25324B"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <div className="flex-1 flex flex-col justify-between h-full pt-5">
              <input
                type="text"
                placeholder="Job title or keyword"
                className="flex-1 outline-none font-['Epilogue',sans-serif] text-[16px] text-[#25324B] placeholder:text-[#7c8493] placeholder:opacity-50 bg-transparent"
                value={searchTerm}
                onChange={(e) => onSearchTermChange(e.target.value)}
                onKeyDown={onKeyDown}
              />
              <div className="bg-[#d6ddeb] h-px w-full" />
            </div>
          </div>
        </div>
        {/* Location field */}
        <div className="flex-1 flex items-center self-stretch">
          <div className="flex items-center gap-4 pl-2 pr-6 size-full">
            <svg
              className="shrink-0"
              width="17"
              height="20"
              fill="none"
              viewBox="0 0 17 20"
            >
              <path
                clipRule="evenodd"
                d={svgPaths.pa674e00}
                fillRule="evenodd"
                stroke="#25324B"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
              />
              <path
                clipRule="evenodd"
                d={svgPaths.p2e092800}
                fillRule="evenodd"
                stroke="#25324B"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
              />
            </svg>
            <div className="flex-1 flex flex-col justify-between h-full pt-5">
              <div className="flex items-center justify-between flex-1">
                <span className="font-['Epilogue',sans-serif] text-[16px] text-[#25324b] opacity-90">
                  Florence, Italy
                </span>
                <svg
                  width="16"
                  height="16"
                  fill="none"
                  viewBox="0 0 11.33 6.67"
                >
                  <path
                    d={svgPaths.p2f39e800}
                    stroke="#7C8493"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <div className="bg-[#d6ddeb] h-px w-full" />
            </div>
          </div>
        </div>
        {/* Search button */}
        <button
          onClick={onSearch}
          className="bg-[#4640de] h-full shrink-0 w-[209px] font-['Epilogue',sans-serif] font-bold text-white text-[18px] hover:bg-[#3730a3] cursor-pointer"
        >
          Search my job
        </button>
      </div>

      {/* Mobile Search */}
      <div className="lg:hidden bg-white shadow-[0_4px_24px_rgba(0,0,0,0.07)] rounded-2xl border border-[#E8EAF0] p-5 mb-5">
        {/* Job title row */}
        <div className="flex items-center gap-3 pb-4 border-b border-[#D6DDEB]">
          <svg
            width="22"
            height="22"
            fill="none"
            viewBox="0 0 22 22"
            className="shrink-0"
          >
            <circle cx="10" cy="10" r="8" stroke="#25324B" strokeWidth="2" />
            <path
              d="M16.5 16.5L20 20"
              stroke="#25324B"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
          <input
            type="text"
            placeholder="Job title or keyword"
            className="flex-1 outline-none font-['Epilogue',sans-serif] text-[15px] text-[#25324B] placeholder:text-[#7c8493] bg-transparent"
            value={searchTerm}
            onChange={(e) => onSearchTermChange(e.target.value)}
            onKeyDown={onKeyDown}
          />
        </div>
        {/* Location row */}
        <div className="flex items-center gap-3 py-4 border-b border-[#D6DDEB]">
          <svg
            width="18"
            height="22"
            fill="none"
            viewBox="0 0 18 22"
            className="shrink-0"
          >
            <path
              d="M9 1C5.13 1 2 4.13 2 8c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7Z"
              stroke="#25324B"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="9" cy="8" r="2.5" stroke="#25324B" strokeWidth="2" />
          </svg>
          <div className="flex-1 flex items-center justify-between">
            <span className="font-['Epilogue',sans-serif] text-[15px] text-[#25324b]">
              Florence, Italy
            </span>
            <svg width="14" height="14" fill="none" viewBox="0 0 14 14">
              <path
                d="M3 5l4 4 4-4"
                stroke="#7C8493"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </div>
        {/* Button */}
        <button
          onClick={onSearch}
          className="w-full bg-[#4640de] py-[14px] mt-4 font-['Epilogue',sans-serif] font-bold text-white text-[16px] hover:bg-[#3730a3] active:scale-[0.98] rounded-xl cursor-pointer transition-colors duration-200"
        >
          Search my job
        </button>
      </div>

      <p className="font-['Epilogue',sans-serif] text-[#202430] text-[16px] opacity-70">
        <span className="font-normal">Popular : </span>
        <span className="font-medium">
          UI Designer, UX Researcher, Android, Admin
        </span>
      </p>
    </div>
  );
}
