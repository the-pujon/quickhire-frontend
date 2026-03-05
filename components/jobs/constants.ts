export const CATEGORIES = [
  "Technology",
  "Marketing",
  "Design",
  "Business",
  "Finance",
  "Human Resource",
  "Engineering",
  "Sales",
];

export const JOB_TYPES = [
  "Full-Time",
  "Part-Time",
  "Contract",
  "Internship",
  "Remote",
];

export const CATEGORY_COLORS: Record<
  string,
  { bg: string; text: string; dot: string }
> = {
  Technology: { bg: "bg-blue-50", text: "text-blue-700", dot: "bg-blue-400" },
  Marketing: { bg: "bg-amber-50", text: "text-amber-700", dot: "bg-amber-400" },
  Design: {
    bg: "bg-emerald-50",
    text: "text-emerald-700",
    dot: "bg-emerald-400",
  },
  Business: {
    bg: "bg-violet-50",
    text: "text-violet-700",
    dot: "bg-violet-400",
  },
  Finance: { bg: "bg-rose-50", text: "text-rose-700", dot: "bg-rose-400" },
  "Human Resource": {
    bg: "bg-teal-50",
    text: "text-teal-700",
    dot: "bg-teal-400",
  },
  Engineering: {
    bg: "bg-orange-50",
    text: "text-orange-700",
    dot: "bg-orange-400",
  },
  Sales: { bg: "bg-pink-50", text: "text-pink-700", dot: "bg-pink-400" },
};

export const DEFAULT_COLOR = {
  bg: "bg-gray-100",
  text: "text-gray-600",
  dot: "bg-gray-400",
};
