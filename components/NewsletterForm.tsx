"use client";

export function NewsletterForm() {
  return (
    <form
      onSubmit={(e) => e.preventDefault()}
      aria-label="Newsletter subscription"
    >
      {/* Mobile: stacked (button auto-width); Desktop: inline row */}
      <div className="flex flex-col sm:flex-row">
        <input
          type="email"
          placeholder="Email Address"
          className="flex-1 bg-white px-5 py-[18px] font-['Epilogue',sans-serif] text-[15px] text-[#25324B] placeholder:text-[#A8B0BF] border border-transparent outline-none transition-colors duration-200"
          aria-label="Email address"
        />
        <button
          type="submit"
          className="bg-[#4640DE] hover:bg-[#3530C9] px-10 py-[18px] font-['Epilogue',sans-serif] font-bold text-white text-[15px] transition-colors duration-200 whitespace-nowrap mt-3 sm:mt-0 self-start sm:self-auto shrink-0"
        >
          Subscribe
        </button>
      </div>
    </form>
  );
}
