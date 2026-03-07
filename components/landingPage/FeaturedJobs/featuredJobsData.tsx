import imgLandingPageFeaturedJobsDesktop1 from "@/assets/imgLandingPageFeaturedJobsDesktop1.png";
import imgLandingPageFeaturedJobsDesktop2 from "@/assets/imgLandingPageFeaturedJobsDesktop2.png";
import imgLandingPageFeaturedJobsDesktop3 from "@/assets/imgLandingPageFeaturedJobsDesktop3.png";
import imgLandingPageFeaturedJobsDesktop4 from "@/assets/imgLandingPageFeaturedJobsDesktop4.png";
import imgLandingPageFeaturedJobsDesktop6 from "@/assets/imgLandingPageFeaturedJobsDesktop6.png";
import imgLandingPageFeaturedJobsDesktop8 from "@/assets/imgLandingPageFeaturedJobsDesktop8.png";
import {
  CircleMaskedLogo,
  RoundedRectMaskedLogo,
  DropboxLogo,
  CanvaLogo,
} from "./FeaturedJobLogos";
import type { JobCardProps } from "./FeaturedJobCard";

export const ROW1: JobCardProps[] = [
  {
    logo: <CircleMaskedLogo src={imgLandingPageFeaturedJobsDesktop1} />,
    title: "Email Marketing",
    company: "Revolut",
    location: "Madrid, Spain",
    description: "Revolut is looking for Email Marketing to help team ma ...",
    tags: ["Marketing", "Design"],
  },
  {
    logo: <DropboxLogo />,
    title: "Brand Designer",
    company: "Dropbox",
    location: "San Fransisco, US",
    description: "Dropbox is looking for Brand Designer to help the team t ...",
    tags: ["Design", "Business"],
  },
  {
    logo: <CircleMaskedLogo src={imgLandingPageFeaturedJobsDesktop2} />,
    title: "Email Marketing",
    company: "Pitch",
    location: "Berlin, Germany",
    description:
      "Pitch is looking for Customer Manager to join marketing t ...",
    tags: ["Marketing"],
  },
  {
    logo: <CircleMaskedLogo src={imgLandingPageFeaturedJobsDesktop3} />,
    title: "Visual Designer",
    company: "Blinklist",
    location: "Granada, Spain",
    description:
      "Blinkist is looking for Visual Designer to help team desi ...",
    tags: ["Design"],
  },
];

export const ROW2: JobCardProps[] = [
  {
    logo: <CircleMaskedLogo src={imgLandingPageFeaturedJobsDesktop4} />,
    title: "Product Designer",
    company: "ClassPass",
    location: "Manchester, UK",
    description: "ClassPass is looking for Product Designer to help us...",
    tags: ["Marketing", "Design"],
  },
  {
    logo: <CanvaLogo />,
    title: "Lead Designer",
    company: "Canva",
    location: "Ontario, Canada",
    description: "Canva is looking for Lead Engineer to help develop n ...",
    tags: ["Design", "Business"],
  },
  {
    logo: <CircleMaskedLogo src={imgLandingPageFeaturedJobsDesktop6} />,
    title: "Brand Strategist",
    company: "GoDaddy",
    location: "Marseille, France",
    description: "GoDaddy is looking for Brand Strategist to join the team...",
    tags: ["Marketing"],
  },
  {
    logo: <RoundedRectMaskedLogo src={imgLandingPageFeaturedJobsDesktop8} />,
    title: "Data Analyst",
    company: "Twitter",
    location: "San Diego, US",
    description: "Twitter is looking for Data Analyst to help team desi ...",
    tags: ["Technology"],
  },
];
