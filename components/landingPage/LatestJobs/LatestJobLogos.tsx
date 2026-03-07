import Image from "next/image";
import svgPaths from "../../../imports/svg-6a3qfe702t";
import imgNetlify from "@/assets/imgNetlify.png";
import imgMaze from "@/assets/imgMaze.png";
import imgUdacity from "@/assets/imgUdacity.png";
import imgWebflow from "@/assets/imgWebflow.png";

export function NomadLogo() {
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

export function DropboxLogo() {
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

export function TerraformLogo() {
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

export function PackerLogo() {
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

export function NetlifyLogo() {
  return (
    <div className="relative shrink-0 size-16">
      <div className="absolute inset-[4.55%] overflow-hidden rounded-full">
        <Image alt="Netlify" className="object-cover" src={imgNetlify} fill />
      </div>
    </div>
  );
}

export function MazeLogo() {
  return (
    <div className="relative shrink-0 size-16">
      <div className="absolute inset-0 overflow-hidden rounded-full">
        <Image alt="Maze" className="object-cover" src={imgMaze} fill />
      </div>
    </div>
  );
}

export function UdacityLogo() {
  return (
    <div className="relative shrink-0 size-16">
      <div className="absolute inset-0 overflow-hidden rounded-full">
        <Image alt="Udacity" className="object-cover" src={imgUdacity} fill />
      </div>
    </div>
  );
}

export function WebflowLogo() {
  return (
    <div className="relative shrink-0 size-16">
      <div className="absolute inset-[5%] overflow-hidden">
        <Image alt="Webflow" className="object-cover" src={imgWebflow} fill />
      </div>
    </div>
  );
}
