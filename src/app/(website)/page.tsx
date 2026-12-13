import HowItWorks from "@/components/home/HowItWorks";
import PopularCategories from "@/components/home/PopularCategories";
import ServiceHeroSlider from "@/components/home/ServiceHeroSlider";


export default function HomePage() {
  return (
    <main className="overflow-hidden bg-background">
      <ServiceHeroSlider />

      <HowItWorks />

      <PopularCategories />
    </main>
  );
}
