import { memo } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { Building2, MapPin, Clock, ArrowUpRight } from "lucide-react";
import type { JobListing } from "@/redux/api/jobBoardApi";
import { CATEGORY_COLORS, DEFAULT_COLOR } from "./constants";

const NOW = new Date().getTime();

export interface JobCardProps {
  job: JobListing;
  index: number;
}

const JobCard = memo(function JobCard({ job, index }: JobCardProps) {
  const colors = CATEGORY_COLORS[job.category] ?? DEFAULT_COLOR;
  const postedDate = new Date(job.createdAt);
  const diffDays = Math.floor((NOW - postedDate.getTime()) / 86400000);
  const timeLabel =
    diffDays === 0
      ? "Today"
      : diffDays === 1
        ? "Yesterday"
        : diffDays < 7
          ? `${diffDays}d ago`
          : postedDate.toLocaleDateString("en-US", {
              month: "short",
              day: "numeric",
            });

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.3,
        delay: Math.min(index * 0.05, 0.3),
        ease: [0.4, 0, 0.2, 1],
      }}
      className="h-full"
    >
      <Link
        href={`/jobs/${job._id}`}
        className="group flex flex-col bg-white border border-gray-100 rounded-2xl p-5 hover:border-[#4640DE]/25 hover:shadow-[0_4px_20px_rgba(70,64,222,0.08)] hover:-translate-y-0.5 transition-all duration-200 h-full outline-none focus-visible:ring-2 focus-visible:ring-[#4640DE]/40 focus-visible:ring-offset-2"
        aria-label={`View ${job.title} at ${job.company}`}
      >
        {/* Header */}
        <div className="flex items-start justify-between mb-3.5">
          <div className="flex items-start gap-3 flex-1 min-w-0">
            <div
              aria-hidden="true"
              className="w-10 h-10 rounded-xl bg-[#F0F0FF] flex items-center justify-center flex-shrink-0 group-hover:bg-[#E8E7FF] transition-colors duration-200"
            >
              <Building2 className="w-[18px] h-[18px] text-[#4640DE]" />
            </div>
            <div className="min-w-0 flex-1 pt-0.5">
              <h3 className="font-semibold text-[#25324B] text-[14.5px] leading-snug truncate group-hover:text-[#4640DE] transition-colors duration-200 font-['Epilogue',sans-serif]">
                {job.title}
              </h3>
              <p className="text-[13px] text-[#515B6F] truncate mt-0.5 font-['Epilogue',sans-serif]">
                {job.company}
              </p>
            </div>
          </div>
          <ArrowUpRight
            aria-hidden="true"
            className="w-[15px] h-[15px] text-gray-200 group-hover:text-[#4640DE] transition-all duration-200 flex-shrink-0 mt-1 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </div>

        {/* Badges */}
        <div className="flex flex-wrap gap-1.5 mb-3.5">
          <span
            className={`inline-flex items-center gap-1.5 text-[11px] px-2.5 py-1 rounded-full font-semibold tracking-wide ${colors.bg} ${colors.text}`}
          >
            <span
              aria-hidden="true"
              className={`w-1.5 h-1.5 rounded-full ${colors.dot}`}
            />
            {job.category}
          </span>
          <span className="inline-flex items-center text-[11px] px-2.5 py-1 rounded-full font-semibold bg-[#F8F8FD] text-[#515B6F] border border-gray-100">
            {job.type}
          </span>
        </div>

        {/* Description */}
        <p className="text-[13px] text-[#515B6F]/80 line-clamp-2 font-['Epilogue',sans-serif] leading-relaxed flex-1">
          {job.description}
        </p>

        {/* Footer */}
        <div className="flex items-center justify-between mt-4 pt-3.5 border-t border-gray-50">
          <div className="flex items-center gap-1.5 text-[12px] text-[#515B6F] font-['Epilogue',sans-serif] min-w-0">
            <MapPin
              className="w-3 h-3 flex-shrink-0 text-gray-400"
              aria-hidden="true"
            />
            <span className="truncate">{job.location}</span>
          </div>
          <div className="flex items-center gap-2.5 flex-shrink-0 ml-2">
            {job.salary && (
              <span className="text-[12px] text-emerald-600 font-semibold font-['Epilogue',sans-serif] bg-emerald-50 px-2 py-0.5 rounded-md">
                {job.salary}
              </span>
            )}
            <span className="flex items-center gap-1 text-[11px] text-gray-400 font-['Epilogue',sans-serif]">
              <Clock className="w-3 h-3" aria-hidden="true" />
              <time dateTime={job.createdAt}>{timeLabel}</time>
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
});

export default JobCard;
