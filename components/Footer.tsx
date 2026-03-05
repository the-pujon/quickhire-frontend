import Link from "next/link";
import svgPaths from "../imports/svg-rxuz1d5mj8";
import { NewsletterForm } from "./NewsletterForm";

const FOOTER_LINKS = {
  About: [
    { label: "Companies", href: "#" },
    { label: "Pricing", href: "#" },
    { label: "Terms", href: "#" },
    { label: "Advice", href: "#" },
    { label: "Privacy Policy", href: "#" },
  ],
  Resources: [
    { label: "Help Docs", href: "#" },
    { label: "Guide", href: "#" },
    { label: "Updates", href: "#" },
    { label: "Contact Us", href: "#" },
  ],
};

const SOCIAL_ICONS = [
  {
    label: "Facebook",
    href: "#",
    path: "M9 0C4.032 0 0 4.032 0 9C0 13.968 4.032 18 9 18C13.968 18 18 13.968 18 9C18 4.032 13.968 0 9 0ZM11.52 6.48H10.08C9.72 6.48 9.36 6.84 9.36 7.2V8.64H11.52L11.16 10.8H9.36V16.2H7.2V10.8H5.4V8.64H7.2V6.84C7.2 5.688 8.088 4.8 9.24 4.8H11.52V6.48Z",
  },
  {
    label: "Twitter / X",
    href: "#",
    path: "M9 0C4.032 0 0 4.032 0 9C0 13.968 4.032 18 9 18C13.968 18 18 13.968 18 9C18 4.032 13.968 0 9 0ZM13.176 7.2C13.176 7.272 13.176 7.344 13.176 7.416C13.176 10.224 11.016 13.464 7.2 13.464C6.096 13.464 5.064 13.104 4.2 12.528C4.344 12.528 4.488 12.528 4.632 12.528C5.544 12.528 6.384 12.168 7.056 11.592C6.192 11.592 5.472 11.016 5.184 10.224C5.328 10.224 5.472 10.296 5.616 10.296C5.832 10.296 6.048 10.224 6.264 10.152C5.4 9.936 4.776 9.144 4.776 8.208C4.776 8.136 4.776 8.136 4.776 8.136C5.04 8.28 5.328 8.352 5.616 8.352C5.112 8.064 4.776 7.416 4.776 6.768C4.776 6.408 4.848 6.12 5.04 5.832C5.832 6.912 7.056 7.632 8.424 7.704C8.352 7.56 8.352 7.416 8.352 7.272C8.352 6.264 9.192 5.424 10.2 5.424C10.704 5.424 11.16 5.64 11.52 5.976C11.952 5.904 12.384 5.76 12.744 5.544C12.6 5.976 12.312 6.336 11.952 6.552C12.312 6.48 12.672 6.408 13.032 6.264C12.744 6.624 12.456 6.912 13.176 7.2Z",
  },
  {
    label: "LinkedIn",
    href: "#",
    path: "M9 0C4.032 0 0 4.032 0 9C0 13.968 4.032 18 9 18C13.968 18 18 13.968 18 9C18 4.032 13.968 0 9 0ZM7.2 13.464H5.04V7.2H7.2V13.464ZM6.12 6.264C5.472 6.264 4.968 5.76 4.968 5.112C4.968 4.464 5.472 3.96 6.12 3.96C6.768 3.96 7.272 4.464 7.272 5.112C7.272 5.76 6.768 6.264 6.12 6.264ZM14.04 13.464H11.88V10.44C11.88 9.648 11.88 8.64 10.8 8.64C9.72 8.64 9.576 9.504 9.576 10.368V13.464H7.416V7.2H9.504V8.136C9.792 7.56 10.512 7.056 11.52 7.056C13.68 7.056 14.04 8.496 14.04 10.296V13.464Z",
  },
];

export function Footer() {
  return (
    <footer className="w-full bg-[#202430] text-white" role="contentinfo">
      <div className="max-w-7xl mx-auto px-4 lg:px-6 pt-14 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-12 mb-12">
          {/* Brand column */}
          <div className="lg:col-span-2">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 mb-5 group"
              aria-label="QuickHire"
            >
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

            <p className="font-['Epilogue',sans-serif] text-[#8C96AC] text-[14.5px] leading-[1.7] mb-6 max-w-[280px]">
              Great platform for job seekers passionate about startups. Find
              your dream job easier.
            </p>

            <div
              className="flex items-center gap-2"
              aria-label="Social media links"
            >
              {SOCIAL_ICONS.map(({ label, href, path }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 flex items-center justify-center rounded-lg border border-white/10 text-white/40 hover:text-white hover:border-white/25 hover:bg-white/5 transition-all duration-200"
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 18 18"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path d={path} fill="currentColor" />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(FOOTER_LINKS).map(([section, links]) => (
            <div key={section}>
              <h3 className="font-['Epilogue',sans-serif] font-semibold text-white text-[15px] mb-4 tracking-[-0.01em]">
                {section}
              </h3>
              <ul className="space-y-2.5" role="list">
                {links.map(({ label, href }) => (
                  <li key={label}>
                    <a
                      href={href}
                      className="font-['Epilogue',sans-serif] text-[#8C96AC] text-[14px] hover:text-white transition-colors duration-200"
                    >
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Newsletter */}
          <div>
            <h3 className="font-['Epilogue',sans-serif] font-semibold text-white text-[15px] mb-2 tracking-[-0.01em]">
              Job notifications
            </h3>
            <p className="font-['Epilogue',sans-serif] text-[#8C96AC] text-[13.5px] leading-relaxed mb-4">
              The latest opportunities, sent to your inbox weekly.
            </p>
            <NewsletterForm />
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/8 pt-7 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-['Epilogue',sans-serif] text-[#8C96AC] text-[13px]">
            © {new Date().getFullYear()} QuickHire. All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            <a
              href="#"
              className="font-['Epilogue',sans-serif] text-[#8C96AC] text-[13px] hover:text-white transition-colors duration-200"
            >
              Privacy
            </a>
            <a
              href="#"
              className="font-['Epilogue',sans-serif] text-[#8C96AC] text-[13px] hover:text-white transition-colors duration-200"
            >
              Terms
            </a>
            <a
              href="#"
              className="font-['Epilogue',sans-serif] text-[#8C96AC] text-[13px] hover:text-white transition-colors duration-200"
            >
              Cookies
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
