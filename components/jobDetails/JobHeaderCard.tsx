"use client";

import { memo } from "react";
import { motion } from "motion/react";
import { Building2, MapPin, Clock, DollarSign, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { JobListing } from "@/redux/api/jobBoardApi";

export interface JobHeaderCardProps {
  job: JobListing;
  submitted: boolean;
  onApplyClick: () => void;
  catColors: { bg: string; text: string };
}

const JobHeaderCard = memo(function JobHeaderCard({
  job,
  submitted,
  onApplyClick,
  catColors,
}: JobHeaderCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="bg-white rounded-2xl border border-gray-100 p-6 md:p-8 mb-6 shadow-sm"
    >
      <div className="flex flex-col sm:flex-row items-start gap-5">
        {/* Company icon */}
        <div
          aria-hidden="true"
          className="w-16 h-16 rounded-2xl bg-[#F0F0FF] flex items-center justify-center shrink-0"
        >
          <Building2 className="w-7 h-7 text-[#4640DE]" />
        </div>

        <div className="flex-1 min-w-0">
          {/* Title + CTA row */}
          <div className="flex flex-wrap items-start justify-between gap-4 mb-3">
            <h1 className="font-['Clash_Display',sans-serif] text-2xl md:text-[28px] font-semibold text-[#25324B] leading-tight">
              {job.title}
            </h1>
            {!submitted && (
              <Button
                onClick={onApplyClick}
                className="hidden sm:flex bg-[#4640DE] hover:bg-[#3530C9] text-white px-6 h-11 rounded-xl font-['Epilogue',sans-serif] font-semibold transition-all duration-200 hover:shadow-md active:scale-[0.98] shrink-0"
                aria-label={`Apply for ${job.title}`}
              >
                <Send className="w-4 h-4 mr-2" aria-hidden="true" />
                Apply Now
              </Button>
            )}
          </div>

          {/* Meta row */}
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-[#515B6F] font-['Epilogue',sans-serif] mb-4">
            <span className="flex items-center gap-1.5">
              <Building2 className="w-4 h-4" aria-hidden="true" />
              <span className="font-semibold text-[#25324B]">
                {job.company}
              </span>
            </span>
            <span className="flex items-center gap-1.5">
              <MapPin className="w-4 h-4" aria-hidden="true" />
              {job.location}
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="w-4 h-4" aria-hidden="true" />
              <time dateTime={job.createdAt}>
                Posted{" "}
                {new Date(job.createdAt).toLocaleDateString("en-US", {
                  month: "long",
                  day: "numeric",
                  year: "numeric",
                })}
              </time>
            </span>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-2">
            <span
              className={`inline-flex items-center text-xs px-3 py-1.5 rounded-full font-semibold ${catColors.bg} ${catColors.text}`}
            >
              {job.category}
            </span>
            <span className="inline-flex items-center text-xs px-3 py-1.5 rounded-full font-semibold bg-[#F0F0FF] text-[#4640DE]">
              {job.type}
            </span>
            {job.salary && (
              <span className="inline-flex items-center gap-1 text-xs px-3 py-1.5 rounded-full font-semibold bg-emerald-50 text-emerald-700">
                <DollarSign className="w-3.5 h-3.5" aria-hidden="true" />
                {job.salary}
              </span>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
});

export default JobHeaderCard;
