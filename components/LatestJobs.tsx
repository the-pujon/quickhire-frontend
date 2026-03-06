import Image from "next/image";
import Link from "next/link";
import svgPaths from "../imports/svg-6a3qfe702t";
import imgNetlify from "@/assets/imgNetlify.png";
import imgMaze from "@/assets/imgMaze.png";
import imgUdacity from "@/assets/imgUdacity.png";
import imgWebflow from "@/assets/imgWebflow.png";

function NomadLogo() {
  return (
    <div className="relative shrink-0 size-16">
      <div className="absolute inset-[5%_11.56%_5%_12.5%] overflow-clip">
        <svg
          className="absolute block size-full"
          fill="none"
          preserveAspectRatio="none"
          viewBox="0 0 48.6002 57.4245"
        >
          <path
            clipRule="evenodd"
            d={svgPaths.p35e7fc00}
            fill="#449B82"
            fillRule="evenodd"
          />
          <path
            clipRule="evenodd"
            d={svgPaths.p2d36c900}
            fill="#9BDB9C"
            fillRule="evenodd"
          />
          <path
            clipRule="evenodd"
            d={svgPaths.p399794b0}
            fill="#56CDAD"
            fillRule="evenodd"
          />
          <path
            clipRule="evenodd"
            d={svgPaths.p26697d80}
            fill="white"
            fillRule="evenodd"
          />
        </svg>
      </div>
    </div>
  );
}

function DropboxLogo() {
  return (
    <div className="relative shrink-0 size-16">
      <div className="absolute inset-[12.5%_10%]">
        <svg
          className="absolute block size-full"
          fill="none"
          preserveAspectRatio="none"
          viewBox="0 0 51.2 48"
        >
          <path d={svgPaths.p1e681400} fill="#0062FF" />
        </svg>
      </div>
    </div>
  );
}

function TerraformLogo() {
  return (
    <div className="relative shrink-0 size-16">
      <div className="absolute inset-[10%_13.75%_10%_15%] overflow-clip">
        <svg
          className="absolute block size-full"
          fill="none"
          preserveAspectRatio="none"
          viewBox="0 0 45.5946 51.2001"
        >
          <path d={svgPaths.p253d1900} fill="#21D4EF" />
          <path d={svgPaths.p283a8600} fill="#21D4EF" />
          <path d={svgPaths.p1c670c00} fill="#21D4EF" />
          <path d={svgPaths.p2d6d4d00} fill="#21D4EF" />
        </svg>
      </div>
    </div>
  );
}

function PackerLogo() {
  return (
    <div className="relative shrink-0 size-16">
      <div className="absolute inset-[10%_23.75%]">
        <svg
          className="absolute block size-full"
          fill="none"
          preserveAspectRatio="none"
          viewBox="0 0 33.6 51.2"
        >
          <path
            clipRule="evenodd"
            d={svgPaths.pfd7d5f0}
            fill="#FF6550"
            fillRule="evenodd"
          />
          <path
            clipRule="evenodd"
            d={svgPaths.p8905200}
            fill="#FF6550"
            fillRule="evenodd"
          />
        </svg>
      </div>
    </div>
  );
}

function NetlifyLogo() {
  return (
    <div className="relative shrink-0 size-16">
      <div className="absolute inset-[4.55%] overflow-hidden rounded-full">
        <Image alt="Netlify" className="object-cover" src={imgNetlify} fill />
      </div>
    </div>
  );
}

function MazeLogo() {
  return (
    <div className="relative shrink-0 size-16">
      <div className="absolute inset-0 overflow-hidden rounded-full">
        <Image alt="Maze" className="object-cover" src={imgMaze} fill />
      </div>
    </div>
  );
}

function UdacityLogo() {
  return (
    <div className="relative shrink-0 size-16">
      <div className="absolute inset-0 overflow-hidden rounded-full">
        <Image alt="Udacity" className="object-cover" src={imgUdacity} fill />
      </div>
    </div>
  );
}

function WebflowLogo() {
  return (
    <div className="relative shrink-0 size-16">
      <div className="absolute inset-[5%] overflow-hidden">
        <Image alt="Webflow" className="object-cover" src={imgWebflow} fill />
      </div>
    </div>
  );
}

/* ── Tag pills ── */
const TAG_CONFIG: Record<
  string,
  { text: string; border?: string; bg?: string }
> = {
  "Full-Time": { text: "#56CDAD", bg: "rgba(86,205,173,0.1)" },
  Marketing: { text: "#FFB836", border: "#FFB836" },
  Design: { text: "#4640DE", border: "#4640DE" },
  Developer: { text: "#56CDAD", border: "#56CDAD" },
  Management: { text: "#4640DE", border: "#4640DE" },
};

function Tag({ label }: { label: string }) {
  const s = TAG_CONFIG[label] ?? { text: "#515B6F", border: "#515B6F" };
  return (
    <div
      className="flex items-center justify-center px-3 py-1.5 rounded-[80px] shrink-0"
      style={{
        background: s.bg ?? "transparent",
        border: s.border ? `1.5px solid ${s.border}` : undefined,
      }}
    >
      <span
        className="font-['Epilogue',sans-serif] font-semibold leading-[1.6] text-[13px] sm:text-[14px] whitespace-nowrap"
        style={{ color: s.text }}
      >
        {label}
      </span>
    </div>
  );
}

function Dot() {
  return (
    <svg
      className="shrink-0"
      width="4"
      height="4"
      viewBox="0 0 4 4"
      fill="none"
    >
      <circle cx="2" cy="2" r="2" fill="#515B6F" />
    </svg>
  );
}

/* ── Single job card ── */

interface JobCardProps {
  logo: React.ReactNode;
  title: string;
  company: string;
  location: string;
  tags: string[];
}

function JobCard({ logo, title, company, location, tags }: JobCardProps) {
  return (
    <div className="bg-white w-full">
      <div className="flex gap-4 sm:gap-5 items-start px-4 sm:px-5 py-4 sm:py-5 w-full">
        {logo}
        <div className="flex flex-col gap-2 items-start min-w-0">
          <p className="font-['Epilogue',sans-serif] font-semibold leading-[1.2] text-[#25324b] text-[17px] sm:text-[20px]">
            {title}
          </p>
          <div className="flex gap-2 items-center flex-wrap">
            <span className="font-['Epilogue',sans-serif] font-normal leading-[1.6] text-[#515b6f] text-[14px] sm:text-[16px] whitespace-nowrap">
              {company}
            </span>
            <Dot />
            <span className="font-['Epilogue',sans-serif] font-normal leading-[1.6] text-[#515b6f] text-[14px] sm:text-[16px] whitespace-nowrap">
              {location}
            </span>
          </div>
          <div className="flex gap-2 items-center flex-wrap">
            {tags.map((tag) => (
              <Tag key={tag} label={tag} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── Main section ── */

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
          {/* Column 1 */}
          <div className="flex flex-col gap-4 w-full lg:w-145">
            <JobCard
              logo={<NomadLogo />}
              title="Social Media Assistant"
              company="Nomad"
              location="Paris, France"
              tags={["Full-Time", "Marketing", "Design"]}
            />
            <JobCard
              logo={<DropboxLogo />}
              title="Brand Designer"
              company="Dropbox"
              location="San Fransisco, USA"
              tags={["Full-Time", "Design"]}
            />
            <JobCard
              logo={<TerraformLogo />}
              title="Interactive Developer"
              company="Terraform"
              location="Hamburg, Germany"
              tags={["Full-Time", "Developer"]}
            />
            <JobCard
              logo={<PackerLogo />}
              title="HR Manager"
              company="Packer"
              location="Lucern, Switzerland"
              tags={["Full-Time", "Marketing", "Management"]}
            />
          </div>

          {/* Column 2 */}
          <div className="flex flex-col gap-4 w-full lg:w-145">
            <JobCard
              logo={<NetlifyLogo />}
              title="Social Media Assistant"
              company="Netlify"
              location="Paris, France"
              tags={["Full-Time", "Marketing"]}
            />
            <JobCard
              logo={<MazeLogo />}
              title="Brand Designer"
              company="Maze"
              location="San Fransisco, USA"
              tags={["Full-Time", "Marketing", "Design"]}
            />
            <JobCard
              logo={<UdacityLogo />}
              title="Interactive Developer"
              company="Udacity"
              location="Hamburg, Germany"
              tags={["Full-Time", "Developer"]}
            />
            <JobCard
              logo={<WebflowLogo />}
              title="HR Manager"
              company="Webflow"
              location="Lucern, Switzerland"
              tags={["Full-Time", "Marketing", "Management"]}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
