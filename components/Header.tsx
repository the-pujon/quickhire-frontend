import Link from "next/link";
import svgPaths from "../imports/svg-rxuz1d5mj8";

export function Header() {
  return (
    <header className="absolute top-0 left-0 right-0 z-50 w-full">
      <div className="mx-auto px-4 lg:px-[124px] flex items-center justify-between h-[78px] max-w-[1440px]">
        {/* Logo + Nav */}
        <div className="flex items-center">
          <Link href="/" className="flex items-center gap-2 mr-12">
            <div className="relative size-[32px]">
              <svg
                className="absolute block size-full"
                fill="none"
                preserveAspectRatio="none"
                viewBox="0 0 32 32"
              >
                <circle cx="16" cy="16" fill="#4640DE" r="16" />
              </svg>
              <div className="absolute inset-[68.75%_21.87%_12.5%_21.88%]">
                <div className="absolute inset-[23.47%_9.95%_0_9.95%]">
                  <svg
                    className="block size-full"
                    fill="none"
                    preserveAspectRatio="none"
                    viewBox="0 0 14.4176 4.59186"
                  >
                    <g>
                      <mask fill="white" id="path-1-inside-1">
                        <path d={svgPaths.p3af5b400} />
                      </mask>
                      <path
                        d={svgPaths.p1f0f8d80}
                        fill="white"
                        mask="url(#path-1-inside-1)"
                      />
                    </g>
                  </svg>
                </div>
              </div>
              <div className="absolute bottom-1/4 flex items-center justify-center left-[18.75%] right-[18.75%] top-[12.5%]">
                <div className="-rotate-90 flex-none size-[20px]">
                  <div className="relative size-full">
                    <div className="absolute inset-[11.58%_10.24%_8.33%_11.58%]">
                      <div className="absolute inset-[-6.24%_-6.39%_-6.24%_-6.4%]">
                        <svg
                          className="block size-full"
                          fill="none"
                          preserveAspectRatio="none"
                          viewBox="0 0 17.6369 18.0183"
                        >
                          <g>
                            <circle
                              cx="8.49047"
                              cy="8.49047"
                              r="7.49047"
                              stroke="white"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth="2"
                            />
                            <path
                              d={svgPaths.p2101af80}
                              stroke="white"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth="2"
                            />
                          </g>
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <span className="font-['Red_Hat_Display',sans-serif] font-bold text-[#25324b] text-[24px] tracking-[-0.24px]">
              QuickHire
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-4">
            <Link
              href="/jobs"
              className="font-['Epilogue',sans-serif] font-medium text-[#515b6f] text-[16px] hover:text-[#25324b] py-6"
            >
              Find Jobs
            </Link>
            <Link
              href="/"
              className="font-['Epilogue',sans-serif] font-medium text-[#515b6f] text-[16px] hover:text-[#25324b] py-6"
            >
              Browse Companies
            </Link>
          </nav>
        </div>

        {/* Desktop Auth Buttons */}
        <div className="hidden lg:flex items-center gap-4 h-full">
          <button className="px-6 py-3 font-['Epilogue',sans-serif] font-bold text-[#4640de] text-[16px] hover:bg-[#f0f0ff] rounded">
            Login
          </button>
          <div className="w-px h-12 bg-[#D6DDEB]" />
          <button className="px-6 py-3 bg-[#4640de] font-['Epilogue',sans-serif] font-bold text-white text-[16px] hover:bg-[#3730a3]">
            Sign Up
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button className="lg:hidden p-2 bg-white border border-[#d6ddeb] rounded-full">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path
              d="M2 5h16M2 10h16M2 15h16"
              stroke="#25324B"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </button>
      </div>
    </header>
  );
}
