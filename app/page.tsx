import Hero from "./components/Hero";
import { InsightFlow } from "./components/InsightFlow";
import { IntelligenceDashboardPreviewSection } from "./components/IntelligenceDashboardPreviewSection";
import { SignatureInteractionSection } from "./components/SignatureInteractionSection";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <main>
      <Hero />
      <InsightFlow />
      <IntelligenceDashboardPreviewSection />
      <SignatureInteractionSection />
      <Footer />
    </main>
  );
}
