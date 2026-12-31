import { profile } from "@/content/profile";
import { CopyEmail } from "./CopyEmail";
import { Reveal } from "./Reveal";

const linkClass = "press flex h-11 items-center underline decoration-1 underline-offset-4";

export function Contact() {
  return (
    <section id="contact" aria-label="Contact" className="px-2 pb-2 md:px-3 md:pb-3">
      <Reveal className="flex min-h-[82svh] flex-col justify-between gap-20 rounded-[1.75rem] bg-fg px-5 pb-6 pt-20 text-bg md:rounded-[2.25rem] md:px-8 md:pb-8 md:pt-28">
        <div>
          <h2 data-reveal className="max-w-[17ch] text-4xl font-medium leading-[1.04] tracking-[-0.04em] md:text-7xl">
            Have an interesting engineering problem?
          </h2>
          <p data-reveal className="mt-6 max-w-[40ch] text-lg leading-snug opacity-75 md:text-xl">
            I&apos;m open to those, and to open-source collaboration. Email is the best way to reach me.
          </p>
        </div>

        <div className="flex flex-col gap-10">
          <div data-reveal className="flex flex-wrap items-center gap-x-8 gap-y-5">
            <a
              href={`mailto:${profile.email}`}
              className="break-all text-[clamp(1.35rem,4.4vw,4.25rem)] font-medium leading-tight tracking-[-0.04em] underline decoration-1 underline-offset-8"
            >
              {profile.email}
            </a>
            <CopyEmail email={profile.email} />
          </div>
          <footer className="flex flex-col justify-between gap-4 border-t border-bg/20 pt-4 text-[15px] md:flex-row md:items-center">
            <ul className="flex flex-wrap gap-x-7">
              <li>
                <a href={profile.linkedin} target="_blank" rel="noopener" className={linkClass}>LinkedIn</a>
              </li>
              <li>
                <a href={profile.github} target="_blank" rel="noopener" className={linkClass}>GitHub</a>
              </li>
              <li>
                <a href="/Khaled_Bahaa_NOV2026_CV.pdf" download className={linkClass}>Download CV</a>
              </li>
            </ul>
            <p className="opacity-75">
              © 2026 {profile.name}, {profile.location}
            </p>
          </footer>
        </div>
      </Reveal>
    </section>
  );
}
