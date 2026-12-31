import { Hero } from "@/components/Hero";
import { LabsStage } from "@/components/LabsStage";
import { TeamWork } from "@/components/TeamWork";
import { About } from "@/components/About";
import { Contact } from "@/components/Contact";

export default function Home() {
  return (
    <main id="main">
      <div id="top" />
      <Hero />
      <LabsStage />
      <TeamWork />
      <About />
      <Contact />
    </main>
  );
}
