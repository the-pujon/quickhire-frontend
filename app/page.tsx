import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { FeaturedCompanies } from "@/components/FeaturedCompanies";
import { ExploreCategory } from "@/components/ExploreCategory";
import { StartPostingCTA } from "@/components/StartPostingCTA";
import { FeaturedJobs } from "@/components/FeaturedJobs";
import { LatestJobs } from "@/components/LatestJobs";
import { Footer } from "@/components/Footer";

export default function App() {
  return (
    <div className="min-h-screen w-full bg-white">
      <div className="relative">
        {/* <Header /> */}
        <Hero />
      </div>
      <main>
        <FeaturedCompanies />
        <ExploreCategory />
        <StartPostingCTA />
        <FeaturedJobs />
        <LatestJobs />
      </main>
      <Footer />
    </div>
  );
}
