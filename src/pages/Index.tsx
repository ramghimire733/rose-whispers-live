import { useState } from "react";
import HeroSection from "@/components/rose-day/HeroSection";
import PoeticSection from "@/components/rose-day/PoeticSection";
import RoseReveal from "@/components/rose-day/RoseReveal";
import MusicControl from "@/components/rose-day/MusicControl";
import ClosingSection from "@/components/rose-day/ClosingSection";
import Divider from "@/components/rose-day/Divider";
import FloatingPetals from "@/components/rose-day/FloatingPetals";
import FlowerShower from "@/components/rose-day/FlowerShower";
import singleRose from "@/assets/single-rose.jpg";
import heroRoses from "@/assets/hero-roses.jpg";

const Index = () => {
  const [isRoseOpen, setIsRoseOpen] = useState(false);

  return (
    <main className="min-h-screen bg-background overflow-x-hidden relative">
      {/* Global Floating Petals - Enhanced Flourish */}
      <FloatingPetals count={50} speed="slow" intensity="rich" />

      {/* Luxury Wedding Flower Shower - Maximum Cascading */}
      <FlowerShower intensity="rich" speed="slow" />

      {/* Music Control */}
      <MusicControl />

      {/* Rose Reveal Modal */}
      <RoseReveal isOpen={isRoseOpen} onClose={() => setIsRoseOpen(false)} />

      {/* Hero Section */}
      <HeroSection onOpenRose={() => setIsRoseOpen(true)} />

      {/* Poetic Story Sections */}
      <PoeticSection
        lines={[
          "I didn't know what I was looking for",
          "until I saw you."
        ]}
        alignment="center"
        paragraph="In the quiet moments, in the spaces between words, I found something I never knew I was searching for. Your presence became a melody I didn't know I needed to hear."
      />

      <Divider />

      <PoeticSection
        lines={[
          "You appeared quietly,",
          "like spring after winter."
        ]}
        alignment="left"
        image={singleRose}
        imagePosition="left"
        paragraph="There was no grand entrance, no dramatic moment. Just you, appearing softly like the first bloom after a long season. And suddenly, I found myself wanting to know more."
      />

      <Divider />

      <PoeticSection
        lines={[
          "Every conversation with you",
          "feels like discovering something beautiful."
        ]}
        alignment="right"
        image={heroRoses}
        imagePosition="right"
        paragraph="Time seems to slow when we talk. Each word you share feels precious, each moment becomes something I want to remember. This is what it feels like to be truly captivated."
      />

      <Divider />

      <PoeticSection
        lines={[
          "I don't know what this is yet,",
          "but I know I want to find out."
        ]}
        alignment="center"
        paragraph="And if I could write about this feeling, I would start with this: you are the mystery I want to unravel, the story I want to read, the possibility that makes everything else feel brighter."
      />

      {/* Closing Section */}
      <ClosingSection />
    </main>
  );
};

export default Index;
