import { memo } from "react";
import { X } from "lucide-react";

const FilterTag = memo(function FilterTag({
  label,
  onRemove,
}: {
  label: string;
  onRemove: () => void;
}) {
  return (
    <button
      onClick={onRemove}
      className="inline-flex items-center gap-1.5 text-[12px] px-3 py-1.5 bg-[#F0F0FF] text-[#4640DE] rounded-lg hover:bg-[#E0E0FF] transition-colors duration-200 font-['Epilogue',sans-serif] font-semibold border border-[#4640DE]/10"
    >
      {label}
      <X className="w-3 h-3" aria-hidden="true" />
    </button>
  );
});

export default FilterTag;
