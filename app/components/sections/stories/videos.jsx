import { RagVisual, TrafficVisual } from "../project-visuals";

/* Video-style explainers (rendered by video-story.jsx). `focus` boxes are in the visual's 400×250 viewBox. */

export const ragVideo = {
  id: "story-resume-screener",
  ariaLabel: "How the RAG resume screener works",
  eyebrow: "Inside the resume screener",
  heading: (
    <>
      One resume, read for <span className="font-serif font-normal italic text-signal">evidence.</span>
    </>
  ),
  windowTitle: "rag-pipeline · screening run",
  Visual: RagVisual,
  mirror: true, // player on the left, captions on the right (desktop)
  steps: [
    {
      label: "parse · chunk",
      title: "The resume is parsed",
      body: "The PDF becomes clean text with its sections kept in order, then it is split into small chunks so layout never affects the result.",
      focus: [12, 24, 100, 42],
    },
    {
      label: "embeddings",
      title: "Chunks become vectors",
      body: "Each chunk is embedded: a vector that captures what the passage means, not just the words it uses.",
      focus: [148, 24, 100, 42],
    },
    {
      label: "retriever · top-k",
      title: "Each requirement finds its evidence",
      body: "For every requirement in the job description, the retriever pulls the closest chunks from the vector store. A missing skill finds nothing.",
      focus: [12, 104, 236, 42],
    },
    {
      label: "LLM judge",
      title: "An LLM scores against a rubric",
      body: "A prompted rubric has the model score each requirement using only that evidence, with a reason. LangChain and the OpenAI API, served by FastAPI.",
      focus: [284, 104, 100, 42],
    },
    {
      label: "score · reasons",
      title: "A score you can question",
      body: "Recruiters see a match score and a reason for every skill. 90%+ screening accuracy, shipped through Dockerized CI/CD.",
      focus: [12, 164, 376, 74],
    },
  ],
  closing: {
    line: "Every score points back to its evidence.",
    href: "#project-resume-screener",
    linkLabel: "See the project ↓",
  },
};

export const trafficVideo = {
  id: "story-intellitraffic",
  ariaLabel: "How IntelliTraffic works",
  eyebrow: "Inside IntelliTraffic",
  heading: (
    <>
      One junction that learns to <span className="font-serif font-normal italic text-signal">switch.</span>
    </>
  ),
  windowTitle: "sumo · traci · dqn training",
  Visual: TrafficVisual,
  steps: [
    {
      label: "SUMO",
      title: "A junction in simulation",
      body: "Training runs in SUMO: one four-way junction, cars arriving on every approach, queues building behind each red light.",
      focus: [4, 4, 250, 242],
    },
    {
      label: "state · TraCI",
      title: "The agent reads the queues",
      body: "Every step, TraCI reports the queue on each lane. Those numbers are the agent's state, everything it knows about the road.",
      focus: [16, 10, 112, 136],
    },
    {
      label: "DQN · Keras",
      title: "It picks the next phase",
      body: "A Deep Q-Network in Keras estimates how much waiting each action saves, then holds or switches the green.",
      focus: [86, 72, 24, 104],
    },
    {
      label: "reward",
      title: "Less waiting is the reward",
      body: "After each switch, the reward reports whether waiting went down. Custom reward design made training converge 28% faster.",
      focus: [264, 22, 130, 72],
    },
    {
      label: "result",
      title: "It beats the timetable",
      body: "Against fixed-time signals, the trained agent cuts simulated vehicle wait time by 35%.",
      focus: [264, 100, 130, 146],
    },
  ],
  closing: {
    line: "No fixed timetable. The signal learns from the queue in front of it.",
    href: "#project-intellitraffic",
    linkLabel: "See the project ↓",
  },
};
