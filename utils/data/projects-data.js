// `visual` picks the animated illustration rendered on the featured card.
export const featuredProjects = [
  {
    id: "guardian-lens",
    index: "01",
    name: "Guardian Lens",
    subtitle: "AI-powered workplace safety platform",
    description:
      "An organization-level platform that watches CCTV / IP camera streams and flags workplace-safety violations in real time, running locally trained vision models at the edge, so footage never has to leave the site.",
    points: [
      "Created the platform in-house; trained and fine-tuned local YOLO models for domain-specific safety detection (PPE, restricted zones).",
      "Built the edge AI pipeline with OpenCV and ONNX Runtime, feeding detections into deterministic safety rules.",
      "Human-in-the-loop verification of alerts, backed by a FastAPI + PostgreSQL service and a React dashboard.",
    ],
    stack: ["Python", "YOLO", "ONNX Runtime", "OpenCV", "FastAPI", "React", "PostgreSQL", "Docker"],
    pipeline: ["RTSP stream", "OpenCV", "YOLO · ONNX", "Safety rules", "Human review", "Dashboard"],
    role: "Creator · AI & full stack",
    // Organisation-level Ditstek project: never link or publish its source. Shows a "Private company repo" badge.
    privateRepo: true,
    visual: "cctv",
  },
  {
    id: "resume-screener",
    index: "02",
    name: "RAG Resume Screener",
    subtitle: "RAG-based LLM resume screening & evaluation",
    description:
      "A retrieval-augmented screening system that reads resumes the way a recruiter would: retrieving the relevant evidence for each requirement and asking an LLM to score the match with reasons, not just keywords.",
    points: [
      "RAG pipeline with FastAPI, LangChain and OpenAI APIs for contextual candidate evaluation and role matching.",
      "Designed prompt workflows and LLM evaluation pipelines reaching 90%+ screening accuracy.",
      "Shipped with Dockerized CI/CD pipelines.",
    ],
    stack: ["Python", "FastAPI", "LangChain", "OpenAI API", "Docker"],
    metric: { value: "90%+", label: "screening accuracy" },
    role: "Backend & AI engineer",
    code: "https://github.com/Sharma-Mayank15/SmartResume-AI-Screener",
    visual: "rag",
  },
  {
    id: "intellitraffic",
    index: "03",
    name: "IntelliTraffic",
    subtitle: "Adaptive traffic signal control with deep RL",
    description:
      "A Deep Q-Network agent that learns when to switch traffic lights by watching queue lengths in a SUMO simulation, then outperforms fixed-time signals across multiple traffic scenarios.",
    points: [
      "DQN controller driving SUMO through TraCI, cutting simulated vehicle wait time by 35%.",
      "Custom reward and state design improved model convergence by 28%.",
      "Results piped to dashboards to visualize wait-time reduction in real time.",
    ],
    stack: ["Python", "Keras", "SUMO", "TraCI", "DQN"],
    metric: { value: "−35%", label: "average wait time" },
    role: "ML engineer · research",
    code: "https://github.com/Sharma-Mayank15/IntelliTraffic-Adaptive-Traffic-Signal-Control-using-Deep-Reinforcement-Learning",
    visual: "traffic",
  },
  {
    id: "local-llm-stack",
    index: "04",
    name: "Local AI Stack & Dashboard",
    subtitle: "Private LLMs on my laptop, usable from my phone anywhere",
    description:
      "My own self-hosted AI platform. Open-weight models run on a 16 GB MacBook's GPU with no cloud and no usage limits, behind a full-stack dashboard for chat, analytics and system health that I can reach securely from my phone in any city.",
    points: [
      "Serves Qwen 3.5 9B (GGUF, Q4_K_M quantization) through Ollama and llama.cpp at 22 to 26 tokens per second, fully on the laptop GPU and offline.",
      "Built a full-stack dashboard: chat with saved conversations synced across devices, plus analytics on tokens, speed, latency, per-device usage and money saved against paid APIs.",
      "Live system monitoring of GPU, CPU, memory, battery and temperature, with the model's load state and context usage per chat.",
      "Private access from my phone anywhere over a Tailscale mesh, password-protected, with nothing exposed to the public internet.",
      "Local RAG document chatbot and a multi-model router (Qwen, Nemotron) that sends each query to the best-suited model.",
      "Wired into VS Code for chat, edits and autocomplete, with OpenAI-compatible APIs and auto-start plus crash recovery.",
    ],
    stack: ["Python", "Ollama", "llama.cpp", "GGUF", "Qwen", "Nemotron", "Tailscale", "RAG"],
    metric: { value: "24 tok/s", label: "on a 16 GB laptop GPU" },
    role: "Personal project",
    demo: "router", // compact looping dashboard + router demo in place of a scroll story (see projects.jsx)
  },
];

export const otherProjects = [
  {
    name: "AI Mental Health Support Assistant",
    description: "Empathetic GPT-based chatbot with session memory and a chat-first UI.",
    stack: ["FastAPI", "OpenAI API", "JavaScript"],
    year: "2024",
    code: "https://github.com/Sharma-Mayank15/ai-mental-health-assistant",
  },
  {
    name: "Order Processing System",
    description: "RESTful order, tracking and inventory API on a relational MySQL schema.",
    stack: ["Node.js", "Express", "MySQL", "Docker"],
    year: "2024",
    code: "https://github.com/Oliver-Twist15/order-management-api",
  },
  {
    name: "User Auth & Management API",
    description: "JWT auth, role-based access control and hashed credentials on PostgreSQL.",
    stack: ["FastAPI", "PostgreSQL", "JWT", "Docker"],
    year: "2024",
    code: "https://github.com/Oliver-Twist15/Backend-API-for-User-Authentication-and-Management",
  },
];
