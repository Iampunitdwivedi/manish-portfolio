import { BuiltPreview } from "@/components/home/BuiltPreview";
import { Closing } from "@/components/home/Closing";
import { Hero } from "@/components/home/Hero";
import { JourneyPreview } from "@/components/home/JourneyPreview";
import { KindWords } from "@/components/home/KindWords";
import { Proof } from "@/components/home/Proof";

/** One idea per screen: hero, proof, journey, built, kind words, closing. */
export default function Home() {
  return (
    <main id="main" tabIndex={-1} className="outline-none">
      <Hero />
      <Proof />
      <JourneyPreview />
      <BuiltPreview />
      <KindWords />
      <Closing />
    </main>
  );
}
