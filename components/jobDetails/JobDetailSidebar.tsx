"use client";

import Link from "next/link";
import { motion } from "motion/react";
import {
  ArrowLeft,
  Briefcase,
  Building2,
  Calendar,
  DollarSign,
  MapPin,
  Send,
  Tag,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import type { JobListing } from "@/redux/api/jobBoardApi";
import OverviewItem from "./OverviewItem";

export interface JobDetailSidebarProps {
  job: JobListing;
  submitted: boolean;
  onApplyClick: () => void;
}

export default function JobDetailSidebar({
  job,
  submitted,
  onApplyClick,
}: JobDetailSidebarProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.2 }}
      className="space-y-4"
    >
      {/* Apply CTA card — hidden after submission */}
      {!submitted && (
        <div className="bg-linear-to-br from-[#25324B] to-[#1a2236] rounded-2xl p-6 text-white relative overflow-hidden">
          {/* Decorative glows */}
          <div
            aria-hidden="true"
            className="absolute top-0 right-0 w-32 h-32 bg-[#4640DE]/10 rounded-full blur-2xl pointer-events-none"
          />
          <div
            aria-hidden="true"
            className="absolute -bottom-4 -left-4 w-24 h-24 bg-indigo-500/8 rounded-full blur-2xl pointer-events-none"
          />
          <div className="relative z-10">
            <h3 className="font-semibold text-[17px] mb-1.5 font-['Epilogue',sans-serif] tracking-[-0.01em]">
              Interested in this role?
            </h3>
            <p className="text-[#8C96AC] text-[13px] mb-5 font-['Epilogue',sans-serif] leading-relaxed">
              Be among the first to apply and stand out from the crowd.
            </p>
            <Button
              onClick={onApplyClick}
              className="w-full bg-[#4640DE] hover:bg-[#3530C9] text-white h-11 rounded-xl font-['Epilogue',sans-serif] font-semibold text-[14px] transition-all duration-200 hover:shadow-[0_4px_14px_rgba(70,64,222,0.5)] active:scale-[0.98]"
              aria-label={`Apply now for ${job.title}`}
            >
              <Send className="w-4 h-4 mr-2" aria-hidden="true" />
              Apply Now
            </Button>
          </div>
        </div>
      )}

      {/* Job overview */}
      <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm sticky top-21">
        <h3 className="font-bold mb-4 font-['Epilogue',sans-serif] text-[11px] uppercase tracking-widest text-[#8C96AC]">
          Job Overview
        </h3>
        <div className="divide-y divide-gray-50/80">
          <OverviewItem icon={Building2} label="Company" value={job.company} />
          <OverviewItem icon={MapPin} label="Location" value={job.location} />
          <OverviewItem icon={Tag} label="Category" value={job.category} />
          <OverviewItem icon={Briefcase} label="Job Type" value={job.type} />
          {job.salary && (
            <OverviewItem
              icon={DollarSign}
              label="Salary Range"
              value={job.salary}
            />
          )}
          <OverviewItem
            icon={Calendar}
            label="Date Posted"
            value={new Date(job.createdAt).toLocaleDateString("en-US", {
              month: "long",
              day: "numeric",
              year: "numeric",
            })}
          />
        </div>
      </div>

      {/* Back link */}
      <div className="bg-white rounded-2xl border border-gray-100 p-4 shadow-sm">
        <Link
          href="/jobs"
          className="flex items-center gap-2 text-sm text-[#515B6F] hover:text-[#4640DE] transition-colors duration-200 font-['Epilogue',sans-serif] font-medium group"
        >
          <ArrowLeft
            aria-hidden="true"
            className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform duration-200"
          />
          Back to all jobs
        </Link>
      </div>
    </motion.div>
  );
}
