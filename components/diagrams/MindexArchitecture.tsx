import { DiagramFrame } from "./DiagramFrame";

type NodeProps = {
  x: number;
  y: number;
  w: number;
  h: number;
  title: string;
  sub?: string;
  accent?: boolean;
};

function Node({ x, y, w, h, title, sub, accent }: NodeProps) {
  return (
    <g data-node>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx="10"
        fill={accent ? "var(--accent)" : "var(--panel)"}
        stroke={accent ? "none" : "var(--fg)"}
        strokeWidth="1.2"
      />
      <text
        x={x + w / 2}
        y={y + h / 2 + (sub ? -4 : 5)}
        textAnchor="middle"
        fontSize="15"
        fontWeight="500"
        fill={accent ? "var(--bg)" : "var(--fg)"}
      >
        {title}
      </text>
      {sub && (
        <text
          x={x + w / 2}
          y={y + h / 2 + 15}
          textAnchor="middle"
          fontSize="11"
          fontFamily="var(--font-geist-mono), monospace"
          letterSpacing="0.5"
          fill={accent ? "var(--bg)" : "var(--muted)"}
        >
          {sub}
        </text>
      )}
    </g>
  );
}

export function MindexArchitecture() {
  return (
    <DiagramFrame
      label="Mindex architecture: clients call an API of 295 endpoints across 29 router modules; heavy AI work goes to Celery and Redis task queues; PostgreSQL and ChromaDB store state and vectors; third-party APIs and multimodal ingestion sit behind the queues. The backend runs as 6 services under Docker Compose."
      caption="Mindex backend, simplified. Six services under Docker Compose."
    >
      <svg viewBox="0 0 960 400" className="h-auto w-full" fill="none" aria-hidden="true">
        <rect
          data-node
          x="200"
          y="20"
          width="530"
          height="360"
          rx="16"
          stroke="var(--line)"
          strokeWidth="1.2"
          strokeDasharray="6 6"
        />
        <text
          data-node
          x="220"
          y="46"
          fontSize="11"
          letterSpacing="1.2"
          fontFamily="var(--font-geist-mono), monospace"
          fill="var(--muted)"
        >
          DOCKER COMPOSE · 6 SERVICES
        </text>

        <g stroke="var(--fg)" strokeWidth="1.2" opacity="0.55">
          <path data-draw d="M150 200 H240" />
          <path data-draw d="M400 180 C440 180 440 110 490 110" />
          <path data-draw d="M400 200 H490" />
          <path data-draw d="M400 220 C440 220 440 290 490 290" />
          <path data-draw d="M660 110 C700 110 730 160 790 190" />
        </g>

        <Node x={30} y={160} w={120} h={80} title="Clients" />
        <Node x={240} y={150} w={160} h={100} title="API" sub="295 endpoints · 29 routers" accent />
        <Node x={490} y={70} w={170} h={80} title="Task queues" sub="Celery + Redis" />
        <Node x={490} y={160} w={170} h={80} title="PostgreSQL" sub="app + real-time state" />
        <Node x={490} y={250} w={170} h={80} title="ChromaDB" sub="vector search" />
        <Node x={790} y={140} w={150} h={100} title="Third-party APIs" sub="+ multimodal ingestion" />
      </svg>
    </DiagramFrame>
  );
}
