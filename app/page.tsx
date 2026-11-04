import { SkipLink } from "@/components/SkipLink";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { WorkList } from "@/components/WorkList";
import { MoreWork } from "@/components/MoreWork";

export default function Home() {
  return (
    <>
      <SkipLink />
      <Header />
      <main id="main">
        <Hero />
        <section id="work" aria-label="Work" className="scroll-mt-0">
          <div className="flex items-end justify-between px-6 pb-6 pt-24 md:px-10">
            <h2 className="label">Selected work</h2>
            <span className="label">(03)</span>
          </div>
          <WorkList />
          <MoreWork />
        </section>
        <section id="about" aria-label="About" />
        <section id="contact" aria-label="Contact" />
      </main>
    </>
  );
}
