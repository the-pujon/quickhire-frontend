"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import svgPaths from "../imports/svg-b86bz7vb55";
import { HeroBackground } from "./landingPage/Hero/HeroBackground";
import { HeroSearchBar } from "./landingPage/Hero/HeroSearchBar";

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
      <HeroBackground />

      {/* Content */}
      <div className="relative mx-auto max-w-[1440px] px-4 lg:px-[125px] pt-[84px] lg:pt-[160px] pb-12 lg:pb-0">
        <div className="w-full lg:w-[629px] z-10 relative">
          {/* Title */}
          <div className="relative mb-[23px]">
            <div className="relative inline-block">
              <p
                className="font-['Clash_Display',sans-serif] font-semibold text-[#25324b] text-[38px] sm:text-[48px] lg:text-[72px] leading-[1.1] lg:w-[533px]"
                style={{ fontFeatureSettings: "'cv11'" }}
              >
                <span>Discover more than </span>
                <span className="text-[#26a4ff]">5000+ Jobs</span>
              </p>
              {/* Blue underline decoration */}
              <svg
                className="w-[250px] sm:w-[320px] lg:w-[455px] h-[40px] mt-[-8px]"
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

          <HeroSearchBar
            searchTerm={searchTerm}
            onSearchTermChange={setSearchTerm}
            onKeyDown={handleKeyDown}
            onSearch={handleSearch}
          />
        </div>
      </div>
    </section>
  );
}
