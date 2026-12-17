import { Offsites, TeamsAtStrip, TeamsBuilt, WhereHired } from "@/components/one/HomeExtras";
import { OneContact, OneExperience, OneHero, OneProof, OneWork } from "@/components/one/Sections";

/** Home: short previews only. Who I am, three tools, experience, three numbers and three quotes, and how to reach me. */
export default function Home() {
  return (
    <main id="main" tabIndex={-1} className="relative outline-none">
      <OneHero />
      <OneWork />
      <OneExperience />
      <OneProof />
      <TeamsAtStrip />
      <WhereHired />
      <TeamsBuilt />
      <Offsites />
      <OneContact />
    </main>
  );
}
