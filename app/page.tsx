import { BookingInvite } from "@/components/home/booking-invite";
import { CategoryShowcase } from "@/components/home/category-showcase";
import { ConsultCards } from "@/components/home/consult-cards";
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
      {/* <SignaturePair /> */}
      {/* <SmartPair /> */}
      <ConsultCards />
      <Works />
      <BookingInvite />
      <Store />
    </>
  );
}
