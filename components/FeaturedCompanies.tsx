import svgPaths from "../imports/svg-rxuz1d5mj8";

export function FeaturedCompanies() {
  return (
    <section className="w-full bg-white py-12 lg:py-16">
      <div className="container mx-auto px-4 lg:px-[125px]">
        <p className="font-['Epilogue',sans-serif] text-[#515b6f] text-[16px] mb-8 opacity-70">
          Companies we helped grow
        </p>

        {/* Desktop Layout */}
        <div className="hidden lg:flex items-center justify-between gap-8">
          {/* Vodafone */}
          <div className="h-[40px] w-[153.539px] opacity-30">
            <svg
              className="block size-full"
              fill="none"
              preserveAspectRatio="none"
              viewBox="0 0 153.539 40"
            >
              <g>
                <path d={svgPaths.p1f093980} fill="#202430" />
                <path d={svgPaths.p31d27c00} fill="white" />
                <path d={svgPaths.p3ef03c00} fill="#202430" />
              </g>
            </svg>
          </div>

          {/* Intel */}
          <div className="h-[32px] w-[82.065px] opacity-30">
            <svg
              className="block size-full"
              fill="none"
              preserveAspectRatio="none"
              viewBox="0 0 82.065 31.9954"
            >
              <g>
                <path d={svgPaths.p15b74b00} fill="#202430" />
                <path d={svgPaths.p20b6f900} fill="#202430" />
              </g>
            </svg>
          </div>

          {/* Tesla */}
          <div className="h-[24px] w-[182.682px] opacity-30">
            <svg
              className="block size-full"
              fill="none"
              preserveAspectRatio="none"
              viewBox="0 0 182.617 23.9719"
            >
              <g>
                <path d={svgPaths.p16b2fa80} fill="#202430" />
                <g>
                  <path d={svgPaths.p321d9c00} fill="#202430" />
                </g>
              </g>
            </svg>
          </div>

          {/* AMD */}
          <div className="h-[28px] w-[116.465px] opacity-30">
            <svg
              className="block size-full"
              fill="none"
              preserveAspectRatio="none"
              viewBox="0 0 116.465 28"
            >
              <g clipPath="url(#clip0_amd)" opacity="0.3">
                <path d={svgPaths.p1daed300} fill="#202430" />
              </g>
              <defs>
                <clipPath id="clip0_amd">
                  <rect fill="white" height="28" width="116.465" />
                </clipPath>
              </defs>
            </svg>
          </div>

          {/* Talkit */}
          <div className="h-[32px] w-[108.19px] opacity-30">
            <svg
              className="block size-full"
              fill="none"
              preserveAspectRatio="none"
              viewBox="0 0 108.19 32"
            >
              <g opacity="0.3">
                <path d={svgPaths.p32d23680} fill="#202430" />
              </g>
            </svg>
          </div>
        </div>

        {/* Mobile Layout */}
        <div className="lg:hidden grid grid-cols-2 gap-8">
          {/* Vodafone */}
          <div className="h-[40px] opacity-30">
            <svg
              className="block size-full"
              fill="none"
              preserveAspectRatio="none"
              viewBox="0 0 153.539 40"
            >
              <g>
                <path d={svgPaths.p1f093980} fill="#202430" />
                <path d={svgPaths.p31d27c00} fill="white" />
                <path d={svgPaths.p3ef03c00} fill="#202430" />
              </g>
            </svg>
          </div>

          {/* Intel */}
          <div className="h-[32px] opacity-30">
            <svg
              className="block size-full"
              fill="none"
              preserveAspectRatio="none"
              viewBox="0 0 82.065 31.9954"
            >
              <g>
                <path d={svgPaths.p15b74b00} fill="#202430" />
                <path d={svgPaths.p20b6f900} fill="#202430" />
              </g>
            </svg>
          </div>

          {/* Talkit */}
          <div className="h-[32px] opacity-30">
            <svg
              className="block size-full"
              fill="none"
              preserveAspectRatio="none"
              viewBox="0 0 108.19 32"
            >
              <g opacity="0.3">
                <path d={svgPaths.p32d23680} fill="#202430" />
              </g>
            </svg>
          </div>

          {/* AMD */}
          <div className="h-[28px] opacity-30">
            <svg
              className="block size-full"
              fill="none"
              preserveAspectRatio="none"
              viewBox="0 0 116.465 28"
            >
              <g clipPath="url(#clip0_amd_mobile)" opacity="0.3">
                <path d={svgPaths.p1daed300} fill="#202430" />
              </g>
              <defs>
                <clipPath id="clip0_amd_mobile">
                  <rect fill="white" height="28" width="116.465" />
                </clipPath>
              </defs>
            </svg>
          </div>
        </div>

        {/* Tesla - mobile separate */}
        <div className="lg:hidden mt-8 h-[24px] opacity-30">
          <svg
            className="block size-full"
            fill="none"
            preserveAspectRatio="none"
            viewBox="0 0 182.617 23.9719"
          >
            <g>
              <path d={svgPaths.p16b2fa80} fill="#202430" />
              <g>
                <path d={svgPaths.p321d9c00} fill="#202430" />
              </g>
            </g>
          </svg>
        </div>
      </div>
    </section>
  );
}
