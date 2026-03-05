"use client";

import { memo } from "react";
import { motion } from "motion/react";
import { CheckCircle2 } from "lucide-react";
import type { JobListing } from "@/redux/api/jobBoardApi";

export interface JobContentProps {
  job: JobListing;
}

const JobContent = memo(function JobContent({ job }: JobContentProps) {
  return (
    <>
      {/* Description */}
      <article className="bg-white rounded-2xl border border-gray-100 p-6 md:p-8 shadow-sm">
        <h2 className="text-[15px] font-semibold text-[#25324B] mb-5 font-['Epilogue',sans-serif] flex items-center gap-2.5">
          <span
            aria-hidden="true"
            className="w-1 h-5 bg-linear-to-b from-[#4640DE] to-[#7B77FF] rounded-full block shrink-0"
          />
          About this Role
        </h2>
        <p className="text-[#515B6F] leading-[1.8] whitespace-pre-line font-['Epilogue',sans-serif] text-[14.5px]">
          {job.description}
        </p>
      </article>

      {/* Requirements */}
      {job.requirements && job.requirements.length > 0 && (
        <article className="bg-white rounded-2xl border border-gray-100 p-6 md:p-8 shadow-sm">
          <h2 className="text-[15px] font-semibold text-[#25324B] mb-5 font-['Epilogue',sans-serif] flex items-center gap-2.5">
            <span
              aria-hidden="true"
              className="w-1 h-5 bg-linear-to-b from-[#4640DE] to-[#7B77FF] rounded-full block shrink-0"
            />
            Requirements
          </h2>
          <ul className="space-y-3" role="list">
            {job.requirements.map((req, idx) => (
              <motion.li
                key={idx}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 + idx * 0.04, duration: 0.25 }}
                className="flex items-start gap-3 text-[#515B6F] font-['Epilogue',sans-serif] text-[15px] leading-relaxed"
              >
                <div
                  aria-hidden="true"
                  className="w-5 h-5 rounded-full bg-[#F0F0FF] flex items-center justify-center shrink-0 mt-0.5"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#4640DE]" />
                </div>
                <span>{req}</span>
              </motion.li>
            ))}
          </ul>
        </article>
      )}
    </>
  );
});

export default JobContent;
