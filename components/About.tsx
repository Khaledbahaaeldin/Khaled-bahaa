import Image from "next/image";
import { timeline } from "@/content/timeline";
import { skills } from "@/content/skills";
import { Reveal } from "./Reveal";

export function About() {
  return (
    <section id="about" aria-label="About" className="border-t border-line">
      <Reveal className="grid gap-10 px-6 pb-20 pt-16 md:grid-cols-12 md:gap-6 md:px-10 md:pb-28 md:pt-24">
        <div data-reveal className="flex flex-col gap-6 md:col-span-3">
          <h2 className="label">About</h2>
          <Image
            src="/images/khaled.jpg"
            alt="Portrait of Khaled Bahaaeldin, smiling in a hooded sweatshirt on a boat with a city skyline behind him"
            width={640}
            height={640}
            sizes="(min-width: 768px) 22vw, 60vw"
            className="aspect-[4/5] w-full max-w-[240px] object-cover grayscale contrast-105"
          />
        </div>

        <div className="flex flex-col gap-16 md:col-span-9">
          {/* REVIEW COPY: drafted from the CV; Khaled approves before launch. */}
          <p data-reveal className="max-w-[32ch] text-3xl leading-[1.2] tracking-tight md:text-5xl">
            I&apos;m a software engineer in Alexandria. I lead architecture on a production AI
            platform, teach AI and web development, and maintain a privacy-first open-source app.
          </p>
          <p data-reveal className="max-w-[56ch] text-lg leading-relaxed text-muted">
            I came to this through robotics: before shipping AI products I was writing ROS nodes
            for a mobile manipulator at the University of Louisville. I studied Computer Science
            (Software Engineering) at Alamein International University, 2020 to 2025, and I still
            work there as a teaching assistant.
          </p>

          <div data-reveal>
            <h3 className="label mb-4">Experience</h3>
            <ul>
              {timeline.map((t) => (
                <li
                  key={t.org}
                  className="grid gap-2 border-t border-line py-6 md:grid-cols-12 md:gap-6"
                >
                  <span className="label md:col-span-3">{t.period}</span>
                  <div className="md:col-span-4">
                    <p className="text-xl tracking-tight">{t.org}</p>
                    <p className="text-muted">{t.role}</p>
                  </div>
                  <ul className="flex flex-col gap-2 text-sm leading-relaxed text-muted md:col-span-5">
                    {t.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
          </div>

          <div data-reveal>
            <h3 className="label mb-4">Toolbox</h3>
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
