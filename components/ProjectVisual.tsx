import Image from "next/image";
import type { ProjectSlug } from "@/content/types";

function MindexMark() {
  const nodes = [
    [70, 60], [200, 40], [330, 60],
    [70, 200], [200, 220], [330, 200],
  ];
  return (
    <svg viewBox="0 0 400 260" className="h-full w-full" fill="none" stroke="var(--fg)" strokeWidth="1.2" aria-hidden="true">
      {nodes.map(([x, y]) => (
        <line key={`l${x}-${y}`} x1="200" y1="130" x2={x} y2={y} opacity="0.35" />
      ))}
      {nodes.map(([x, y]) => (
        <rect key={`n${x}-${y}`} x={x - 26} y={y - 18} width="52" height="36" rx="8" fill="var(--panel)" />
      ))}
      <circle cx="200" cy="130" r="38" fill="var(--accent)" stroke="none" />
      <circle cx="200" cy="130" r="54" opacity="0.4" />
    </svg>
  );
}

function LiteraryHubMark() {
  const xs = [50, 120, 190, 260, 330];
  return (
    <svg viewBox="0 0 400 260" className="h-full w-full" fill="none" stroke="var(--fg)" strokeWidth="1.2" aria-hidden="true">
      {[70, 100, 130, 160, 190].map((y) => (
        <line key={y} x1="30" y1={y} x2="370" y2={y} opacity="0.15" />
      ))}
      <path d="M50 130 C120 40, 260 220, 330 130" opacity="0.5" />
      {xs.map((x, i) => (
        <circle
          key={x}
          cx={x}
          cy={i % 2 === 0 ? 130 : i === 1 ? 82 : 178}
          r={i === xs.length - 1 ? 22 : 14}
          fill={i === xs.length - 1 ? "var(--accent)" : "var(--panel)"}
          stroke={i === xs.length - 1 ? "none" : "var(--fg)"}
        />
      ))}
    </svg>
  );
}

function EmberbyteShots() {
  return (
    <>
      <div
        className="absolute left-1/2 top-1/2 aspect-square w-[62%] -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{ background: "var(--accent)" }}
      />
      <Image
        src="/images/emberbyte-home.png"
        alt="Emberbyte home screen showing today's data use and a quota forecast"
        width={1080}
        height={2340}
        sizes="(min-width: 768px) 20vw, 40vw"
        className="absolute left-[16%] top-[14%] w-[32%] -rotate-[4deg] rounded-[8%] shadow-2xl"
      />
      <Image
        src="/images/emberbyte-themes.png"
        alt="Emberbyte theme picker with twelve themes"
        width={1080}
        height={2340}
        sizes="(min-width: 768px) 20vw, 40vw"
        className="absolute right-[16%] top-[26%] w-[32%] rotate-[5deg] rounded-[8%] shadow-2xl"
      />
    </>
  );
}

export function ProjectVisual({ slug }: { slug: ProjectSlug }) {
  return (
    <div data-parallax className="absolute inset-[-8%]">
      {slug === "emberbyte" && <EmberbyteShots />}
      {slug === "mindex" && (
        <div className="h-full w-full p-[13%]">
          <MindexMark />
        </div>
      )}
      {slug === "literaryhub" && (
        <div className="h-full w-full p-[13%]">
          <LiteraryHubMark />
        </div>
      )}
    </div>
  );
}
