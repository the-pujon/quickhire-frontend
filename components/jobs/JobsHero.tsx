"use client";

import { useCallback } from "react";
import { motion } from "motion/react";
import { Search, X, TrendingUp, Sparkles } from "lucide-react";

export interface JobsHeroProps {
  searchTerm: string;
  onSearchTermChange: (value: string) => void;
  onSearch: () => void;
  onCategorySelect: (cat: string) => void;
}

const POPULAR_CATEGORIES = ["Technology", "Design", "Marketing", "Engineering"];

export default function JobsHero({
  searchTerm,
  onSearchTermChange,
  onSearch,
  onCategorySelect,
}: JobsHeroProps) {
  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === "Enter") onSearch();
    },
    [onSearch],
  );

  return (
    <section
      aria-label="Job search"
      className="bg-[#25324B] pt-[calc(68px+56px)] pb-16 px-4 relative overflow-hidden"
    >
      {/* Background decoration */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none overflow-hidden"
      >
        <div className="absolute -top-32 left-1/4 w-[480px] h-[480px] bg-[#4640DE] opacity-[0.07] rounded-full blur-[80px]" />
        <div className="absolute top-0 right-0 w-[360px] h-[360px] bg-indigo-400 opacity-[0.05] rounded-full blur-[60px]" />
        <div className="absolute bottom-0 left-0 w-[280px] h-[280px] bg-violet-300 opacity-[0.04] rounded-full blur-[50px]" />
        <svg
          className="absolute inset-0 w-full h-full opacity-[0.035]"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern
              id="dots-hero"
              x="0"
              y="0"
              width="24"
              height="24"
              patternUnits="userSpaceOnUse"
            >
              <circle cx="2" cy="2" r="1.5" fill="white" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#dots-hero)" />
        </svg>
      </div>

      <div className="max-w-3xl mx-auto text-center relative z-10">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="inline-flex items-center gap-2 bg-white/10 border border-white/15 text-white/75 text-[12px] font-medium px-3.5 py-1.5 rounded-full mb-5 font-['Epilogue',sans-serif] backdrop-blur-sm"
        >
          <TrendingUp
            className="w-3.5 h-3.5 text-[#7B77FF]"
            aria-hidden="true"
          />
          <span>Over 2,000+ openings updated daily</span>
        </motion.div>

        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.06 }}
          className="font-['Clash_Display',sans-serif] text-[30px] sm:text-[40px] md:text-[48px] font-semibold text-white mb-3.5 leading-[1.15] tracking-[-0.5px]"
        >
          Find Your{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#8B87FF] to-[#6B67F8]">
            Dream Job
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.12 }}
          className="font-['Epilogue',sans-serif] text-[#8C96AC] mb-8 text-[15px] leading-relaxed"
        >
          Browse thousands of full-time, part-time, and remote opportunities
          near you.
        </motion.p>

        {/*      Redesigned Search Bar      */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.18 }}
        >
          <div
            role="search"
            className="bg-white/[0.07] backdrop-blur-sm border border-white/15 rounded-2xl p-2 shadow-[0_20px_60px_rgba(0,0,0,0.3)]"
          >
            <div className="flex flex-col sm:flex-row gap-2">
              {/* Input */}
              <div className="flex items-center flex-1 bg-white rounded-xl px-4 gap-3 min-w-0">
                <Search
                  className="w-[18px] h-[18px] text-[#4640DE] flex-shrink-0"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  placeholder="Job title, company, or keywords..."
                  className="flex-1 min-w-0 bg-transparent outline-none h-12 text-[14px] font-['Epilogue',sans-serif] text-[#25324B] placeholder:text-[#A8AEBA]"
                  value={searchTerm}
                  onChange={(e) => onSearchTermChange(e.target.value)}
                  onKeyDown={handleKeyDown}
                  aria-label="Search jobs"
                />
                {searchTerm ? (
                  <button
                    onClick={() => onSearchTermChange("")}
                    aria-label="Clear search"
                    className="p-1 rounded-md hover:bg-gray-100 transition-colors flex-shrink-0"
                  >
                    <X
                      className="w-3.5 h-3.5 text-gray-400"
                      aria-hidden="true"
                    />
                  </button>
                ) : (
                  <kbd className="hidden sm:inline-flex items-center text-[11px] text-gray-300 bg-gray-50 border border-gray-200 rounded-md px-1.5 py-0.5 font-sans flex-shrink-0 select-none">
                    ⏎
                  </kbd>
                )}
              </div>

              {/* Search button */}
              <button
                onClick={onSearch}
                className="flex items-center justify-center gap-2 bg-[#4640DE] hover:bg-[#3530C9] text-white h-12 px-8 rounded-xl font-['Epilogue',sans-serif] font-semibold text-[14px] transition-all duration-200 hover:shadow-[0_8px_24px_rgba(70,64,222,0.45)] active:scale-[0.97] flex-shrink-0 cursor-pointer"
              >
                <Search className="w-4 h-4" aria-hidden="true" />
                Find Jobs
              </button>
            </div>
          </div>
        </motion.div>

        {/* Popular tags */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-wrap gap-2 justify-center mt-5"
        >
          <span className="text-[#8C96AC] text-[12px] font-['Epilogue',sans-serif] flex items-center gap-1.5 self-center">
            <Sparkles className="w-3 h-3" aria-hidden="true" /> Popular:
          </span>
          {POPULAR_CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => onCategorySelect(cat)}
              className="cursor-pointer text-[12px] text-[#C4CBDA] hover:text-white border border-white/15 hover:border-white/35 px-3 py-1 rounded-full transition-all duration-200 font-['Epilogue',sans-serif]"
            >
              {cat}
            </button>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
