import Link from "next/link";
import svgPaths from "../imports/svg-6a3qfe702t";
import { JobCard } from "./landingPage/LatestJobs/LatestJobCard";
import {
  NomadLogo,
  DropboxLogo,
  TerraformLogo,
  PackerLogo,
  NetlifyLogo,
  MazeLogo,
  UdacityLogo,
  WebflowLogo,
} from "./landingPage/LatestJobs/LatestJobLogos";

const COLUMN1 = [
  {
    logo: <NomadLogo />,
    title: "Social Media Assistant",
    company: "Nomad",
    location: "Paris, France",
    tags: ["Full-Time", "Marketing", "Design"],
  },
  {
    logo: <DropboxLogo />,
    title: "Brand Designer",
    company: "Dropbox",
    location: "San Fransisco, USA",
    tags: ["Full-Time", "Design"],
  },
  {
    logo: <TerraformLogo />,
    title: "Interactive Developer",
    company: "Terraform",
    location: "Hamburg, Germany",
    tags: ["Full-Time", "Developer"],
  },
  {
    logo: <PackerLogo />,
    title: "HR Manager",
    company: "Packer",
    location: "Lucern, Switzerland",
    tags: ["Full-Time", "Marketing", "Management"],
  },
];

const COLUMN2 = [
  {
    logo: <NetlifyLogo />,
    title: "Social Media Assistant",
    company: "Netlify",
    location: "Paris, France",
    tags: ["Full-Time", "Marketing"],
  },
  {
    logo: <MazeLogo />,
    title: "Brand Designer",
    company: "Maze",
    location: "San Fransisco, USA",
    tags: ["Full-Time", "Marketing", "Design"],
  },
  {
    logo: <UdacityLogo />,
    title: "Interactive Developer",
    company: "Udacity",
    location: "Hamburg, Germany",
    tags: ["Full-Time", "Developer"],
  },
  {
    logo: <WebflowLogo />,
    title: "HR Manager",
    company: "Webflow",
    location: "Lucern, Switzerland",
    tags: ["Full-Time", "Marketing", "Management"],
  },
];

export function LatestJobs() {
  return (
    <section className="relative w-full overflow-hidden bg-[#f8f8fd]">
      {/* Background pattern */}
      <div className="absolute right-0 top-20.75 w-215 h-198.5 pointer-events-none hidden lg:block">
        <svg
          className="block w-full h-full"
          fill="none"
          preserveAspectRatio="none"
          viewBox="0 0 996.996 1483.89"
          style={{
            position: "absolute",
            top: "-37.56%",
            right: 0,
            width: "115.93%",
            height: "186.89%",
          }}
        >
          <path
            d={svgPaths.p3e5b7f80}
            fill="#F8F8FD"
            opacity="0.6"
            stroke="#CCCCF5"
            strokeWidth="4"
          />
          <path
            d={svgPaths.p32887900}
            fill="#F8F8FD"
            stroke="#CCCCF5"
            strokeWidth="4"
          />
          <path
            d={svgPaths.p2f025980}
            fill="#F8F8FD"
            stroke="#CCCCF5"
            strokeWidth="4"
          />
        </svg>
      </div>

      <div className="relative z-10 mx-auto max-w-360 px-4 sm:px-6 lg:px-31 py-18">
        {/* Title row */}
        <div className="flex items-end justify-between mb-8 lg:mb-12">
          <p
            className="font-['Clash_Display',sans-serif] font-semibold text-[#25324b] text-[28px] lg:text-[48px] leading-[1.1]"
            style={{ fontFeatureSettings: "'cv11'" }}
          >
            Latest <span className="text-[#26a4ff]">jobs open</span>
          </p>
          <Link
            href="/jobs"
            className="hidden lg:flex gap-4 items-center hover:opacity-80"
          >
            <span className="font-['Epilogue',sans-serif] font-semibold leading-[1.6] text-[#4640de] text-[16px] whitespace-nowrap">
              Show all jobs
            </span>
            <div className="size-6 flex items-center justify-center">
              <div className="-rotate-90" style={{ width: 12.049, height: 15 }}>
                <svg
                  width="14.049"
                  height="17.0002"
                  viewBox="0 0 14.049 17.0002"
                  fill="none"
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

        {/* Two-column job grid */}
        <div className="flex flex-col lg:flex-row gap-4 lg:gap-8">
          <div className="flex flex-col gap-4 w-full lg:w-145">
            {COLUMN1.map((job, i) => (
              <JobCard key={i} {...job} />
            ))}
          </div>
          <div className="flex flex-col gap-4 w-full lg:w-145">
            {COLUMN2.map((job, i) => (
              <JobCard key={i} {...job} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
