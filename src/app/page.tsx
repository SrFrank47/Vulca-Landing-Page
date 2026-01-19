import Hero from "@/components/sections/Hero";
import Safety from "@/components/sections/Safety";
import Services from "@/components/sections/Services";
import About from "@/components/sections/About";
import Workshop from "@/components/sections/Workshop";
import HowItWorks from "@/components/sections/HowItWorks";
import Testimonials from "@/components/sections/Testimonials";
import Coverage from "@/components/sections/Coverage";
import CTA from "@/components/sections/CTA";

export default function Page() {
  return (
    <>
      <Hero />
      <Safety />
      <Services />
      <About />
      <Workshop />
      <HowItWorks />
      <Testimonials />
      <Coverage />
      <CTA />
    </>
  );
}
