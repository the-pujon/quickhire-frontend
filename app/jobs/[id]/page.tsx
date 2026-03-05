"use client";

import { use, useState, useCallback } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { ChevronRight } from "lucide-react";
import { useGetJobDetailQuery } from "@/redux/api/jobBoardApi";
import { Footer } from "@/components/Footer";
import {
  ApplicationForm,
  CATEGORY_COLORS,
  DEFAULT_CATEGORY_COLOR,
  JobContent,
  JobDetailError,
  JobDetailSidebar,
  JobDetailSkeleton,
  JobHeaderCard,
} from "@/components/jobDetails";

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function JobDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const { data, isLoading, error } = useGetJobDetailQuery(id);
  const [showForm, setShowForm] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleApplyClick = useCallback(() => {
    setShowForm(true);
    setTimeout(() => {
      document.getElementById("apply-form")?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 100);
  }, []);

  if (isLoading) return <JobDetailSkeleton />;
  if (error || !data?.data) return <JobDetailError />;

  const job = data.data;
  const catColors = CATEGORY_COLORS[job.category] ?? DEFAULT_CATEGORY_COLOR;

  return (
    <div className="min-h-screen bg-[#F8F8FD]">
      <div className="max-w-5xl mx-auto px-4 pt-24 pb-16">
        {/* Breadcrumb */}
        <motion.nav
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          aria-label="Breadcrumb"
          className="flex items-center gap-1.5 text-sm text-[#515B6F] font-['Epilogue',sans-serif] mb-6"
        >
          <Link
            href="/"
            className="hover:text-[#4640DE] transition-colors duration-200"
          >
            Home
          </Link>
          <ChevronRight
            className="w-3.5 h-3.5 text-gray-300"
            aria-hidden="true"
          />
          <Link
            href="/jobs"
            className="hover:text-[#4640DE] transition-colors duration-200"
          >
            Jobs
          </Link>
          <ChevronRight
            className="w-3.5 h-3.5 text-gray-300"
            aria-hidden="true"
          />
          <span
            className="text-[#25324B] font-medium truncate max-w-55"
            aria-current="page"
          >
            {job.title}
          </span>
        </motion.nav>

        {/* Job header */}
        <JobHeaderCard
          job={job}
          submitted={submitted}
          onApplyClick={handleApplyClick}
          catColors={catColors}
        />

        {/* Two-column layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left: description + form */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="lg:col-span-2 space-y-6"
          >
            <JobContent job={job} />
            <ApplicationForm
              jobId={id}
              jobTitle={job.title}
              jobCompany={job.company}
              showForm={showForm}
              submitted={submitted}
              onSubmitSuccess={() => setSubmitted(true)}
              onHideForm={() => setShowForm(false)}
            />
          </motion.div>

          {/* Right: sidebar */}
          <JobDetailSidebar
            job={job}
            submitted={submitted}
            onApplyClick={handleApplyClick}
          />
        </div>
      </div>

      <Footer />
    </div>
  );
}
