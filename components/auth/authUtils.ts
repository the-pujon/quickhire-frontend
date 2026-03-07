export function inputCls(hasError: boolean, extra = "") {
  return [
    "w-full h-[52px] rounded-xl border bg-white text-[#25324B] text-[14px]",
    "placeholder:text-[#A8ADB7] transition-all duration-150 outline-none",
    "focus-visible:ring-2 focus-visible:ring-offset-0",
    hasError
      ? "border-red-400 focus-visible:ring-red-300"
      : "border-[#D6DDEB] hover:border-[#B0B8CC] focus-visible:ring-[#4640DE]/30 focus-visible:border-[#4640DE]",
    extra,
  ].join(" ");
}
