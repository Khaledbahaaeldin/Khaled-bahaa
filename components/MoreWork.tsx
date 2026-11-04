import { projects } from "@/content/projects";

export function MoreWork() {
  const minor = projects.filter((p) => p.kind === "minor");
  return (
    <div className="border-t border-line px-6 pb-16 pt-8 md:px-10 md:pb-24">
      <h3 className="label mb-6">More work</h3>
      <ul>
        {minor.map((p) => (
          <li
            key={p.slug}
            className="grid gap-2 border-t border-line py-5 md:grid-cols-12 md:gap-6"
          >
            <span className="label md:col-span-2">{p.year}</span>
            <span className="text-xl tracking-tight md:col-span-5">{p.title}</span>
            <span className="text-muted md:col-span-5">{p.summary}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
