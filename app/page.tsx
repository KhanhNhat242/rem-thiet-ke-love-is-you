import { BookingInvite } from "@/components/home/booking-invite";
import { CategoryShowcase } from "@/components/home/category-showcase";
import { ConsultCards } from "@/components/home/consult-cards";
import { FeaturedProducts } from "@/components/home/featured-products";
import { Hero } from "@/components/home/hero";
import { SignaturePair } from "@/components/home/signature-pair";
import { SmartPair } from "@/components/home/smart-pair";
import { Store } from "@/components/home/store";
import { Works } from "@/components/home/works";

export default function HomePage() {
  return (
    <>
      <Hero />
      <CategoryShowcase />
      <FeaturedProducts />
      {/* <SignaturePair /> */}
      {/* <SmartPair /> */}
      <ConsultCards />
      <Works />
      <BookingInvite />
      <Store />
    </>
  );
}
