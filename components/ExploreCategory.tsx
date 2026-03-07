import Link from "next/link";
import {
  ArrowIcon,
  CategoryCard,
} from "./landingPage/ExploreCategory/CategoryCard";
import {
  DesignIcon,
  SalesIcon,
  MarketingIcon,
  FinanceIcon,
  TechnologyIcon,
  EngineeringIcon,
  BusinessIcon,
  HumanResourceIcon,
} from "./landingPage/ExploreCategory/CategoryIcons";

const DESKTOP_ROW1 = [
  { name: "Design", jobs: 235, icon: <DesignIcon /> },
  { name: "Sales", jobs: 756, icon: <SalesIcon /> },
  { name: "Marketing", jobs: 140, icon: <MarketingIcon />, highlighted: true },
  { name: "Finance", jobs: 325, icon: <FinanceIcon /> },
] as const;

const DESKTOP_ROW2 = [
  { name: "Technology", jobs: 436, icon: <TechnologyIcon /> },
  { name: "Engineering", jobs: 542, icon: <EngineeringIcon /> },
  { name: "Business", jobs: 211, icon: <BusinessIcon /> },
  { name: "Human Resource", jobs: 346, icon: <HumanResourceIcon /> },
] as const;

const MOBILE_CATEGORIES = [
  { name: "Design", jobs: 235, icon: <DesignIcon />, bgBlue: false },
  { name: "Sales", jobs: 756, icon: <SalesIcon />, bgBlue: false },
  { name: "Marketing", jobs: 140, icon: <MarketingIcon />, bgBlue: true },
  { name: "Finance", jobs: 325, icon: <FinanceIcon />, bgBlue: false },
  { name: "Technology", jobs: 436, icon: <TechnologyIcon />, bgBlue: false },
  { name: "Engineering", jobs: 436, icon: <EngineeringIcon />, bgBlue: false },
  { name: "Business", jobs: 436, icon: <BusinessIcon />, bgBlue: false },
  {
    name: "Human Resources",
    jobs: 436,
    icon: <HumanResourceIcon />,
    bgBlue: false,
  },
];

export function ExploreCategory() {
  return (
    <section className="bg-white w-full">
      <div className="mx-auto max-w-[1440px] pt-[72px] px-4 lg:px-[124px]">
        {/* Title Row */}
        <div className="flex items-end justify-between mb-[48px]">
          <p
            className="font-['Clash_Display',sans-serif] font-semibold text-[32px] lg:text-[48px] text-[#25324b] leading-[1.1] whitespace-nowrap"
            style={{ fontFeatureSettings: "'cv11'" }}
          >
            <span>Explore by </span>
            <span className="text-[#26a4ff]">category</span>
          </p>
          <Link
            href="/jobs"
            className="hidden lg:flex gap-[16px] items-center justify-end hover:opacity-80"
          >
            <p className="font-['Epilogue',sans-serif] font-semibold leading-[1.6] text-[#4640de] text-[16px] text-center whitespace-nowrap">
              Show all jobs
            </p>
            <ArrowIcon color="#4640DE" />
          </Link>
        </div>

        {/* Desktop Grid */}
        <div className="hidden lg:flex flex-col gap-[32px]">
          <div className="flex gap-[32px]">
            {DESKTOP_ROW1.map((cat) => (
              <CategoryCard
                key={cat.name}
                {...cat}
                highlighted={"highlighted" in cat ? cat.highlighted : false}
              />
            ))}
          </div>
          <div className="flex gap-[32px]">
            {DESKTOP_ROW2.map((cat) => (
              <CategoryCard key={cat.name} {...cat} />
            ))}
          </div>
        </div>

        {/* Mobile List */}
        <div className="lg:hidden divide-y divide-[#D6DDEB]">
          {MOBILE_CATEGORIES.map((cat) => (
            <Link
              href="/jobs"
              key={cat.name}
              className="flex items-center gap-4 py-4"
            >
              <div
                className={`w-[52px] h-[52px] flex items-center justify-center border border-[#D6DDEB] rounded-lg shrink-0 overflow-hidden${cat.bgBlue ? " bg-[#4640DE]" : ""}`}
              >
                {cat.icon}
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-['Epilogue',sans-serif] font-semibold text-[15px] text-[#25324B] leading-snug">
                  {cat.name}
                </p>
                <p className="font-['Epilogue',sans-serif] font-normal text-[13px] text-[#7C8493] mt-0.5">
                  {cat.jobs} jobs available
                </p>
              </div>
              <ArrowIcon color="#25324B" />
            </Link>
          ))}
        </div>

        {/* Mobile: Show all jobs link */}
        <div className="lg:hidden mt-6 pb-10">
          <Link
            href="/jobs"
            className="flex items-center gap-2 text-[#4640DE] font-semibold font-['Epilogue',sans-serif] text-[16px]"
          >
            Show all jobs
            <ArrowIcon color="#4640DE" />
          </Link>
        </div>
      </div>
    </section>
  );
}
