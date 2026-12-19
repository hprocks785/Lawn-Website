import { createFileRoute } from "@tanstack/react-router";
import { AboutSection } from "@/components/site/AboutSection";
import { CelebrationSection } from "@/components/site/CelebrationSection";
import { ContactSection } from "@/components/site/ContactSection";
import { CursorGlow } from "@/components/site/CursorGlow";
import { Experience3D } from "@/components/site/Experience3D";
import { FinalCta } from "@/components/site/FinalCta";
import { Footer } from "@/components/site/Footer";
import { GallerySection } from "@/components/site/GallerySection";
import { HeroSection } from "@/components/site/HeroSection";
import { LocationSection } from "@/components/site/LocationSection";
import { Navbar } from "@/components/site/Navbar";
import { VenueSection } from "@/components/site/VenueSection";
import { WhyChooseUs } from "@/components/site/WhyChooseUs";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Harsh Lawn — Wedding & Event Venue in Aunrihar, Ghazipur" },
      {
        name: "description",
        content:
          "Celebrate weddings, receptions and family functions at Harsh Lawn, a wedding and event venue in Aunrihar, Ghazipur, Uttar Pradesh.",
      },
      { property: "og:title", content: "Harsh Lawn — Where Beautiful Beginnings Become Forever Memories" },
      {
        property: "og:description",
        content: "A wedding and event venue in Aunrihar, Ghazipur, Uttar Pradesh.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <VenueSection />
        <Experience3D />
        <CelebrationSection />
        <GallerySection />
        <WhyChooseUs />
        <LocationSection />
        <ContactSection />
        <FinalCta />
      </main>
      <Footer />
      <CursorGlow />
    </>
  );
}
