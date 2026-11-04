import { Hero } from "@/components/Hero";
import { WorkList } from "@/components/WorkList";
import { MoreWork } from "@/components/MoreWork";
import { About } from "@/components/About";
import { Contact } from "@/components/Contact";

export default function Home() {
  return (
    <main id="main">
      <div id="top" />
      <Hero />
      <section id="work" aria-label="Work">
        <div className="flex items-end justify-between px-6 pb-6 pt-24 md:px-10">
          <h2 className="label">Selected work</h2>
          <span className="label">(03)</span>
        </div>
        <WorkList />
        <MoreWork />
      </section>
      <About />
      <Contact />
    </main>
  );
}
