import { memo } from "react";
import { motion } from "motion/react";
import { Briefcase } from "lucide-react";
import { Button } from "@/components/ui/button";

const EmptyState = memo(function EmptyState({
  onClear,
}: {
  onClear: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.97 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
      className="flex flex-col items-center text-center py-20 px-6"
      role="status"
    >
      <div
        aria-hidden="true"
        className="w-20 h-20 bg-gradient-to-br from-[#F0F0FF] to-[#E8E7FF] rounded-2xl flex items-center justify-center mx-auto mb-5 shadow-sm"
      >
        <Briefcase className="w-9 h-9 text-[#4640DE]" />
      </div>
      <h3 className="text-lg font-semibold text-[#25324B] mb-2 font-['Epilogue',sans-serif]">
        No matching jobs
      </h3>
      <p className="text-[#515B6F] text-[13px] font-['Epilogue',sans-serif] max-w-[280px] leading-relaxed mb-6">
        We couldn&apos;t find opportunities matching your criteria. Try
        broadening your search.
      </p>
      <Button
        variant="outline"
        onClick={onClear}
        className="font-['Epilogue',sans-serif] font-semibold border-[#D6DDEB] text-[#515B6F] hover:text-[#25324B] hover:border-gray-300 rounded-xl h-10 px-5 text-[13px] transition-colors duration-200"
      >
        Clear all filters
      </Button>
    </motion.div>
  );
});

export default EmptyState;
