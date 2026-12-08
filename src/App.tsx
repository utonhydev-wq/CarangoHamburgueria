import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { MenuHighlightsSection } from './components/MenuHighlightsSection';
import { ChannelsSection } from './components/ChannelsSection';
import { LocationSection } from './components/LocationSection';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { ChristmasSnow } from './components/ChristmasSnow';

export default function App() {
  return (
    <div className="relative min-h-dvh overflow-x-clip bg-obsidian text-cream selection:bg-amber-brand selection:text-obsidian">
      <ChristmasSnow />
      <div className="relative z-20">
        <Header />
        <main>
          <HeroSection />
          <MenuHighlightsSection />
          <ChannelsSection />
          <LocationSection />
        </main>
        <Footer />
      </div>
      <FloatingWhatsApp />
    </div>
  );
}
