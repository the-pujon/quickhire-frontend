import Link from "next/link";
import svgPaths from "@/imports/svg-rxuz1d5mj8";

interface AuthLogoProps {
  variant?: "dark" | "light";
}

export default function AuthLogo({ variant = "dark" }: AuthLogoProps) {
  const textColor = variant === "dark" ? "text-[#25324B]" : "text-white";
  return (
    <Link
      href="/"
      className="inline-flex items-center gap-2.5 group"
      aria-label="QuickHire — Home"
    >
      <div className="relative size-8 shrink-0">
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
                <mask fill="white" id="path-auth-logo-1">
                  <path d={svgPaths.p3af5b400} />
                </mask>
                <path
                  d={svgPaths.p1f0f8d80}
                  fill="white"
                  mask="url(#path-auth-logo-1)"
                />
              </g>
            </svg>
          </div>
        </div>
        <div className="absolute bottom-1/4 flex items-center justify-center left-[18.75%] right-[18.75%] top-[12.5%]">
          <div className="-rotate-90 flex-none size-5">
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
      <span
        className={`font-['Red_Hat_Display',sans-serif] font-bold text-[22px] tracking-[-0.22px] ${textColor} group-hover:opacity-90 transition-opacity duration-200`}
      >
        QuickHire
      </span>
    </Link>
  );
}
