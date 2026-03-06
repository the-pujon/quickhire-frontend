import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import svgPaths from "../imports/svg-560kq5y0gs";
import imgLandingPageFeaturedJobsDesktop1 from "@/assets/imgLandingPageFeaturedJobsDesktop1.png";
import imgLandingPageFeaturedJobsDesktop2 from "@/assets/imgLandingPageFeaturedJobsDesktop2.png";
import imgLandingPageFeaturedJobsDesktop3 from "@/assets/imgLandingPageFeaturedJobsDesktop3.png";
import imgLandingPageFeaturedJobsDesktop4 from "@/assets/imgLandingPageFeaturedJobsDesktop4.png";
import imgLandingPageFeaturedJobsDesktop5 from "@/assets/imgLandingPageFeaturedJobsDesktop5.png";
import imgLandingPageFeaturedJobsDesktop6 from "@/assets/imgLandingPageFeaturedJobsDesktop6.png";
import imgLandingPageFeaturedJobsDesktop8 from "@/assets/imgLandingPageFeaturedJobsDesktop8.png";
import {
  imgLandingPageFeaturedJobsDesktop,
  imgLandingPageFeaturedJobsDesktop7,
} from "../imports/svg-05wz4";

/* ── Tag pill colours ── */
const TAG_STYLES: Record<string, { bg: string; text: string }> = {
  Marketing: { bg: "rgba(235,133,51,0.1)", text: "#FFB836" },
  Design: { bg: "rgba(86,205,173,0.1)", text: "#56CDAD" },
  Business: { bg: "rgba(70,64,222,0.1)", text: "#4640DE" },
  Technology: { bg: "rgba(255,101,80,0.1)", text: "#FF6550" },
};

function Tag({ label }: { label: string }) {
  const style = TAG_STYLES[label] ?? { bg: "#eee", text: "#333" };
  return (
    <div
      className="flex items-center justify-center px-4 py-1 rounded-[80px] shrink-0"
      style={{ background: style.bg }}
    >
      <p
        className="font-['Epilogue',sans-serif] font-semibold leading-[1.6] text-[14px] whitespace-nowrap"
        style={{ color: style.text }}
      >
        {label}
      </p>
    </div>
  );
}

function FullTimeTag() {
  return (
    <div className="relative flex items-center justify-center px-3 py-1 shrink-0">
      <div className="absolute inset-0 border border-[#4640de] pointer-events-none" />
      <p className="font-['Epilogue',sans-serif] font-normal leading-[1.6] text-[#4640de] text-[16px] text-center whitespace-nowrap">
        Full Time
      </p>
    </div>
  );
}

function Dot() {
  return (
    <div className="relative shrink-0 size-1">
      <svg className="absolute block size-full" fill="none" viewBox="0 0 4 4">
        <circle cx="2" cy="2" fill="#515B6F" opacity="0.3" r="2" />
      </svg>
    </div>
  );
}

/* ── Company logo variants ── */
function CircleMaskedLogo({ src }: { src: string | StaticImageData }) {
  return (
    <div className="relative shrink-0 size-12">
      <div
        className="absolute inset-0"
        style={{
          maskImage: `url('${imgLandingPageFeaturedJobsDesktop}')`,
          maskSize: "80px 80px",
          maskPosition: "0px 0px",
          WebkitMaskImage: `url('${imgLandingPageFeaturedJobsDesktop}')`,
          WebkitMaskSize: "80px 80px",
          WebkitMaskPosition: "0px 0px",
        }}
      >
        <Image
          alt=""
          className="object-cover pointer-events-none"
          src={src}
          fill
        />
      </div>
    </div>
  );
}

function RoundedRectMaskedLogo({ src }: { src: string | StaticImageData }) {
  return (
    <div className="relative shrink-0 size-12">
      <div
        className="absolute inset-0 rounded-[100px] overflow-hidden"
        style={{
          maskImage: `url('${imgLandingPageFeaturedJobsDesktop7}')`,
          maskSize: "80px 80px",
          maskPosition: "0px 0px",
          WebkitMaskImage: `url('${imgLandingPageFeaturedJobsDesktop7}')`,
          WebkitMaskSize: "80px 80px",
          WebkitMaskPosition: "0px 0px",
        }}
      >
        <Image
          alt=""
          className="object-cover pointer-events-none rounded-[100px]"
          src={src}
          fill
        />
      </div>
    </div>
  );
}

function DropboxLogo() {
  return (
    <div className="relative shrink-0 size-12">
      <div className="absolute inset-[12.5%_10%]">
        <svg
          className="absolute block size-full"
          fill="none"
          viewBox="0 0 38.4 36"
        >
          <g clipPath="url(#clip-dropbox)">
            <path d={svgPaths.p7c1d000} fill="#0062FF" />
          </g>
          <defs>
            <clipPath id="clip-dropbox">
              <rect fill="white" height="36" width="38.4" />
            </clipPath>
          </defs>
        </svg>
      </div>
    </div>
  );
}

function CanvaLogo() {
  return (
    <div className="relative shrink-0 size-12">
      <Image
        alt="Canva"
        className="absolute inset-0 max-w-none object-cover pointer-events-none size-full"
        src={imgLandingPageFeaturedJobsDesktop5}
        fill
      />
    </div>
  );
}

/* ── Single job card ── */
interface JobCardProps {
  logo: React.ReactNode;
  title: string;
  company: string;
  location: string;
  description: string;
  tags: string[];
}

function JobCard({
  logo,
  title,
  company,
  location,
  description,
  tags,
}: JobCardProps) {
  return (
    <div className="bg-white flex-1 min-w-0 relative cursor-pointer hover:shadow-md transition-shadow">
      <div className="absolute inset-0 border border-[#d6ddeb] pointer-events-none" />
      <div className="flex flex-col gap-4 items-start p-6 relative w-full">
        {/* Header: logo + Full Time tag */}
        <div className="flex items-start justify-between relative shrink-0 w-full">
          {logo}
          <FullTimeTag />
        </div>

        {/* Title + company + location */}
        <div className="flex flex-col gap-0.5 items-start relative shrink-0">
          <p className="font-['Epilogue',sans-serif] font-semibold leading-[1.6] text-[#25324b] text-[18px] whitespace-nowrap">
            {title}
          </p>
          <div className="flex gap-2 items-center">
            <p className="font-['Epilogue',sans-serif] font-normal leading-[1.6] text-[#515b6f] text-[16px] whitespace-nowrap">
              {company}
            </p>
            <Dot />
            <p className="font-['Epilogue',sans-serif] font-normal leading-[1.6] text-[#515b6f] text-[16px] whitespace-nowrap">
              {location}
            </p>
          </div>
        </div>

        {/* Description */}
        <p className="font-['Inter',sans-serif] font-normal leading-[1.6] text-[#7c8493] text-[16px] w-56.5">
          {description}
        </p>

        {/* Tags */}
        <div className="flex gap-2 items-start relative shrink-0 flex-wrap">
          {tags.map((tag) => (
            <Tag key={tag} label={tag} />
          ))}
        </div>
      </div>
    </div>
  );
}

/* ── Job data ── */
const ROW1: JobCardProps[] = [
  {
    logo: <CircleMaskedLogo src={imgLandingPageFeaturedJobsDesktop1} />,
    title: "Email Marketing",
    company: "Revolut",
    location: "Madrid, Spain",
    description: "Revolut is looking for Email Marketing to help team ma ...",
    tags: ["Marketing", "Design"],
  },
  {
    logo: <DropboxLogo />,
    title: "Brand Designer",
    company: "Dropbox",
    location: "San Fransisco, US",
    description: "Dropbox is looking for Brand Designer to help the team t ...",
    tags: ["Design", "Business"],
  },
  {
    logo: <CircleMaskedLogo src={imgLandingPageFeaturedJobsDesktop2} />,
    title: "Email Marketing",
    company: "Pitch",
    location: "Berlin, Germany",
    description:
      "Pitch is looking for Customer Manager to join marketing t ...",
    tags: ["Marketing"],
  },
  {
    logo: <CircleMaskedLogo src={imgLandingPageFeaturedJobsDesktop3} />,
    title: "Visual Designer",
    company: "Blinklist",
    location: "Granada, Spain",
    description:
      "Blinkist is looking for Visual Designer to help team desi ...",
    tags: ["Design"],
  },
];

const ROW2: JobCardProps[] = [
  {
    logo: <CircleMaskedLogo src={imgLandingPageFeaturedJobsDesktop4} />,
    title: "Product Designer",
    company: "ClassPass",
    location: "Manchester, UK",
    description: "ClassPass is looking for Product Designer to help us...",
    tags: ["Marketing", "Design"],
  },
  {
    logo: <CanvaLogo />,
    title: "Lead Designer",
    company: "Canva",
    location: "Ontario, Canada",
    description: "Canva is looking for Lead Engineer to help develop n ...",
    tags: ["Design", "Business"],
  },
  {
    logo: <CircleMaskedLogo src={imgLandingPageFeaturedJobsDesktop6} />,
    title: "Brand Strategist",
    company: "GoDaddy",
    location: "Marseille, France",
    description: "GoDaddy is looking for Brand Strategist to join the team...",
    tags: ["Marketing"],
  },
  {
    logo: <RoundedRectMaskedLogo src={imgLandingPageFeaturedJobsDesktop8} />,
    title: "Data Analyst",
    company: "Twitter",
    location: "San Diego, US",
    description: "Twitter is looking for Data Analyst to help team desi ...",
    tags: ["Technology"],
  },
];

/* ── Main export ── */
export function FeaturedJobs() {
  return (
    <>
      {/* ── Desktop (≥ 1024px) ── */}
      <section className="hidden lg:block w-full bg-white pb-18 px-31">
        {/* Title row */}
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
            {/* Arrow-right icon (rotated -90° from down-arrow) */}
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

        {/* Job list: 2 rows × 4 cols */}
        <div className="flex flex-col gap-8 items-start w-full">
          {/* Row 1 */}
          <div className="flex gap-8 items-start w-full">
            {ROW1.map((job) => (
              <JobCard key={`${job.title}-${job.company}`} {...job} />
            ))}
          </div>
          {/* Row 2 */}
          <div className="flex gap-8 items-start w-full">
            {ROW2.map((job) => (
              <JobCard key={`${job.title}-${job.company}`} {...job} />
            ))}
          </div>
        </div>
      </section>

      {/* ── Mobile (< 1024px) ── */}
      <section className="lg:hidden w-full bg-white pt-10 pb-6">
        {/* Title */}
        <div className="px-5 mb-6">
          <p
            className="font-['Clash_Display',sans-serif] text-[#25324b] text-[28px]"
            style={{ fontFeatureSettings: "'cv11'" }}
          >
            Featured <span className="text-[#26a4ff]">jobs</span>
          </p>
        </div>

        {/* Horizontal scroll — peek ~20% of next card */}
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
          {/* Right-edge spacer so last card isn't flush against the edge */}
          <div className="flex-shrink-0 w-5" aria-hidden="true" />
        </div>

        {/* Show all jobs — below the scroll */}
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
