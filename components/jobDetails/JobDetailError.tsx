import Link from "next/link";
import { motion } from "motion/react";
import { Briefcase, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Footer } from "@/components/Footer";

export default function JobDetailError() {
  return (
    <div className="min-h-screen bg-[#F8F8FD]">
      <div className="max-w-lg mx-auto px-4 pt-37 pb-12">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3 }}
          className="bg-white rounded-2xl border border-gray-100 p-10 text-center shadow-sm"
        >
          <div
            aria-hidden="true"
            className="w-16 h-16 bg-[#F0F0FF] rounded-2xl flex items-center justify-center mx-auto mb-5"
          >
            <Briefcase className="w-8 h-8 text-[#4640DE]" />
          </div>
          <h1 className="text-xl font-semibold text-[#25324B] mb-2 font-['Epilogue',sans-serif]">
            Job not found
          </h1>
          <p className="text-[#515B6F] mb-6 font-['Epilogue',sans-serif] text-sm leading-relaxed">
            The job listing you&apos;re looking for doesn&apos;t exist or has
            been removed.
          </p>
          <Link href="/jobs">
            <Button className="bg-[#4640DE] hover:bg-[#3530C9] text-white font-['Epilogue',sans-serif] font-semibold rounded-xl h-11 px-6 transition-all duration-200 hover:shadow-md">
              <ArrowLeft className="w-4 h-4 mr-2" aria-hidden="true" />
              Back to Jobs
            </Button>
          </Link>
        </motion.div>
      </div>
      <Footer />
    </div>
  );
}
