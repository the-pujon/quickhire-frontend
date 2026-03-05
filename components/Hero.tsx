"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import svgPaths from "../imports/svg-b86bz7vb55";
// const imgHeader1Desktop = "";
import imgHeader1Desktop from "@/assets/imgHeader1Desktop.png";

export function Hero() {
  const router = useRouter();
  const [searchTerm, setSearchTerm] = useState("");

  const handleSearch = () => {
    const query = searchTerm.trim();
    router.push(
      query ? `/jobs?searchTerm=${encodeURIComponent(query)}` : "/jobs",
    );
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") handleSearch();
  };

  return (
    <section className="relative w-full bg-[#f8f8fd] overflow-hidden lg:h-[794px]">
      {/* Desktop Pattern Background */}
      <div className="hidden lg:block absolute h-[794px] left-[calc(33.33%+100px)] top-0 w-[860px]">
        <div className="absolute inset-[0_-14.67%_-49.33%_-15.93%]">
          <svg
            className="block size-full"
            fill="none"
            preserveAspectRatio="none"
            viewBox="0 0 1123.15 1185.69"
          >
            <g>
              <path
                d={svgPaths.p1edf8180}
                opacity="0.6"
                stroke="#CCCCF5"
                strokeWidth="4"
              />
              <path
                d={svgPaths.p22e3d5f0}
                opacity="0.7"
                stroke="#CCCCF5"
                strokeWidth="4"
              />
              <path
                d={svgPaths.p1d7f0500}
                opacity="0.7"
                stroke="#CCCCF5"
                strokeWidth="4"
              />
              <path
                d={svgPaths.p31d27500}
                opacity="0.7"
                stroke="#CCCCF5"
                strokeWidth="4"
              />
            </g>
          </svg>
        </div>
      </div>

      {/* Person Image - Desktop */}
      <div className="hidden lg:block absolute right-[calc(50%-592px)] top-[87px] h-[707px] w-[501px]">
        <Image
          alt="Professional person"
          className="absolute inset-0 max-w-none object-cover size-full"
          src={imgHeader1Desktop}
          fill
        />
      </div>

      {/* White diagonal shape behind person */}
      <div className="hidden lg:block absolute right-[calc(50%-762px)] top-[555px]">
        <div className="flex h-[568.688px] items-center justify-center w-[767.99px]">
          <div className="flex-none rotate-[64deg]">
            <div className="h-[716.252px] relative w-[283.384px]">
              <svg
                className="absolute block size-full"
                fill="none"
                preserveAspectRatio="none"
                viewBox="0 0 283.384 716.252"
              >
                <path d={svgPaths.p2387ea80} fill="white" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="relative mx-auto max-w-[1440px] px-4 lg:px-[125px] pt-[120px] lg:pt-[160px] pb-12 lg:pb-0">
        <div className="w-full lg:w-[629px] z-10 relative">
          {/* Title */}
          <div className="relative mb-[23px]">
            <div className="relative inline-block">
              <p
                className="font-['Clash_Display',sans-serif] font-semibold text-[#25324b] text-[48px] lg:text-[72px] leading-[1.1] lg:w-[533px]"
                style={{ fontFeatureSettings: "'cv11'" }}
              >
                <span>Discover more than </span>
                <span className="text-[#26a4ff]">5000+ Jobs</span>
              </p>
              {/* Blue underline decoration */}
              <svg
                className="w-[320px] lg:w-[455px] h-[40px] mt-[-8px]"
                fill="none"
                preserveAspectRatio="none"
                viewBox="0 0 455 39.5832"
              >
                <g>
                  <path d={svgPaths.pa88c500} fill="#26A4FF" />
                  <path d={svgPaths.p441f880} fill="#26A4FF" />
                </g>
              </svg>
            </div>
          </div>

          <p className="font-['Epilogue',sans-serif] font-normal text-[#515b6f] text-[18px] lg:text-[20px] leading-[1.6] opacity-70 mb-[23px] max-w-[521px]">
            Great platform for the job seeker that searching for new career
            heights and passionate about startups.
          </p>

          {/* Search Bar */}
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
                      className="flex-1 outline-none font-['Epilogue',sans-serif] text-[16px] placeholder:text-[#7c8493] placeholder:opacity-50 bg-transparent"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      onKeyDown={handleKeyDown}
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
                onClick={handleSearch}
                className="bg-[#4640de] h-full shrink-0 w-[209px] font-['Epilogue',sans-serif] font-bold text-white text-[18px] hover:bg-[#3730a3] cursor-pointer"
              >
                Search my job
              </button>
            </div>

            {/* Mobile Search */}
            <div className="lg:hidden bg-white shadow-[0px_79px_128px_0px_rgba(192,192,192,0.09)] rounded p-4 mb-4">
              <div className="flex items-center gap-4 pb-4 border-b border-[#d6ddeb]">
                <svg width="24" height="24" fill="none" viewBox="0 0 24 24">
                  <circle
                    cx="10"
                    cy="10"
                    r="8"
                    stroke="#25324B"
                    strokeWidth="2"
                  />
                  <path
                    d="M16 16L20 20"
                    stroke="#25324B"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
                <input
                  type="text"
                  placeholder="Job title or keyword"
                  className="flex-1 outline-none font-['Epilogue',sans-serif] text-[16px] placeholder:text-[#7c8493] placeholder:opacity-50"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  onKeyDown={handleKeyDown}
                />
              </div>
              <div className="flex items-center gap-4 py-4 border-b border-[#d6ddeb]">
                <svg width="24" height="24" fill="none" viewBox="0 0 24 24">
                  <path
                    d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"
                    fill="#25324B"
                  />
                </svg>
                <div className="flex-1 flex items-center justify-between">
                  <span className="font-['Epilogue',sans-serif] text-[16px] text-[#25324b] opacity-90">
                    Florence, Italy
                  </span>
                  <svg width="16" height="16" fill="none" viewBox="0 0 16 16">
                    <path
                      d="M4 6l4 4 4-4"
                      stroke="#7C8493"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>
              </div>
              <button
                onClick={handleSearch}
                className="w-full bg-[#4640de] py-4 mt-4 font-['Epilogue',sans-serif] font-bold text-white text-[18px] hover:bg-[#3730a3] rounded"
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
        </div>
      </div>
    </section>
  );
}
