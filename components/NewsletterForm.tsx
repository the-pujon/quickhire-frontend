"use client";

export function NewsletterForm() {
  return (
    <form
      onSubmit={(e) => e.preventDefault()}
      className="space-y-2.5"
      aria-label="Newsletter subscription"
    >
      <input
        type="email"
        placeholder="you@example.com"
        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 font-['Epilogue',sans-serif] text-[13.5px] text-white placeholder:text-[#8C96AC] outline-none focus:border-[#4640DE]/60 focus:bg-white/8 transition-all duration-200"
        aria-label="Email address for newsletter"
      />
      <button
        type="submit"
        className="w-full bg-[#4640DE] hover:bg-[#3530C9] px-5 py-3 rounded-xl font-['Epilogue',sans-serif] font-semibold text-white text-[13.5px] transition-all duration-200 hover:shadow-[0_4px_14px_rgba(70,64,222,0.35)] active:scale-[0.98]"
      >
        Subscribe
      </button>
    </form>
  );
}
