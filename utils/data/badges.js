// Badges for the badge cabinet (app/components/sections/badge-cabinet.jsx), one group per platform.
// Images live in public/badges/<group>/ as transparent PNGs (the shine and glow are masked to their
// shape). Claude Academy ones are captures of the dashboard badge with the dark background cut out;
// LeetCode and GitHub ones come from the platforms. `url` is the public page a visitor can check.

const academy = (id) => `https://academy.claude.com/badges/${id}`;
const LEETCODE = "https://leetcode.com/u/Mayank_1511/";
const GITHUB = "https://github.com/Sharma-Mayank15?tab=achievements";

export const badgeGroups = [
  {
    key: "academy",
    label: "Claude Academy",
    note: "Course completion badges from Anthropic's Claude Academy. Each one opens its public badge page.",
    profile: null,
    linkLabel: "View badge",
    items: [
    { slug: "claude-code-in-action", name: "Claude Code in action", date: "Jun 2026", url: academy("3c657bac-7c72-4992-a052-473e2b6cf7c4") },
    { slug: "claude-code-101", name: "Claude Code 101", date: "Jun 2026", url: academy("80e09f90-8ead-42ad-a696-22271dc3a054") },
    { slug: "claude-api", name: "Building with the Claude API", date: "Jun 2026", url: academy("96375dfe-df59-4bd4-a288-26652d0ec5f7") },
    { slug: "intro-mcp", name: "Introduction to Model Context Protocol", date: "Jun 2026", url: academy("e43fa750-011b-4966-9e19-d268c93ab281") },
    { slug: "mcp-advanced-topics", name: "Model Context Protocol: Advanced topics", date: "Jun 2026", url: academy("39135947-8f3e-4825-827b-d2a61d88682a") },
    { slug: "intro-agent-skills", name: "Introduction to agent skills", date: "Jun 2026", url: academy("1fa7bf8c-228b-4015-a256-67573416f426") },
    { slug: "intro-subagents", name: "Introduction to subagents", date: "Jun 2026", url: academy("81cacfc2-d614-45ce-b432-c5affa69e1d2") },
    { slug: "claude-platform-101", name: "Claude Platform 101", date: "Jun 2026", url: academy("eb6a46e9-4e02-4eff-b9c0-9193691953a2") },
    { slug: "claude-101", name: "Claude 101", date: "Jun 2026", url: academy("a684e885-fae8-4212-8951-377ec6631df6") },
    { slug: "intro-claude-cowork", name: "Introduction to Claude Cowork", date: "Jun 2026", url: academy("e140b513-afb1-42f1-95ca-168c57b60f6e") },
    { slug: "claude-google-cloud", name: "Claude on Google Cloud", date: "Jun 2026", url: academy("8690eeea-8988-49da-b602-aca0e6f12a1f") },
    { slug: "claude-amazon-bedrock", name: "Claude with Amazon Bedrock", date: "Jun 2026", url: academy("a2e37926-2636-4ff9-a685-b25cd3842c67") },
    { slug: "ai-fluency-framework", name: "AI Fluency: Framework and foundations", date: "Jun 2026", url: academy("4bda5484-28d7-47aa-b1fa-e68c691c6578") },
    { slug: "ai-capabilities-limitations", name: "AI capabilities and limitations", date: "Jun 2026", url: academy("b3c5191f-bc9f-4574-aa5d-497c16d58eae") },
    { slug: "ai-fluency-builders", name: "AI Fluency for builders", date: "Jul 2026", url: academy("796da26c-3911-4743-a84c-793e854a3bf1") },
    { slug: "ai-fluency-creative-work", name: "AI Fluency for creative work", date: "Aug 2026", url: academy("7446edcb-f320-4db5-8bfc-f1334a5cc4b9") },
    { slug: "ai-fluency-small-businesses", name: "AI Fluency for small businesses", date: "Jun 2026", url: academy("c35f53fa-c608-4fd9-9c91-10620b06095d") },
    { slug: "ai-fluency-nonprofits", name: "AI Fluency for nonprofits", date: "Jun 2026", url: academy("44411181-4db5-49d0-b043-f7143247c95e") },
    { slug: "ai-fluency-educators", name: "AI Fluency for educators", date: "Jun 2026", url: academy("25991593-feef-420c-9443-aaa2c9935a2f") },
    { slug: "ai-fluency-k12-educators", name: "AI Fluency for pK-12 educators", date: "Aug 2026", url: academy("64ff674f-18bb-4137-a3e4-039d684ddf1c") },
    { slug: "ai-fluency-students", name: "AI Fluency for students", date: "Jun 2026", url: academy("7df4ffee-6948-475d-ba63-7dd180388bac") },
    { slug: "teaching-ai-fluency", name: "Teaching AI Fluency", date: "Jun 2026", url: academy("d732f4d6-c037-4125-9ab3-a5609dcef6a4") },
    ].map((b) => ({ ...b, image: `/badges/academy/${b.slug}.png`, about: "Course completed on Claude Academy" })),
  },
  {
    key: "leetcode",
    label: "LeetCode",
    note: "Consistency badges for solving problems day after day, plus monthly daily-challenge streaks.",
    profile: LEETCODE,
    linkLabel: "View profile",
    items: [
      { slug: "100-days-2026", name: "100 Days Badge 2026", date: "May 2026", about: "Solved problems on 100 days in 2026" },
      { slug: "50-days-2026", name: "50 Days Badge 2026", date: "Feb 2026", about: "Solved problems on 50 days in 2026" },
      { slug: "dcc-2026-03", name: "March 2026 Daily Challenge", date: "Mar 2026", about: "Completed every daily challenge in March" },
      { slug: "dcc-2026-02", name: "February 2026 Daily Challenge", date: "Feb 2026", about: "Completed every daily challenge in February" },
      { slug: "100-days-2025", name: "100 Days Badge 2025", date: "Nov 2025", about: "Solved problems on 100 days in 2025" },
      { slug: "dcc-2025-09", name: "September 2025 Daily Challenge", date: "Sep 2025", about: "Completed every daily challenge in September" },
      { slug: "50-days-2025", name: "50 Days Badge 2025", date: "Sep 2025", about: "Solved problems on 50 days in 2025" },
      { slug: "50-days-2024", name: "50 Days Badge 2024", date: "Aug 2024", about: "Solved problems on 50 days in 2024" },
      { slug: "dcc-2024-07", name: "July 2024 Daily Challenge", date: "Jul 2024", about: "Completed every daily challenge in July" },
    ].map((b) => ({ ...b, image: `/badges/leetcode/${b.slug}.png`, url: LEETCODE })),
  },
  {
    key: "github",
    label: "GitHub",
    note: "Achievements GitHub awards for how you work with pull requests and issues.",
    profile: GITHUB,
    linkLabel: "View profile",
    items: [
      { slug: "pull-shark", name: "Pull Shark", about: "Opened pull requests that were merged" },
      { slug: "pair-extraordinaire", name: "Pair Extraordinaire", about: "Co-authored commits in merged pull requests" },
      { slug: "quickdraw", name: "Quickdraw", about: "Closed an issue or pull request within minutes of opening it" },
      { slug: "yolo", name: "YOLO", about: "Merged a pull request without a review" },
    ].map((b) => ({ ...b, image: `/badges/github/${b.slug}.png`, url: GITHUB })),
  },
];
