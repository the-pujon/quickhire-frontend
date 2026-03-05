import { memo } from "react";

const JobCardSkeleton = memo(function JobCardSkeleton() {
  return (
    <div
      role="status"
      aria-label="Loading job"
      className="bg-white border border-gray-100 rounded-2xl p-5 animate-pulse"
    >
      <div className="flex items-start gap-3 mb-4">
        <div className="w-10 h-10 bg-gray-100 rounded-xl flex-shrink-0" />
        <div className="flex-1 pt-0.5">
          <div className="h-[15px] w-3/4 bg-gray-200 rounded-md mb-2" />
          <div className="h-[13px] w-1/2 bg-gray-100 rounded-md" />
        </div>
      </div>
      <div className="flex gap-2 mb-4">
        <div className="h-6 w-24 bg-gray-100 rounded-full" />
        <div className="h-6 w-20 bg-gray-100 rounded-full" />
      </div>
      <div className="space-y-2 mb-4">
        <div className="h-3.5 w-full bg-gray-100 rounded-md" />
        <div className="h-3.5 w-4/5 bg-gray-100 rounded-md" />
      </div>
      <div className="flex items-center justify-between pt-4 border-t border-gray-50">
        <div className="h-3.5 w-28 bg-gray-100 rounded-md" />
        <div className="h-3.5 w-16 bg-gray-100 rounded-md" />
      </div>
    </div>
  );
});

export default JobCardSkeleton;
