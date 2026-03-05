import { memo } from "react";
import { SlidersHorizontal, X } from "lucide-react";
import { CATEGORIES, JOB_TYPES } from "./constants";

export interface FilterPanelProps {
  selectedCategory: string;
  selectedType: string;
  hasActiveFilters: boolean;
  activeFilterCount: number;
  onCategoryChange: (cat: string) => void;
  onTypeChange: (type: string) => void;
  onClearAll: () => void;
}

const FilterPanel = memo(function FilterPanel({
  selectedCategory,
  selectedType,
  hasActiveFilters,
  onCategoryChange,
  onTypeChange,
  onClearAll,
}: FilterPanelProps) {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3.5 border-b border-gray-50">
        <div className="flex items-center gap-2">
          <SlidersHorizontal
            className="w-[13px] h-[13px] text-[#25324B]"
            aria-hidden="true"
          />
          <span className="font-semibold text-[#25324B] font-['Epilogue',sans-serif] text-[13px]">
            Filters
          </span>
        </div>
        {hasActiveFilters && (
          <button
            onClick={onClearAll}
            className="text-[11px] text-[#4640DE] hover:text-[#3530C9] font-semibold flex items-center gap-1 font-['Epilogue',sans-serif] transition-all duration-150 rounded-lg px-2 py-1 hover:bg-[#F0F0FF]"
            aria-label="Clear all filters"
          >
            <X className="w-2.5 h-2.5" aria-hidden="true" /> Clear all
          </button>
        )}
      </div>

      <div className="p-3 space-y-1">
        {/* Category section */}
        <fieldset>
          <legend className="flex items-center gap-1.5 text-[10px] font-bold text-[#515B6F] uppercase tracking-[0.1em] mb-1.5 font-['Epilogue',sans-serif] px-1 pt-2">
            Category
          </legend>
          <div className="space-y-0.5">
            {CATEGORIES.map((cat) => {
              const isActive = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => onCategoryChange(cat)}
                  aria-pressed={isActive}
                  className={`w-full text-left text-[12.5px] px-3 py-2.5 rounded-xl transition-all duration-150 font-['Epilogue',sans-serif] flex items-center justify-between group ${
                    isActive
                      ? "bg-[#4640DE] text-white font-semibold shadow-[0_2px_8px_rgba(70,64,222,0.25)]"
                      : "text-[#515B6F] hover:bg-[#F8F8FD] hover:text-[#25324B]"
                  }`}
                >
                  <span>{cat}</span>
                  {isActive ? (
                    <span
                      aria-hidden="true"
                      className="w-4 h-4 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-white" />
                    </span>
                  ) : (
                    <span
                      aria-hidden="true"
                      className="w-4 h-4 rounded-full border border-gray-200 flex-shrink-0 group-hover:border-[#4640DE]/30 transition-colors duration-150"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </fieldset>

        <div className="border-t border-gray-50 mx-1" role="separator" />

        {/* Job type section */}
        <fieldset>
          <legend className="flex items-center gap-1.5 text-[10px] font-bold text-[#515B6F] uppercase tracking-[0.1em] mb-1.5 font-['Epilogue',sans-serif] px-1 pt-2">
            Job Type
          </legend>
          <div className="space-y-0.5">
            {JOB_TYPES.map((type) => {
              const isActive = selectedType === type;
              return (
                <button
                  key={type}
                  onClick={() => onTypeChange(type)}
                  aria-pressed={isActive}
                  className={`w-full text-left text-[12.5px] px-3 py-2.5 rounded-xl transition-all duration-150 font-['Epilogue',sans-serif] flex items-center justify-between group ${
                    isActive
                      ? "bg-[#4640DE] text-white font-semibold shadow-[0_2px_8px_rgba(70,64,222,0.25)]"
                      : "text-[#515B6F] hover:bg-[#F8F8FD] hover:text-[#25324B]"
                  }`}
                >
                  <span>{type}</span>
                  {isActive ? (
                    <span
                      aria-hidden="true"
                      className="w-4 h-4 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-white" />
                    </span>
                  ) : (
                    <span
                      aria-hidden="true"
                      className="w-4 h-4 rounded-full border border-gray-200 flex-shrink-0 group-hover:border-[#4640DE]/30 transition-colors duration-150"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </fieldset>
        <div className="pb-1" />
      </div>
    </div>
  );
});

export default FilterPanel;
