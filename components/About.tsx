import { timeline } from "@/content/timeline";
import { skills } from "@/content/skills";
import { Reveal } from "./Reveal";
import { AboutPortrait } from "./AboutPortrait";
import { CountUp } from "./CountUp";

const numbers = [
  { value: "85K+", label: "Lines of TypeScript owned at Mindex" },
  { value: "295", label: "API endpoints in production" },
  { value: "140+", label: "Emberbyte downloads in two weeks" },
  { value: "92%", label: "Positive sentiment in the LiteraryHub survey" },
];

export function About() {
  return (
    <section id="about" aria-label="About" className="border-t border-line">
      <Reveal className="mx-auto grid max-w-[1600px] gap-x-8 gap-y-14 px-6 pb-28 pt-28 md:grid-cols-12 md:px-10 md:pb-40 md:pt-40">
        {/* REVIEW COPY: drafted from the CV; Khaled approves before launch. */}
        <h2 data-reveal className="text-3xl font-medium leading-[1.12] tracking-[-0.035em] md:col-span-12 md:mb-10 md:max-w-[24ch] md:text-6xl">
          I&apos;m a software engineer in Alexandria. I lead architecture on a production AI
          platform, teach AI and web development, and make Android apps under Bahaa Labs.
        </h2>
        <div className="md:col-span-5">
          <AboutPortrait />
        </div>

        <div className="flex flex-col gap-20 md:col-span-6 md:col-start-7">
          <p data-reveal className="max-w-[52ch] text-lg leading-relaxed text-muted md:text-xl md:leading-relaxed">
            I came to this through robotics: before shipping AI products I was writing ROS nodes
            for a mobile manipulator at the University of Louisville. I studied Computer Science
            (Software Engineering) at Alamein International University, 2020 to 2025, and I still
            work there as a teaching assistant.
          </p>

          <dl data-reveal className="grid grid-cols-2 gap-x-6 gap-y-10">
            {numbers.map((n) => (
              <div key={n.label} className="flex flex-col gap-2">
                <dt className="order-2 label max-w-[22ch]">{n.label}</dt>
                <dd className="text-5xl font-medium tracking-[-0.045em] tabular-nums md:text-7xl">
                  <CountUp value={n.value} />
                </dd>
              </div>
            ))}
          </dl>

          <div data-reveal>
            <h3 className="mb-6 text-2xl font-medium tracking-[-0.03em]">Experience</h3>
            <ul>
              {timeline.map((t) => (
                <li
                  key={t.org}
                  className="grid gap-3 border-t border-line py-6 lg:grid-cols-12 lg:gap-x-6"
                >
                  <div className="lg:col-span-5">
                    <p className="text-lg leading-snug tracking-tight">{t.org}</p>
                    <p className="label mt-1">{t.role}</p>
                    <p className="label">{t.period.replace("—", "to")}</p>
                  </div>
                  <ul className="flex flex-col gap-2 text-[15px] leading-relaxed text-muted lg:col-span-7">
                    {t.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
          </div>

          <div data-reveal>
            <h3 className="mb-6 text-2xl font-medium tracking-[-0.03em]">Toolbox</h3>
            <dl>
              {skills.map((group) => (
                <div
                  key={group.label}
                  className="grid gap-1 border-t border-line py-4 md:grid-cols-12 md:gap-6"
                >
                  <dt className="label md:col-span-3">{group.label}</dt>
                  <dd className="md:col-span-9">{group.items.join(" · ")}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
