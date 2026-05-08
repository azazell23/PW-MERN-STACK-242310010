import { Navbar } from "./components/navbar";
import { HeroSection } from "./components/herosection";
import { FeaturedBooksSection } from "./components/featuredbooksection";
import { CategoriesSection } from "./components/categoriessection";
import { TestimonSection } from "./components/testimonsection";
import { Footers } from "./components/footers";
import { ChooseUs } from "./components/chooseus";

export default function LandingPage() {
  return (
    <div>
      <Navbar />
      <HeroSection />
      <ChooseUs />
      <FeaturedBooksSection />
      <CategoriesSection />
      <TestimonSection />
      {/* <Subscribe /> */}
      <Footers />
    </div>
  );
}
