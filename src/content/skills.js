// Shown in Ask → "What tools do you use?". Grouped by what I use them for.
// `evidence` lists Ask topic ids where the group was used (shown as "See it in").
export const skillGroups = [
  {
    id: "languages",
    label: "Languages",
    skills: ["Python", "SQL", "R", "Julia", "JavaScript/TypeScript", "Java", "C++", "C", "Swift"],
    evidence: [],
  },
  {
    id: "data",
    label: "Data and machine learning",
    skills: ["Pandas", "NumPy", "Regression", "Classification", "Clustering", "NLP", "LLMs", "Gurobi", "Optimal policy trees", "Data visualization"],
    evidence: ["hockey-research", "gordian", "texas-power", "discount-policy"],
  },
  {
    id: "software",
    label: "Building apps",
    skills: ["React", "Node.js", "REST APIs", "Tailwind CSS", "PostgreSQL", "MongoDB", "Prisma"],
    evidence: ["bang-jamin", "scout"],
  },
  {
    id: "tools",
    label: "Tools and cloud",
    skills: ["Git", "Docker", "AWS", "Tableau", "Jira", "Postman"],
    evidence: ["rbc", "earlier-work"],
  },
];
