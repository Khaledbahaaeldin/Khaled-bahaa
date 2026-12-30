import { Hero } from "@/components/Hero";
import { WorkList } from "@/components/WorkList";
import { MoreWork } from "@/components/MoreWork";
import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { projects } from "@/content/projects";

const featured = projects.filter((p) => p.kind !== "minor").length;

export default function Home() {
  return (
    <main id="main">
      <div id="top" />
      <Hero />
      <section id="work" aria-label="Work">
        <div className="flex items-end justify-between px-6 pb-6 pt-24 md:px-10">
          <h2 className="label">Selected work</h2>
          <span className="label">({String(featured).padStart(2, "0")})</span>
        </div>
        <WorkList />
        <MoreWork />
      </section>
      <About />
      <Contact />
    </main>
  );
}
