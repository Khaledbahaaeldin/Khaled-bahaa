import { DiagramFrame } from "./DiagramFrame";

type ModelNode = { x: number; y: number; title: string; sub: string };

const models: ModelNode[] = [
  { x: 40, y: 40, title: "JAIS 13B", sub: "restricted topics, Arabic" },
  { x: 365, y: 20, title: "SDXL Turbo", sub: "book covers" },
  { x: 690, y: 40, title: "Vector search", sub: "plagiarism (MongoDB)" },
  { x: 40, y: 290, title: "T5-Small", sub: "summaries · Rouge F1 0.95" },
  { x: 690, y: 290, title: "gTTS", sub: "audiobooks" },
];

const W = 230;
const H = 72;

export function LiteraryHubPipeline() {
  const cx = 480;
  const cy = 200;
  return (
    <DiagramFrame
      label="LiteraryHub: a central platform connected to five AI models. JAIS 13B detects restricted topics in Arabic, SDXL Turbo generates covers, MongoDB vector search checks plagiarism, T5-Small summarizes, and gTTS produces audiobooks, which stream from MongoDB GridFS through Node.js."
      caption="Five models, five jobs. Audio streams from MongoDB GridFS through Node.js."
    >
      <svg viewBox="0 0 960 400" className="h-auto w-full" fill="none" aria-hidden="true">
        <g stroke="var(--fg)" strokeWidth="1.2" opacity="0.5">
          {models.map((m) => (
            <path
              key={m.title}
              data-draw
              d={`M${cx} ${cy} L${m.x + W / 2} ${m.y + (m.y < cy ? H : 0)}`}
            />
          ))}
        </g>

        <g data-node>
          <circle cx={cx} cy={cy} r="64" fill="var(--accent)" />
          <text x={cx} y={cy - 2} textAnchor="middle" fontSize="16" fontWeight="500" fill="var(--bg)">
            LiteraryHub
          </text>
          <text
            x={cx}
            y={cy + 18}
            textAnchor="middle"
            fontSize="10.5"
            fontFamily="var(--font-geist-mono), monospace"
            letterSpacing="0.5"
            fill="var(--bg)"
          >
            AUTHORS · READERS
          </text>
        </g>

        {models.map((m) => (
          <g data-node key={m.title}>
            <rect x={m.x} y={m.y} width={W} height={H} rx="10" fill="var(--panel)" stroke="var(--fg)" strokeWidth="1.2" />
            <text x={m.x + W / 2} y={m.y + 32} textAnchor="middle" fontSize="15" fontWeight="500" fill="var(--fg)">
              {m.title}
            </text>
            <text
              x={m.x + W / 2}
              y={m.y + 52}
              textAnchor="middle"
              fontSize="11"
              fontFamily="var(--font-geist-mono), monospace"
              fill="var(--muted)"
            >
              {m.sub}
            </text>
          </g>
        ))}
      </svg>
    </DiagramFrame>
  );
}
