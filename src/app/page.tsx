import { OneChrome, OneContact, OneCorner, OneExperience, OneHero, OneNotes, OneProof, OneStack, OneWork } from "@/components/one/Sections";

/** One page, like a well-kept notebook: who I am, the work, where I've been, proof, notes, a little fun and how to reach me. */
export default function Home() {
  return (
    <main id="main" tabIndex={-1} className="relative outline-none">
      <OneChrome />
      <OneHero />
      <OneWork />
      <OneExperience />
      <OneProof />
      <OneNotes />
      <OneStack />
      <OneCorner />
      <OneContact />
    </main>
  );
}
