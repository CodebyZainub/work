export type Project = {
  /** Used in the page address: /projects/<slug> */
  slug: string;
  title: string;
  summary: string;
  problem: string;
  solution: string;
  /** Only claims you can back up. */
  result: string;
  stack: string[];
  links: { label: string; href: string }[];
};

// Copy a block to add a project, delete a block to remove one.
export const projects: Project[] = [
  {
    slug: "project-one",
    title: "TODO: Project one",
    summary: "TODO: One sentence on what it does and who it is for.",
    problem: "TODO: What was slow, costly or impossible before?",
    solution: "TODO: What you built, and how the agent works.",
    result: "TODO: What changed afterwards.",
    stack: ["TODO: Tools"],
    links: [],
  },
  {
    slug: "project-two",
    title: "TODO: Project two",
    summary: "TODO: One sentence on what it does and who it is for.",
    problem: "TODO: What was slow, costly or impossible before?",
    solution: "TODO: What you built, and how the agent works.",
    result: "TODO: What changed afterwards.",
    stack: ["TODO: Tools"],
    links: [],
  },
  {
    slug: "project-three",
    title: "TODO: Project three",
    summary: "TODO: One sentence on what it does and who it is for.",
    problem: "TODO: What was slow, costly or impossible before?",
    solution: "TODO: What you built, and how the agent works.",
    result: "TODO: What changed afterwards.",
    stack: ["TODO: Tools"],
    links: [],
  },
];
