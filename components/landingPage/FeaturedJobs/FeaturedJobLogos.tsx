import Image, { type StaticImageData } from "next/image";
import svgPaths from "../../../imports/svg-560kq5y0gs";
import imgLandingPageFeaturedJobsDesktop5 from "@/assets/imgLandingPageFeaturedJobsDesktop5.png";
import {
  imgLandingPageFeaturedJobsDesktop,
  imgLandingPageFeaturedJobsDesktop7,
} from "../../../imports/svg-05wz4";

export function CircleMaskedLogo({ src }: { src: string | StaticImageData }) {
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

export function RoundedRectMaskedLogo({
  src,
}: {
  src: string | StaticImageData;
}) {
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

export function DropboxLogo() {
  return (
    <div className="relative shrink-0 size-12">
      <div className="absolute inset-[12.5%_10%]">
        <svg
          className="absolute block size-full"
          fill="none"
          viewBox="0 0 38.4 36"
        >
          <g clipPath="url(#clip-dropbox-featured)">
            <path d={svgPaths.p7c1d000} fill="#0062FF" />
          </g>
          <defs>
            <clipPath id="clip-dropbox-featured">
              <rect fill="white" height="36" width="38.4" />
            </clipPath>
          </defs>
        </svg>
      </div>
    </div>
  );
}

export function CanvaLogo() {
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
