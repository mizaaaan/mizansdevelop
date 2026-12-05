import { useState } from "react";
import ParticleBackground from "./components/ParticleBackground";
import HeroImage from "./components/HeroImage";
import HeroContent from "./components/HeroContent";
import Header from "./components/Header";
import FooterMarquee from "./components/FooterMarquee";
import InfoDrawer from "./components/InfoDrawer";

export default function App() {
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <div className="relative flex min-h-screen flex-col overflow-hidden bg-base">
      <ParticleBackground />
      <HeroImage />
      <HeroContent />

      <div className="relative z-30">
        <Header onOpenDrawer={() => setDrawerOpen(true)} />
      </div>
      <div className="relative z-30">
        <FooterMarquee />
      </div>

      <InfoDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} />
    </div>
  );
}
