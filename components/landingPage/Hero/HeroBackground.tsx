import Image from "next/image";
import svgPaths from "../../../imports/svg-b86bz7vb55";
import imgHeader1Desktop from "@/assets/imgHeader1Desktop.png";

export function HeroBackground() {
  return (
    <>
      {/* Desktop Pattern Background */}
      <div className="hidden lg:block absolute h-[794px] left-[calc(33.33%+100px)] top-0 w-[860px]">
        <div className="absolute inset-[0_-14.67%_-49.33%_-15.93%]">
          <svg
            className="block size-full"
            fill="none"
            preserveAspectRatio="none"
            viewBox="0 0 1123.15 1185.69"
          >
            <g>
              <path
                d={svgPaths.p1edf8180}
                opacity="0.6"
                stroke="#CCCCF5"
                strokeWidth="4"
              />
              <path
                d={svgPaths.p22e3d5f0}
                opacity="0.7"
                stroke="#CCCCF5"
                strokeWidth="4"
              />
              <path
                d={svgPaths.p1d7f0500}
                opacity="0.7"
                stroke="#CCCCF5"
                strokeWidth="4"
              />
              <path
                d={svgPaths.p31d27500}
                opacity="0.7"
                stroke="#CCCCF5"
                strokeWidth="4"
              />
            </g>
          </svg>
        </div>
      </div>

      {/* Person Image - Desktop */}
      <div className="hidden lg:block absolute right-[calc(50%-592px)] top-[87px] h-[707px] w-[501px]">
        <Image
          alt="Professional person"
          className="absolute inset-0 max-w-none object-cover size-full"
          src={imgHeader1Desktop}
          fill
        />
      </div>

      {/* White diagonal shape behind person */}
      <div className="hidden lg:block absolute right-[calc(50%-762px)] top-[555px]">
        <div className="flex h-[568.688px] items-center justify-center w-[767.99px]">
          <div className="flex-none rotate-[64deg]">
            <div className="h-[716.252px] relative w-[283.384px]">
              <svg
                className="absolute block size-full"
                fill="none"
                preserveAspectRatio="none"
                viewBox="0 0 283.384 716.252"
              >
                <path d={svgPaths.p2387ea80} fill="white" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
