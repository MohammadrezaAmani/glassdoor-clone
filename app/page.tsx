import Header from "@/components/header";
import HeroSection from "@/components/hero-section";
import SearchInspiration from "@/components/search-inspiration";
import FeaturedCompanies from "@/components/featured-companies";
import Testimonials from "@/components/testimonials";
import Footer from "@/components/footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <HeroSection />
        <SearchInspiration />
        <FeaturedCompanies />
        <Testimonials />
      </main>
      <Footer />
    </div>
  );
}
