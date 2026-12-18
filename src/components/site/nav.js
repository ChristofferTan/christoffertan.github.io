import { explore, stories, getTopic, profile } from "@/content/index.js";

export const exploreLinks = [
  ...explore.map((e) => ({ href: `/ask/${e.id}/`, label: e.label })),
  { href: "/resume/", label: "Résumé" },
  { href: "/ask/", label: "Every answer" },
];

export const storyLinks = stories.map((id) => ({ href: `/ask/${id}/`, label: getTopic(id).title, illustration: getTopic(id).illustration }));

export const socialLinks = [
  { href: `mailto:${profile.email}`, label: "Email", detail: profile.email },
  { href: profile.github, label: "GitHub" },
  { href: profile.linkedin, label: "LinkedIn" },
];
