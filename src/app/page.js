import Banner from "./components/Banner";
import Hero from "./components/Hero";
import Wishlist from "./components/Wishlist";
import Widest from "./components/Widest";
import BrandsInSpotlight from "./components/BrandsInSpotlight";
import Furniture from "./components/Furniture"; 
import PopularPicks from "./components/PopularPicks";
import FeaturedBrands from "./components/FeaturedBrands";
import HomeDecor from "./HomeDecor";
import FlipCoins from "./components/FlipCoins";
import BestValues from "./components/BestValues";
import Footer from "./components/Footer";

export const metadata = {
  title: "Flipkart Clone",
  description: "A clone of Flipkart's homepage built with Next.js and Tailwind CSS.",
};

export default function Home() {
  return (
    <main className="flex-1 bg-white">
      <Hero />
      <Banner />
      <Wishlist />
      <Widest />
      <BrandsInSpotlight />
      <Furniture />
      <PopularPicks />
      <FeaturedBrands />
      <HomeDecor />
      <FlipCoins />
      <BestValues />
      <Footer />
    </main>
  );
}
