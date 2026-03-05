import { motion, AnimatePresence } from "motion/react";
import { SlidersHorizontal, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import FilterPanel from "./FilterPanel";
import type { FilterPanelProps } from "./FilterPanel";

interface MobileFilterDrawerProps extends FilterPanelProps {
  isOpen: boolean;
  onClose: () => void;
  totalJobs?: number;
}

export default function MobileFilterDrawer({
  isOpen,
  onClose,
  totalJobs,
  selectedCategory,
  selectedType,
  hasActiveFilters,
  activeFilterCount,
  onCategoryChange,
  onTypeChange,
  onClearAll,
}: MobileFilterDrawerProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 lg:hidden"
            onClick={onClose}
            aria-hidden="true"
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Job filters"
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ type: "spring", damping: 28, stiffness: 280 }}
            className="fixed left-0 top-0 bottom-0 w-[300px] bg-[#F8F8FD] z-50 shadow-2xl overflow-hidden lg:hidden flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-5 h-[64px] bg-white border-b border-gray-100 flex-shrink-0">
              <div className="flex items-center gap-2">
                <SlidersHorizontal
                  className="w-[14px] h-[14px] text-[#25324B]"
                  aria-hidden="true"
                />
                <span className="font-semibold text-[#25324B] font-['Epilogue',sans-serif] text-[14px]">
                  Filters
                </span>
                {activeFilterCount > 0 && (
                  <span className="text-[11px] bg-[#4640DE] text-white px-2 py-0.5 rounded-full font-bold">
                    {activeFilterCount}
                  </span>
                )}
              </div>
              <button
                onClick={onClose}
                aria-label="Close filters"
                className="p-2 rounded-xl hover:bg-gray-100 transition-colors duration-200 text-[#515B6F]"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            {/* Filter content */}
            <div className="flex-1 overflow-y-auto p-4">
              <FilterPanel
                selectedCategory={selectedCategory}
                selectedType={selectedType}
                hasActiveFilters={hasActiveFilters}
                activeFilterCount={activeFilterCount}
                onCategoryChange={onCategoryChange}
                onTypeChange={onTypeChange}
                onClearAll={onClearAll}
              />
            </div>

            {/* Footer */}
            <div className="p-4 bg-white border-t border-gray-100 flex-shrink-0">
              <Button
                className="w-full h-11 bg-[#4640DE] hover:bg-[#3530C9] text-white font-['Epilogue',sans-serif] font-semibold rounded-xl transition-all duration-200 text-[14px]"
                onClick={onClose}
              >
                View Results{" "}
                {totalJobs !== undefined && (
                  <span className="ml-2 text-indigo-200 text-[12px]">
                    ({totalJobs})
                  </span>
                )}
              </Button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
