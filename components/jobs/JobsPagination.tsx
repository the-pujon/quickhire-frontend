import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationPrevious,
  PaginationNext,
  PaginationEllipsis,
} from "@/components/ui/pagination";

export interface JobsPaginationProps {
  page: number;
  totalPage: number;
  onPageChange: (page: number) => void;
}

function buildPageNumbers(page: number, totalPage: number): (number | "...")[] {
  if (totalPage <= 7) return Array.from({ length: totalPage }, (_, i) => i + 1);
  if (page <= 4) return [1, 2, 3, 4, 5, "...", totalPage];
  if (page >= totalPage - 3)
    return [
      1,
      "...",
      totalPage - 4,
      totalPage - 3,
      totalPage - 2,
      totalPage - 1,
      totalPage,
    ];
  return [1, "...", page - 1, page, page + 1, "...", totalPage];
}

export default function JobsPagination({
  page,
  totalPage,
  onPageChange,
}: JobsPaginationProps) {
  if (totalPage <= 1) return null;

  const pageNumbers = buildPageNumbers(page, totalPage);

  return (
    <Pagination className="mt-10">
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious
            href="#"
            onClick={(e) => {
              e.preventDefault();
              if (page > 1) onPageChange(page - 1);
            }}
            aria-disabled={page <= 1}
            className={
              page <= 1
                ? "pointer-events-none opacity-40 h-9 px-3 rounded-xl text-[13px] font-['Epilogue',sans-serif] font-medium border border-gray-200 bg-white text-[#515B6F]"
                : "cursor-pointer h-9 px-3 rounded-xl text-[13px] font-['Epilogue',sans-serif] font-medium border border-gray-200 bg-white text-[#515B6F] hover:text-[#25324B] hover:bg-white"
            }
          />
        </PaginationItem>

        {pageNumbers.map((p, idx) =>
          p === "..." ? (
            <PaginationItem key={`ellipsis-${idx}`}>
              <PaginationEllipsis />
            </PaginationItem>
          ) : (
            <PaginationItem key={p}>
              <PaginationLink
                href="#"
                isActive={page === p}
                onClick={(e) => {
                  e.preventDefault();
                  onPageChange(p as number);
                }}
                className={`w-9 h-9 rounded-xl text-[13px] font-semibold font-['Epilogue',sans-serif] transition-all duration-200 ${
                  page === p
                    ? "bg-[#4640DE] text-white shadow-[0_2px_8px_rgba(70,64,222,0.3)] hover:bg-[#3530C9]"
                    : "text-[#515B6F] hover:bg-white hover:text-[#25324B] border border-gray-200 bg-white shadow-sm"
                }`}
              >
                {p}
              </PaginationLink>
            </PaginationItem>
          ),
        )}

        <PaginationItem>
          <PaginationNext
            href="#"
            onClick={(e) => {
              e.preventDefault();
              if (page < totalPage) onPageChange(page + 1);
            }}
            aria-disabled={page >= totalPage}
            className={
              page >= totalPage
                ? "pointer-events-none opacity-40 h-9 px-3 rounded-xl text-[13px] font-['Epilogue',sans-serif] font-medium border border-gray-200 bg-white text-[#515B6F]"
                : "cursor-pointer h-9 px-3 rounded-xl text-[13px] font-['Epilogue',sans-serif] font-medium border border-gray-200 bg-white text-[#515B6F] hover:text-[#25324B] hover:bg-white"
            }
          />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  );
}
