export type SkillGroup = { label: string; items: string[] };

// From the CV's "Skills & Technologies" section.
export const skills: SkillGroup[] = [
  { label: "Languages", items: ["Python", "C++", "TypeScript", "JavaScript", "SQL", "Java"] },
  {
    label: "Backend & AI",
    items: [
      "FastAPI", "Node.js", "Express", "RAG", "LangChain", "LangGraph",
      "PyTorch", "HuggingFace", "Computer Vision", "NLP",
    ],
  },
  { label: "Frontend", items: ["Next.js", "React", "Tailwind", "REST", "WebSockets"] },
  { label: "Data", items: ["PostgreSQL", "MongoDB", "Redis", "ChromaDB", "pgvector"] },
  { label: "Robotics & Infra", items: ["ROS", "MoveIt!", "OctoMap", "Docker", "Linux"] },
  { label: "Spoken", items: ["Arabic (native)", "English (fluent)", "French (basic)"] },
];
