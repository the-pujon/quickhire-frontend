import Link from "next/link";
import svgPaths from "../imports/svg-560kq5y0gs";
import {
  JobCard,
  FullTimeTag,
  Tag,
  Dot,
} from "./landingPage/FeaturedJobs/FeaturedJobCard";
import { ROW1, ROW2 } from "./landingPage/FeaturedJobs/featuredJobsData";

export function FeaturedJobs() {
  return (
    <>
      {/*      Desktop (≥ 1024px)      */}
      <section className="hidden lg:block w-full bg-white pb-18 px-31">
        <div className="flex items-end justify-between shrink-0 w-full mb-12">
          <p
            className="font-['Clash_Display',sans-serif] leading-0 not-italic shrink-0 text-[#25324b] text-[48px] whitespace-nowrap"
            style={{ fontFeatureSettings: "'cv11'" }}
          >
            <span className="leading-[1.1]">Featured </span>
            <span className="leading-[1.1] text-[#26a4ff]">jobs</span>
          </p>
          <Link
            href="/jobs"
            className="flex gap-4 items-center justify-end shrink-0 hover:opacity-80"
          >
            <span className="font-['Epilogue',sans-serif] font-semibold leading-[1.6] text-[#4640de] text-[16px] text-center whitespace-nowrap">
              Show all jobs
            </span>
            <div className="relative shrink-0 size-6 flex items-center justify-center">
              <div
                style={{
                  transform: "rotate(-90deg)",
                  width: "12.049px",
                  height: "15px",
                }}
              >
                <svg
                  fill="none"
                  viewBox="0 0 14.049 17.0002"
                  width="14.049"
                  height="17.0002"
                >
                  <path
                    d="M7.0246 16V1"
                    stroke="#4640DE"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                  />
                  <path
                    d={svgPaths.pcca5f60}
                    stroke="#4640DE"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                  />
                </svg>
              </div>
            </div>
          </Link>
        </div>

        <div className="flex flex-col gap-8 items-start w-full">
          <div className="flex gap-8 items-start w-full">
            {ROW1.map((job) => (
              <JobCard key={`${job.title}-${job.company}`} {...job} />
            ))}
          </div>
          <div className="flex gap-8 items-start w-full">
            {ROW2.map((job) => (
              <JobCard key={`${job.title}-${job.company}`} {...job} />
            ))}
          </div>
        </div>
      </section>

      {/*      Mobile (< 1024px)      */}
      <section className="lg:hidden w-full bg-white pt-10 pb-6">
        <div className="px-5 mb-6">
          <p
            className="font-['Clash_Display',sans-serif] text-[#25324b] text-[28px]"
            style={{ fontFeatureSettings: "'cv11'" }}
          >
            Featured <span className="text-[#26a4ff]">jobs</span>
          </p>
        </div>

        <div
          className="flex gap-4 overflow-x-auto pl-5 pb-2 snap-x snap-mandatory [&::-webkit-scrollbar]:hidden"
          style={{ scrollbarWidth: "none" }}
        >
          {[...ROW1, ...ROW2].map((job) => (
            <div
              key={`${job.title}-${job.company}-m`}
              className="bg-white relative flex-shrink-0 snap-start cursor-pointer"
              style={{ width: "78vw", minWidth: "260px", maxWidth: "310px" }}
            >
              <div className="absolute inset-0 border border-[#d6ddeb] pointer-events-none" />
              <div className="flex flex-col gap-3 p-5">
                <div className="flex items-start justify-between w-full">
                  {job.logo}
                  <FullTimeTag />
                </div>
                <div className="flex flex-col gap-0.5">
                  <p className="font-['Epilogue',sans-serif] font-semibold text-[#25324b] text-[16px] leading-[1.6]">
                    {job.title}
                  </p>
                  <div className="flex items-center gap-2 flex-wrap">
                    <p className="font-['Epilogue',sans-serif] text-[#515b6f] text-[14px] leading-[1.6]">
                      {job.company}
                    </p>
                    <Dot />
                    <p className="font-['Epilogue',sans-serif] text-[#515b6f] text-[14px] leading-[1.6]">
                      {job.location}
                    </p>
                  </div>
                </div>
                <p className="font-['Inter',sans-serif] text-[#7c8493] text-[14px] leading-[1.6] line-clamp-2">
                  {job.description}
                </p>
                <div className="flex gap-2 flex-wrap">
                  {job.tags.map((tag) => (
                    <Tag key={tag} label={tag} />
                  ))}
                </div>
              </div>
            </div>
          ))}
          <div className="flex-shrink-0 w-5" aria-hidden="true" />
        </div>

        <div className="px-5 mt-5">
          <Link
            href="/jobs"
            className="flex items-center gap-2 font-['Epilogue',sans-serif] font-semibold text-[#4640de] text-[16px] hover:opacity-80"
          >
            Show all jobs
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path
                d="M5 12h14M13 6l6 6-6 6"
                stroke="#4640DE"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </Link>
        </div>
      </section>
    </>
  );
}
