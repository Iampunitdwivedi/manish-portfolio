import { OneAbout, OneContact, OneHero, OneNotes, OneProof, OneWork } from "@/components/one/Sections";

/** One calm page: who I am, the work, the proof, about, recent notes and how to reach me. */
export default function Home() {
  return (
    <main id="main" tabIndex={-1} className="outline-none">
      <OneHero />
      <OneWork />
      <OneProof />
      <OneAbout />
      <OneNotes />
      <OneContact />
    </main>
  );
}
