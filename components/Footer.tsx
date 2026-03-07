import Link from "next/link";
import svgPaths from "../imports/svg-rxuz1d5mj8";
import { NewsletterForm } from "./NewsletterForm";

const FOOTER_ABOUT = [
  { label: "Companies", href: "#" },
  { label: "Pricing", href: "#" },
  { label: "Terms", href: "#" },
  { label: "Advice", href: "#" },
  { label: "Privacy Policy", href: "#" },
];

const FOOTER_RESOURCES = [
  { label: "Help Docs", href: "#" },
  { label: "Guide", href: "#" },
  { label: "Updates", href: "#" },
  { label: "Contact Us", href: "#" },
];

const SOCIAL_ICONS = [
  {
    label: "Facebook",
    href: "#",
    icon: (
      <svg width="10" height="18" viewBox="0 0 10 18" fill="none">
        <path
          d="M9 1H6.5C5.12 1 4 2.12 4 3.5V6H1V9H4V17H7V9H9.5L10.5 6H7V3.5C7 3.22 7.22 3 7.5 3H9V1Z"
          fill="currentColor"
        />
      </svg>
    ),
  },
  {
    label: "Instagram",
    href: "#",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
        <rect
          x="2"
          y="2"
          width="20"
          height="20"
          rx="5"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle
          cx="12"
          cy="12"
          r="4"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle
          cx="17.5"
          cy="6.5"
          r="0.5"
          fill="currentColor"
          stroke="currentColor"
          strokeWidth="1.5"
        />
      </svg>
    ),
  },
  {
    label: "Dribbble",
    href: "#",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" />
        <path
          d="M8.56 2.75c4.37 6.03 6.02 9.42 8.03 17.72"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M3.12 10.61c3.72-1.26 8.44-1.46 16.38.13"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M4.42 18.67c2.58-4.8 5.42-7.53 9.28-8.67"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    href: "#",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
        <path
          d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6z"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect
          x="2"
          y="9"
          width="4"
          height="12"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle
          cx="4"
          cy="4"
          r="2"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    label: "Twitter",
    href: "#",
    icon: (
      <svg width="16" height="14" viewBox="0 0 24 20" fill="none">
        <path
          d="M23 1a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 2s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 1z"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
];

function SocialIcons() {
  return (
    <div className="flex items-center gap-3" aria-label="Social media links">
      {SOCIAL_ICONS.map(({ label, href, icon }) => (
        <a
          key={label}
          href={href}
          aria-label={label}
          className="w-11 h-11 flex items-center justify-center rounded-full bg-white/[0.08] text-white/50 hover:text-white hover:bg-white/[0.14] transition-all duration-200"
        >
          {icon}
        </a>
      ))}
    </div>
  );
}

export function Footer() {
  return (
    <footer className="w-full bg-[#202430] text-white" role="contentinfo">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-[124px] pt-14 lg:pt-[72px] pb-10">
        {/*
          Desktop: 4-column grid  [Brand | About | Resources | Newsletter]
          Mobile:  single column  [Brand → About+Resources (2-col) → Newsletter]
          Trick: wrap About+Resources in `lg:contents` so they become separate
          grid columns at desktop but a 2-col sub-grid on mobile.
        */}
        <div className="grid grid-cols-1 lg:grid-cols-[2fr_1fr_1fr_2fr] lg:gap-x-20 gap-y-10 mb-12 lg:mb-14">
          {/*      1. Brand      */}
          <div>
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 mb-5 group"
              aria-label="QuickHire"
            >
              {/* Logo (kept from original) */}
              <div className="relative size-[32px] flex-shrink-0">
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
                        <mask fill="white" id="path-footer-logo">
                          <path d={svgPaths.p3af5b400} />
                        </mask>
                        <path
                          d={svgPaths.p1f0f8d80}
                          fill="white"
                          mask="url(#path-footer-logo)"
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
              <span className="font-['Red_Hat_Display',sans-serif] font-bold text-white text-[22px] tracking-[-0.3px] group-hover:opacity-90 transition-opacity duration-200">
                QuickHire
              </span>
            </Link>

            <p className="font-['Epilogue',sans-serif] text-white/50 text-[16px] leading-[1.7] max-w-[260px]">
              Great platform for the job seeker that passionate about startups.
              Find your dream job easier.
            </p>
          </div>

          {/*
                 2+3. About & Resources     
            Mobile:  2-col grid side by side
            Desktop: lg:contents → each child becomes its own grid column
          */}
          <div className="grid grid-cols-2 gap-8 lg:contents">
            {/* About */}
            <div>
              <h3 className="font-['Epilogue',sans-serif] font-semibold text-white text-[16px] mb-5">
                About
              </h3>
              <ul className="space-y-4" role="list">
                {FOOTER_ABOUT.map(({ label, href }) => (
                  <li key={label}>
                    <a
                      href={href}
                      className="font-['Epilogue',sans-serif] text-white/50 text-[15px] hover:text-white transition-colors duration-200"
                    >
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Resources */}
            <div>
              <h3 className="font-['Epilogue',sans-serif] font-semibold text-white text-[16px] mb-5">
                Resources
              </h3>
              <ul className="space-y-4" role="list">
                {FOOTER_RESOURCES.map(({ label, href }) => (
                  <li key={label}>
                    <a
                      href={href}
                      className="font-['Epilogue',sans-serif] text-white/50 text-[15px] hover:text-white transition-colors duration-200"
                    >
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/*      4. Newsletter      */}
          <div>
            <h3 className="font-['Epilogue',sans-serif] font-semibold text-white text-[16px] mb-3">
              Get job notifications
            </h3>
            <p className="font-['Epilogue',sans-serif] text-white/50 text-[15px] leading-[1.6] mb-5 max-w-[260px]">
              The latest job news, articles, sent to your inbox weekly.
            </p>
            <NewsletterForm />
          </div>
        </div>

        {/*      Bottom bar      */}
        <div className="border-t border-white/10 pt-8">
          {/* Desktop: copyright left + icons right */}
          <div className="hidden sm:flex items-center justify-between gap-4">
            <p className="font-['Epilogue',sans-serif] text-white/40 text-[14px]">
              2021 @ QuickHire. All rights reserved.
            </p>
            <SocialIcons />
          </div>

          {/* Mobile: copyright centered, icons centered below */}
          <div className="flex sm:hidden flex-col items-center gap-6">
            <p className="font-['Epilogue',sans-serif] text-white/40 text-[14px] text-center">
              2021 @ QuickHire. All rights reserved.
            </p>
            <SocialIcons />
          </div>
        </div>
      </div>
    </footer>
  );
}
