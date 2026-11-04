import { profile } from "@/content/profile";
import { Reveal } from "./Reveal";

const linkClass =
  "label inline-flex items-center gap-2 underline underline-offset-4 transition-colors hover:text-fg";

export function Contact() {
  return (
    <section id="contact" aria-label="Contact" className="border-t border-line">
      <Reveal className="flex flex-col gap-14 px-6 pb-10 pt-16 md:px-10 md:pt-24">
        <div className="grid gap-6 md:grid-cols-12">
          <h2 data-reveal className="label md:col-span-3">
            Contact
          </h2>
          <div className="flex flex-col gap-8 md:col-span-9">
            <p data-reveal className="text-3xl leading-[1.15] tracking-tight md:text-5xl">
              Open to interesting engineering problems and open-source collaboration.
            </p>
            <a
              data-reveal
              data-cursor="view"
              data-cursor-label="Write"
              href={`mailto:${profile.email}`}
              className="w-fit break-all text-2xl tracking-tight underline decoration-1 underline-offset-8 transition-opacity hover:opacity-60 md:text-5xl"
            >
              {profile.email}
            </a>
            <ul data-reveal className="flex flex-wrap gap-x-8 gap-y-3">
              <li>
                <a href={profile.linkedin} target="_blank" rel="noopener" className={linkClass}>
                  LinkedIn ↗
                </a>
              </li>
              <li>
                <a href={profile.github} target="_blank" rel="noopener" className={linkClass}>
                  GitHub ↗
                </a>
              </li>
              <li>
                <a href="/Khaled_Bahaa_NOV2026_CV.pdf" download className={linkClass}>
                  Download CV ↓
                </a>
              </li>
            </ul>
          </div>
        </div>

        <footer className="flex flex-col justify-between gap-2 border-t border-line pt-6 md:flex-row">
          <span className="label">© 2026 {profile.name}</span>
          <span className="label">{profile.location}</span>
        </footer>
      </Reveal>
    </section>
  );
}
