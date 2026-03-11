import NavbarSection from "../components/website/NavbarSection";
import HeroSection from "../components/website/HeroSection";
import IntroSection from "@/components/website/IntroSection";
import WhySection from "@/components/website/WhySection";
import PresentationSection from "@/components/website/PresentationSection";
import ProductSection from "../components/website/ProductSection";
import CompareSection from "@/components/website/CompareSection";
import TestimonialSection from "@/components/website/TestimonialSection";
import TeamSection from "@/components/website/TeamSection";
import FaqSection from "@/components/website/FaqSection";
import FooterSection from "@/components/website/FooterSection";
import BentoComponent from "@/components/website/BentoComponent";
import AdvantageComponent from "@/components/website/AdvantageComponent";
import NewsletterSection from "@/components/website/NewsletterSection";
import CookieBanner from "@/components/webapp/CookieBanner";
import PageTheme from "@/components/website/force-dark";
import StressLavoroSection from "@/components/website/StressLavoroSection";
import CompaniesList from "@/components/website/LogoCarousel";
import LogoCarousel from "@/components/website/LogoCarousel";
import ConsulenzeSection from "@/components/website/ConsulenzeSection";
import MagicCardComponent from "@/components/website/BentoUI";
import WhitelabelLanding from "@/components/website/WhitelabelLanding";
import ConstructsSection from "@/components/website/ConstructsSection";

export default async function Home() {
  if (!process.env.WHITELABEL === true) {
    return (
      <PageTheme>
        <main className="landing overflow-x-hidden">
          <NavbarSection />
          <HeroSection />
          <LogoCarousel />
          <MagicCardComponent />
          <ProductSection />
          <ConsulenzeSection />
          <ConstructsSection />
          {/* <AdvantageComponent /> */}
          {/* <StressLavoroSection /> */}
          {/* <TeamSection /> */}
          {/* <AdvisorySection /> */}
          <PresentationSection />

          <FaqSection />
          {/* <NewsletterSection /> */}

          <FooterSection />
          <CookieBanner />
        </main>
      </PageTheme>
    );
  } else {
    return (
      <PageTheme>
        <main className="landing overflow-x-hidden">
          <WhitelabelLanding />
          <CookieBanner />
        </main>
      </PageTheme>
    );
  }
}
