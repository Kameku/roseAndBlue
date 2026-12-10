import Categories from "@/components/Categories";
import Christmas from "@/components/Christmas";
import Favorites from "@/components/Favorites";
import Hero from "@/components/Hero";
import HowToOrder from "@/components/HowToOrder";
import LooksBanner from "@/components/LooksBanner";
import NewArrivals from "@/components/NewArrivals";

export default function Home() {
  return (
    <main>
      <Hero />
      <NewArrivals />
      <Favorites />
      <Christmas />
      <LooksBanner />
      <Categories />
      <HowToOrder />
    </main>
  );
}
