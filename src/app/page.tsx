import Hero from "@/components/home/Hero";
import HomeProductSearch from "@/components/home/HomeProductSearch";
import FeaturedProducts from "@/components/home/FeaturedProducts";
import TrendingProducts from "@/components/home/TrendingProducts";
import FeaturedCreators from "@/components/home/FeaturedCreators";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import CustomerReviews from "@/components/home/CustomerReviews";
import HowItWorks from "@/components/home/HowItWorks";
import RecentlyAdded from "@/components/home/RecentlyAdded";
import BecomeSellerCTA from "@/components/home/BecomeSellerCTA";

export default function Home() {
  return (
    <main>
      <Hero />
      <HomeProductSearch />
      <FeaturedProducts />
      <TrendingProducts />
      <RecentlyAdded />
      <HowItWorks />
      <FeaturedCreators />
      <WhyChooseUs />
      <CustomerReviews />
      <BecomeSellerCTA />
    </main>
  );
}