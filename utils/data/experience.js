export const experiences = [
  {
    id: "ditstek",
    company: "Ditstek Innovations",
    companyNote: "Offshore software development firm",
    url: "https://www.ditstek.com",
    role: "Associate Software Engineer, AI",
    location: "Mohali, India",
    start: "Aug 2025",
    end: "Present",
    current: true,
    highlights: [
      "Created Guardian Lens, the company's in-house computer-vision workplace-safety platform: trained and fine-tuned the YOLO models and built the edge inference pipeline (see Selected work).",
      "Built and maintain the AI agents used by the frontend engineering team, and contributed to the company initiative to run AI agents locally on organization machines.",
      "Working in a Git pull-request workflow with regular code reviews, debugging in Chrome DevTools and using AI-assisted development (Claude Code) daily.",
    ],
    products: [
      {
        // Client names stay off the site (as on the résumé): describe the product, not the brand.
        name: "Security workforce management",
        region: "United States",
        kind: "Real-time dispatch, guard tours and call management",
        points: [
          "Built real-time dispatch status, guard tour tracking and call management views consuming live Socket.IO event streams.",
          "Integrated REST APIs against backend contracts, handling loading, error and empty states across data-heavy tables and live views.",
          "Cut unnecessary re-renders on high-frequency live updates with React.memo, useMemo and useCallback.",
        ],
        stack: ["React", "TypeScript", "Redux", "Socket.IO", "REST"],
      },
      {
        name: "Health & wellness platform",
        region: "Spain",
        kind: "Role-based dashboards for Admin, Coach and Client",
        points: [
          "Developed role-based dashboards for Admin, Coach and Client with reusable, typed React components.",
          "Integrated Stripe payments for coaching plans and subscriptions.",
          "Separated data fetching from UI with RTK Query: caching, cache invalidation and async state over MongoDB-backed APIs.",
        ],
        stack: ["React", "TypeScript", "RTK Query", "MongoDB", "Stripe"],
      },
    ],
  },
];

export const education = [
  {
    id: 1,
    title: "B.E. Computer Science",
    institution: "Chandigarh University",
    detail: "CGPA 7.22",
    duration: "2021 - 2025",
  },
  {
    id: 2,
    title: "Class XII (CBSE)",
    institution: "I.S Dev Samaj School, Chandigarh",
    detail: "",
    duration: "2020 - 2021",
  },
];
