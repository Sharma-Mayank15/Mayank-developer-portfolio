// Certificates shown as images in the "Certifications" wall (app/components/sections/certificate-wall.jsx).
// Images live in public/certificates/ (cropped screenshots of each verify page). Anthropic ones verify on
// Skilljar by default; Coursera ones pass their own `url`.
// To add one: drop the image in public/certificates/ and add an entry here. `id` is the credential ID
// from the verify URL; `url` is what the "Verify credential" button opens.

const skilljar = (id) => `https://verify.skilljar.com/c/${id}`;
const coursera = (id) => `https://www.coursera.org/account/accomplishments/verify/${id}`;

export const certificates = [
  {
    slug: "claude-code-in-action",
    title: "Claude Code in Action",
    issuer: "Anthropic",
    issued: "Jun 2026",
    id: "62kpd2pmgt8g",
  },
  {
    slug: "ai-fluency-creative-work",
    title: "AI Fluency for Creative Work",
    issuer: "Anthropic",
    issued: "Aug 2026",
    id: "4arzcqyh7wdb",
  },
  {
    slug: "ai-fluency-k12-educators",
    title: "AI Fluency for K-12 Educators",
    issuer: "Anthropic",
    issued: "Aug 2026",
    id: "civvewey3cac",
  },
  {
    slug: "ibm-flask-ai-apps",
    title: "Build & Deploy AI Applications with Python & Flask",
    issuer: "IBM",
    issued: "Mar 2024",
    id: "AZEGLV9JP247",
    url: coursera("AZEGLV9JP247"),
  },
  {
    slug: "google-cybersecurity-python",
    title: "Automate Cybersecurity Tasks with Python",
    issuer: "Google",
    issued: "Mar 2024",
    id: "FKF7KANM4UM2",
    url: coursera("FKF7KANM4UM2"),
  },
  {
    slug: "ai-fluency-builders",
    title: "AI Fluency for Builders",
    issuer: "Anthropic",
    issued: "Jul 2026",
    id: "p6gg8rowbtb9",
  },
  {
    slug: "intro-subagents",
    title: "Introduction to Subagents",
    issuer: "Anthropic",
    issued: "Jun 2026",
    id: "76f2pnbvg45o",
  },
  {
    slug: "intro-agent-skills",
    title: "Introduction to Agent Skills",
    issuer: "Anthropic",
    issued: "Jun 2026",
    id: "rnt8xk3ssut7",
  },
  {
    slug: "claude-vertex-ai",
    title: "Claude with Google Cloud's Vertex AI",
    issuer: "Anthropic",
    issued: "Jun 2026",
    id: "72vbai3sbakr",
  },
  {
    slug: "scientific-paper-polytechnique",
    title: "How to Write and Publish a Scientific Paper",
    issuer: "École Polytechnique",
    issued: "Mar 2024",
    id: "3FKSES43XXNH",
    url: coursera("3FKSES43XXNH"),
  },
  {
    slug: "learnquest-java",
    title: "Introduction to Java as a Second Language",
    issuer: "LearnQuest",
    issued: "Jun 2024",
    id: "X4DLT2AG6FLL",
    url: coursera("X4DLT2AG6FLL"),
  },
  {
    slug: "ai-capabilities-limitations",
    title: "AI Capabilities and Limitations",
    issuer: "Anthropic",
    issued: "Jun 2026",
    id: "wmcy8gqzv5a9",
  },
  {
    slug: "ai-fluency-small-businesses",
    title: "AI Fluency for Small Businesses",
    issuer: "Anthropic",
    issued: "Jun 2026",
    id: "uooj39xw87ei",
  },
  {
    slug: "ai-fluency-nonprofits",
    title: "AI Fluency for Nonprofits",
    issuer: "Anthropic",
    issued: "Jun 2026",
    id: "5hfb9egdt2a4",
  },
  {
    slug: "teaching-ai-fluency-framework",
    title: "Teaching the AI Fluency Framework",
    issuer: "Anthropic",
    issued: "Jun 2026",
    id: "c3fizzycbj7m",
  },
].map((c) => ({ ...c, url: c.url ?? skilljar(c.id), image: `/certificates/${c.slug}.jpg` }));
