import { Footer } from "@/components/Footer";

export default function JobDetailSkeleton() {
  return (
    <div className="min-h-screen bg-[#F8F8FD]">
      <div className="max-w-5xl mx-auto px-4 pt-25 pb-16">
        <div className="animate-pulse space-y-6">
          {/* Breadcrumb */}
          <div className="h-4 w-28 bg-gray-200 rounded-lg" />

          {/* Header card */}
          <div className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm">
            <div className="flex items-start gap-5">
              <div className="w-16 h-16 bg-gray-100 rounded-2xl shrink-0" />
              <div className="flex-1">
                <div className="h-8 w-2/3 bg-gray-200 rounded-lg mb-3" />
                <div className="flex gap-4">
                  <div className="h-4 w-28 bg-gray-100 rounded-lg" />
                  <div className="h-4 w-24 bg-gray-100 rounded-lg" />
                </div>
                <div className="flex gap-2 mt-4">
                  <div className="h-7 w-24 bg-gray-100 rounded-full" />
                  <div className="h-7 w-20 bg-gray-100 rounded-full" />
                </div>
              </div>
            </div>
          </div>

          {/* Two-column layout */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left */}
            <div className="lg:col-span-2 space-y-4">
              <div className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm space-y-3">
                <div className="h-5 w-36 bg-gray-200 rounded-lg" />
                {[...Array(6)].map((_, i) => (
                  <div
                    key={i}
                    className={`h-4 bg-gray-100 rounded-lg ${i === 5 ? "w-3/5" : "w-full"}`}
                  />
                ))}
              </div>
            </div>

            {/* Right */}
            <div className="space-y-4">
              <div className="bg-[#25324B] rounded-2xl p-6 space-y-4">
                <div className="h-5 w-32 bg-white/20 rounded-lg" />
                <div className="h-11 bg-white/20 rounded-xl" />
              </div>
              <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm space-y-4">
                {[...Array(5)].map((_, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="w-9 h-9 bg-gray-100 rounded-xl shrink-0" />
                    <div className="flex-1">
                      <div className="h-3 w-16 bg-gray-100 rounded mb-1.5" />
                      <div className="h-4 w-24 bg-gray-200 rounded" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
