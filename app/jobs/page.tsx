"use client";

import { useState, useCallback, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "motion/react";
import { useGetJobListingsQuery } from "@/redux/api/jobBoardApi";
import type { JobListingsParams } from "@/redux/api/jobBoardApi";
import { AppHeader } from "@/components/AppHeader";
import { Footer } from "@/components/Footer";
import {
  JobsHero,
  JobCardSkeleton,
  JobCard,
  FilterPanel,
  EmptyState,
  JobsPagination,
  MobileFilterDrawer,
} from "@/components/jobs";

function JobsContent() {
  const searchParams = useSearchParams();
  const initialSearch = searchParams.get("searchTerm") ?? "";

  const [searchTerm, setSearchTerm] = useState(initialSearch);
  const [activeSearch, setActiveSearch] = useState(initialSearch);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedType, setSelectedType] = useState("");
  const [page, setPage] = useState(1);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  useEffect(() => {
    const term = searchParams.get("searchTerm") ?? "";
    setSearchTerm(term);
    setActiveSearch(term);
    setPage(1);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams.get("searchTerm")]);

  const params: JobListingsParams = {
    page,
    limit: 9,
    ...(activeSearch && { searchTerm: activeSearch }),
    ...(selectedCategory && { category: selectedCategory }),
    ...(selectedType && { type: selectedType }),
    sortBy: "createdAt",
    sortOrder: "desc",
  };

  const { data, isLoading, isFetching } = useGetJobListingsQuery(params);

  const handleSearch = useCallback(() => {
    setActiveSearch(searchTerm);
    setPage(1);
  }, [searchTerm]);
  const handleCategoryChange = useCallback((cat: string) => {
    setSelectedCategory((p) => (p === cat ? "" : cat));
    setPage(1);
  }, []);
  const handleTypeChange = useCallback((type: string) => {
    setSelectedType((p) => (p === type ? "" : type));
    setPage(1);
  }, []);
  const clearFilters = useCallback(() => {
    setSearchTerm("");
    setActiveSearch("");
    setSelectedCategory("");
    setSelectedType("");
    setPage(1);
  }, []);

  const hasActiveFilters = !!(activeSearch || selectedCategory || selectedType);
  const activeFilterCount = [
    activeSearch,
    selectedCategory,
    selectedType,
  ].filter(Boolean).length;
  const jobs = data?.data ?? [];
  const meta = data?.meta;

  return (
    <div className="min-h-screen bg-[#F8F8FD]">
      {/* <AppHeader /> */}

      <JobsHero
        searchTerm={searchTerm}
        onSearchTermChange={setSearchTerm}
        onSearch={handleSearch}
        onCategorySelect={(cat) => {
          setSelectedCategory(cat);
          setPage(1);
        }}
      />

      {/* Main content */}
      <div className="max-w-7xl mx-auto px-4 lg:px-6 py-8">
        <div className="flex flex-col lg:flex-row gap-7">
          {/* Sidebar */}
          <aside
            aria-label="Job filters"
            className="hidden lg:block lg:w-[220px] xl:w-[240px] flex-shrink-0"
          >
            <div className="sticky top-[84px]">
              <FilterPanel
                selectedCategory={selectedCategory}
                selectedType={selectedType}
                hasActiveFilters={hasActiveFilters}
                activeFilterCount={activeFilterCount}
                onCategoryChange={handleCategoryChange}
                onTypeChange={handleTypeChange}
                onClearAll={clearFilters}
              />
            </div>
          </aside>

          {/* Results */}
          <main
            className="flex-1 min-w-0"
            aria-live="polite"
            aria-atomic="false"
          >
            {/* Toolbar */}
            {/* <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
              <div>
                <h2 className="text-[17px] font-semibold text-[#25324B] font-['Epilogue',sans-serif] leading-tight tracking-[-0.01em]">
                  {activeSearch ? (
                    <>
                      <span className="text-[#515B6F] font-normal">
                        Results for{" "}
                      </span>
                      &ldquo;{activeSearch}&rdquo;
                    </>
                  ) : selectedCategory ? (
                    `${selectedCategory} Jobs`
                  ) : (
                    "All Opportunities"
                  )}
                </h2>
                {meta && !isLoading && (
                  <p className="text-[12px] text-[#8C96AC] mt-1 font-['Epilogue',sans-serif]">
                    Showing{" "}
                    <span className="font-semibold text-[#515B6F]">
                      {(page - 1) * 9 + 1}–{Math.min(page * 9, meta.total)}
                    </span>{" "}
                    of{" "}
                    <span className="font-semibold text-[#515B6F]">
                      {meta.total.toLocaleString()}
                    </span>{" "}
                    jobs
                  </p>
                )}
              </div>
              <div className="flex items-center gap-2 flex-wrap">
                <button
                  className="lg:hidden inline-flex items-center gap-2 px-4 py-2 border border-gray-200 rounded-xl text-[13px] font-semibold text-[#25324B] bg-white hover:bg-gray-50 transition-colors duration-200 font-['Epilogue',sans-serif] shadow-sm"
                  onClick={() => setMobileFiltersOpen(true)}
                  aria-label="Open filters"
                  aria-expanded={mobileFiltersOpen}
                >
                  <ListFilter className="w-4 h-4" aria-hidden="true" />
                  Filters
                  {activeFilterCount > 0 && (
                    <span
                      aria-label={`${activeFilterCount} active filters`}
                      className="bg-[#4640DE] text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center"
                    >
                      {activeFilterCount}
                    </span>
                  )}
                </button>
                {hasActiveFilters && (
                  <div className="hidden sm:flex flex-wrap gap-1.5">
                    {activeSearch && (
                      <FilterTag
                        label={`"${activeSearch}"`}
                        onRemove={() => {
                          setActiveSearch("");
                          setSearchTerm("");
                          setPage(1);
                        }}
                      />
                    )}
                    {selectedCategory && (
                      <FilterTag
                        label={selectedCategory}
                        onRemove={() => {
                          setSelectedCategory("");
                          setPage(1);
                        }}
                      />
                    )}
                    {selectedType && (
                      <FilterTag
                        label={selectedType}
                        onRemove={() => {
                          setSelectedType("");
                          setPage(1);
                        }}
                      />
                    )}
                  </div>
                )}
              </div>
            </div> */}

            {/* Grid */}
            {isLoading ? (
              <div
                className="grid gap-3.5 sm:grid-cols-2 xl:grid-cols-3"
                aria-busy="true"
                aria-label="Loading jobs"
              >
                {Array.from({ length: 6 }).map((_, i) => (
                  <JobCardSkeleton key={i} />
                ))}
              </div>
            ) : jobs.length === 0 ? (
              <EmptyState onClear={clearFilters} />
            ) : (
              <>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`${page}-${selectedCategory}-${selectedType}-${activeSearch}`}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: isFetching ? 0.45 : 1 }}
                    transition={{ duration: 0.18 }}
                    className={`grid gap-3.5 sm:grid-cols-2 xl:grid-cols-3 ${isFetching ? "pointer-events-none" : ""}`}
                    aria-busy={isFetching}
                  >
                    {jobs.map((job, index) => (
                      <JobCard key={job._id} job={job} index={index} />
                    ))}
                  </motion.div>
                </AnimatePresence>

                {/* Pagination */}
                {meta && (
                  <JobsPagination
                    page={page}
                    totalPage={meta.totalPage}
                    onPageChange={setPage}
                  />
                )}
              </>
            )}
          </main>
        </div>
      </div>

      {/* Mobile filter drawer */}
      <MobileFilterDrawer
        isOpen={mobileFiltersOpen}
        onClose={() => setMobileFiltersOpen(false)}
        totalJobs={meta?.total}
        selectedCategory={selectedCategory}
        selectedType={selectedType}
        hasActiveFilters={hasActiveFilters}
        activeFilterCount={activeFilterCount}
        onCategoryChange={handleCategoryChange}
        onTypeChange={handleTypeChange}
        onClearAll={clearFilters}
      />

      <Footer />
    </div>
  );
}

export default function JobsPage() {
  return (
    <Suspense>
      <JobsContent />
    </Suspense>
  );
}
